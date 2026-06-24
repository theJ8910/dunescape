"use strict";

//Imports

import {
    combat,
    setCombat,
    player
} from "./globals.js";




//Classes
export class Combat {
    static initialize() {
        if( combat !== null )
            throw new Error( "Combat singleton already initialized!" );

        const singleton = new Combat();
        setCombat( singleton );
    }

    constructor() {
        this.enemies          = [];
        this._playerRetreated = false;
        this._cancel          = null;
        this._moveLock        = player.getMoveLock();
    }

    get inCombat() {
        return this.enemies.length !== 0;
    }

    //Coroutine that handles combat.
    async run( playerTurn ) {
        //TODO
        const enemies = this.enemies;
        const dead  = [];
        let playerRetreated, playerDead;
        this._moveLock.lock();

        while( enemies.length > 0 ) {
            playerRetreated = this._playerRetreated;

            //Player attacks all enemies they're in combat with on their turn.
            //If the player retreated, skip their turn and give the enemies a turn before ending combat.
            //This is how it worked in the original game, but I'd probably consider this a BUG now because you're allowed free movement immediately after you retreat, but enemies can still hit
            //you as if you were still in combat.
            //Though, nearby enemies getting opportunity attacks when the player leaves their range are a thing in other games like D&D, and JRPGs often have similar mechanics such as doing
            //character skill-based rolls in the background to determine if a character/the party can retreat from battle.
            if( playerTurn && !playerRetreated ) {
                for( const enemy of enemies ) {
                    //Player makes an attack against the enemy.
                    //If the enemy is killed, add it to list of dead enemies to be removed from combat at end of player's turn
                    if( player.attack( enemy ) ) {
                        dead.push( enemy );
                    }
                }

                //Remove dead enemies from combat, clear dead list.
                for( const enemy of dead ) {
                    this.remove( enemy );
                }
                dead.length = 0;
            //Enemies all attack the player on their turn
            } else {
                for( const enemy of enemies ) {
                    //If the player was killed by this attack, combat ends.
                    if( enemy.attack() ) {
                        this.end();
                        break;
                    }
                }

                //End combat now if the player retreated
                if( playerRetreated ) {
                    this.end();
                    break;
                }
            }

            //Swap turns
            playerTurn = !playerTurn;

            //Wait one second before the start of the next turn.
            //The try/catch here handles the case where combat is ended prematurely.
            try {
                await this.nextRound( 1000 );
            } catch {}
        }
    }

    //Add enemy to combat. If this is the first enemy added to combat, this marks the start of combat.
    //If combat has just started, playerTurn determines who goes first. If playerTurn is true, the player goes first. Otherwise, enemies go first.
    add( enemy, playerTurn ) {
        const enemies = this.enemies;
        //Don't add enemies that are already participating in combat.
        if( enemies.includes( enemy ) )
            return;
        enemies.push( enemy );

        //Start combat
        if( enemies.length === 1 ) {
            this.run( playerTurn );
        }
    }

    //Remove enemy from combat.
    remove( enemy ) {
        const enemies = this.enemies;
        const i = enemies.indexOf( enemy );
        if( i === -1 ) {
            return;
        }

        enemies.splice( i, 1 );

        if( enemies.length === 0 ) {
            this.end();
        }
    }

    //Called when the player ran away.
    //The player's turn is canceled, but enemies still get a turn before combat ends.
    retreat() {
        this._playerRetreated = true;
        this._moveLock.unlock();
    }

    //Remove all enemies from combat
    end() {
        this.enemies.length   = 0;
        this._playerRetreated = false;
        this._moveLock.unlock();

        //Cancel timeout
        if( this._cancel !== null ) {
            this._cancel();
        }
    }

    //Starts a timer lasting 1000 milliseconds.
    //Returns a Promise that an async function can await upon, and sets a reference to a cancellation function, "_cancel", on this Combat object.
    //The promise is fulfilled after the timer goes off, or rejected if the cancellation function is called. Currently the cancellation function is only called by Combat's end() method.
    nextRound( ms ) {
        //Make a new Promise and return it along with functions to resolve or reject it:
        let { promise, resolve, reject } = Promise.withResolvers();
        
        //Start timeout for next round
        let timeout = setTimeout( () => {
            this._cancel = null;
            resolve();
        }, ms );

        //Set function to cancel next round
        this._cancel = () => {
            clearTimeout( timeout );
            this._cancel = null;
            reject();
        };

        //Return Promise that the coroutine can await upon.
        return promise;
    }
}
