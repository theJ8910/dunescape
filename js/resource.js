"use strict";

//Imports
import {
    AEL_OPT_ONCE
} from "./constants.js";

import {
    resources,
    setResources
} from "./globals.js";

import {
    p2ceil
} from "./util.js";




//Globals
export let NO_TEXTURE = null;




//Classes
export class ResourceManager {
    static initialize() {
        if( resources !== null ) {
            throw new Error( "ResourceManager singleton already initialized!" );
        }

        const singleton = new ResourceManager();
        NO_TEXTURE = singleton.add( "graphics/items/0.gif" );
        setResources( singleton );
    }

    constructor() {
        //Resources
        this._resources    = [];
        this._resourcesMap = new Map();
        this._atlasURL     = null;

        //Hooks
        this.onStartLoad       = null; //Hook that runs before resources are fetched.
        this.onFinishLoad      = null; //Hook that runs after resources have been fetched.
        this.onTexturesUpdated = null; //Hook that runs after the texture atlas is updated.
    }

    //Read-only property that returns the interal atlas URL:
    get atlasURL() {
        return this._atlasURL;
    }

    //Add a texture to the resource manager.
    add( url ) {
        url = new URL( url, location.href );
        url = url.href;

        //If this resource is already in the manager just return the existing resource
        const resourcesMap = this._resourcesMap;
        let resource = resourcesMap.get( url );
        if( resource !== undefined )
            return resource;

        //Create new Resource and add it to resources list and map
        resource = new Resource( url );
        this._resources.push( resource );
        resourcesMap.set( url, resource );

        //Return the new Resource
        return resource;
    }

    //Update the texture atlas.
    async updateAtlas() {
        //Calculate required width and height of atlas in tiles based on number of resources:
        const rl = this._resources.length;
        const tileSize = Math.ceil( Math.sqrt( rl ) );

        //Calculate required width and height of atlas in pixels.
        //Round up to nearest power of two:
        const size = p2ceil( 30 * tileSize );

        //Create offscreen canvas to draw atlas with and attempt to acquire a 2D drawing context for it:
        const canvas = new OffscreenCanvas( size, size );
        const context = canvas.getContext( "2d" );
        if( context === null ) {
            throw new Error( "Failed to create 2D context for offscreen canvas." );
        }

        //Set x and y coordinates of resources:
        const resources = this._resources;
        let resource;
        let i = 0;
        outer:
        for( let y = 0; y < tileSize; ++y ) {
            for( let x = 0; x < tileSize; ++x ) {
                if( i >= rl )
                    break outer;
                resource = resources[i];
                resource.x = 30 * x;
                resource.y = 30 * y;
                ++i;
            }
        }

        //Call onStartLoad hook if one is set:
        let hook = this.onStartLoad;
        if( hook !== null ) {
            try {
                hook();
            } catch( e ) {
                console.error( "Error calling onStartLoad hook:", e );
            }
        }

        //Load all resources:
        const outcomes = await Promise.allSettled( Iterator.from( resources ).map( x => loadImage( x.src ) ) );
        
        //Clear atlas canvas (may not be necessary?):
        context.clearRect( 0, 0, size, size );

        //Draw successfully loaded images, complain about images that failed to load:
        i = 0;
        for( const outcome of outcomes ) {
            resource = resources[i];
            if( outcome.status === "fulfilled" ) {
                context.drawImage( outcome.value, resource.x, resource.y, 30, 30 );
            } else {
                console.error( `Failed to load ${resource.src}.` );
            }
            ++i;
        }

        //Render atlas to PNG and store the result in a binary blob:
        const blob = await canvas.convertToBlob();

        //Call onFinishLoad hook if one is set:
        hook = this.onFinishLoad;
        if( hook !== null ) {
            try {
                hook();
            } catch( e ) {
                console.error( "Error calling onFinishLoad hook:", e );
            }
        }
        
        //If we have an old atlas URL, revoke it to free up resources:
        this._destroyAtlas_internal();

        //Create a new object URL for the generated blob.
        //This allows the generated image to be used anywhere an image URL can be used, e.g. we can provide it as a CSS background-image property with the url() function.
        const atlasURL = URL.createObjectURL( blob );
        this._atlasURL = atlasURL;

        hook = this.onTexturesUpdated;
        if( hook !== null ) {
            try {
                hook( atlasURL );
            } catch( e ) {
                console.error( "Error calling onTexturesUpdated hook:", e );
            }
        }
    }

    //Destroy the texture atlas and update everything that was using it:
    destroyAtlas() {
        this._destroyAtlas_internal();
        this._atlasURL = null;
        const hook = this.onTexturesUpdated;
        if( hook !== null ) {
            try {
                hook( null );
            } catch( e ) {
                console.error( "Error calling onTexturesUpdated hook:", e );
            }
        }
    }

    //Internal function that destroys the texture atlas, but doesn't update the reference to the atlas or call the onTexturesUpdated hook to inform other objects dependent upon the atlas about
    //its destruction. This is the responsibility of the calling function.
    //Called by updateAtlas() and destroyAtlas().
    _destroyAtlas_internal() {
        let atlasURL = this._atlasURL;
        if( atlasURL !== null ) {
            //Revoke the atlas URL, making it inaccessible for future attempts to access it:
            URL.revokeObjectURL( atlasURL );
        }
    }
}

//Represents a texture managed by the resource manager.
//x and y are the x and y positions of this texture in the current texture atlas.
class Resource {
    constructor( src ) {
        this.src = src;
        this.x   = 0;
        this.y   = 0;
    }
}




//Functions

//Asynchronously loads the image at the given URL, src.
//Returns a Promise.
//If the image was successfully loaded, the returned promise is resolved with an HTMLImageElement containing the loaded image.
//If the image failed to load, the returned promise is rejected with an HTMLImageElement that failed to load.
function loadImage( src ) {
    return new Promise( ( resolve, reject ) => {
        const image = new Image();
        image.addEventListener( "load",  resolve.bind( null, image ), AEL_OPT_ONCE );
        image.addEventListener( "error", reject .bind( null, image ), AEL_OPT_ONCE );
        image.src = src;
    } );
}
