"use strict";

//Imports
import {
    INVENTORY_SLOTS,
    EQUIPMENT_SLOTS,
    EQ_WEAPON,
    EQ_HELMET,
    EQ_GLOVES,
    EQ_CHEST,
    EQ_LEGS,
    EQ_NECK,
    EQ_SHIELD,
    EQ_CAPE,
    STAT_ATTACK,
    STAT_DEFENSE,
    STAT_COOKING,
    STAT_FISHING,
    STAT_SMITHING,
    STAT_MINING,
    STAT_CRAFTING,
    STAT_MAGIC,
    MAP_WIDTH,
    MAP_HEIGHT
} from "./constants.js";

import {
    player,
    setPlayer,
    resources,
    ui,
    combat
} from "./globals.js";

import {
    NO_TEXTURE
} from "./resource.js";

import {
    sleep
} from "./util.js"

import {
    Entity,
    EUF_X,
    EUF_Y,
    EUF_ZINDEX,
    EUF_TEXTURE
} from "./entity.js";

import {
    ItemStackEntity
} from "./item.js";

import {
    Enemy
} from "./enemy.js";

import {
    ArrowProjectile
} from "./projectile.js";




//Globals
const SKIN = [];




//Classes
export class PlayerSkin {
    constructor( id ) {
        this.id = id;
        const textures = [];
        let frames;
        for( let d = 0; d < 4; ++d ) {
            frames = [];
            for( let f = 0; f < 3; ++f ) {
                frames[f] = resources.add( `graphics/pc/${id}/${d}/${f}.gif` );
            }
            textures[d] = frames;
        }
        this.textures = textures;
    }
}

export class Player extends Entity {
    static type = "player";
    static shadowTexture = null;
    
    static initialize() {
        if( player !== null )
            throw new Error( "Player singleton already initialized!" );

        const singleton = new Player();
        setPlayer( singleton );
    }

    static loadResources() {
        this.shadowTexture = resources.add( "graphics/pc/shadow.gif" );
    }

    constructor() {
        super();

        //Set up stats
        const stats = [];
        let ps;
        for( const stat of STATS ) {
            let statID = stat.id;
            ps = new PlayerStat( stat );
            ps.onLevelChange = this.statLevelChanged.bind( this, statID );
            stats[ statID ] = ps;
        }

        //Attack, Defense, and Max HP share the same combat XP tracking.
        //Skills track their own XP separately.
        const xp = new XPTracker();
        this._xp = xp;
        stats[STAT_ATTACK ].xpTracker = xp;
        stats[STAT_DEFENSE].xpTracker = xp;

        //Set up inventory
        const inv = [];
        for( let i = 0; i < INVENTORY_SLOTS; ++i ) {
            inv[i] = null;
        }

        //Set up equipment
        const equipmentSlots = [];
        for( let i = 0; i < EQUIPMENT_SLOTS; ++i ) {
            equipmentSlots[i] = null;
        }

        //HP
        this._hp    = 10;
        this._maxHP = 10;

        //Stats
        this._stats = stats;

        //Non-inventory item resources
        this._gp       = 10;
        this._arrows   = 0;

        //Inventory items
        this._inventory = inv;

        //Equipment
        this._equipment      = new Set();
        this._equipmentSlots = equipmentSlots;
        this._attBonus       = 0;
        this._defBonus       = 0;

        //Slot of the item currently being used, or null if no item is in use.
        //An item becomes the in-use item when the player clicks it in their inventory.
        //You can be reasonably certain that an item is in use when the actions you can perform with it are displayed in the game's status area, although the item remains in use even after
        //this status is cleared.
        this.itemInUse = null;

        //Display
        this._skin         = getPlayerSkin( 0 ); //Skin
        this._facing       = 3;                  //Facing direction
        this._anim         = 0;                  //Animation frame
        this._helmetOffset = 0;                  //Helmet Y-coordinate adjustment in pixels.

        //Movement
        this._movementInputs      = [ false, false, false, false ]; //Whether or not the player is receiving a movement input on each direction. 0 = right, 1 = up, 2 = left, 3 = down.
        this._preferYAxisMovement = false;                          //In the event that multiple movement direction inputs are provided, should we prefer moving up/down or left/right?
        this._bufferedMove        = null;                           //Buffer up to one movement if attempting to move while already moving
        this._lastX               = this._x;                        //X coordinate of last known good position
        this._lastY               = this._y;                        //Y coordinate of last known good position
        this._moveLocks           = 0;                              //Player unable to move while moveLocks > 0
        this._moving              = false;                          //Currently moving from one tile to the next
        this._movingLock          = new MoveLock();                 //Locked while moving, unlocked when done moving.
        this._autoMoving          = false;                          //Currently moving automatically according to movement inputs
        this._combat              = false;                          //Currently fighting an enemy
        this._moveSpeed           = 0.05;                           //30 pixels per 600 milliseconds

        //Miscellaneous
        this._collides = true;                                      //Enemies collide with the player

        //Elements
        this._shadow    = null;
        this._character = null;
        this._gloves    = null;
        this._vest      = null;
        this._legs      = null;
        this._shield    = null;
        this._helmet    = null;
        this._cape      = null;
        this._weapon    = null;
        this.createElements();

        //Hooks
        this.onHPChange             = null;
        this.onMaxHPChange          = null;
        this.onGPChange             = null;
        this.onArrowsChange         = null;
        this.onInventoryChanged     = null;
        this.onEquipmentSlotChanged = null;
        this.onStatLevelChanged     = null;
        this.onAttBonusChanged      = null;
        this.onDefBonusChanged      = null;
        this.onMove                 = null;
    }

    //Creates document elements for the player.
    createElements() {
        //Shadow
        const shadow = document.createElement( "div" );
        shadow.classList.add( "entity", "player", "shadow" );
        this.addElement( shadow );

        //Player
        const character = document.createElement( "div" );
        character.classList.add( "entity", "player" );
        this.addElement( character );

        //Gloves
        const gloves = document.createElement( "div" );
        gloves.classList.add( "entity", "player" );
        this.addElement( gloves );

        //Vest
        const vest = document.createElement( "div" );
        vest.classList.add( "entity", "player" );
        this.addElement( vest );

        //Leg armor
        const legs = document.createElement( "div" );
        legs.classList.add( "entity", "player" );
        this.addElement( legs );

        //Shield
        const shield = document.createElement( "div" );
        shield.classList.add( "entity", "player" );
        this.addElement( shield );

        //Helmet
        const helmet = document.createElement( "div" );
        helmet.classList.add( "entity", "player" );
        this.addElement( helmet );

        //Cape
        const cape = document.createElement( "div" );
        cape.classList.add( "entity", "player" );
        this.addElement( cape );

        //Weapon
        const weapon = document.createElement( "div" );
        weapon.classList.add( "entity", "player" );
        this.addElement( weapon );

        //Set references
        this._shadow    = shadow;
        this._character = character;
        this._gloves    = gloves;
        this._vest      = vest;
        this._legs      = legs;
        this._shield    = shield;
        this._helmet    = helmet;
        this._cape      = cape;
        this._weapon    = weapon;

        //Set textures
        this.onTexturesUpdated( resources.atlasURL );
    }

    //Sets the level of the stat with the given ID#.
    setStatLevel( statID, level ) {
        if( statID < 0 || statID >= STATS.length ) {
            throw new Error( "Invalid stat ID." );
        }
        this._stats[statID].level = level;
    }

    //Returns the level of the stat with the given ID#.
    getStatLevel( statID ) {
        if( statID < 0 || statID >= STATS.length ) {
            throw new Error( "Invalid stat ID." );
        }
        return this._stats[ statID ].level;
    }

    //Gain combat XP.
    //Can level up the player's attack and defense stats if the new XP exceeds the XP needed to level up.
    addXP( xp ) {
        const stats = this._stats;
        const xpt   = this._xp;
        const newXP = xpt.xp + xp;

        //On level up, gain 1 max HP, 1 attack and 1 defense.
        //NOTE:
        //    This was a BUG in the original game that I've included here.
        //    This should be a while loop, not an if.
        let n = 0;
        if( newXP >= xpt.levelUpXP ) {
            this.maxHP                += 1;
            stats[STAT_ATTACK ].level += 1;
            stats[STAT_DEFENSE].level += 1;
            xpt.levelUpXP *= 2;
            ++n;
        }

        if( n > 0 ) {
            ui.setStatus( `Superb! You just advanced ${n} level${n === 1 ? "" : "s"} (attack, defense and HP)!` );
        }

        xpt.xp = newXP;
    }

    //Gain XP for a skill, a stat with the given ID#.
    //Can level up the skill if the new XP exceeds the XP needed to level up.
    addSkillXP( statID, xp ) {
        if( statID < 0 || statID >= STATS.length ) {
            throw new Error( "Invalid stat ID." );
        }
        const stat = this._stats[ statID ];
        stat.xp += xp;
        
        //NOTE:
        //    This was a BUG in the original game that I've included here.
        //    This should be a while loop, not an if.
        let n = 0;
        if( stat.xp >= stat.levelUpXP ) {
            stat.level += 1;
            stat.levelUpXP *= 2;
            ++n;
        }

        if( n > 0 ) {
            ui.setStatus( `Sweet! You advanced ${n} ${stat.stat.name.toLowerCase()} level${n == 1 ? "" : "s"}!` );
        }
    }

    //Returns the amount of XP the player has accumulated for the stat with the given ID#.
    getStatXP( statID ) {
        if( statID < 0 || statID >= STATS.length ) {
            throw new Error( "Invalid stat ID." );
        }
        return this._stats[ statID ].xp;
    }

    //Returns the amount of XP needed to level up the stat with the given ID#.
    getStatLevelUpXP( statID ) {
        if( statID < 0 || statID >= STATS.length ) {
            throw new Error( "Invalid stat ID." );
        }
        return this._stats[ statID].levelUpXP;
    }

    //Called when a stat level changes.
    statLevelChanged( statID, level ) {
        const hook = this.onStatLevelChanged;
        if( hook !== null ) {
            try {
                hook( statID, level );
            } catch( e ) {
                console.error( "Error calling stat level change hook:", e );
            }
        }
    }

    //Set base attack power.
    set att( att ) {
        this._stats[STAT_ATTACK].level = att;
    }

    //Get base attack power.
    get att() {
        return this._stats[STAT_ATTACK].level;
    }

    //Set the player's total attack bonus from equipment.
    set attBonus( attBonus ) {
        this._attBonus = attBonus;
        const hook = this.onAttBonusChanged;
        if( hook !== null ) {
            try {
                hook( attBonus );
            } catch( e ) {
                console.error( "Error calling attack bonus change hook:", e );
            }
        }
    }

    //Get the player's total attack bonus from equipment.
    get attBonus() {
        return this._attBonus;
    }

    //Get total attack power.
    get attTotal() {
        return this.att + this._attBonus;
    }

    //Set base defense.
    set def( att ) {
        this._stats[STAT_DEFENSE].level = att;
    }

    //Get base defense.
    get def() {
        return this._stats[STAT_DEFENSE].level;
    }

    //Set the player's total defense bonus from equipment.
    set defBonus( defBonus ) {
        this._defBonus = defBonus;
        const hook = this.onDefBonusChanged;
        if( hook !== null ) {
            try {
                hook( defBonus );
            } catch( e ) {
                console.error( "Error calling defense bonus change hook:", e );
            }
        }
    }

    //Return the player's total defense bonus from equipment.
    get defBonus() {
        return this._defBonus;
    }

    //Get total defense.
    get defTotal() {
        return this.def + this._defBonus;
    }

    //Set cooking skill level.
    set cooking( cooking ) {
        this._stats[STAT_COOKING].level = cooking;
    }

    //Get cooking skill level.
    get cooking() {
        return this._stats[STAT_COOKING].level;
    }

    //Set fishing skill level.
    set fishing( fishing ) {
        this._stats[STAT_FISHING].level = fishing;
    }

    //Get fishing skill level.
    get fishing() {
        return this._stats[STAT_FISHING].level;
    }
    
    //Set smithing skill level.
    set smithing( smithing ) {
        this._stats[STAT_SMITHING].level = smithing;
    }

    //Get smithing skill level.
    get smithing() {
        return this._stats[STAT_MINING].level;
    }

    //Set mining skill level.
    set mining( mining ) {
        this._stats[STAT_MINING].level = mining;
    }

    //Get mining skill level.
    get mining() {
        return this._stats[STAT_MINING].level;
    }

    //Set crafting skill level.
    set crafting( crafting ) {
        this._stats[STAT_CRAFTING].level = crafting;
    }

    //Get crafting skill level.
    get crafting() {
        return this._stats[STAT_CRAFTING].level;
    }

    //Set magic skill level.
    set magic( magic ) {
        this._stats[STAT_MAGIC].level = magic;
    }

    //Get magic skill level.
    get magic() {
        return this._stats[STAT_MAGIC].level;
    }
    
    //Set health points.
    set hp( hp ) {
        hp = Math.max( 0, Math.min( hp, this._maxHP ) );
        this._hp = hp;

        const hook = this.onHPChange;
        if( hook !== null ) {
            try {
                hook( hp );
            } catch( e ) {
                console.error( "Error calling HP change hook:", e );
            }
        }

        if( hp === 0 ) {
            //NOTE: Run soon instead of immediately so Player#die() doesn't set HP = maxHP.
            queueMicrotask( this.die.bind( this ) );
        }
    }

    //Get health points.
    get hp() {
        return this._hp;
    }

    //Add health points.
    addHP( hp ) {
        let newHP = this._hp + hp;

        //NOTE:
        //    BUG from original game reproduced here, which I'm calling "near-death crits".
        //    If you receive damage and that damage, if doubled would overkill you, you die.
        if( newHP + hp < 0 ) {
            newHP = 0;
        }

        //NOTE:
        //    Likewise, BUG from original game reproduced here, which I'm calling "near-healed crits".
        //    If you receive healing and that healing, if doubled would overheal you, you are fully healed.
        const maxHP = this._maxHP;
        if( newHP + hp > maxHP ) {
            newHP = maxHP;
        }

        this.hp = newHP;
    }

    //Set the maximum number of health points the character can have.
    set maxHP( maxHP ) {
        this._maxHP = maxHP;

        const hook = this.onMaxHPChange;
        if( hook !== null ) {
            try {
                hook( maxHP );
            } catch( e ) {
                console.error( "Error calling max HP change hook:", e );
            }
        }
    }

    //Return the maximum number of health points the character can have.
    get maxHP() {
        return this._maxHP;
    }

    //Kill the player. Called when the player reaches 0 HP.
    die() {
        //NOTE:
        //    BUG here from the original game. You never see this message because:
        //      1.) If it's the result of combat, it's overwritten by "You are attacked by an enemy" since setHP() is called before the newMessage() in combat.js.
        //      2.) Even if not for (1), unless your network connection is slow the message will get overwritten almost immediately when it loads the starting level.
        //    This could probably be solved by changing the HP after the "You are attacked by an enemy" message is set and adding a delay between this message being sent and the player
        //    respawning.
        ui.setStatus( "You have met your death! You lose all your money and arrows!" );

        //On death, regain all lost HP, lose all gold and arrows, and respawn at starting map and position:
        player.hp = player.maxHP;
        player.gp = 0;
        player.arrows = 0;
        game.loadLevel( "dunescape", 9, 2 );
    }

    //Set how many gold pieces the character has.
    set gp( gp ) {
        this._gp = Math.max( 0, gp );

        const hook = this.onGPChange;
        if( hook !== null ) {
            try {
                hook( gp );
            } catch( e ) {
                console.error( "Error calling GP change hook:", e );
            }
        }
    }

    //Return how many gold pieces the character has.
    get gp() {
        return this._gp;
    }

    //Give the player gold pieces.
    addGP( gp ) {
        this.gp = this._gp + gp;
    }

    //Set how many arrows the player has.
    set arrows( arrows ) {
        this._arrows = Math.max( 0, arrows );

        const hook = this.onArrowsChange;
        if( hook !== null ) {
            try {
                hook( arrows );
            } catch( e ) {
                console.error( "Error calling arrows change hook:", e );
            }
        }
    }

    //Get how many arrows the player has.
    get arrows() {
        return this._arrows;
    }

    //Give the player more arrows.
    addArrows( amt ) {
        this.arrows += amt;
    }

    //Change the player's skin to the skin with the given ID#.
    set skin( skin ) {
        this._skin = getPlayerSkin( skin );
        this.needsUpdate( EUF_TEXTURE );
    }

    //Return the ID# of the player's current skin.
    get skin() {
        return this._skin.id;
    }

    //Set the player's facing direction.
    set facing( facing ) {
        this._facing = facing;
        this.needsUpdate( EUF_TEXTURE );
    }

    //Get the player's current facing direction.
    get facing() {
        return this._facing;
    }

    //Set the player's animation frame.
    set anim( anim ) {
        this._anim = anim;
        this.needsUpdate( EUF_TEXTURE );
    }

    //Get the player's current animation frame.
    get anim() {
        return this._anim;
    }

    //Set the offset of the helmet component in pixels.
    set helmetOffset( helmetOffset ) {
        this._helmetOffset = helmetOffset;
        this.needsUpdate( EUF_Y );
    }

    //Get the offset of the helmet component in pixels.
    get helmetOffset() {
        return this._helmetOffset;
    }

    //Gets the ItemStack in the given inventory slot.
    //Returns null if there is no item in this slot.
    getItem( slot ) {
        if( slot < 0 || slot >= INVENTORY_SLOTS ) {
            throw new Error( "Invalid inventory slot." );
        }
        return this._inventory[ slot ];
    }

    //Set the ItemStack in the given inventory slot.
    //Pass null for itemStack to clear the slot.
    setItem( slot, itemStack ) {
        if( slot < 0 || slot >= INVENTORY_SLOTS ) {
            throw new Error( "Invalid inventory slot." );
        }

        this._inventory[slot] = itemStack;

        const hook = this.onInventoryChanged;
        if( hook !== null ) {
            try {
                hook( slot, itemStack );
            } catch( e ) {
                console.error( "Error calling inventory change hook:", e );
            }
        }
    }

    //Add the given ItemStack to the player's inventory.
    //Returns true if the item was added.
    //Returns false if the item wasn't added.
    addItem( itemStack ) {
        const inv = this._inventory;

        //Place item in the first available slot
        for( let i = 0; i < INVENTORY_SLOTS; ++i ) {
            if( inv[i] === null ) {
                this.setItem( i, itemStack );
                return true;
            }
        }

        //No slot available.
        return false;
    }

    //Find an inventory slot that contains an itemStack of the same type as the given type, with the same stack amount or more.
    //If no match could be found, returns null.
    findItemSlot( itemStack ) {
        const inv = this._inventory;
        let itemStack2;
        for( let i = 0; i < INVENTORY_SLOTS; ++i ) {
            itemStack2 = inv[i];
            if(
                itemStack2        !== null           &&
                itemStack2.item   === itemStack.item &&
                itemStack2.amount >=  itemStack.amount
            ) {
                return i;
            }
        }
        return null;
    }

    //Pick up the given item on the ground.
    pickupItem( itemStackEntity ) {
        const itemStack = itemStackEntity.itemStack;
        
        if( this.receiveItem( itemStack ) )
            ui.setStatus( "I found an item." );

        //NOTE: Left this broken like it was originally.
        //      If the player's inventory was full, the item on the ground was removed but didn't go in their inventory.
        itemStackEntity.remove();
    }

    //Receive an item (e.g. from picking up an item on the ground, interacting with scenery, buying an item from a shop, etc.)
    //This function properly handles special resources like gold and arrows, and will update the game's status if there was no space for the item.
    receiveItem( itemStack ) {
        const id = itemStack.item.id;
        let added = true;
        if( id === 29 ) {
            this.addGP( itemStack.amount );
        } else if( id === 31 ) {
            this.addArrows( itemStack.amount );
        } else {
            added = this.addItem( itemStack );
        }
        
        //Show a message if there was no space for the item
        if( !added ) {
            ui.setStatus( "I found an item, but i dont have enough space in my inventory." );
        }

        return added;
    }

    //Drop the given item on the ground.
    //Returns true if the item was dropped.
    //Returns false if hte item wasn't dropped.
    dropItem( slot ) {
        if( slot < 0 || slot >= INVENTORY_SLOTS ) {
            throw new Error( "Invalid inventory slot." );
        }

        const inv = this._inventory;
        const itemStack = inv[slot];

        //No item in this slot.
        if( itemStack === null )
            return false;

        //Clear slot.
        this.setItem( slot, null );

        //Create ItemStackEntity and spawn it.
        const ise = new ItemStackEntity();
        ise.itemStack = itemStack;
        ise.setPos( this._x, this._y );
        ise.spawn();

        return true;
    }

    //Set equipment on the given slot to the given item stack.
    //Pass null for itemStack to clear the slot.
    setEquipmentSlot( slot, itemStack ) {
        if( slot < 0 || slot >= EQUIPMENT_SLOTS ) {
            throw new Error( "Invalid equipment slot." );
        }

        //Set item
        this._equipmentSlots[ slot ] = itemStack;

        //Update appearance
        this.needsUpdate( EUF_TEXTURE );

        //Run hook
        const hook = this.onEquipmentSlotChanged;
        if( hook !== null ) {
            try {
                hook( slot, itemStack );
            } catch( e ) {
                console.error( "Error calling equipment slot change hook:", e );
            }
        }
    }

    //Gets the ItemStack in the given equipment slot.
    //Returns null if there is no item in this slot.
    getEquipmentSlot( slot ) {
        if( slot < 0 || slot >= EQUIPMENT_SLOTS ) {
            throw new Error( "Invalid equipment slot." );
        }
        return this._equipmentSlots[ slot ];
    }

    //Returns true if the player can equip the given itemStack.
    //Returns false otherwise.
    canEquip( itemStack ) {
        //Fail if any equipment slot required by itemStack has an item in it already:
        const slots = itemStack.item.slots;
        for( const eqSlot of slots ) {
            if( this._equipmentSlots[eqSlot] !== null ) {
                return false;
            }
        }

        //Otherwise, no problem:
        return true;
    }

    //Runs when the player wants to equip an item in their inventory.
    //All equipment slots required by the item to be equipped must be empty and will be filled by the item after it is equipped.
    //Fails if an item is currently occupying any of the equipment slots required by the item to be equipped.
    //Returns true if the ItemStack was equipped.
    //Returns false otherwise.
    equip( slot ) {
        if( slot < 0 || slot >= INVENTORY_SLOTS ) {
            throw new Error( "Invalid inventory slot." );
        }

        //Get ItemStack in inventory slot:
        const itemStack = this._inventory[ slot ];

        //Fail if there was no item in the inventory slot:
        if( itemStack === null ) {
            return false;
        }

        //Fail if we can't equip this item:
        if( !this.canEquip( itemStack ) )
            return false;

        //Clear inventory slot:
        this.setItem( slot, null );

        //Add the item to the player's equipment:
        this._addEquipment_internal( itemStack );

        return true;
    }

    //Adds the given itemStack to the player's equipment.
    //Used when the game is loaded.
    //All equipment slots required by the item to be equipped must be empty and will be filled by the item after it is equipped.
    //Fails if an item is currently occupying any of the equipment slots required by the item to be equipped.
    //Returns true if the ItemStack was equipped.
    //Returns false otherwise.
    addEquipment( itemStack ) {
        //Fail if we can't equip this item:
        if( !this.canEquip( itemStack ) )
            return false;

        //Add the item to the player's equipment:
        this._addEquipment_internal( itemStack );

        return true;
    }

    //Internal function that performs the actual change to the player's equipment set and slots, used by both equip() and addEquipment().
    _addEquipment_internal( itemStack ) {
        const item  = itemStack.item;
        const slots = item.slots;

        //Set equipment slots to this itemStack:
        for( const eqSlot of slots ) {
            this.setEquipmentSlot( eqSlot, itemStack );
        }

        //Add the itemStack to the player's equipment set:
        this._equipment.add( itemStack );

        //Update equipment stat bonus totals:
        this.attBonus += item.att;
        this.defBonus += item.def;
    }

    //Runs when the player wants to unequip an item and put it back in their inventory.
    //Unequip the ItemStack in the given slot and put it back in the player's inventory.
    //Returns true if the ItemStack was unequipped.
    //Returns false otherwise.
    unequip( slot ) {
        if( slot < 0 || slot >= EQUIPMENT_SLOTS ) {
            throw new Error( "Invalid equipment slot." );
        }

        //Get ItemStack in equipment slot. If this is null it means nothing was in the slot.
        const itemStack = this._equipmentSlots[ slot ];
        if( itemStack === null ) {
            return false;
        }

        //Verify ItemStack is actually present in the equipment set:
        if( !this._equipment.has( itemStack ) ) {
            return false;
        }

        //Try to add item to inventory, may fail if inventory is full:
        const success = this.addItem( itemStack );
        if( !success ) {
            return false;
        }

        //Remove the item from the player's equipment:
        this._removeEquipment_internal( itemStack );
        
        return true;
    }

    //Removes the given itemStack from the player's equipment.
    //Returns true if the ItemStack was unequipped.
    //Returns false otherwise.
    removeEquipment( itemStack ) {
        //Verify ItemStack is actually present in the equipment set:
        if( !this._equipment.has( itemStack ) ) {
            return false;
        }

        //Remove the item from the player's equipment:
        this._removeEquipment_internal( itemStack );

        return true;
    }

    //Internal function that performs the actual change to the player's equipment set and slots, used by both unequip() and removeEquipment().
    _removeEquipment_internal( itemStack ) {
        const item = itemStack.item;

        //Clear equipment slots
        const slots = item.slots;
        for( const eqSlot of slots ) {
            this.setEquipmentSlot( eqSlot, null );
        }
        
        //Remove from equipment set
        this._equipment.delete( itemStack );

        //Update stats
        this.attBonus -= item.att;
        this.defBonus -= item.def;
    }

    //Set whether or not the player wants to move in a given direction:
    setMovementInput( direction, state ) {
        const mi = this._movementInputs;
        const alreadyHaveMovementInputs = ( mi[0] || mi[1] || mi[2] || mi[3] );
        mi[ direction ] = state;
        if( state === true ) {
            this._preferYAxisMovement = Boolean( direction === 1 || direction === 3 );
        }

        //If we're already moving, buffer up to one movement.
        //This is useful in the case that the user taps a movement key while the character is moving, since the movement key might not still be down by the time they finish moving.
        if( this._moving ) {
            //If we didn't want to start moving in a direction, we can stop now.
            //Additionally, if we currently have any movement inputs, don't buffer anything:
            if( !state || alreadyHaveMovementInputs ) {
                return;
            }
            const bm = this._bufferedMove;

            //If a move to the direction opposite of the one we wanted to move was buffered, it cancels out the buffered move:
            if(
                bm === 0 && direction === 2 ||
                bm === 1 && direction === 3 ||
                bm === 2 && direction === 0 ||
                bm === 3 && direction === 1
            ) {
                this._bufferedMove = null;
            //Otherwise, if no move was buffered or we want to go a different direction, buffer a move to the direction we want to go:
            } else {
                this._bufferedMove = direction;
            }
        //Start automatic movement if we were not already moving:
        } else {
            this.automove();
        }
    }

    //Teleport the player to this location.
    moveTo( x, y ) {
        this.x      = x;
        this.y      = y;
        this._lastX = x;
        this._lastY = y;
    }

    //Automatic movement coroutine.
    async automove() {
        const inputs = this._movementInputs;
        let moveSuccess = true;
        this._autoMoving = true;
        while( moveSuccess ) {
            //Player wants to move in one direction on the x axis?
            const x = inputs[0] ^ inputs[2];

            //Player wants to move in one direction on the y axis?
            const y = inputs[1] ^ inputs[3];

            //Explicit movement takes precedence over buffered movement
            if( x || y ) {
                this._bufferedMove = null;
            }

            //Player wants to move in two directions, one on the x axis and one on the y axis, but we can't move in both directions at the same time. Pick one.
            if( x && y ) {
                //If the most recent movement input was on the Y axis, move on the Y axis:
                if( this._preferYAxisMovement ) {
                    if( inputs[1] ) {
                        moveSuccess = await this.moveUp();
                    } else {
                        moveSuccess = await this.moveDown();
                    }
                //Otherwise, move on the X axis:
                } else {
                    if( inputs[0] ) {
                        moveSuccess = await this.moveRight();
                    } else {
                        moveSuccess = await this.moveLeft();
                    }
                }
            //Player wants to move in one direction on the x axis:
            } else if( x ) {
                if( inputs[0] ) {
                    moveSuccess = await this.moveRight();
                } else {
                    moveSuccess = await this.moveLeft();
                }
            //Player wants to move in one direction on the y axis:
            } else if( y ) {
                if( inputs[1] ) {
                    moveSuccess = await this.moveUp();
                } else {
                    moveSuccess = await this.moveDown();
                }
            //Player has no movement inputs, or has movement inputs in opposite directions on one or both axis (e.g. left and right at the same time):
            } else {
                const bm = this._bufferedMove;
                if( bm === null ) {
                    break;
                } else {
                    //Clear the buffered move.
                    this._bufferedMove = null;

                    //Perform the buffered move.
                    switch( bm ) {
                    case 0:
                        moveSuccess = await this.moveRight();
                        break;
                    case 1:
                        moveSuccess = await this.moveUp();
                        break;
                    case 2:
                        moveSuccess = await this.moveLeft();
                        break;
                    case 3:
                        moveSuccess = await this.moveDown();
                        break;
                    }
                }
            }
        }
        this._autoMoving = false;
    }

    //Move right one tile
    async moveRight() {
        if( !this.canMove || this.x === MAP_WIDTH )
            return false;

        this._lastX = this._x;
        this._lastY = this._y;
        this._moving = true;
        this._movingLock.lock();

        //Default delay = 100ms
        const delay = 30 / this._moveSpeed / 6;

        await sleep( delay );
        this.facing   = 0;
        this.anim     = 1;
        this.xOffset += 5;
        await sleep( delay );
        this.anim     = 0;
        this.xOffset += 5;
        await sleep( delay );
        this.anim     = 2;
        this.xOffset += 5;
        await sleep( delay );
        this.anim     = 0;
        this.xOffset += 5;
        await sleep( delay );
        this.anim     = 1;
        this.xOffset += 5;
        await sleep( delay );
        this.anim     = 0;
        this.xOffset  = 0;
        this.x       += 1;
        this._moving = false;
        this._movingLock.unlock();

        this.moved();
        return true;
    }

    //Move up one tile
    async moveUp() {
        if( !this.canMove || this.y === 1 )
            return false;

        this._lastX = this._x;
        this._lastY = this._y;
        this._moving = true;
        this._movingLock.lock();

        //Default delay = 100
        const delay = 30 / this._moveSpeed / 6;

        await sleep( delay );
        this.facing   = 1;
        this.anim     = 1;
        this.yOffset -= 5;
        await sleep( delay );
        this.anim     = 0;
        this.yOffset -= 5;
        await sleep( delay );
        this.anim     = 2;
        this.yOffset -= 5;
        await sleep( delay );
        this.anim     = 0;
        this.yOffset -= 5;
        await sleep( delay );
        this.anim     = 1;
        this.yOffset -= 5;
        await sleep( delay );
        this.anim     = 0;
        this.yOffset  = 0;
        this.y       -= 1;
        this._moving  = false;
        this._movingLock.unlock();
        
        this.moved();
        return true;
    }

    //Move left one tile
    async moveLeft() {
        if( !this.canMove || this.x === 1 )
            return false;

        this._lastX = this._x;
        this._lastY = this._y;
        this._moving = true;
        this._movingLock.lock();

        //Default delay = 100
        const delay = 30 / this._moveSpeed / 6;

        await sleep( delay );
        this.facing   = 2;
        this.anim     = 1;
        this.xOffset -= 5;
        await sleep( delay );
        this.anim     = 0;
        this.xOffset -= 5;
        await sleep( delay );
        this.anim     = 2;
        this.xOffset -= 5;
        await sleep( delay );
        this.anim     = 0;
        this.xOffset -= 5;
        await sleep( delay );
        this.anim     = 1;
        this.xOffset -= 5;
        await sleep( delay );
        this.anim     = 0;
        this.xOffset  = 0;
        this.x       -= 1;
        this._moving = false;
        this._movingLock.unlock();
        
        this.moved();
        return true;
    }

    //Move down one tile
    async moveDown() {
        if( !this.canMove || this.y === MAP_HEIGHT )
            return false;

        this._lastX = this._x;
        this._lastY = this._y;
        this._moving = true;
        this._movingLock.lock();

        //Default delay = 100
        const delay = 30 / this._moveSpeed / 6;

        await sleep( delay );
        this.facing        = 3;
        this.anim          = 1;
        this.helmetOffset  = 1;
        this.yOffset      += 5;
        await sleep( delay );
        this.anim          = 0;
        this.helmetOffset  = 0;
        this.yOffset      += 5;
        await sleep( delay );
        this.anim          = 2;
        this.helmetOffset  = -1;
        this.yOffset      += 5;
        await sleep( delay );
        this.anim          = 0;
        this.helmetOffset  = 0;
        this.yOffset      += 5;
        await sleep( delay );
        this.anim          = 1;
        this.helmetOffset  = 1;
        this.yOffset      += 5;
        await sleep( delay );
        this.anim          = 0;
        this.helmetOffset  = 0;
        this.yOffset       = 0;
        this.y            += 1;
        this._moving = false;
        this._movingLock.unlock();
        
        this.moved();
        return true;
    }

    //Called after the player has moved to a new tile.
    moved() {
        const hook = this.onMove;
        if( hook ) {
            try {
                hook();
            } catch( e ) {
                console.error( "Error calling player on move hook.", e );
            }
        }
    }

    //Returns a movement lock for the player.
    //A movement lock can be locked to temporarily prevent the player from moving.
    getMoveLock() {
        return new MoveLock();
    }

    //Get whether or not the player can currently move.
    //Returns true if there are no locked movelocks, false otherwise.
    get canMove() {
        return this._moveLocks === 0;
    }

    //Called after the last move lock on the player has been released.
    canMoveNow() {
        //If we're not auto-moving and have at least one movement input, start auto-moving:
        //NOTE:
        //    queueMicrotask() here to allow Player#retreat() to call Player#moveRight() before Player#automove().
        const mi = this._movementInputs;
        if( !this._autoMoving && ( mi[0] || mi[1] || mi[2] || mi[3] ) ) {
            queueMicrotask( this.automove.bind( this ) );
        }
    }

    //Resolve a collision by moving the player back to the last known good spot
    resolveCollision() {
        this.x = this._lastX;
        this.y = this._lastY;
    }

    makeAttack() {
        //Initiating combat isn't allowed while the player is unable to move (e.g. is moving, is in combat)
        if( !this.canMove )
            return;


        //Try to shoot arrows if bow is equipped
        //NOTE:
        //    This should probably be considered a BUG, but shooting an arrow doesn't stop you from making a melee attack against all nearby enemies in the same action.
        //    I think it would be better if the player would just not make melee attacks if you have the bow equipped.
        const weapon = this.getEquipmentSlot( EQ_WEAPON );
        if( weapon !== null && weapon.item.id === 30 ) {
            this.shootArrow();
        }

        this.attackNearby();
    }

    attackNearby() {
        for( const entity of game.entities ) {
            if( entity instanceof Enemy && player.isCardinallyAdjacent( entity ) ) {
                //NOTE:
                //    I'd probably consider this a BUG nowadays, especially since RSC didn't work this way, but in the original game there's no limit to number of enemies that can be attacked
                //    at once. You can be in combat with all of them simultaneously!
                combat.add( entity, true );
            }
        }
    }

    shootArrow() {
        const facing = this._facing;
        const x = this.x;
        const y = this.y;

        //While the player is standing on a map edge, don't allow arrows to be shot if they would immediately cross said a map edge
        if(
            x === 1          && facing === 2 ||
            x === MAP_WIDTH  && facing === 0 ||
            y === 1          && facing === 1 ||
            y === MAP_HEIGHT && facing === 3
        ) {
            return;
        }

        if( this._arrows > 0 ) {

            //Subtract arrows
            this.addArrows( -1 );

            //Create arrow projectile entity, spawn it and set it in motion.
            //NOTE:
            //    BUG here from the original game here. We don't check if the arrow would collide at its spawn point before spawning it.
            const arrow = new ArrowProjectile();
            switch( facing ) {
            case 0:
                arrow.setPos( x + 1, y     );
                break;
            case 1:
                arrow.setPos( x,     y - 1 );
                break;
            case 2:
                arrow.setPos( x - 1, y     );
                break;
            case 3:
                arrow.setPos( x,     y + 1 );
                break;
            default:
                throw new Error( "Invalid facing direction." );
                break;
            }
            arrow.facing = facing;
            arrow.spawn();
            arrow.automove();
        } else {
            ui.setStatus( "You're out of arrows!" );
        }
    }

    //Player makes an attack against the given enemy.
    //Returns true if the enemy was killed by this attack, returns false otherwise.
    attack( enemy ) {
        //NOTE:
        //    The amount of additional random damage dealt added to the total damage for each attack is fixed with respect to attack power.
        //    Doesn't really scale as levels increase. A better implementation might have been to multiply the total damage by a randomized factor floating around 1 instead of doing this.
        //NOTE:
        //    BUG with the random damage here. I think I originally meant it to be 0-3 additional damage, but it's 0-2 instead, since Math.random() will never return 1.
        //    The code is also contradicting "htp.html" which says it should be 0-5 additional damage.
        const randomDamage = Math.floor( 3 * Math.random() );
        const damage = Math.max( 1, this.attTotal + randomDamage - enemy.def );
        enemy.hp -= damage;
        if( enemy.hp === 0 ) {
            ui.setStatus( "You attack the enemy and it dies." );
            enemy.dropItems( false );
            enemy.die();
            this.addXP( enemy.enemyType.exp );
            return true;
        } else {
            ui.setStatus( `You attack the enemy and he suffers ${damage} damage!` );
            return false;
        }
    }

    //Run away if in combat.
    retreat() {
        if( !combat.inCombat )
            return;

        combat.retreat();
        this.moveRight();
        ui.setStatus( "You ran away." );
    }

    //Called to update the x, y, zIndex and/or texture of the entity's elements.
    update( flags ) {
        if( ( flags & EUF_X ) !== 0 ) {
            for( const elem of this._elements ) {
                this.updateElementX( elem );
            }
        }

        if( ( flags & EUF_Y ) !== 0 ) {
            for( const elem of this._elements ) {
                this.updateElementY( elem );
            }
        }

        if( ( flags & EUF_ZINDEX ) !== 0 ) {
            for( const elem of this._elements ) {
                this.updateElementZIndex( elem );
            }
        }

        if( ( flags & EUF_TEXTURE ) !== 0 ) {
            this.updateAppearance();
        }
    }

    //Updates the y position of one of the player's elements.
    updateElementY( elem ) {
        elem.style.top  = ( elem !== this._helmet ? `${this.py}px` : `${30 * this._y + this._yOffset + this._helmetOffset}px` );
    }

    //Change the images used for the character and their equipment.
    //Called when the texture atlas is updated, or after the player's skin, facing direction, animation frame or equipment changes (but not immediately).
    updateAppearance() {
        const eq     = this._equipmentSlots;
        const facing = this._facing;
        const anim   = this._anim;
        const weapon = eq[ EQ_WEAPON ];
        const helmet = eq[ EQ_HELMET ];
        const gloves = eq[ EQ_GLOVES ];
        const chest  = eq[ EQ_CHEST  ];
        const legs   = eq[ EQ_LEGS   ];
        const neck   = eq[ EQ_NECK   ];
        const shield = eq[ EQ_SHIELD ];
        const cape   = eq[ EQ_CAPE   ];
        let texture;

        texture = this._skin.textures[facing][anim];
        this._character.style.backgroundPosition = `-${texture.x}px -${texture.y}px`;
        texture = ( weapon !== null                      ) ? weapon.item.getTexture( facing, anim ) : NO_TEXTURE;
        this._weapon   .style.backgroundPosition = `-${texture.x}px -${texture.y}px`;
        texture = ( helmet !== null                      ) ? helmet.item.getTexture( facing, anim ) : NO_TEXTURE;
        this._helmet   .style.backgroundPosition = `-${texture.x}px -${texture.y}px`;
        texture = ( gloves !== null                      ) ? gloves.item.getTexture( facing, anim ) : NO_TEXTURE;
        this._gloves   .style.backgroundPosition = `-${texture.x}px -${texture.y}px`;
        texture = ( chest  !== null                      ) ? chest .item.getTexture( facing, anim ) : NO_TEXTURE;
        this._vest     .style.backgroundPosition = `-${texture.x}px -${texture.y}px`;
        texture = ( legs   !== null                      ) ? legs  .item.getTexture( facing, anim ) : NO_TEXTURE;
        this._legs     .style.backgroundPosition = `-${texture.x}px -${texture.y}px`;
        texture = ( shield !== null && shield !== weapon ) ? shield.item.getTexture( facing, anim ) : NO_TEXTURE;
        this._shield   .style.backgroundPosition = `-${texture.x}px -${texture.y}px`;
        texture = ( cape   !== null                      ) ? cape.item.getTexture(   facing, anim ) : NO_TEXTURE;
        this._cape     .style.backgroundPosition = `-${texture.x}px -${texture.y}px`;
    }

    //Called when the texture atlas is updated. Updates the player's elements to use the new atlas.
    onTexturesUpdated( atlasURL ) {
        let es;
        //Remove references to the old atlas, if any:
        if( atlasURL !== null ) {
            let texture;
            atlasURL = `url("${atlasURL}")`;

            //Shadow
            texture               = this.constructor.shadowTexture;
            es                    = this._shadow.style;
            es.backgroundImage    = atlasURL;
            es.backgroundPosition = `-${texture.x}px -${texture.y}px`;

            //Set background image of elements to new atlas
            this._character.style.backgroundImage = atlasURL;
            this._gloves   .style.backgroundImage = atlasURL;
            this._vest     .style.backgroundImage = atlasURL;
            this._legs     .style.backgroundImage = atlasURL;
            this._shield   .style.backgroundImage = atlasURL;
            this._helmet   .style.backgroundImage = atlasURL;
            this._cape     .style.backgroundImage = atlasURL;
            this._weapon   .style.backgroundImage = atlasURL;

            //Set background position of elements in updateAppearance()
            this.updateAppearance();
        //Update elements to use the new atlas:
        } else {
            //Shadow
            es = this._shadow.style;
            es.removeProperty( "background-image"    );
            es.removeProperty( "background-position" );

            //Player
            es = this._character.style;
            es.removeProperty( "background-image"    );
            es.removeProperty( "background-position" );

            //Gloves
            es = this._gloves.style;
            es.removeProperty( "background-image"    );
            es.removeProperty( "background-position" );

            //Vest
            es = this._vest.style;
            es.removeProperty( "background-image"    );
            es.removeProperty( "background-position" );

            //Leg armor
            es = this._legs.style;
            es.removeProperty( "background-image"    );
            es.removeProperty( "background-position" );

            //Shield
            es = this._shield.style;
            es.removeProperty( "background-image"    );
            es.removeProperty( "background-position" );

            //Helmet
            es = this._helmet.style;
            es.removeProperty( "background-image"    );
            es.removeProperty( "background-position" );

            //Cape
            es = this._cape.style;
            es.removeProperty( "background-image"    );
            es.removeProperty( "background-position" );

            //Weapon
            es = this._weapon.style;
            es.removeProperty( "background-image"    );
            es.removeProperty( "background-position" );
        }
    }
}

//Class defining basic information about a stat.
class Stat {
    constructor( id, name ) {
        this.id   = id;
        this.name = name;
    }
}

//Class that tracks the level and experience that a player has in a stat.
class PlayerStat {
    constructor( stat ) {
        this.stat          = stat;
        this._level        = 1;
        this.xpTracker     = new XPTracker();
        this.onLevelChange = null;
    }

    set level( level ) {
        this._level = level;

        const hook = this.onLevelChange;
        if( hook !== null ) {
            try {
                hook( level );
            } catch( e ) {
                console.error( "Error calling player stat level change hook:", e );
            }
        }
    }

    get level() {
        return this._level;
    }

    set xp( value ) {
        this.xpTracker.xp = value;
    }

    get xp() {
        return this.xpTracker.xp;
    }

    set levelUpXP( value ) {
        this.xpTracker.levelUpXP = value;
    }

    get levelUpXP() {
        return this.xpTracker.levelUpXP;
    }
}

//Class that tracks the experience gained and experience needed for the next level up in a stat.
class XPTracker {
    constructor( name ) {
        this.xp        =   0;
        this.levelUpXP = 100;
    }
}

//Prevents the player from moving while locked.
//Call player.getMoveLock() to obtain a MoveLock.
class MoveLock {
    //Constructor. The move lock is initially unlocked.
    constructor() {
        this._locked = false;
    }

    //Lock the move lock.
    lock() {
        if( this._locked ) {
            return;
        }
        this._locked = true;

        //Increase player's movelocks count:
        ++player._moveLocks;
    }

    //Unlock the move lock.
    unlock() {
        if( !this._locked ) {
            return;
        }
        this._locked = false;

        //Decrease player's movelocks count:
        --player._moveLocks;

        //If this was the final lock to be released, run player.canMoveNow() to react to this:
        if( player._moveLocks === 0 ) {
            player.canMoveNow();
        }
    }

    //Set whether or not this move lock is locked.
    set locked( locked ) {
        if( locked ) {
            this.lock();
        } else {
            this.unlock();
        }
    }

    //Get whether or not this move lock is locked.
    get locked() {
        return this._locked;
    }
}




//List of stats
export const STATS = [
    new Stat( STAT_ATTACK,   "Attack"   ),
    new Stat( STAT_DEFENSE,  "Defense"  ),
    new Stat( STAT_COOKING,  "Cooking"  ),
    new Stat( STAT_FISHING,  "Fishing"  ),
    new Stat( STAT_SMITHING, "Smithing" ),
    new Stat( STAT_MINING,   "Mining"   ),
    new Stat( STAT_CRAFTING, "Crafting" ),
    new Stat( STAT_MAGIC,    "Magic"    )
];




//Functions
export function registerPlayerSkin( skin ) {
    if( skin.id in SKIN ) {
        throw new Error( "Player skin with this ID is already registered." );
    }
    SKIN[ skin.id ] = skin;
}

export function getPlayerSkin( id ) {
    const playerSkin = SKIN[id];
    
    if( playerSkin === undefined ) {
        throw new Error( "Player skin with this ID was not found." );
    }

    return playerSkin;
}
