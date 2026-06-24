"use strict";

//Imports
import { game } from "../../js/lsglobals.js";




//Functions
function onPlayerMoved( x, y ) {
    let n = game.getEntityByName( "general-store-shopkeeper" );

    if( x === n.x && y === n.y + 1 ) {
        game.startDialogue( n, "general-store-shopkeeper", 1 );
    }
}

function action( action ) {
    if( action === "general" ) {
        game.openShop( "general" );
    }
}

function onShopWindowClosed( shopID ) {
    if( shopID === "general" ) {
        game.startDialogue(
            game.getEntityByName( "general-store-shopkeeper" ),
            "general-store-shopkeeper",
            4
        );
    }
}




//Global exports
globalThis.onPlayerMoved      = onPlayerMoved;
globalThis.action             = action;
globalThis.onShopWindowClosed = onShopWindowClosed;
