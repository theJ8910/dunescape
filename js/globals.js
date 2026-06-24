"use strict";

//Globals
export let resources = null;
export let input     = null;
export let player    = null;
export let ui        = null;
export let game      = null;
export let combat    = null;




//Functions
export function setResources( singleton ) {
    resources = singleton;
}

export function setUI( singleton ) {
    ui = singleton;
}

export function setPlayer( singleton ) {
    player = singleton;
}

export function setInput( singleton ) {
    input = singleton;
}

export function setGame( singleton ) {
    game = singleton;
}

export function setCombat( singleton ) {
    combat = singleton;
}
