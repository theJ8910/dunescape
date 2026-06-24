"use strict";

//Imports
import {
    resources,
    ui,
    input,
    game,
    player,
    combat
} from "./globals.js";

import {
    ResourceManager
} from "./resource.js";

import {
    UI
} from "./ui.js";

import {
    Input
} from "./input.js";

import {
    Game
} from "./game.js";

import {
    createEntity
} from "./entity.js";

import {
    Player
} from "./player.js";

import {
    Combat
} from "./combat.js";

import {
    ItemStack,
    getItemByID
} from "./item.js";

import {
    registerAll
} from "./loader.js";

import {
    sleep
} from "./util.js";



//Functions

//For sharing game objects, classes, functions with level scripts.
function getLevelScriptGlobals() {
    return {
        ui:           ui,
        game:         game,
        player:       player,
        ItemStack:    ItemStack,
        createEntity: createEntity,
        getItemByID:  getItemByID,
        sleep:        sleep
    };
}

//Main function. Initializes the game.
function main() {
    //Create resource manager singleton and initialize it.
    ResourceManager.initialize();

    //Register map tiles, player resources, items, scenery and enemies.
    registerAll();

    //Create UI, Input, Game and Player singletons and initialize them.
    UI.initialize();
    Input.initialize();
    Game.initialize( ui.getGameContainer() );
    Player.initialize();
    Combat.initialize();

    //Set up hooks
    ui.onStartNewGame      = game.newGame.bind( game );
    ui.onLoadGame          = game.loadGame.bind( game );
    ui.onSaveGame          = game.saveGame.bind( game );
    resources.onStartLoad  = ui.setGraphicsLoadingVisible.bind( ui, true );
    resources.onFinishLoad = ui.setGraphicsLoadingVisible.bind( ui, false );
    resources.onTexturesUpdated = ( atlasURL ) => {
        ui.onTexturesUpdated( atlasURL );
        game.onTexturesUpdated( atlasURL );
        //NOTE: This is a bit of a HACK, the player entity isn't spawned yet so this isn't called from game.onTexturesUpdated().
        player.onTexturesUpdated( atlasURL );
    }
    game.setupHooks();

    //Load resources and build texture atlas
    resources.updateAtlas();

    //Check if save game data exists, and if so enable the load game button.
    //Otherwise, show introductory messages.
    if(
        localStorage.getItem( "Dunescape/Inventory" ) &&
        localStorage.getItem( "Dunescape/Equipment" )
    ) {
        ui.loadGameDisabled = false;
    } else {
        alert( "Welcome to Dunescape!\n Your computer tells me you are new to Dunescape. Press the New Player button,\n then select a character graphic." );
    }
}

//Enter into main function
main();

//Global exports
globalThis.resources             = resources;
globalThis.ui                    = ui;
globalThis.input                 = input;
globalThis.game                  = game;
globalThis.player                = player;
globalThis.combat                = combat;
globalThis.ItemStack             = ItemStack;
globalThis.getItemByID           = getItemByID;
globalThis.getLevelScriptGlobals = getLevelScriptGlobals;
