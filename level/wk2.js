"use strict";

//Imports
import { game, player } from "../js/lsglobals.js";




//Functions
function onPlayerMoved( x, y ) {
    if( x === 9 && y === 10 ) {
        game.startDialogue(
            game.getEntityByName( "cook" ),
            "cook",
            1
        );
    } else if( x === 3 && y === 11 ) {
        game.startDialogue(
            game.getEntityByName( "cook" ),
            "cook",
            9
        );
        player.moveRight();
    }
}




//Global exports
window.onPlayerMoved = onPlayerMoved;
