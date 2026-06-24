"use strict";

//Imports
import {
    resources
} from "./globals.js";

import {
    NO_TEXTURE
} from "./resource.js";

import {
    Entity,
    registerEntity,
    EUF_TEXTURE
} from "./entity.js";




//Globals
const NPCS = new Map();




//Classes
export class NPCType {
    constructor( id, name, graphics, facings, defaultFacing, collides ) {
        this.id = id;
        this.name = name;
        this.graphics = graphics;
        this.facings = facings;
        this.collides = collides;

        const textures  = [];
        for( let d = 0; d < 4; ++d ) {
            textures[d] = ( facings[d] === true ? resources.add( `graphics/npc/${graphics}/${d}.gif` ) : NO_TEXTURE );
        }
        this.textures   = textures;

        //Set valid default facing direction
        if( defaultFacing === undefined || facings[ defaultFacing ] !== true ) {
            for( let d = 0; d < 4; ++d ) {
                if( facings[d] === true ) {
                    defaultFacing = d;
                    break;
                }
            }
        }
        this.defaultFacing = defaultFacing;
    }
}

export class NPC extends Entity {
    //Initializes the NPC
    constructor( npcType ) {
        super();

        this.npcType   = npcType;
        this._facing   = npcType.defaultFacing;
        this._collides = npcType.collides;
        this._elem     = null;

        //Create DOM element
        this.createElement();
    }

    //Creates the NPC's DOM element.
    createElement() {
        //Create element
        const elem = document.createElement( "div" );
        elem.classList.add( "entity", "npc" );
        
        //Add element to list
        this.addElement( elem );

        //Set references
        this._elem = elem;

        //Set textures
        this.onTexturesUpdated( resources.atlasURL );
    }

    //Returns the entity type.
    get type() {
        return this.npcType.id;
    }

    //Sets the facing direction of the NPC.
    set facing( facing ) {
        //Don't change facing direction unless it's a valid direction for this enemy type.
        //A lot of NPCs don't have a full set of graphics unfortunately.
        if( this.npcType.facings[facing] !== true )
            return;

        this._facing = facing;
        this.needsUpdate( EUF_TEXTURE );
    }

    //Returns the facing direction of the NPC.
    get facing() {
        return this._facing;
    }

    //Initializes the NPC from JSON data.
    loadFromJSON( json ) {
        super.loadFromJSON( json );

        if( json.facing !== undefined ) {
            this.facing = json.facing;
        }

        //...
    }

    //Called asynchronously but as soon as possible if the NPC was marked as needing an update.
    update( flags ) {
        super.update( flags );

        if( ( flags & EUF_TEXTURE ) !== 0 ) {
            this.updateAppearance();
        }
    }

    //Updates the sprite the entity's DOM element is using.
    updateAppearance() {
        const texture = this.npcType.textures[ this._facing ];
        this._elem.style.backgroundPosition = `-${texture.x}px -${texture.y}px`;
    }

    //Called when the entity's textures need to be updated.
    onTexturesUpdated( atlasURL ) {
        const es = this._elem.style;
        if( atlasURL !== null ) {
            es.backgroundImage = `url("${atlasURL}")`;
            this.updateAppearance();
        } else {
            es.removeProperty( "background-image"    );
            es.removeProperty( "background-position" );
        }
    }
}




//Functions
export function registerNPCType( npcType ) {
    const id = npcType.id;
    if( NPCS.has( id ) ) {
        throw new Error( "An NPC type with this ID is already registered." );
    }
    NPCS.set( id, npcType );

    registerEntity( npcType.id, () => {
        return new NPC( npcType );
    } );
}

export function getNPCType( id ) {
    const npcType = NPCS.get( id );
    if( npcType === undefined ) {
        throw new Error( "AN NPC type with this ID was not found." );
    }
    return npcType;
}
