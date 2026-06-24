"use strict";

//Imports
import { game } from "../js/lsglobals.js";




//Functions
function onPlayerMoved( x, y ) {
    const guide = game.getEntityByName( "guide" );
    if( guide === null ) {
        return;
    }

    const gx = guide.x;
    const gy = guide.y;

    if( x === gx - 1 && y === gy ) {
        game.startDialogue( guide, "guide", 1 );
    } else if( x === gx + 1 && y === gy ) {
        game.startDialogue( guide, "guide", 5 );
        guide.remove();
    }
}

function action( action ) {
    if( action === "remove_guide" ) {
        const guide = game.getEntityByName( "guide" );
        if( guide !== null ) {
            guide.remove();
        }
    }
}




//Global exports
window.onPlayerMoved = onPlayerMoved;
window.action        = action;
