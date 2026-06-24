"use strict";

//Imports
import { game, player, createEntity } from "../../js/lsglobals.js";




//Functions
function onLevelLoaded() {
    if( player.x === 8 && player.y === 9 ) {
        game.getEntityByName( "armorydoor" ).locked = false;
    }
}

function onPlayerMoved( x, y ) {
    let n = game.getEntityByName( "quartermaster" );

    if( x === n.x && y === n.y + 1 ) {
        game.startDialogue( n, "quartermaster", 1 );
    }
}

function action( action ) {
    switch( action ) {
    case "quartermaster": {
            game.openShop( "quartermaster" );
        } break;
    case "guards": {
            let guard = createEntity( "guard" );
            guard.setPos( 5, 5 );
            guard.aggressive = true;
            guard.spawn();
            
            guard = createEntity( "guard" );
            guard.setPos( 11, 7 );
            guard.aggressive = true;
            guard.spawn();
        } break;
    }
}

function onShopWindowClosed( shopID ) {
    if( shopID === "quartermaster" ) {
        game.startDialogue(
            game.getEntityByName( "quartermaster" ),
            "quartermaster",
            8
        );
    }
}




//Global exports
globalThis.onLevelLoaded      = onLevelLoaded;
globalThis.onPlayerMoved      = onPlayerMoved;
globalThis.action             = action;
globalThis.onShopWindowClosed = onShopWindowClosed;
