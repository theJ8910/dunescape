"use strict";

//Imports
import { game, player, ItemStack, getItemByID } from "../js/lsglobals.js";




//Globals
let talkedToGuide = false;




//Functions
function onPlayerMoved( x, y ) {
    const guide = game.getEntityByName( "guide" );
    if( guide === null ) {
        return;
    }

    const gx = guide.x;
    const gy = guide.y;

    if( x === gx + 1 && y === gy && !talkedToGuide ) {
        game.startDialogue( guide, "guide", 2 );
        guide.setPos( 8, 11 );
        guide.facing = 2;
        talkedToGuide = true;
    } else if( x === gx - 1 && y === gy ) {
        if( talkedToGuide ) {
            game.startDialogue( guide, "guide", 3 );
            player.receiveItem( new ItemStack( getItemByID( 6 ), 1 ) );

            const layer = game._level.getLayer( "ground" );
            layer.setTile( 7, 10, 3 );
            layer.setTile( 9, 11, 1 );
        } else {
            game.startDialogue( guide, "guide", 1 );
        }
        guide.remove();
    }
}




//Global exports
window.onPlayerMoved = onPlayerMoved;
