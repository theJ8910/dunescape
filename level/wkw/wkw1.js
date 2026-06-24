"use strict";

//Imports
import { game } from "../../js/lsglobals.js";




//Functions
function onPlayerMoved( x, y ) {
    let n = game.getEntityByName( "shield-store-shopkeeper" );

    if( x === n.x && y === n.y + 1 ) {
        game.startDialogue( n, "shield-store-shopkeeper", 1 );
    } else {
        n = game.getEntityByName( "woodsman" );
        if( x === n.x && y === n.y + 1 ) {
            game.startDialogue( n, "woodsman", 1 );
        }
    }
}

function action( action ) {
    switch( action ) {
    case "shieldshop":
        game.openShop( "shieldshop" );
        break;
    case "woodsman":
        game.openShop( "woodsman" );
        break;
    }
}

function onShopWindowClosed( shopID ) {
    switch( shopID ) {
    case "shieldshop":
        game.startDialogue(
            game.getEntityByName( "shield-store-shopkeeper" ),
            "shield-store-shopkeeper",
            3
        );
        break;
    case "woodsman":
        game.startDialogue(
            game.getEntityByName( "woodsman" ),
            "woodsman",
            11
        );
        break;
    }
}




//Global exports
globalThis.onPlayerMoved      = onPlayerMoved;
globalThis.action             = action;
globalThis.onShopWindowClosed = onShopWindowClosed;
