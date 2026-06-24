"use strict";

//Imports
import { game, player } from "../../js/lsglobals.js";




//Functions
function onLevelLoaded() {
    if( player.y === 1 ) {
        game.getEntityByName( "gate" ).locked = false;
    }
}

function onPlayerMoved( x, y ) {
    let n = game.getEntityByName( "fishing-supplies-shopkeeper" );

    if( x === n.x && y === n.y + 1 ) {
        game.startDialogue( n, "fishing-supplies-shopkeeper", 1 );
    } else {
        n = game.getEntityByName( "boatman" );
        if( x === n.x && y === n.y + 1 ) {
            game.startDialogue( n, "boatman", 1 );
        }
    }
}

function action( action ) {
    switch( action ) {
    case "fishingsupplies":
        game.openShop( "fishingsupplies" );
        break;
    case "rentboat":
        const n = game.getEntityByName( "boatman" );
        if( player.gp >= 5 ) {
            player.addGP( -5 );
            game.getEntityByName( "gate" ).open = true;
            game.startDialogue( n, "boatman", 2 );
        } else {
            game.startDialogue( n, "boatman", 3 );
        }
        break;
    }
}

function onShopWindowClosed( shopID ) {
    if( shopID === "fishingsupplies" ) {
        game.startDialogue(
            game.getEntityByName( "fishing-supplies-shopkeeper" ),
            "fishing-supplies-shopkeeper",
            4
        );
    }
}




//Global exports
globalThis.onLevelLoaded      = onLevelLoaded;
globalThis.onPlayerMoved      = onPlayerMoved;
globalThis.action             = action;
globalThis.onShopWindowClosed = onShopWindowClosed;
