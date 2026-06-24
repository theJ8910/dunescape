"use strict";

//Imports
import {
    CANCELED
} from "./constants.js";

//Functions

//Returns a promise that resolves after the given number of milliseconds
export function sleep( ms ) {
    return new Promise(
        ( resolve, reject ) => {
            setTimeout( resolve, ms );
        }
    );
}

export function sleepReject( ms, value ) {
    return new Promise(
        ( resolve, reject ) => {
            setTimeout( reject.bind( null, value ), ms );
        }
    );
}

//Returns an array of two things, a Promise that resolves after the given number of milliseconds, and a function that rejects the promise when called.
export function abortableSleep( ms ) {
    const { promise, resolve, reject } = Promise.withResolvers();
    const timeoutID = setTimeout( resolve, ms );
    return [
        promise,
        function() {
            clearTimeout( timeoutID );
            reject( CANCELED );
        }
    ];
}

//Takes an array of pairs ( weight, value ) and randomly selects and returns a value from the array.
//The chance of a particular value being picked increases as its weight increases.
export function randomWeightedChoice( choices ) {
    const cl = choices.length;
    if( cl === 0 )
        return null;

    const totalWeight = choices.map(      choice                => choice[0]            )
                               .reduce( ( totalWeight, weight ) => totalWeight + weight );
    const r = totalWeight * Math.random();
    let accum = 0, choice;
    for( let i = 0; i < cl - 1; ++i ) {
        choice = choices[i];
        accum += choice[0];
        if( r < accum ) {
            return choice[1];
        }
    }
    return choices[ cl - 1 ][1];
}

//Makes a fake link (an <a> element without the "href" attribute) that appears and behaves like a real link, but without the default browser behavior (e.g changing the location when clicked,
//showing the link URL in the status bar, etc).
//text is the text displayed for the link.
//hook is the function called when the link is clicked.
export function makeFakeLink( text, hook ) {
    let a = document.createElement( "a" );

    //Instead of doing a.href = "#", just make it look like a link.
    //We're doing this here because the browser's status bar pops up when you hover over a real link which obscures the game's status text.
    a.classList.add( "fakelink" );
    a.textContent = text;
    a.tabIndex = 0;

    //Register click handler
    a.addEventListener( "click", ( event ) => {
        event.preventDefault();
        hook.call( this, event );
    } );

    //Register enter handler
    a.addEventListener( "keydown", ( event ) => {
        const code = event.code;
        if( code === "Enter" || code === "NumpadEnter" ) {
            event.preventDefault();
            hook.call( this, event );
        }
    } );

    //Return fake link
    return a;
}

//Returns the smallest power of 2 that is greater than or equal to the given number, n.
//Doesn't work with negative numbers.
export function p2ceil( n ) {
    if( n < 2 )
        return n;
    return 1 << 32 - Math.clz32( n - 1 );
}
