"use strict";

//Imports
import {
    CS_CAMPFIRE,
    CS_RANGE,

    FLUID_WATER,
    FLUID_FLOUR
} from "./constants.js";

import {
    resources,
    player,
    ui
} from "./globals.js";

import {
    NO_TEXTURE
} from "./resource.js";

import {
    Entity,
    EUF_TEXTURE
} from "./entity.js";

import {
    ItemStack,
    ItemStackEntity,
    RawFoodItem,
    EmptyContainerItem,
    getItemByID
} from "./item.js";




//Globals
const SCENERY = [];




//Classes
export class SceneryType {
    constructor( id, collides, variants ) {
        this.id       = id;
        this.collides = collides;
        const textures = [];
        if( variants === null ) {
            textures.push( resources.add( `graphics/scenery/${id}.gif` ) );
        } else {
            for( let i = 0; i < variants.length; ++i ) {
                textures.push( variants[i] === true ? resources.add( `graphics/scenery/${id}/${i}.gif` ) : null );
            }
        }
        this.textures = textures;
    }

    getTexture( variant ) {
        return this.textures[variant === null ? 0 : variant];
    }
}

export class Scenery extends Entity {
    static type = "scenery";

    constructor( sid, variant ) {
        super();

        const type = ( sid !== undefined ? getSceneryType( sid ) : null )

        //Set scenery ID and variant from given parameters or use defaults if not given.
        this._type     = type;
        this._variant  = ( variant !== undefined ? variant : null );

        //Determine if scenery collides based on type
        this._collides = ( type === null ) ? false : type.collides;

        //Create element
        this._elem = null;
        this.createElement();
    }

    createElement() {
        //Create element
        const elem = document.createElement( "div" );
        elem.classList.add( "entity", "scenery" );

        //Add element
        this.addElement( elem );

        //Set references
        this._elem = elem;

        //Set textures
        this.onTexturesUpdated( resources.atlasURL );
    }

    //Set scenery ID and update appearance and collision status.
    set sid( sid ) {
        const type = ( sid !== undefined ? getSceneryType( sid ) : null );
        this._type = type;
        this._collides = type.collides;
        this.needsUpdate( EUF_TEXTURE );
    }

    //Get scenery ID.
    get sid() {
        const type = this._type;
        return ( type !== null ? type.id : null );
    }

    //Set scenery variant and update appearance.
    //variant can be null if this type of scenery doesn't have any variants.
    set variant( variant ) {
        this._variant = variant;
        this.needsUpdate( EUF_TEXTURE );
    }

    //Get scenery variant.
    //Returns null if this type of scenery doesn't have any variants.
    get variant() {
        return this._variant;
    }

    //Update appearance if needed
    update( flags ) {
        super.update( flags );

        if( ( flags & EUF_TEXTURE ) !== 0 ) {
            this.updateAppearance();
        }
    }

    //Update appearance of scenery after scenery ID or variant changed.
    updateAppearance() {
        const type    = this._type;
        const variant = this._variant;
        const texture = ( type !== null ? type.textures[ variant === null ? 0 : variant ] : NO_TEXTURE );
        this._elem.style.backgroundPosition = `-${texture.x}px -${texture.y}px`;
    }

    //Load scenery object from JSON data
    loadFromJSON( json ) {
        super.loadFromJSON( json );
        if( json.sid !== undefined ) {
            this.sid = json.sid;
        }

        if( json.variant !== undefined ) {
            this.variant = json.variant;
        }
    }

    //Called when element textures need to be updated.
    onTexturesUpdated( atlasURL ) {
        const es = this._elem.style;
        if( atlasURL !== null ) {
            //Use the new texture atlas
            es.backgroundImage = `url("${atlasURL}")`;

            //Choose the right sprite from the atlas
            this.updateAppearance();
        } else {
            es.removeProperty( "background-image"    );
            es.removeProperty( "background-position" );
        }
    }
}

export class DoorType {
    constructor( id, srcClosed, srcOpen ) {
        this.id            = id;
        this.textureClosed = resources.add( srcClosed );
        this.textureOpen   = resources.add( srcOpen   );
    }
}

//Doors, gates, etc.
export class Door extends Entity {
    static TIP = "Hold down left mouse button to open/close";
    constructor( doorType ) {
        super();

        this._doorType  = doorType;
        this._open      = false;
        this.locked     = false;
        this._collides  = true;
        this._hoverTips = false;

        //Method bindings to register/unregister as mouseenter/mouseleave hooks if hoverTips is set
        this._mouseEnterBinding = this.onMouseEnter.bind( this );
        this._mouseLeaveBinding = this.onMouseLeave.bind( this );

        //Create element
        this._elem = null;
        this.createElement();
    }

    get type() {
        return this._doorType.id;
    }

    set open( open ) {
        this._open     = open;
        this._collides = !open;
        this.needsUpdate( EUF_TEXTURE );
    }

    get open() {
        return this._open;
    }

    set locked( locked ) {
        this._locked = locked;
    }

    get locked() {
        return this._locked;
    }

    //Set whether or not tips are displayed in the status when the user hovers over it with their mouse
    set hoverTips( hoverTips ) {
        //Register mouseenter / mouseleave events if enabling hover tips and they weren't previously enabled:
        if( hoverTips === true && this._hoverTips === false ) {
            this._elem.addEventListener( "mouseenter", this._mouseEnterBinding );
            this._elem.addEventListener( "mouseleave", this._mouseLeaveBinding );
        //Remove mouseenter / mouseleave events if disabling hover tips and they were previously enabled:
        } else if( hoverTips === false && this._hoverTips === true ) {
            this._elem.removeEventListener( "mouseenter", this._mouseEnterBinding );
            this._elem.removeEventListener( "mouseleave", this._mouseLeaveBinding );
        }
        this._hoverTips = hoverTips;
    }

    //Get whether or not tips are displayed in the status bar when the user hovers over it with their mouse
    get hoverTips() {
        return this._hoverTips;
    }

    //Create the image element for the door.
    createElement() {
        //Create element
        const elem    = document.createElement( "div" );
        elem.classList.add( "entity", "scenery" );

        this.addElement( elem );
        
        //Handle subclass-specific image creation details
        this._createElement_detail( elem );

        this._elem = elem;

        //Update textures
        this.onTexturesUpdated( resources.atlasURL );
    }

    //Subclass-specific overrides for image creation
    _createElement_detail( elem ) {
        //Register hooks
        //NOTE: Originally used mousedown for doors instead of click for some reason
        elem.addEventListener( "mousedown", () => { this.playerToggle(); } );
    }

    //Called when player wants to open or close a door
    playerToggle() {
        //Player can't open a locked door
        if( this.locked )
            return;

        const px = player.x;
        const py = player.y;
        const x  = this.x;
        const y  = this.y;

        //NOTE: left this broken like it was originally. Fixed implementation is commented out below.
        //      The player can open a door as long as they're standing on the column one tile to the left or right of the door, or on the row one tile above or below the door, which means the
        //      player can open or close doors remotely provided they're standing in one of those areas.
        if( px !== x - 1 && px !== x + 1 && py !== y - 1 && py !== y + 1 ) {
            ui.setStatus( "Not close enough" );
            return;
        }

        //Player can't open/close a door unless they're standing on a tile adjacent to the door (including diagonals)
        //if( px < x - 1 || px > x + 1 || py < y - 1 || py > y + 1 ) {
        //    ui.setStatus( "Not close enough" );
        //    return;
        //}

        //Toggle open state:
        this.open = !this.open;
    }

    //Show hover tips in status bar when the user hovers their cursor over the door if hover tips enabled
    onMouseEnter( event ) {
        ui.setStatus( this.constructor.TIP );
    }

    //Hide hover tips in status bar when the user stops hovering their cursor over the door if hover tips enabled
    onMouseLeave( event ) {
        ui.clearStatus();
    }

    update( flags ) {
        super.update( flags );

        if( ( flags & EUF_TEXTURE ) !== 0 ) {
            this.updateAppearance();
        }
    }

    updateAppearance() {
        //Choose the right sprite from the atlas
        const texture = this._doorType[ this._open ? "textureOpen" : "textureClosed" ];
        this._elem.style.backgroundPosition = `-${texture.x}px -${texture.y}px`;
    }

    onTexturesUpdated( atlasURL ) {
        const es = this._elem.style;
        if( atlasURL !== null ) {
            //Use the new texture atlas
            es.backgroundImage = `url("${atlasURL}")`;

            //Choose the right sprite from the atlas
            this.updateAppearance();
        } else {
            es.removeProperty( "background-image"    );
            es.removeProperty( "background-position" );
        }
    }

    //Load door settings from json
    loadFromJSON( json ) {
        super.loadFromJSON( json );

        if( json.open !== undefined ) {
            this.open = json.open;
        }

        if( json.locked !== undefined ) {
            this.locked = json.locked;
        }

        if( json.hoverTips !== undefined ) {
            this.hoverTips = json.hoverTips;
        }
    }
}

//Variant of a normal door used in the tutorial room that behaves slightly differently than a normal door
export class TutorialDoor extends Door {
    static TIP = "Click on me.";

    constructor( doorType ) {
        super( doorType );
        this.hoverTips = true;
    }

    _createElement_detail( elem ) {
        //Register hooks
        //NOTE: Used click for the tutorial door instead of mousedown like the other doors for whatever reason
        elem.addEventListener( "click", () => { this.playerToggle(); } );
    }
}

//Variant of a normal door used in the dungeon with some special behavior.
export class DungeonDoor extends Door {
    constructor( doorType ) {
        super( doorType );
        this.locked = true;
    }

    _createElement_detail( elem ) {
        //Register hooks
        //NOTE: Used click for the dungeon door instead of mousedown like the other doors for whatever reason
        elem.addEventListener( "click", () => { this.onClick(); } );
    }

    onClick() {
        //NOTE:
        //    This door has unique handling compared to other doors in a lot of respects.
        //    It is activated on click, only opens from below, doesn't update the status message if you are unable to open it, requires the player to be using a dungeon key, and automatically
        //    opens the door, takes control of the character to force them through the door and then closes it.
        
        //Player has to be directly below the door
        if( player.y !== this.y + 1 ) {
            return;
        }

        //Player needs to be using a dungeon key
        const slot = player.itemInUse;
        if( slot === null ) {
            return;
        }

        const itemStack = player.getItem( slot );
        if( itemStack === null || itemStack.item.id !== 236 ) {
            return;
        }

        //Open door, move through it, close door
        (async () => {
            this.open = true;
            await player.moveUp();
            await player.moveUp();
            this.open = false;
        })();
    }
}

//Invisible entity that takes the player to another level when the player is occupying the same space as it.
export class Portal extends Entity {
    constructor() {
        super();
        this.level = null;
    }

    onPlayerHere() {
        if( this.level !== null )
            game.levelTransition( this.level, player.x, player.y );
    }

    loadFromJSON( json ) {
        super.loadFromJSON( json );

        if( json.level !== null) {
            this.level = json.level;
        }
    }
}

export class Ladder extends Portal {
    static type = "ladder";

    constructor() {
        super();

        //Create element
        this._elem = null;
        this.createElement();
    }

    createElement() {
        //Create element
        const elem = document.createElement( "div" );
        elem.classList.add( "entity", "bg-scenery" );

        //Add element to list
        this.addElement( elem );

        //Set references
        this._elem = elem;

        //Set textures
        this.onTexturesUpdated( resources.atlasURL );
    }

    onTexturesUpdated( atlasURL ) {
        const es = this._elem.style;
        if( atlasURL !== null ) {
            //Use the new texture atlas
            es.backgroundImage = `url("${atlasURL}")`;

            //Choose the right sprite from the atlas
            const texture = getSceneryType( 7 ).textures[0];
            this._elem.style.backgroundPosition = `-${texture.x}px -${texture.y}px`;
        } else {
            es.removeProperty( "background-image"    );
            es.removeProperty( "background-position" );
        }
    }
}

export class InteractableScenery extends Scenery {
    static type = "interactable-scenery";

    constructor( sid, variant ) {
        super( sid, variant );

        this._elem.addEventListener( "click", this.onClick.bind( this ) );
    }

    onClick() {
        //The player needs to be using an item and be adjacent to us
        const slot = player.itemInUse;
        if( slot === null || !player.isCardinallyAdjacent( this ) ) {
            return;
        }

        //Make sure there's actually an item stack in the item slot the player is using
        const itemStack = player.getItem( slot );
        if( itemStack === null )
            return;

        this.onItemUsed( slot, itemStack );

        //NOTE: The item in use is not cleared after interacting with scenery in the original game
        //player.itemInUse = null;
    }

    //Does nothing by default
    onItemUsed( slot, itemStack ) {
    }
}

export class Tree extends InteractableScenery {
    static type = "tree";

    constructor( sid, variant ) {
        super( sid ?? 0, variant );
    }

    onItemUsed( slot, itemStack ) {
        //If the player isn't using an axe, do nothing:
        if( itemStack.item.id !== 27 ) {
            return;
        }
        
        //Remove the tree
        this.remove();

        //Spawn logs where the tree used to be
        const ise = new ItemStackEntity();
        ise.itemStack = new ItemStack( getItemByID( 60 ), 1 );
        ise.setPos( this.getPos() );
        ise.spawn();

        //Update status text
        ui.clearStatusPriority( 1 );
        ui.setStatus( "You chop down a tree and get some wood." );
    }
}

export class ExplodingTree extends InteractableScenery {
    static type = "exploding-tree";

    constructor() {
        super( 14 );
    }

    onItemUsed( slot, itemStack ) {
        //If the player isn't using an axe, or if the tree has already exploded, do nothing:
        if( this.sid !== 14 || itemStack.item.id !== 27 ) {
            return;
        }
        
        //Turn the tree into a fireball
        this.sid = 57;

        //Update status text
        ui.clearStatusPriority( 1 );
        ui.setStatus( "Woah! That thing is on fire!" );
    }
}

export class Sign extends InteractableScenery {
    constructor( sid, variant ) {
        super( sid !== undefined ? sid : 26, variant )
        this.message = null;
    }

    get type() {
        return ( this.sid === 25 ? "hanging-sign" : "sign" );
    }

    onClick() {
        const message = this.message;
        if( message !== null ) {
            ui.setStatus( message );
        }
    }

    loadFromJSON( json ) {
        super.loadFromJSON( json );
        if( json.message !== undefined ) {
            this.message = json.message;
        }
    }
}

//Crops are interactable scenery that effectively act as infinite sources of items
export class Crop extends InteractableScenery {
    static type = "crop";

    static ITEM_ID = null;
    static MSG = null;

    constructor( sid, variant ) {
        super( sid, variant );
    }

    onClick() {
        //Player has to be adjacent to us
        if( !player.isCardinallyAdjacent( this ) )
            return;

        const msg = this.getMessage();
        if( msg !== null ) {
            ui.setStatus( msg );
        }
        player.receiveItem( new ItemStack( getItemByID( this.constructor.ITEM_ID ), 1 ) );
    }

    getMessage() {
        return this.constructor.MSG;
    }
}

//Wheat gives you grain
export class Wheat extends Crop {
    static type = "wheat";

    static MSG       = "You pick the wheat and get some grain.";
    static ITEM_ID   = 57;

    constructor() {
        super( 2 );
    }
}

//On levels with old inline versions of scenery.js, there was a bug that showed a slightly incorrect message if you weren't standing to the right of the wheat when you clicked on it.
export class BuggedWheat extends Wheat {
    static type = "bugged-wheat";

    static MSG       = "You pick the grain and get some wheat.";
    static RIGHT_MSG = super.MSG;

    getMessage() {
        return player.x > this.x ? this.constructor.RIGHT_MSG : this.constructor.MSG
    }
}

//Potatoes give you potatoes, who knew?
export class Potato extends Crop {
    static type = "potato";

    static MSG       = "You pick the potatoe.";
    static ITEM_ID   = 112;

    constructor() {
        super( 3 );
    }
}

export class CraftingStation extends InteractableScenery {
    static type = "crafting-station";

    constructor( sid, variant, station ) {
        super( sid, variant );
        this.station = station;
    }
}

export class CookingStation extends CraftingStation {
    static type = "cooking-station";

    constructor( sid, variant, station ) {
        super( sid, variant, station );
    }

    //Cook food when used
    onItemUsed( slot, itemStack ) {
        //The only item interactions supported are cooking raw food items
        const item = itemStack.item;
        if( !( item instanceof RawFoodItem ) ) {
            return;
        }

        //Try to cook the food here:
        item.cook( this.station, slot );
    }
}

export class Campfire extends CookingStation {
    static type = "campfire";

    constructor() {
        super( 28, undefined, CS_CAMPFIRE );
    }
}

export class CookingRange extends CookingStation {
    static type = "range";

    constructor() {
        super( 4, undefined, CS_RANGE );
    }
}

export class FluidSource extends InteractableScenery {
    static type = "fluid-source";

    static FILL_MESSAGE = "You put some water in the container.";
    constructor( sid, variant, fluid ) {
        super( sid, variant );
        this.fluid = fluid;
    }

    onItemUsed( slot, itemStack ) {
        //The only item interactions supported are filling empty containers
        const item = itemStack.item;
        if( !( item instanceof EmptyContainerItem ) ) {
            return false;
        }

        //Try to fill:
        const filled = item.fill( this.fluid, slot );
        if( filled ) {
            ui.clearStatusPriority( 1 );
            ui.setStatus( this.constructor.FILL_MESSAGE );
        }
        return filled;
    }
}

export class Sink extends FluidSource {
    static type = "sink";

    constructor() {
        super( 16, undefined, FLUID_WATER );
    }
}

export class Fountain extends FluidSource {
    static type = "fountain";

    constructor() {
        super( 17, undefined, FLUID_WATER );
    }
}

export class Well extends FluidSource {
    static type = "well";

    static FILL_MESSAGE = "You fill the bucket with water.";
    constructor() {
        super( 18, undefined, FLUID_WATER );
    }

    onItemUsed( slot, itemStack ) {
        //Only works if the item being used is a bucket
        if( itemStack.item.id !== 159 )
            return false;
        return super.onItemUsed( slot, itemStack );
    }
}

export class WindmillChute extends FluidSource {
    static type = "chute";

    static FILL_MESSAGE = "You put the flour in the pot.";
    constructor() {
        super( 39, undefined, FLUID_FLOUR );
        this._gv = null;
    }

    set gv( gv ) {
        this._gv = gv;
        this.updateSID();
    }

    get gv() {
        return this._gv;
    }

    set hasFlour( hasFlour ) {
        //Whether or not this chute has flour is determined by its associated game global variable.
        //If the chute isn't associated with a game global variable, there's nothing that can be done here:
        if( this._gv === null )
            return;
        game.globals.set( this._gv, hasFlour );
        this.updateSID();
    }

    get hasFlour() {
        //Assume the chute is empty if no game global variable is associated with it:
        if( this._gv === null )
            return false;
        return game.globals.getOrInsert( this._gv, false );
    }

    //Called when this chute's associated game global variable is updated to update the appearance of the chute
    updateSID() {
        this.sid = this.hasFlour ? 45 : 39;
    }

    onItemUsed( slot, itemStack ) {
        //Only works if we have flour
        if( !this.hasFlour )
            return false;

        //Try to fill the item that was used on us with flour.
        //If this was successful, remove the flour from the chute.
        const filled = super.onItemUsed( slot, itemStack );
        if( filled ) {
            this.hasFlour = false;
        }

        //Return whether or not the item could be filled.
        return filled;
    }

    loadFromJSON( json ) {
        super.loadFromJSON( json );
        if( json.gv !== undefined )
            this.gv = json.gv;
    }
}

export class WindmillCradle extends InteractableScenery {
    static type = "cradle";

    constructor() {
        super( 37 );
        this.gv = null;
    }

    onItemUsed( slot, itemStack ) {
        //Only works if we have an associated game global variable and the player is trying to use grain on us.
        if( this.gv === null || itemStack.item.id !== 57 )
            return false;

        //Remove the item:
        player.setItem( slot, null );

        //Set associated global variable to indicate that flour is available in the corresponding chute
        game.globals.set( this.gv, true );

        //Update status
        ui.clearStatusPriority( 1 );
        ui.setStatus( "The wheat slides down into the chute." );
        return true;
    }

    loadFromJSON( json ) {
        super.loadFromJSON( json );
        if( json.gv !== undefined )
            this.gv = json.gv;
    }
}

export class DarkGlow extends Entity {
    static type = "dark-glow";

    constructor() {
        super();

        //Initially has 20% opacity and opacity is increasing
        this.opacity = 20;
        this.opacitySign = 1;

        //Timer ID keeping track of interval so it can be cancelled later.
        this._interval = null;
        
        //Create element
        this._elem = null;
        this.createElement();
    }

    createElement() {
        //Create element
        const elem = document.createElement( "img" );
        elem.src = "graphics/scenery/56.gif";
        elem.classList.add( "entity", "dark-glow" );
        elem.style.opacity = 0.40;

        //Add element
        this.addElement( elem );

        //Set references
        this._elem = elem;

        //Update element opacity now
        this.updateOpacity();
    }

    //Set interval on spawn
    onSpawn( container ) {
        super.onSpawn( container );
        this._interval = setInterval( this.pulsate.bind( this ), 50 );
    }

    //Clear interval on removal
    onRemove() {
        super.onRemove();
        clearInterval( this._interval );
    }

    //Called every 50 milliseconds to update the opacity of the glow
    pulsate() {
        let opacity = this.opacity;

        //Increase or decrease opacity by 5%
        opacity += this.opacitySign * 5;

        //Alternate sign when reaching 100% or 0% opacity
        if( opacity >= 100 ) {
            this.opacitySign = -1;
        } else if( opacity <= 0 ) {
            this.opacitySign =  1;
        }
        this.opacity = opacity;

        //Update element opacity now
        this.updateOpacity();
    }

    updateOpacity() {
        this._elem.style.opacity = this.opacity / 100;
    }
}

export class Mist extends Entity {
    static type = "mist";

    constructor() {
        super();
        
        //Initially hidden
        this._visible = false;

        //Create element
        this._elem = null;
        this.createElement();
    }

    //Set whether or not the mist is visible
    set visible( visible ) {
        this._visible = visible;
        this.updateVisibility();
    }

    //Get whether or not the mist is visible
    get visible() {
        return this._visible;
    }

    createElement() {
        //Create element
        const elem = document.createElement( "img" );
        elem.src = "graphics/mist.gif";
        elem.classList.add( "overlay" );
        elem.style.opacity = 0.40;

        //Add element
        this.addElement( elem );

        //Set references
        this._elem = elem;

        //Update visibility now
        this.updateVisibility();
    }

    //Update visibility of <img> element when visibility property changes
    updateVisibility() {
        this._elem.style.visibility = this._visible ? "visible" : "hidden";
    }
}




//Functions
export function registerSceneryType( type ) {
    if( type.id in SCENERY ) {
        throw new Error( "Scenery type with this ID is already registered." );
    }
    SCENERY[ type.id ] = type;
}

export function getSceneryType( sid ) {
    const sceneryType = SCENERY[ sid ];

    if( sceneryType === undefined ) {
        throw new Error( "Scenery type with this ID was not found." );
    }

    return sceneryType;
}
