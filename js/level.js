"use strict";

//Imports
import {
    MAP_WIDTH,
    MAP_HEIGHT
} from "./constants.js";

import {
    resources,
    game
} from "./globals.js";

import {
    getTileByID
} from "./tile.js";

import {
    createEntity
} from "./entity.js";

import {
    Shop
} from "./shop.js";

import {
    DialogueGraph
} from "./dialogue.js";



//Classes

//Part of the game world.
//Consists of layers of tiles and entities.
export class Level {
    constructor() {
        this._id            = null;
        this._name          = null;
        this._nextLevel     = [ null, null, null, null ];
        this._layers        = [];
        this._layersByName  = new Map();
        this._entities      = [];
        this._elements      = [];
        this._shops         = [];
        this._shopsByID     = new Map();
        this._dialogues     = [];
        this._dialoguesByID = new Map();
        this._script        = null;
        this._roofRegions   = [];
        this._hoverCoords   = false;
    }

    //Return the layer with the given name, or null if there is no layer with this name on this level.
    getLayer( name ) {
        const layer = this._layersByName.get( name );
        return layer ?? null;
    }

    //Return the shop with the given ID, or null if there is no shop with this ID on this level.
    getShop( id ) {
        const shop = this._shopsByID.get( id );
        return shop ?? null;
    }

    //Return true if there is a colliding tile at the given coordinates, taking all tile layers into consideration.
    //If there is no tile at these coordinates, returns false.
    collides( x, y ) {
        if( x < 1 || x > MAP_WIDTH || y < 1 || y > MAP_HEIGHT )
            return false;

        let collides = false;
        let tile;
        for( const layer of this._layers ) {
            tile = layer.getTile( x, y );
            if( tile === null )
                continue;
            if( tile.collides ) {
                collides = true;
            //As a special case, non-colliding road layer tiles override collision of underlying layers
            } else if( collides && layer._name === "road" ) {
                collides = false;
            }
        }
        return collides;
    }

    //Returns true if there is a water tile at the given coordinates, taking all tile layers into consideration.
    //If there is no tile at these coordinates, returns false.
    isWater( x, y ) {
        if( x < 1 || x > MAP_WIDTH || y < 1 || y > MAP_HEIGHT )
            return false;

        let water = false;
        let tile;
        for( const layer of this._layers ) {
            tile = layer.getTile( x, y );
            if( tile === null )
                continue;
            if( tile.water ) {
                water = true;
            //As a special case, road layer tiles override water status of underlying layers
            } else if( water && layer._name === "road" ) {
                water = false;
            }
        }
        return water;
    }

    //Returns true if there is a tile on the roof layer at the given coordinates, or if the given coordinates are inside of roof region.
    //Returns false otherwise.
    isBeneathRoof( x, y ) {
        //Get the roof layer for this level, if any:
        const roofLayer = this.getLayer( "roof" );
        if( roofLayer === null ) {
            return;
        }

        //Is there a roof tile at this location?
        if( roofLayer.getTile( x, y ) !== null ) {
            return true;
        }

        //Does this location fall within the bounds of a roof region (an invisible bounding box that counts as as a roof for this purpose)?
        for( const region of this._roofRegions ) {
            if(
                x >= region.minX &&
                y >= region.minY &&
                x <  region.maxX &&
                y <  region.maxY
            ) {
                return true;
            }
        }
        return false;
    }

    //Initialize the level from JSON data.
    loadFromJSON( json ) {
        //Set level attributes
        this._id   = json.id;
        this._name = json.name;

        //Load tile layers:
        const layers = this._layers;
        const layersByName = this._layersByName;
        const jsonLayers = json.layers;
        for( let i = 0; i < jsonLayers.length; ++i ) {
            const levelLayer = new LevelLayer();
            levelLayer.loadFromJSON( jsonLayers[i], i );
            layers.push( levelLayer );
            layersByName.set( levelLayer._name, levelLayer );
        }

        //Load entities:
        const entities = this._entities;
        const jsonEntities = json.entities;
        let entity;
        for( let jsonEntity of jsonEntities ) {
            try {
                entity = createEntity( jsonEntity.id );
                entity.loadFromJSON( jsonEntity );
                entities.push( entity );
            } catch( e ) {
                console.error( `Error creating entity ${jsonEntity.id}: `, e );
            }
        }

        //Load shops:
        const jsonShops = json.shops;
        if( jsonShops !== undefined ) {
            const shops = this._shops;
            const shopsByID = this._shopsByID;
            let shop;
            for( const jsonShop of jsonShops ) {
                shop = new Shop();
                shop.loadFromJSON( jsonShop );
                shops.push( shop );
                shopsByID.set( shop.id, shop );
            }
        }

        //Load dialogue graphs:
        const jsonDialogues = json.dialogues;
        if( jsonDialogues !== undefined ) {
            const dialogues     = this._dialogues;
            const dialoguesByID = this._dialoguesByID;
            let dialogueGraph;
            for( const jsonDialogue of jsonDialogues ) {
                dialogueGraph = new DialogueGraph();
                dialogueGraph.loadFromJSON( jsonDialogue );
                dialogues.push( dialogueGraph );
                dialoguesByID.set( dialogueGraph._id, dialogueGraph );
            }
        }

        //Set roof regions:
        const jsonRoofRegions = json.roofRegions;
        if( jsonRoofRegions !== undefined ) {
            const roofRegions = this._roofRegions;
            for( const jsonRegion of jsonRoofRegions ) {
                try {
                    const region = new Region();
                    region.loadFromJSON( jsonRegion );
                    roofRegions.push( region );
                } catch( e ) {
                    console.error( "Error loading roof region: ", e );
                }
            }
        }

        this._script = json.script ?? null;

        //Set the next level the player will go to if they reach a border in this level, for each border:
        const jsonNL = json.nextLevel;
        if( jsonNL !== undefined ) {
            this._nextLevel = jsonNL;
        }

        //Load quirks:
        if( json?.quirks?.hoverCoords === true ) {
            this._hoverCoords = true;
        }

        //Create level DOM elements:
        this.createElements();
    }

    createElements() {
        const elements = this._elements;
        for( const layer of this._layers ) {
            layer.createElements();
            elements.push( layer._container );
        }
    }

    addElements() {
        const c = game._container;
        for( const element of this._elements ) {
            c.appendChild( element );
        }
    }

    spawnEntities() {
        for( const entity of this._entities ) {
            entity.spawn();
        }
    }

    removeElements() {
        for( const element of this._elements ) {
            element.remove();
        }
    }

    //Runs when the texture atlas is updated. Updates the elements that are part of this level's tile layers.
    onTexturesUpdated( atlasURL ) {
        for( const layer of this._layers ) {
            layer.onTexturesUpdated( atlasURL );
        }
    }
}

//A layer of tiles for a level.
export class LevelLayer {
    constructor() {
        this._name      = null;
        this._container = null;
        this._zIndex    = 0;
        this._tiles     = null;
        this._elements  = null;
        this._opacities = null;
        this._shown     = true;
    }

    loadFromJSON( json, index ) {
        this._name = json.name;
        this._zIndex = json.zIndex ?? 0;

        //Load tiles
        const tiles = [];
        const jsonTiles = json.tiles;
        let jsonRow, row, tileID;
        for( let y = 0; y < MAP_HEIGHT; ++y ) {
            jsonRow = jsonTiles[ y ];
            row     = [];
            for( let x = 0; x < MAP_WIDTH; ++x ) {
                tileID = jsonRow[ x ];
                row[ x ] = ( tileID !== null ? getTileByID( tileID ) : null );
            }
            tiles.push( row );
        }

        this._tiles = tiles;

        //Load opacities
        const opacities = [];
        const jsonOpacities = json.opacities;
        if( jsonOpacities !== undefined ) {
            for( let y = 0; y < MAP_HEIGHT; ++y ) {
                jsonRow = jsonOpacities[ y ];
                row     = [];
                for( let x = 0; x < MAP_WIDTH; ++x ) {
                    row[ x ] = jsonRow[ x ];
                }
                opacities.push( row );
            }
        } else {
            for( let y = 0; y < MAP_HEIGHT; ++y ) {
                row = [];
                for( let x = 0; x < MAP_WIDTH; ++x ) {
                    row[ x ] = null;
                }
                opacities.push( row );
            }
        }
        this._opacities = opacities;
    }

    createElements() {
        //Create layer container
        const container = document.createElement( "div" );
        container.classList.add( "level-layer" );
        container.style.zIndex = this._zIndex;

        //Create tiles
        const tiles = this._tiles;
        const elements = [];
        const opacities = this._opacities;
        let row, opRow, elemRow, tile, opacity, elem, es;
        for( let y = 0; y < MAP_HEIGHT; ++y ) {
            row = tiles[y];
            opRow = opacities[y];
            elemRow = [];
            for( let x = 0; x < MAP_WIDTH; ++x ) {
                tile = row[x];

                if( tile === null ) {
                    elemRow[x] = null;
                    continue;
                }

                elem = document.createElement( "div" );
                es   = elem.style;
                elem.classList.add( "tile" );
                es.left = 30 * ( x + 1 ) + "px";
                es.top  = 30 * ( y + 1 ) + "px";

                opacity = opRow[x];
                if( opacity !== null ) {
                    es.opacity = String( opacity );
                }

                elemRow[x] = elem;

                //Build DOM
                container.appendChild( elem );
            }
            elements.push( elemRow );
        }

        //Set references
        this._container = container;
        this._elements  = elements;

        //Set textures
        this.onTexturesUpdated( resources.atlasURL );
    }

    //Set the tile at the given x and y coordinates.
    setTile( x, y, tileID ) {
        if( x < 1 || x > MAP_WIDTH || y < 1 || y > MAP_HEIGHT )
            throw new Error( "Tile coordinates out of bounds." );
        
        const elements = this._elements;
        let tile, oldElem, nextElem, elemRow, elem;
        if( tileID !== null ) {
            //Update tile
            const tile = getTileByID( tileID );
            const texture = tile.texture;
            this._tiles[ y - 1 ][ x - 1 ] = tile;
            
            //Update element
            oldElem = elements[ y - 1 ][ x - 1 ];

            //Update existing tile
            if( oldElem !== null ) {
                oldElem.style.backgroundPosition = `-${texture.x}px -${texture.y}px`;
            //Create a new tile
            } else {
                //Create element
                const newElem = document.createElement( "div" );
                const es      = newElem.style;
                newElem.classList.add( "tile" );
                es.left = 30 * x + "px";
                es.top  = 30 * y + "px";

                const atlasURL = resources.atlasURL;
                if( atlasURL !== null ) {
                    es.backgroundImage    = `url("${atlasURL}")`;
                    es.backgroundPosition = `-${texture.x}px -${texture.y}px`;
                }

                //Find next DOM element
                nextElem = null;
                outer:
                for( let y2 = y - 1; y2 < MAP_HEIGHT; ++y2 ) {
                    elemRow = elements[y2];
                    for( let x2 = x; x2 < MAP_WIDTH; ++x2 ) {
                        elem = elemRow[ x2 ];
                        if( elem !== null ) {
                            nextElem = elem;
                            break outer;
                        }
                    }
                }

                //Build DOM
                this._container.insertBefore( newElem, nextElem );

                //Update DOM element array
                elements[ y - 1 ][ x - 1 ] = newElem;
            }
        } else {
            //Update tile
            this._tiles[ y - 1 ][ x - 1 ] = null;

            //Remove existing element (if any)
            oldElem = elements[ y - 1 ][ x - 1 ];
            if( oldElem !== null ) {
                oldElem.remove();
                elements[ y - 1 ][ x - 1 ] = null;
            }
        }
    }

    //Return the Tile at the given x and y coordinates.
    getTile( x, y ) {
        if( x < 1 || x > MAP_WIDTH || y < 1 || y > MAP_HEIGHT )
            return null;
        return this._tiles[ y - 1 ][ x - 1 ];
    }

    //Show this layer.
    show() {
        if( this._shown )
            return;
        this._shown = true;
        this._container.style.display = "block";
    }

    //Hide this layer.
    hide() {
        if( !this._shown )
            return;
        this._shown = false;
        this._container.style.display = "none";
    }

    //Updates the elements that display the tiles for this layer.
    onTexturesUpdated( atlasURL ) {
        const elements = this._elements;
        let elemRow, elem, es;
        if( atlasURL !== null ) {
            atlasURL = `url("${atlasURL}")`;
            const tiles = this._tiles;
            let row, tile, texture;
            for( let y = 0; y < MAP_HEIGHT; ++y ) {
                row     = tiles[y];
                elemRow = elements[y];
                for( let x = 0; x < MAP_WIDTH; ++x ) {
                    tile = row[x];
                    elem = elemRow[x];
                    if( tile === null || elem === null ) {
                        continue;
                    }
                    texture               = tile.texture;
                    es                    = elem.style;
                    es.backgroundImage    = atlasURL;
                    es.backgroundPosition = `-${texture.x}px -${texture.y}px`;
                }
            }
        } else {
            for( let y = 0; y < MAP_HEIGHT; ++y ) {
                elemRow = elements[y];
                for( let x = 0; x < MAP_WIDTH; ++x ) {
                    elem = elemRow[x];
                    if( elem === null ) {
                        continue;
                    }
                    es = elem.style;
                    es.removeProperty( "background-image"    );
                    es.removeProperty( "background-position" );
                }
            }
        }
    }
}

//Class that describes an axis-aligned bounding box that ranges from (minX, minY) (inclusive) to (maxX, maxY) (exclusive).
class Region {
    constructor( minX, minY, maxX, maxY ) {
        const al = arguments.length;
        if( al === 0 ) {
            this.minX = 0;
            this.minY = 0;
            this.maxX = 0;
            this.maxY = 0;
        } else if( al === 4 ) {
            this.minX = minX;
            this.minY = minY;
            this.maxX = maxX;
            this.maxY = maxY;
        } else {
            throw new Error( "Wrong number of arguments given; Region constructor takes 0 or 4 arguments." );
        }
    }

    loadFromJSON( json ) {
        if(
            json.minX === undefined ||
            json.minY === undefined ||
            json.maxX === undefined ||
            json.maxY === undefined
        ) {
            throw new Error( "Error loading Region from JSON: region missing a required field." );
        }

        this.minX = json.minX;
        this.minY = json.minY;
        this.maxX = json.maxX;
        this.maxY = json.maxY;
    }
}
