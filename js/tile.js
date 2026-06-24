"use strict";

//Imports
import {
    resources
} from "./globals.js";




//Globals
const TILES = [];




//Classes
export class Tile {
    constructor( id, src, collides, water ) {
        this.id       = id;
        this.texture  = resources.add( src );
        this.collides = collides;
        this.water    = water;
    }
}




//Functions
export function registerTile( tile ) {
    if( tile.id in TILES )
        throw new Error( "A tile with this ID is already registered." );
    TILES[ tile.id ] = tile;
}

export function getTileByID( id ) {
    const tile = TILES[ id ];
    if( tile === undefined )
        throw new Error( "A tile with this ID was not found." );
    return tile;
}
