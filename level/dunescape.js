"use strict";

//Imports
import { game } from "../js/lsglobals.js";




//Functions
function onPlayerMoved( x, y ) {
    if( x === 13 && y === 3 ) {
        game.startDialogue(
            game.getEntityByName( "ethan" ),
            "ethan",
            1
        );
    }
}




//Global exports
globalThis.onPlayerMoved = onPlayerMoved;
