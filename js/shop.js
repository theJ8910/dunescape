"use strict";

//Imports
import {
    SHOP_CATEGORIES
} from "./constants.js";

import {
    player,
    resources,
    ui
} from "./globals.js";

import {
    NO_TEXTURE
} from "./resource.js";

import {
    ItemStack,
    getItemByID
} from "./item.js";

import {
    makeFakeLink
} from "./util.js";




//Classes
export class Shop {
    constructor( id, name, categories ) {
        const al = arguments.length;
        if( al === 0 ) {
            this._id         = null;
            this._name       = null;
            this._categories = null;
            this._items      = [];
            this._shopWindow = null;
        } else if( al === 3 ) {
            //Internal ID of the shop
            this._id = id;

            //Displayed name of the shop
            this._name = name;

            //What kind of shop is this? Determines what kind of items the shop will buy from the player.
            this._categories = new Set( categories );

            //Array of pairs, where each pair consists of an ItemStack of an item the shop has for sale and the cost they're selling it for.
            this._items = [];
        } else {
            throw new Error( "Wrong number of arguments provided to Shop constructor. Shop constructor takes 1 or 3 arguments." );
        }
    }

    //Set the internal ID of the shop.
    set id( id ) {
        this._id = id;
    }

    //Get the internal ID of the shop.
    get id() {
        return this._id;
    }

    //Sets the displayed name of the shop.
    set name( name ) {
        this._name = name;
    }

    //Gets the displayed name of the shop.
    get name() {
        return this._name;
    }

    //Sets the shop's categories.
    //Constructs a new set from the given iterable, categories.
    set categories( categories ) {
        this._categories = new Set( categories );
    }

    //Gets the shop's categories.
    get categories() {
        return this._categories;
    }

    //Add an item to the shop.
    //itemStack should be an ItemStack. Determines the type of item and quantity of it the player receives when they purchase it.
    //cost is optional. If provided, this is the cost the player pays when purchasing the item.
    addItem( itemStack, cost ) {
        if( cost === undefined ) {
            cost = 2 * itemStack.amount * itemStack.item.value;
        }

        this._items.push( [ itemStack, cost ] );
    }

    //Displays a window for this shop to the player.
    openWindow() {
        //If a shop window is already open, don't create another one, just return the existing one:
        let shopWindow = this._shopWindow;
        if( shopWindow !== null ) {
            return shopWindow;
        }

        //Create a new shop window and open it:
        shopWindow = new ShopWindow( this );
        shopWindow.onClickItem = this.buyItem.bind( this );
        shopWindow.open();

        //Set reference:
        this._shopWindow = shopWindow;

        return shopWindow;
    }

    //Closes the window for this shop if it is open.
    closeWindow() {
        //If a shop window isn't open, nothing to do:
        const shopWindow = this._shopWindow;
        if( shopWindow === null ) {
            return;
        }

        //Close the shop window:
        shopWindow.close();

        //Clear reference to shop window:
        this._shopWindow = null;
    }

    //Called when the player wants to buy an item.
    //Checks the player has enough GP to purchase the item, subtracts the GP, and gives the player the item.
    buyItem( i ) {
        const [ itemStack, cost ] = this._items[i];

        //Player needs enough money to purchase this item:
        if( player.gp < cost ) {
            return;
        }
        
        //Subtract money:
        player.gp -= cost;

        //Give player item:
        //NOTE: There's a BUG here from the original game. If the player's inventory is full, the shop will take their money but the item will be lost.
        player.receiveItem( itemStack );
    }

    //Initializes a shop from JSON data.
    loadFromJSON( json ) {
        //Set interal id:
        this.id = json.id;

        //Set displayed name:
        this.name = json.name;

        //Set categories:
        let categories = [];
        let category;
        for( const jsonCategory of json.categories ) {
            category = SHOP_CATEGORIES.get( jsonCategory );
            if( category === undefined ) {
                throw new Error( "Unknown shop category." );
            }
            categories.push( category );
        }
        this.categories = categories;

        //Set items:
        let jsonItemStack, item, itemStack;
        for( const jsonItem of json.items ) {
            jsonItemStack = jsonItem.itemStack;
            item          = getItemByID( jsonItemStack.item );
            itemStack     = new ItemStack( item, jsonItemStack.amount );
            this.addItem( itemStack, jsonItem.cost );
        }
    }
}

//Shop window. Displayed when the player is viewing items at a shop.
export class ShopWindow {
    constructor( shop ) {
        //Shop being displayed
        this._shop       = shop ?? null;

        //Maximum number of items displayed in a row
        this._maxWidth   = 6;

        //Elements
        this._elem       = null;
        this._itemsTable = null;
        this._titleElem  = null;
        this._costElem   = null;
        this._itemElems  = [];
        
        //Hooks
        this.onClose     = null;
        this.onClickItem = null;

        //Create elements
        this.create();
    }

    //Create DOM elements for the shop window.
    create() {
        const shop = this._shop;

        //Container
        const elem = document.createElement( "div" );
        elem.classList.add( "shop-window" );

        //Window table
        const table = document.createElement( "table" );
        table.border      = 3;
        table.cellPadding = 0;
        table.cellSpacing = 0;

        const tbody = table.createTBody();

        //Title Bar
        let row  = tbody.insertRow();
        let cell = row.insertCell();
        cell.classList.add( "shop-window-title" );

        let titleElem = document.createElement( "span" );
        if( shop !== null ) {
            titleElem.textContent = shop.name;
        }
        cell.appendChild( titleElem );

        //Body
        row = tbody.insertRow();
        cell = row.insertCell();
        cell.classList.add( "shop-window-body" );

        //Items
        const table2 = document.createElement( "table" );
        table2.border      = 1;
        table2.cellPadding = 0;
        table2.cellSpacing = 0;

        const itemsTable = table2.createTBody();
        this._itemsTable = itemsTable;
        this.updateItems();

        cell.appendChild( table2 );
        
        //Cost / Close
        row = tbody.insertRow();
        cell = row.insertCell();
        cell.classList.add( "shop-window-bottom" );

        let span = document.createElement( "span" );
        span.textContent = "Cost: ";
        cell.appendChild( span );

        //Cost
        let elem2 = document.createElement( "div" );
        const costElem = document.createElement( "span" );
        //NOTE: BUG here from original game where no cost is displayed by default. It should probably display 0 by default.
        elem2.appendChild( costElem );
        cell.appendChild( elem2 );

        //Close
        elem2 = makeFakeLink( "OK", this.close.bind( this ) );
        cell.appendChild( elem2 );

        //Build DOM
        elem.appendChild( table );

        //Set references
        this._elem      = elem;
        this._titleElem = titleElem;
        this._costElem  = costElem;
    }

    //Update table of item elements to match the items that the window's shop is selling
    updateItems() {
        //Remove existing table elements, if any, and clear references to them:
        const itemsTable = this._itemsTable;
        const itemElems  = this._itemElems;
        itemsTable.replaceChildren();
        itemElems.length = 0;

        //If we don't currently have a shop set there's nothing further to do:
        const shop = this._shop;
        if( shop === null ) {
            return;
        }

        //Add new item elements to table, formatting them into rows and columns
        const il         = shop._items.length;
        let   columns    = Math.min( this._maxWidth, il );
        let   row, cell, elem;
        for( let i = 0; i < il; ) {
            row = itemsTable.insertRow();
            for( let c = 0; c < columns; ++c, ++i ) {
                cell = row.insertCell();
                if( i < il ) {
                    elem = document.createElement( "div" );
                    elem.classList.add( "item" );

                    elem.addEventListener( "click",      this.clickItem.bind( this, i ) );
                    elem.addEventListener( "mouseenter", this.hoverItem.bind( this, i ) );
                    cell.appendChild( elem );

                    itemElems.push( elem );
                } else {
                    cell.classList.add( "unused-slot" );
                }
            }
        }

        //Set item element textures
        this.onTexturesUpdated( resources.atlasURL );
    }

    //Sets the shop for this window.
    set shop( shop ) {
        this._shop = shop;
        
        const titleElem = this._titleElem;
        if( titleElem !== null ) {
            titleElem.textContent = ( shop !== null ? shop.name : "" );
        }

        this.updateItems();
    }

    //Set displayed cost.
    set cost( cost ) {
        const costElem = this._costElem;
        if( costElem !== null ) {
            costElem.textContent = cost;
        }
    }

    //Runs when an item in the shop is clicked.
    clickItem( i ) {
        const shop = this._shop;
        if( shop === null ) {
            return;
        }

        const hook = this.onClickItem;
        if( hook ) {
            try {
                hook( i );
            } catch( e ) {
                console.error( "Error running shop window item click hook:", e );
            }
        }
    }

    //Runs when the user hovers over an item in the shop with their cursor.
    hoverItem( i ) {
        const shop = this._shop;
        if( shop === null ) {
            return;
        }
        this.cost = shop._items[i][1];
    }

    //Open the shop window.
    open() {
        ui.getGameContainer().appendChild( this._elem );
    }

    //Close the shop window.
    close() {
        this._elem.remove();
        const hook = this.onClose;
        if( hook ) {
            try {
                hook();
            } catch( e ) {
                console.error( "Error running shop window close hook:", e );
            }
        }
    }

    //Runs when textures for the shop window's elements need to be updated.
    onTexturesUpdated( atlasURL ) {
        const itemElems = this._itemElems;
        let es;

        if( atlasURL !== null ) {
            const itemElems = this._itemElems;
            const iel       = itemElems.length;
            const shop      = this._shop;
            let texture;

            atlasURL = `url("${atlasURL}")`;

            //Items available:
            if( shop !== null ) {
                const items = shop._items;
                for( let i = 0; i < iel; ++i ) {
                    es                    = itemElems[i].style;
                    texture               = items[i][0].item.texture;
                    es.backgroundImage    = atlasURL;
                    es.backgroundPosition = `-${texture.x}px -${texture.y}px`;
                }
            //No items available - set all elements to use no texture:
            } else {
                texture = NO_TEXTURE;
                for( let i = 0; i < iel; ++i ) {
                    es                    = itemElems[i].style;
                    es.backgroundImage    = atlasURL;
                    es.backgroundPosition = `-${texture.x}px -${texture.y}px`;
                }
            }
        //No atlas set - remove texture-related CSS properties from all elements:
        } else {
            for( let i = 0; i < iel; ++i ) {
                es = itemElems[i].style;
                es.removeProperty( "background-image"    );
                es.removeProperty( "background-position" );
            }
        }
    }
}
