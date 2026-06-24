"use strict";

//Imports
import {
    CANCELED
} from "./constants.js";

import {
    ui
} from "./globals.js";

import {
    makeFakeLink
} from "./util.js";




//Classes
//Represents an ongoing dialogue.
export class Dialogue {
    constructor( graph ) {
        this._graph  = graph;
        this._cancel = null;
        this.onEnd   = null;
    }

    //Coroutine that manages the ongoing dialogue.
    async run( npc, nodeID ) {
        const graph = this._graph;
        let promise, resolve, action;
        for( let node = graph.getNode( nodeID ); node !== null; node = graph.getNode( nodeID ) ) {
            //Run a level script action if one was specified for this node:
            action = node._action;
            if( action !== null ) {
                game.runLevelScriptAction( action );
            }

            //If the current node is an end node, end the dialogue:
            if( node.isEnd ) {
                ui.setStatus( node.getStatusDOM( npc, noop ), 2 );
                break;
            //Otherwise, wait for the player's response:
            } else {
                ( { promise, resolve, reject: this._cancel } = Promise.withResolvers() );
                ui.setStatus( node.getStatusDOM( npc, resolve ), 2 );
                try {
                    ( [ , nodeID, action ] = await promise );
                } catch( e ) {
                    if( e === CANCELED ) { break;  }
                    else                 { throw e; }
                } finally {
                    this._cancel = null;
                }

                //Run a level script action if one was associated with the player's response:
                if( action !== null ) {
                    game.runLevelScriptAction( action );
                }
            }
        }

        ui.clearStatusPriority( 2 );

        //Call dialogue ended hook:
        const hook = this.onEnd;
        if( hook !== null ) {
            try {
                hook();
            } catch( e ) {
                console.error( "Error calling dialogue ended hook:", e );
            }
        }
    }

    //Cancel the current dialogue.
    end() {
        const cancel = this._cancel;
        if( cancel === null ) {
            return;
        }
        cancel( CANCELED );
    }
}

//Dialogue graph.
//Consists of dialogue nodes.
export class DialogueGraph {
    constructor() {
        this._id       = null;
        this._nodes    = new Map();
    }

    addNode( dialogueNode ) {
        const nodes = this._nodes;
        const id = dialogueNode._id;
        if( nodes.has( id ) ) {
            throw new Error( "This dialogue already has a dialogue node with this ID." );
        }
        nodes.set( id, dialogueNode );
    }

    getNode( nodeID ) {
        return this._nodes.get( nodeID ) ?? null;
    }

    loadFromJSON( json ) {
        this._id = json.id;

        const jsonNodes = json.nodes;
        if( jsonNodes !== undefined ) {
            let node;
            for( const jsonNode of jsonNodes ) {
                node = new DialogueNode();
                node.loadFromJSON( jsonNode );
                this.addNode( node );
            }
        }
    }
}

//Dialogue node.
//Conists of a message said by an NPC and responses the player can make to what they said.
export class DialogueNode {
    constructor() {
        this._id        = null;
        this._message   = null;
        this._action    = null;
        this._responses = [];
    }

    get isEnd() {
        return this._responses.length === 0;
    }

    addResponse( message, nextID, action ) {
        this._responses.push( [ message, nextID ?? null, action ?? null ] );
    }

    getStatusDOM( npc, next ) {
        const df = new DocumentFragment();

        //Add the name of NPC and the message for this node.
        df.append( `${npc.npcType.name}: ${this._message}` );

        //Add responses
        for( const response of this._responses ) {
            df.append( " ", makeFakeLink( response[0], next.bind( null, response ) ) );
        }

        return df;
    }

    loadFromJSON( json ) {
        this._id            = json.id;
        this._message       = json.message;
        this._action        = json.action ?? null;
        const jsonResponses = json.responses;
        if( jsonResponses !== undefined ) {
            for( const jsonResponse of jsonResponses ) {
                this.addResponse( jsonResponse.message, jsonResponse.nextID, jsonResponse.action );
            }
        }
    }
}




//Functions
function noop(){}
