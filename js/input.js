"use strict";

//Imports
import {
    input,
    setInput
} from "./globals.js";




//Classes
export class Input {
    static initialize() {
        if( input !== null )
            throw new Error( "Input singleton already initialized!" );
        
        const singleton = new Input();
        singleton.registerHooks();
        setInput( singleton );
    }

    constructor() {
        this._keyDown     = new Set();
        this._keyDownBind = new Map();
        this._keyUpBind   = new Map();
    }

    //Set the given key as being pressed.
    setKeyDown( code, event ) {
        //Don't do anything if the key is already down
        const keyDown = this._keyDown;
        if( keyDown.has( code ) )
            return;

        //Set key down
        keyDown.add( code );

        //Trigger keybind
        const keyDownBind = this._keyDownBind;
        const hook = keyDownBind.get( code );
        if( hook !== undefined ) {
            event.preventDefault();
            try {
                hook( event );
            } catch( e ) {
                console.error( "Error triggering keybind:", e );
            }
        }
        
    }

    //Set the given key as being released.
    setKeyUp( code, event ) {
        //Don't do anything if the key is already up
        const keyDown = this._keyDown;
        if( !keyDown.has( code ) )
            return;

        //Set key up
        keyDown.delete( code );

        //Trigger keybind
        const keyUpBind = this._keyUpBind;
        const hook = keyUpBind.get( code );
        if( hook !== undefined ) {
            event.preventDefault();
            try {
                hook( event );
            } catch( e ) {
                console.error( "Error triggering keybind:", e );
            }
        }
    }

    //Release all pressed keys, ensuring that all keyup keybinds are called.
    setAllKeysUp() {
        const keyDown   = this._keyDown;
        const keyUpBind = this._keyUpBind;
        const wasDown   = Array.from( keyDown );

        //Set all keys up
        keyDown.clear();
        
        //Trigger keybinds
        let kbe, hook;
        const opt = {};
        for( const code of wasDown ) {
            hook = keyUpBind.get( code );
            if( hook === undefined )
                continue;
            opt.code = code;
            kbe = new KeyboardEvent( "keyup", opt );
            try {
                hook( kbe );
            } catch( e ) {
                console.error( "Error triggering keybind:", e );
            }
        }
    }

    //Return true if the given key is pressed, false otherwise.
    isKeyDown( code ) {
        return this._keyDown.has( code );
    }

    //Set the functions called when the given key(s) are pressed and released, respectively.
    bind( code, hookDown, hookUp ) {
        const keyDownBind = this._keyDownBind;
        const keyUpBind   = this._keyUpBind;
        //Bind hook to a single key
        if( typeof code === "string" ) {
            keyDownBind.set( code, hookDown );
            keyUpBind  .set( code, hookUp   );
        //Bind hook to multiple keys
        } else if( code[Symbol.iterator] !== undefined ) {
            for( const code2 of code ) {
                keyDownBind.set( code2, hookDown );
                keyUpBind  .set( code2, hookUp   );
            }
        }
    }

    //Set the function called when the given key(s) are pressed.
    bindDown( code, hook ) {
        const keyDownBind = this._keyDownBind;
        //Bind hook to a single key
        if( typeof code === "string" ) {
            keyDownBind.set( code, hook );
        //Bind hook to multiple keys
        } else if( code[Symbol.iterator] !== undefined ) {
            for( const code2 of code ) {
                keyDownBind.set( code2, hook );
            }
        }
    }

    //Set the function called when the given key(s) are released.
    bindUp( code, hook ) {
        const keyUpBind = this._keyUpBind;
        //Bind hook to a single key
        if( typeof code === "string" ) {
            keyUpBind.set( code, hook );
        //Bind hook to multiple keys
        } else if( code[Symbol.iterator] !== undefined ) {
            for( const code2 of code ) {
                keyUpBind.set( code2, hook );
            }
        }
    }

    //Clear the functions called when the given key(s) are pressed or released.
    unbind( code ) {
        const keyDownBind = this._keyDownBind;
        const keyUpBind   = this._keyUpBind;
        //Unbind a single key
        if( typeof code === "string" ) {
            keyDownBind.delete( code );
            keyUpBind.delete( code );
        //Unbind multiple keys
        } else if( code[Symbol.iterator] !== undefined ) {
            for( const code2 of code ) {
                keyDownBind.delete( code2 );
                keyUpBind  .delete( code2 );
            }
        }
    }

    //Clear the function called when the given key(s) are pressed.
    unbindDown( code ) {
        const keyDownBind = this._keyDownBind;
        //Unbind a single key
        if( typeof code === "string" ) {
            keyDownBind.delete( code );
        //Unbind multiple keys
        } else if( code[Symbol.iterator] !== undefined ) {
            for( const code2 of code ) {
                keyDownBind.delete( code2 );
            }
        }
    }

    //Clear the function called when the given key(s) are released.
    unbindUp( code ) {
        const keyUpBind = this._keyUpBind;
        //Unbind a single key
        if( typeof code === "string" ) {
            keyUpBind.delete( code );
        //Unbind multiple keys
        } else if( code[Symbol.iterator] !== undefined ) {
            for( const code2 of code ) {
                keyUpBind.delete( code2 );
            }
        }
    }

    //Clear the functions called when a key is pressed or released for all keys.
    unbindAll() {
        this._keyDownBind.clear();
        this._keyUpBind.clear();
    }

    //Clear the function called when a key is pressed for all keys.
    unbindAllDown() {
        this._keyDownBind.clear();
    }

    //Clear the function called when a key is released for all keys.
    unbindAllUp() {
        this._keyUpBind.clear();
    }

    //Register hooks that listen for various input-affecting events such as key presses, releases, tab-outs and blurs (focus-aways).
    registerHooks() {
        //Set key state to down when the key is pressed. Ignore autorepeated key presses.
        document.addEventListener( "keydown", ( event ) => {
            if( !event.repeat ) {
                this.setKeyDown( event.code, event );
            }
        } );

        //Set key state to up when the key is released.
        document.addEventListener( "keyup", ( event ) => {
            this.setKeyUp( event.code, event );
        } );

        //Clear key state when swapping tabs / minimizing the window.
        document.addEventListener( "visibilitychange", () => {
            if( document.hidden ) {
                this.setAllKeysUp();
            }
        } );

        //Clear key state when swapping away from the browser (or more precisely, when the web page loses focus).
        window.addEventListener( "blur", () => {
            this.setAllKeysUp();
        } );
    }
}
