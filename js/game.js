"use strict";

//Imports
import {
    INVENTORY_SLOTS,
    EQUIPMENT_SLOTS,
    MAP_WIDTH,
    MAP_HEIGHT,
    CANCELED,
    AEL_OPT_ONCE
} from "./constants.js";

import {
    game,
    setGame,
    resources,
    ui,
    input,
    player
} from "./globals.js";

import {
    Level
} from "./level.js";

import {
    ItemStack,
    getItemByID
} from "./item.js";

import {
    sleep,
    sleepReject,
    abortableSleep
} from "./util.js";

import {
    Dialogue,
    DialogueGraph
} from "./dialogue.js";




//Constants
const LEVEL_LOAD_COLORS = [
    "black",
    "#414141",
    "#5F5F5F",
    "#B4B4B4",
    "white",
    "#B4B4B4",
    "#5F5F5F",
    "#414141",
    "black"
];

const MAX_ARROWS = 5;




//Classes
export class Game {
    static initialize( container ) {
        if( game !== null )
            throw new Error( "Game singleton already initialized!" );

        const singleton = new Game( container );
        setGame( singleton );
    }

    constructor( container ) {
        this._level                = null;
        this._levelLoading         = false;
        this._abortLevelTransition = null;
        this._levelScript          = null;
        this._container            = container;
        this._entities             = new Set();
        this._entitiesByName       = new Map();
        this._arrows               = [];
        this._shop                 = null;
        this._shoppingMoveLock     = null;
        this._dialogue             = null;
        this._dialogueMoveLock     = null;
        this.globals               = new Map();
        this._healInterval         = null;
        this._hoverCoords          = false;
        this._hcmoBinding          = this.onHoverCoordsMouseOver.bind( this );
    }

    //Start a new game.
    newGame( skin ) {
        alert( "Hi! Thanks for playing Dunescape." );
        alert( "Make sure you save your game when you are done playing!" );

        player.skin = skin;
        this.start();
    }

    //Save the game.
    saveGame() {
        //NOTE: Originally, only items and equipment were saved.
        //      Other aspects of the player like skin, HP, GP, arrows, stat levels and XP, and their location in the world were not saved.
        const inventory = player._inventory.map( x => ( x === null ? "null" : x.item.id.toString() ) ).join( "," );
        const equipment = Array.from( player._equipment ).map( x => x.item.id.toString() ).join( "," );
        localStorage.setItem( "Dunescape/Inventory", inventory );
        localStorage.setItem( "Dunescape/Equipment", equipment );
        alert( "Game Saved.\nThe game will now close." );
    }

    //Load a saved game.
    loadGame() {
        //Get save data for player items
        let inventory = localStorage.getItem( "Dunescape/Inventory" );
        if( inventory === null )
            throw new Error( "No saved inventory!" );
        
        //Get save data for player equipment
        let equipment = localStorage.getItem( "Dunescape/Equipment" );
        if( equipment === null )
            throw new Error( "No saved equipment!" );

        //Unpack saved item IDs
        inventory = inventory.split( "," ).map( x => ( x === "null" ? null : Number.parseInt( x ) ) );
        if( inventory.length !== INVENTORY_SLOTS )
            throw new Error( "Wrong number of inventory slots!" );

        //Unpack saved equipment item IDs
        //TEMP: .filter() out "null", data left over from old save format
        equipment = equipment.split( "," ).filter( x => x !== "null" ).map( x => ( Number.parseInt( x ) ) );

        //Create item stacks for saved inventory items and assign them to the player's inventory.
        for( let i = 0, id; i < INVENTORY_SLOTS; ++i ) {
            id = inventory[ i ];
            if( id !== null ) {
                player.setItem( i, new ItemStack( getItemByID( id ), 1 ) );
            }
        }

        //Create item stacks for saved equipment items and add them to the player's equipment.
        for( const id of equipment ) {
            player.addEquipment( new ItemStack( getItemByID( id ), 1 ) );
        }

        //Have fun :)
        alert( "Have fun!" );

        //Start game
        this.start();
    }

    //Start the game.
    start() {
        //Sync up UI with player stats
        ui.hp     = player.hp;
        ui.maxHP  = player.maxHP;
        ui.gp     = player.gp;
        ui.arrows = player.arrows;

        //Set up automatic heal interval.
        this._healInterval = setInterval( () => {
            player.addHP( 1 );
        }, 15000 );

        //Start game.
        ui.showGame();
        this._shoppingMoveLock = player.getMoveLock();
        this._dialogueMoveLock = player.getMoveLock();
        this.loadLevel( "dunescape", 9, 2 );
    }

    //Setup hooks between various systems and objects of the game.
    setupHooks() {
        //Clicking an inventory slot either marks an item as in-use and shows a list of actions the player can perform with it, or if an item was already in use, uses that item on the clicked item.
        ui.onItemSlotClicked = ( slot ) => {
            //Do nothing if no item in slot
            const itemStack = player.getItem( slot );
            if( itemStack === null )
                return;

            //Check if the player is using an item, and if so see if using that item on the clicked item has any effect.
            //If it did, skip the default behavior and exit early.
            const usedSlot = player.itemInUse;
            if( usedSlot !== null ) {
                const usedItemStack = player.getItem( usedSlot );
                if( usedItemStack !== null && itemStack.item.onItemUsed( slot, itemStack, usedSlot, usedItemStack ) ) {
                    return;
                }
            }

            //Default behavior. The clicked item slot is marked as the item in use and a list of actions the player can perform with it is listed.
            player.itemInUse = slot;
            ui.setStatus( itemStack.item.makeStatusDOM( slot ), 1 );
        };

        //Clicking an equipment slot causes the player to unequip a piece of equipment.
        ui.onEquipmentSlotClicked = ( slot ) => {
            player.unequip( slot );
        };

        //Handles UI requests to show XP values for a player stat.
        ui.onShowPlayerStatXP = ( statID ) => {
            ui.xp        = player.getStatXP( statID );
            ui.levelUpXP = player.getStatLevelUpXP( statID );
        }

        //Update UI when corresponding player stats change
        player.onHPChange             = ( hp              ) => { ui.hp     = hp;                     };
        player.onMaxHPChange          = ( maxHP           ) => { ui.maxHP  = maxHP;                  };
        player.onGPChange             = ( gp              ) => { ui.gp     = gp;                     };
        player.onArrowsChange         = ( arrows          ) => { ui.arrows = arrows;                 };
        player.onInventoryChanged     = ( slot, itemStack ) => { ui.setItem(      slot, itemStack ); };
        player.onEquipmentSlotChanged = ( slot, itemStack ) => { ui.setEquipment( slot, itemStack ); };
        player.onStatLevelChanged     = ( stat, level     ) => { ui.setStatLevel( stat, level     ); };
        player.onAttBonusChanged      = ( att             ) => { ui.eqAtt = att;                     };
        player.onDefBonusChanged      = ( def             ) => { ui.eqDef = def;                     };
        player.onMove                 = this.onPlayerMoved.bind( this );

        //Set up keybinds
        function allowGameInput() {
            //TODO: Disable if level not loaded yet
            return ui.gameShown;
        }

        function move( direction, state ) {
            if( !allowGameInput() )
                return;
            player.setMovementInput( direction, state );
        }

        //Bind movement keys
        //NOTE: Originally you could only move with the arrow keys.
        //      Moving with WASD is something I added in the rewrite.
        input.bind( [ "ArrowRight", "KeyD" ], move.bind( null, 0, true  ), move.bind( null, 0, false ) );
        input.bind( [ "ArrowUp",    "KeyW" ], move.bind( null, 1, true  ), move.bind( null, 1, false ) );
        input.bind( [ "ArrowLeft",  "KeyA" ], move.bind( null, 2, true  ), move.bind( null, 2, false ) );
        input.bind( [ "ArrowDown",  "KeyS" ], move.bind( null, 3, true  ), move.bind( null, 3, false ) );

        //Bind attack / retreat keys
        input.bindDown( "Space", () => {
            if( !allowGameInput() )
                return;
            player.makeAttack();
        } );

        input.bindDown( [ "ShiftLeft", "ShiftRight" ], () => {
            if( !allowGameInput() )
                return;
            player.retreat();
        } );
    }

    //Load the level with the given name.
    //This function tries to fetch a .json formatted map file, "level/<name>.json", create a new level object and initialize it from the fetched JSON data with with level.loadFromJSON().
    async loadLevel( name, pX, pY ) {
        ui.setStatus( "Loading this screen... please wait." );
        const level = new Level();
        try {
            const levelFile = `level/${name}.json`;
            const res  = await fetch( levelFile );
            if( !res.ok )
                throw new Error( `Couldn't fetch "${levelFile}".` );

            level.loadFromJSON( await res.json() );
        } catch( e ) {
            ui.clearStatus( 100 );
            throw e;
        }

        //Unload previous level, if any:
        await this.unloadLevel();

        //Set new level as current level:
        this._level = level;

        //Add level elements to game container:
        level.addElements();

        //Spawn level entities:
        level.spawnEntities();

        //Position and spawn player
        player.moveTo( pX, pY );
        //NOTE:
        //    In the original game, the player always spawns into a new level facing down.
        player.facing = 3;
        player.spawn();

        //NOTE:
        //    In the original game, the roof layer is initially hidden regardless of where the player spawns in at.
        //    A better implementation is commented out below.
        const roofLayer = level.getLayer( "roof" )
        if( roofLayer !== null ) {
            roofLayer.hide();
        }
        //Hide roof if the player is beneath a roof
        //this.autoHideRoof();

        //Process quirks
        if( level._hoverCoords === true ) {
            this.hoverCoords = true;
        }

        //Load level script, if any:
        const levelScriptSrc = level._script;
        if( levelScriptSrc !== null ) {
            const levelScript = new LevelScript( level._id, `level/${levelScriptSrc}.js` );
            let error = false;
            try {
                await levelScript.loaded;
                this._levelScript = levelScript;
            } catch( e ) {
                levelScript.exit();
                console.error( "Error loading level script." );
                error = true;
            }
            if( !error ) {
                let lsOnLevelLoaded = levelScript.onLevelLoaded;
                if( lsOnLevelLoaded !== undefined ) {
                    try {
                        lsOnLevelLoaded();
                    } catch( e ) {
                        console.error( "Error calling level script onLevelLoaded:", e );
                    }
                }
            }
        }

        //Done loading, revert to default status
        ui.clearStatus( 100 );
    }

    //Unloads the currently loaded level.
    async unloadLevel() {
        //Nothing to do if no level loaded.
        const level = this._level;
        if( level === null ) {
            return;
        }

        //Remove all spawned entities:
        this.removeAllEntities();

        //Remove level elements (tile images, etc.):
        level.removeElements();

        //If a level transition is in progress, abort it (this is to handle cases like the player dying while a level transition is in progress):
        this.abortLevelTransition()

        //Clear current shop:
        this.shop = null;

        //End active dialogue, if any:
        this.endDialogue();

        //Clear arrow tracking list:
        this._arrows.length = 0;

        //Reset level quirks:
        this.hoverCoords = false;

        //Stop level script:
        const levelScript = this._levelScript;
        if( levelScript !== null ) {
            levelScript.exit();
            this._levelScript = null;
        }

        //Clear level reference:
        this._level = null;
    }

    //Switch levels, but animate the background beforehand to provide a transition effect between levels.
    async levelTransition( name, pX, pY ) {
        //Don't allow multiple level transitions to take place at the same time
        if( this._levelLoading === true )
            return false;

        this._levelLoading = true;

        const lock = player.getMoveLock();
        lock.lock();

        try {
            const cs = this._container.style;

            let promise;
            try {
                for( const color of LEVEL_LOAD_COLORS ) {
                    ( [ promise, this._abortLevelTransition ] = abortableSleep( 100 ) );
                    await promise;
                    cs.backgroundColor = color;
                }
            } catch( e ) {
                if( e === CANCELED ) {
                    return;
                }
            } finally {
                cs.removeProperty( "background-color" );
            }

            await this.loadLevel( name, pX, pY );
        } finally {
            this._levelLoading         = false;
            this._abortLevelTransition = null;
            lock.unlock();
        }
    }

    abortLevelTransition() {
        const abort = this._abortLevelTransition;
        if( abort !== null ) {
            abort();
        }
    }

    //Add an entity to the game world, spawning it
    addEntity( entity ) {
        //Add the entity to the entity set
        this._entities.add( entity );

        //If the entity has a name, add it to the named entities map
        const name = entity.name;
        if( name !== null ) {
            this._entitiesByName.getOrInsert( name, entity );
        }

        //Call entity spawn hook
        entity.onSpawn( this._container );
    }

    //Remove an entity from the game world
    removeEntity( entity ) {
        entity.onRemove();
        this._entities.delete( entity );

        //If the entity had a name, remove it from the map of named entities but only if that was the entity registered to that name.
        const name = entity.name;
        if( name !== null ) {
            const entitiesByName = this._entitiesByName;
            if( entitiesByName.get( name ) === entity ) {
                entitiesByName.delete( name );
            }
        }
    }

    //Remove all entities from the game world
    removeAllEntities() {
        const entities = this._entities;
        for( const entity of entities ) {
            entity.onRemove();
        }

        //Clear set of loaded entities and map of named entities
        this._entities.clear();
        this._entitiesByName.clear();
    }

    //Returns an Iterator over all loaded entities.
    get entities() {
        return Iterator.from( this._entities );
    }

    //Return an Array of all loaded entities.
    getEntities() {
        return Array.from( this._entities );
    }

    //Return the first entity of the given type found, or null if there is no entity of this type currently loaded.
    getEntityByType( type ) {
        for( const entity of this._entities ) {
            if( entity.type === type ) {
                return entity;
            }
        }
        return null;
    }

    //Return an array of entities of the given type.
    getEntitiesByType( type ) {
        const ret = [];
        for( const entity of this._entities ) {
            if( entity.type === type ) {
                ret.push( entity );
            }
        }
        return ret;
    }

    //Return the entity with the given name, or null if there is no entity with this name currently loaded.
    getEntityByName( name ) {
        return this._entitiesByName.get( name ) ?? null;
    }

    //Called by the entity when its name changes.
    //Updates its entry in the game's entitiesByName map.
    onEntityNameChanged( entity, oldName, newName ) {
        const entitiesByName = this._entitiesByName;

        //Remove the old entry from the entitiesByName map, but only if it exists and that entry is mapped to the given entity
        if( oldName !== null && entitiesByName.get( oldName ) === entity ) {
            entitiesByName.delete( oldName );
        }

        //Add a new entry to the entitiesByName map, but don't overwrite an existing entry.
        if( newName !== null ) {
            const existing = entitiesByName.getOrInsert( newName, entity );
        }
    }

    //Open the shop with the given ID.
    openShop( shopID ) {
        const shop = this?._level?.getShop( shopID ) ?? null;
        if( shop === null ) {
            return;
        }

        this.shop = shop;
    }

    //Set the current shop.
    //Only one shop can be current at a time. If there is already a current shop, the new shop replaces it as the current shop.
    //When a shop becomes the current shop, its window is opened. When a shop is no longer current, its window is closed.
    //While a current shop is set, locks a movelock to prevent the player from moving.
    //When there is no current shop, the movelock is released to allow the player to move again.
    //Pass null for shop to clear the current shop.
    set shop( shop ) {
        //Nothing to do if the shop isn't changing:
        const oldShop = this._shop;
        if( oldShop === shop ) {
            return;
        }
        
        //Update reference to current shop.
        //NOTE:
        //    This is done here to prevent potential infinite call recursion, which looks like:
        //        game.shop = ...
        //        oldShop.closeWindow()
        //        oldShopWindow.close()
        //        oldShopWindow.onClose() hook = game.shopWindowClosed( oldShop )
        //        game.shop = null
        //        oldShop.closeWindow()
        //        ...
        this._shop = shop;

        //Close the window for the prior shop if it exists:
        if( oldShop !== null ) {
            oldShop.closeWindow();
        }

        //If a new shop is being made current, open the window for the new shop if it exists, and ensure shopping movelock is locked:
        if( shop !== null ) {
            const shopWindow = shop.openWindow();
            shopWindow.onClose = this.shopWindowClosed.bind( this, shop );
            this._shoppingMoveLock.lock();
        //Otherwise, unlock the shopping movelock:
        } else {
            this._shoppingMoveLock.unlock();
        }
    }

    //Return the current shop.
    get shop() {
        return this._shop;
    }

    //Runs when a shop's window is closed.
    shopWindowClosed( shop ) {
        //If this wasn't the current shop, nothing to do:
        if( this.shop !== shop ) {
            return;
        }

        //Level script can react to shop window being closed.
        const lsOnShopWindowClosed = this?._levelScript?.onShopWindowClosed;
        if( lsOnShopWindowClosed !== undefined ) {
            try {
                lsOnShopWindowClosed( shop._id );
            } catch( e ) {
                console.error( "Error calling level script onShopWindowClosed:", e );
            }
        }

        //Otherwise, clear the current shop:
        this.shop = null;
    }

    //Start a dialogue with an NPC.
    //npc is the NPC to converse with, dialogueGraph is the DialogueGraph to use (or the ID of a DialogueGraph in the loaded level), and nodeID is the ID of the node in the dialogue graph to
    //start the conversation from.
    startDialogue( npc, dialogueGraph, nodeID ) {
        const oldDialogue = this._dialogue;
        if( oldDialogue !== null ) {
            oldDialogue.end();
        }

        const level = this._level;
        if( level === null ) {
            return;
        }

        if( !( dialogueGraph instanceof DialogueGraph ) ) {
            dialogueGraph = level._dialoguesByID.get( dialogueGraph );
            if( dialogueGraph === undefined ) {
                throw new Error( "Couldn't find dialogue graph with that ID." );
            }
        }

        const dialogue = new Dialogue( dialogueGraph );
        dialogue.onEnd = this.onDialogueEnded.bind( this, dialogue );

        this._dialogue = dialogue;
        this._dialogueMoveLock.lock();

        dialogue.run( npc, nodeID );        
    }

    //End the current dialogue.
    endDialogue() {
        this._dialogueMoveLock.unlock();

        const dialogue = this._dialogue;
        if( dialogue === null ) {
            return;
        }
        dialogue.end();
        this._dialogue = null;
    }

    //Runs when a dialogue started with startDialogue() ends.
    onDialogueEnded( dialogue ) {
        //If this isn't the current dialogue, nothing to do:
        if( this._dialogue !== dialogue ) {
            return;
        }

        //Release the move lock and clear the current dialogue
        this._dialogueMoveLock.unlock();
        this._dialogue = null;
    }

    //Call after the player has moved to update the game world.
    onPlayerMoved() {
        //Nothing to do if no level loaded
        const level = this._level;
        if( level === null ) {
            return;
        }

        let px = player.x;
        let py = player.y;

        //Check if the player is occupying the same space as an entity prior to collision resolution, and if so, allow it to react to this.
        //This is used to pickup items placed on things with collision like tables, mostly.
        for( const entity of this._entities ) {
            if( player === entity )
                continue;
            if( entity.x === px && entity.y === py ) {
                entity.onPlayerHereBeforeResolution();
            }
        }

        //Resolve collisions
        if( this.testCollision( player ) ) {
            if( level.isWater( px, py ) ) {
                player.addHP( -1 );
                ui.setStatus( "I got to the surface just in time.(-1 HP)" );
            }
            player.resolveCollision();
            px = player.x;
            py = player.y;
        }

        //Allow entities to react to moving player
        for( const entity of this._entities ) {
            entity.onPlayerMoved();
        }

        //Check if the player is occupying the same space as an entity after collision resolution, and if so, allow it to react to this.
        //This is used for area portals, mostly.
        for( const entity of this._entities ) {
            if( player === entity )
                continue;
            if( entity.x === px && entity.y === py ) {
                entity.onPlayerHere();
            }
        }

        //Level script can react to the player moving:
        const lsOnPlayerMoved = this?._levelScript?.onPlayerMoved;
        if( lsOnPlayerMoved !== undefined ) {
            try {
                lsOnPlayerMoved( px, py );
            } catch( e ) {
                console.error( "Error calling level script onPlayerMoved:", e );
            }
        }

        //Perform level edge transitions
        const nextLevel = level._nextLevel;

        //Top
        if( nextLevel[1] !== null && py === 1 ) {
            this.levelTransition( nextLevel[1], px, MAP_HEIGHT );
        //Left
        } else if( nextLevel[2] !== null && px === 1 ) {
            this.levelTransition( nextLevel[2], MAP_WIDTH, py );
        //Right
        } else if( nextLevel[0] !== null && px === MAP_WIDTH ) {
            this.levelTransition( nextLevel[0], 1, py );
        //Down
        } else if( nextLevel[3] !== null && py === MAP_HEIGHT ) {
            this.levelTransition( nextLevel[3], px, 1 );
        }

        //Hide the roof layer if the player is beneath it
        this.autoHideRoof();
    }

    //Called when an enemy dies.
    onEnemyDead( enemy ) {
        //Level script can react to an enemy dying:
        const lsOnEnemyDead = this?._levelScript?.onEnemyDead;
        if( lsOnEnemyDead !== undefined ) {
            try {
                lsOnEnemyDead( enemy );
            } catch( e ) {
                console.error( "Error calling level script onEnemyDead:", e );
            }
        }
    }

    //Call to run a named action in the level script.
    runLevelScriptAction( action ) {
        const lsAction = this?._levelScript?.action;
        if( lsAction !== undefined ) {
            try {
                lsAction( action );
            } catch( e ) {
                console.error( "Error running level script action:", e );
            }
        }
    }

    //Runs when the texture atlas is updated.
    onTexturesUpdated( atlasURL ) {
        //Update textures for the currently loaded level.
        const level = this._level;
        if( level !== null ) {
            level.onTexturesUpdated( atlasURL );
        }

        //NOTE: BUG here.
        //      This loop doesn't update *all* entities, only spawned entities. If an entity is created but not spawned, then textures are updated, then the entity is spawned, the spawned
        //      entity will still be using the old texture atlas. Though, in practice the only reference to an unspawned entity we really hang on to is the player so this may not be that big
        //      of a concern?
        for( const entity of this._entities ) {
            entity.onTexturesUpdated( atlasURL );
        }

        //Update textures for the current shop's window, if one is set:
        const shop = this._shop;
        if( shop !== null ) {
            const shopWindow = shop._shopWindow;
            if( shopWindow !== null ) {
                shopWindow.onTexturesUpdated( atlasURL );
            }
        }
    }

    //Test if the given entity is colliding with the level or one of the other entities
    testCollision( entity ) {
        //Nothing to do if no level loaded
        const level = this._level;
        if( level === null )
            return;

        const ex = entity.x;
        const ey = entity.y;

        //Collision with a tile in the level
        if( level.collides( ex, ey ) ) {
            return true;
        }

        //Collision with an entity
        for( const entity2 of this._entities ) {
            //Don't test an entity against itself, and skip non-colliding entities
            if( entity === entity2 || !entity2.collides )
                continue;
            if( entity2.x === ex && entity2.y === ey ) {
                return true;
            }
        }

        //No collision
        return false;
    }

    //Track an ArrowProjectile.
    //This is called when an ArrowProjectile is spawned.
    //At most MAX_ARROWS tracked arrows can be in the game at a time. Once this limit is reached, the oldest tracked arrows are removed from the game as new ones are added.
    trackArrow( arrow ) {
        const arrows = this._arrows;

        //Remove the oldest arrow in the list if the maximum number of arrows allowed on the map at one time is reached:
        if( arrows.length >= MAX_ARROWS ) {
            arrows[0].remove();
        }

        //Add this arrow:
        arrows.push( arrow );
    }

    //Stop tracking the given ArrowProjectile.
    //This is called when an ArrowProjectile is removed.
    untrackArrow( arrow ) {
        const arrows = this._arrows;
        const index = arrows.indexOf( arrow );
        if( index === -1 ) {
            return;
        }
        arrows.splice( index, 1 );
    }

    //Enable / disable the level quirk where the tile coordinates of an element are shown on mouseover.
    set hoverCoords( hoverCoords ) {
        const oldHoverCoords = this._hoverCoords;
        if( !oldHoverCoords && hoverCoords ) {
            this._container.addEventListener( "mouseover", this._hcmoBinding );
        } else if( oldHoverCoords && !hoverCoords ) {
            this._container.removeEventListener( "mouseover", this._hcmoBinding );
        }
        this._hoverCoords = hoverCoords;
    }

    //Runs when the mouse pointer enters the bounding box of the game container or one of its children when the hoverCoords quirk is enabled.
    onHoverCoordsMouseOver( event ) {
        //No effect on the game container itself, only its children
        if( event.target === event.currentTarget )
            return;

        //Get x and y relative to game container
        let { pageX: x, pageY: y } = event;
        let cr = this._container.getBoundingClientRect();
        x -= cr.x + window.scrollX;
        y -= cr.y + window.scrollY;

        //Convert x to tile coordinates and check that x is in bounds
        x = Math.floor( x / 30 );
        if( x < 1 || x > MAP_WIDTH ) {
            return;
        }

        //Convert y to tile coordinates and check that y is in bounds
        y = Math.floor( y / 30 );
        if( y < 1 || y > MAP_HEIGHT ) {
            return;
        }

        //Set status to show tile coordinates.
        ui.setStatus( `${x}, ${y}` );
    }

    //Hides or shows the level's roof layer depending on if the player is beneath a roof or not.
    autoHideRoof() {
        //Nothing to do if no level loaded:
        const level = this._level;
        if( level === null )
            return;

        //Nothing to do if there is no roof layer in this level:
        const roofLayer = level.getLayer( "roof" );
        if( roofLayer === null )
            return;

        //Hide the roof layer if the player is beneath a roof:
        if( level.isBeneathRoof( player.x , player.y ) ) {
            roofLayer.hide();
        //Otherwise, show the roof layer:
        } else {
            roofLayer.show();
        }
    }
}

class LevelScript {
    constructor( id, url ) {
        this._elem   = null;
        this._url    = url;
        const { promise, resolve, reject } = Promise.withResolvers();
        this._loaded = promise;

        //Create an offscreen <iframe> and append the level script to it to run the script in a separate JavaScript execution context from the main game.
        //The game has access to the script's DOM and JavaScript environment through the elem.contentDocument and elem.contentWindow properties, respectively.
        //The script has access to the DOM and JavaScript environment of the main game through parent.document and parent property, respectively.
        const elem = document.createElement( "iframe" );
        elem.style.display = "none";
        elem.name = id;

        const script = document.createElement( "script" );
        script.type = "module";
        script.src = url;
        script.addEventListener( "load",  resolve, AEL_OPT_ONCE );
        script.addEventListener( "error", reject,  AEL_OPT_ONCE );

        document.body.appendChild( elem );
        elem.contentDocument.title = id;
        elem.contentDocument.head.appendChild( script );

        //Set references
        this._elem = elem;
    }

    get loaded() {
        return this._loaded;
    }

    get onLevelLoaded() {
        return this._elem.contentWindow.onLevelLoaded;
    }

    get onPlayerMoved() {
        return this._elem.contentWindow.onPlayerMoved;
    }

    get action() {
        return this._elem.contentWindow.action;
    }

    get onEnemyDead() {
        return this._elem.contentWindow.onEnemyDead;
    }

    get onShopWindowClosed() {
        return this._elem.contentWindow.onShopWindowClosed;
    }

    //Forces the script to stop by removing the <iframe>.
    exit() {
        this._elem.remove();
    }
}
