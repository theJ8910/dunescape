"use strict";

//Imports
import { ui, game, player, ItemStack, getItemByID, sleep } from "../../js/lsglobals.js";




//Globals
let deathslingerFound = false;
let gobs              = 0;




//Functions
function onPlayerMoved( x, y ) {
    if( x === 10 && y === 3 && !deathslingerFound ) {
        deathslingerFound = true;

        game.getEntityByName( "slingerchest" ).remove();
        game.getEntityByName( "mist" ).visible = true;

        (async function() {
            const lock = player.getMoveLock();
            lock.lock();
            try {
                ui.clearStatusPriority( 1 );
                ui.setStatus( "You found Deathslinger in the chest!" );
                
                await sleep( 2000 );
                
                ui.clearStatusPriority( 1 );
                ui.setStatus( "You can slice through plants easily... Why is it glowing?" );
                player.receiveItem( new ItemStack( getItemByID( 235, 1 ) ) );
            } finally {
                lock.unlock();
            }
        })();
    }
}

function onEnemyDead( enemy ) {
    switch( enemy.name ) {
    case "gob": {
            game.getEntityByName( "goblDoor" ).locked = false;
        } break;
    case "skel": {
            const fences = game._level.getLayer( "fences" );
            fences.setTile( 8, 10, null );
            fences.setTile( 8,  9,   17 );
        } break;
    case "waterrat": {
            const ground = game._level.getLayer( "ground" );
            ground.setTile( 5,  9, 2 );
            ground.setTile( 5, 10, 2 );
            ground.setTile( 5, 11, 2 );
        } break;
    case "G1":
    case "G2":
    case "G3":
    case "G4":
    case "G5":
    case "G6": {
            const fences = game._level.getLayer( "fences" );
            ++gobs;
            if( gobs === 6 ) {
                fences.setTile( 8, 6, null );
                fences.setTile( 7, 6,   14 );
            }
        } break;
    }
}




//Global exports
globalThis.onPlayerMoved = onPlayerMoved;
globalThis.onEnemyDead   = onEnemyDead;
