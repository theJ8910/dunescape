"use strict";

//Imports
import {
    game
} from "./globals.js";




//Constants
export const EUF_X       = 1;
export const EUF_Y       = 2;
export const EUF_XY      = 3; //EUF_X | EUF_Y
export const EUF_TEXTURE = 4;
export const EUF_ZINDEX  = 8;




//Globals
const ENTITIES = new Map();




//Classes
export class Entity {
    static updated = new Set();
    static type = "entity";

    constructor() {
        this._name     = null;  //Name of the entity, or null if it doesn't have a name.
        this._flags    = 0;     //Integer containing flags indicating what needs to be updated.
        this._x        = 0;     //Tile position x-coordinate
        this._y        = 0;     //Tile position y-coordinate
        this._xOffset  = 0;     //X-axis position offset in pixels
        this._yOffset  = 0;     //Y-axis position offset in pixels
        this._zIndex   = null;  //Z index
        this._spawned  = false; //Is this entity in the game right now?
        this._collides = false; //Do players and enemies collide with this entity?
        this._elements = [];
    }

    //Sets the name of this entity
    set name( name ) {
        const oldName = this._name;
        this._name = name;

        //Update registered name if this entity is currently spawned
        if( this._spawned ) {
            game.onEntityNameChanged( this, oldName, name );
        }
    }

    //Returns the name of this entity
    get name() {
        return this._name;
    }

    //Returns the entity type
    get type() {
        return this.constructor.type;
    }

    //Set the entity's x and y position in tiles.
    //1.) setPos( x, y ) - x: Number, y: Number
    //2.) setPos( arr ) - arr: Array = [ x, y ]. x: Number, y: Number
    setPos( x, y ) {
        if( arguments.length === 1 && x instanceof Array ) {
            [ this._x, this._y ] = x
        } else {
            this._x = x;
            this._y = y;
        }
        this.needsUpdate( EUF_XY );
    }

    //Get the entity's position in tiles as an array.
    getPos() {
        return [ this._x, this._y ];
    }

    //Set the entity's x position in tiles.
    set x( x ) {
        this._x = x;
        this.needsUpdate( EUF_X );
    }

    //Get the entity's x position in tiles.
    get x() {
        return this._x;
    }

    //Set the entity's y position in tiles.
    set y( y ) {
        this._y = y;
        this.needsUpdate( EUF_Y );
    }

    //Get entity's y position in tiles.
    get y() {
        return this._y;
    }

    //Set the entity's x and y position offsets in pixels.
    //1.) setOffset( x, y ) - x: Number, y: Number
    //2.) setOffset( arr ) - arr: Array = [ x, y ]. x: Number, y: Number
    setOffset( xOffset, yOffset ) {
        if( arguments.length === 1 && xOffset instanceof Array ) {
            [ this._xOffset, this._yOffset ] = xOffset;
        } else {
            this._xOffset = xOffset;
            this._yOffset = yOffset;
        }
        this.needsUpdate( EUF_XY );
    }

    //Get the entity's offsets from its tile position as an array.
    getOffset() {
        return [ this._xOffset, this._yOffset ];
    }

    //Set the entity's x position offset in pixels.
    set xOffset( xOffset ) {
        this._xOffset = xOffset;
        this.needsUpdate( EUF_X );
    }

    //Get the entity's x position offset in pixels.
    get xOffset() {
        return this._xOffset;
    }

    //Set the entity's y position offset in pixels.
    set yOffset( yOffset ) {
        this._yOffset = yOffset;
        this.needsUpdate( EUF_Y );
    }

    //Get the entity's y position offset in pixels.
    get yOffset() {
        return this._yOffset;
    }

    //Get the entity's position in pixels as an array.
    getPixelPos() {
        return [
            30 * this._x + this._xOffset,
            30 * this._y + this._yOffset
        ]
    }

    //Get the entity's x position in pixels.
    get px() {
        return 30 * this._x + this._xOffset;
    }

    //Get the entity's y position in pixels.
    get py() {
        return 30 * this._y + this._yOffset;
    }

    set zIndex( zIndex ) {
        this._zIndex = zIndex;
        this.needsUpdate( EUF_ZINDEX );
    }

    get zIndex() {
        return this._zIndex;
    }

    //Set whether or not this entity collides with other entities.
    set collides( collides ) {
        this._collides = collides;
    }

    //Get whether or not this entity collides with other entities.
    get collides() {
        return this._collides;
    }

    //Add a document element
    addElement( elem ) {
        this.updateElementX( elem );
        this.updateElementY( elem );
        this.updateElementZIndex( elem );

        this._elements.push( elem );

        //Add the element to the document if the entity is currently spawned
        if( this._spawned ) {
            ui.game.appendChild( elem );
        }
    }

    //Remove a document element
    removeElement( elem ) {
        //Find the index of the element in our array of elements
        const elems = this._elements;
        const idx = elems.indexOf( elem );
        if( idx === -1 ) {
            throw Error( "Element not found." );
        }
        
        //Remove from elements array
        elems.splice( idx, 1 );

        //Remove the element from the document if the entity is currently spawned
        if( this._spawned ) {
            elem.remove();
        }
    }

    //Add this entity to the game
    spawn() {
        game.addEntity( this );
    }

    //Remove this entity from the game
    remove() {
        game.removeEntity( this );
    }

    //Returns true if the entity is spawned, false otherwise.
    isSpawned() {
        return this._spawned;
    }

    //Add the entity's elements to the document
    onSpawn( container ) {
        for( const elem of this._elements ) {
            container.appendChild( elem );
        }
        this._spawned = true;
    }

    //Remove the entity's elements from the document
    onRemove() {
        for( const elem of this._elements ) {
            elem.remove();
        }
        this._spawned = false;
    }

    //Returns true if the given entity is adjacent to this entity in a cardinal direction (e.g. is positioned directly above, below, to the left, or to the right of this entity, not including
    //diagonals) and not directly on top of it.
    isCardinallyAdjacent( entity ) {
        const x  = this.x;
        const y  = this.y;
        const ex = entity.x;
        const ey = entity.y;
        return (
            ey === y && (
                ex === x - 1 ||
                ex === x + 1
            ) ||
            ex === x && (
                ey === y - 1 ||
                ey === y + 1
            )
        );
    }

    //Returns true if the given entity is adjacent to this entity in a diagonal direction (e.g. is positioned one up and to the left, up and to the right, down and to the left, or down and to
    //the right) and not directly on top of it.
    isDiagonallyAdjacent( entity ) {
        const x  = this.x;
        const y  = this.y;
        const ex = entity.x;
        const ey = entity.y;
        return (
            (
                ey === y - 1 ||
                ey === y + 1
            ) && (
                ex === x - 1 ||
                ex === x + 1
            )
        );
    }

    //Returns true if the given entity is adjacent to this entity cardinally or diagonally and not directly on top of it.
    isAdjacent( entity ) {
        const x  = this.x;
        const y  = this.y;
        const ex = entity.x;
        const ey = entity.y;
        return (
            (
                ex >=  x - 1 &&
                ex <=  x + 1 &&
                ey >=  y - 1 &&
                ey <=  y + 1 &&
                (
                    ex !== x ||
                    ey !== y
                )
            )
        );
    }

    //Runs when the player is occupying the same space as this entity before collision resolution has taken place.
    //Does nothing by default.
    onPlayerHereBeforeResolution() {}

    //Runs when the player is occupying the same space as this entity after collision resolution has taken place.
    onPlayerHere() {}

    //Runs when the player moves, allowing this entity can react to it if they want.
    //Does nothing by default.
    onPlayerMoved() {}

    //Runs when the texture atlas has been updated so entities can update any elements that are using textures.
    //Does nothing by default.
    onTexturesUpdated( atlasURL ) {}

    //Initialize the entity from an object read from JSON data.
    //Subclasses should override this function and extend it as necessary.
    loadFromJSON( json ) {
        if( json.name !== undefined ) {
            this.name = json.name;
        }

        this.setPos( json.x, json.y );

        if( json.zIndex !== undefined ) {
            this.zIndex = json.zIndex;
        }
    }

    //Call this when the entity needs to be updated.
    //Flags should be a bit array (integer) consisting of EUF_* flags indicating what aspects of the entity need to be updated.
    needsUpdate( flags ) {
        this._flags |= flags;

        //Add this entity to the set of updated entities if it wasn't already in it:
        const updated = Entity.updated;
        updated.add( this );

        //Schedule Entity.updateAll() to be called ASAP if it currently isn't:
        if( updated.size === 1 ) {
            queueMicrotask( Entity.updateAll );
        }
    }

    //Called by Entity.updateAll() to update this entity.
    //You can override this in a subclass for more complex behavior.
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
    }

    //Updates the CSS left property of the given element, elem.
    updateElementX( elem ) {
        elem.style.left = `${this.px}px`;
    }

    //Updates the CSS top property of the given element, elem.
    updateElementY( elem ) {
        elem.style.top  = `${this.py}px`;
    }

    //Updates the CSS z-index property of the given element, elem.
    updateElementZIndex( elem ) {
        const zIndex = this.zIndex;
        if( zIndex === null ) {
            elem.style.removeProperty( "z-index" );
        } else {
            elem.style.zIndex = zIndex;
        }
    }

    //Called as soon as possible after any entity calls needUpdate().
    static updateAll() {
        const updated = Entity.updated;
        for( const entity of updated ) {
            try {
                entity.update( entity._flags );
            } catch( e ) {
                console.error( "Error updating entity: ", e );
            }

            //Clear entity flags
            entity._flags = 0;
        }

        //Clear set of updated entities
        updated.clear();
    }
}




//Functions

//Register a new entity type.
//id should be a string naming the entity type, and factory should be a function that when called returns a new Entity object of that type.
export function registerEntity( id, factory ) {
    if( ENTITIES.has( id ) )
        throw new Error( "An entity with this ID is already registered!" );
    ENTITIES.set( id, factory );
}

//Create a new entity.
//id should be a string naming the entity type.
export function createEntity( id ) {
    const factory = ENTITIES.get( id );
    if( factory === undefined )
        throw new Error( "An entity with this ID doesn't exist." );
    return factory();
}
