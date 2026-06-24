"use strict";

//Imports
import {
    SKINS,
    INVENTORY_SLOTS,
    EQUIPMENT_SLOTS,
    EQ_SLOTS
} from "./constants.js";

import {
    ui,
    setUI,
    resources
} from "./globals.js";

import {
    NO_TEXTURE
} from "./resource.js";

import {
    STATS,
    getPlayerSkin
} from "./player.js";

import {
    RUNES
} from "./item.js";

import {
    makeFakeLink
} from "./util.js";




//Constants
const INVENTORY_ROWS    = 5;
const INVENTORY_COLUMNS = 6;
const EQUIPMENT_ROWS    = 2;
const STAT_ROWS         = 4;
const STAT_COLUMNS      = 2;
const RUNES_ROWS        = 5;
const RUNES_COLUMNS     = 2;




//UI icons
const HP_ICON_HIGH = "graphics/ui/life3.jpg";
const HP_ICON_MED  = "graphics/ui/life2.jpg";
const HP_ICON_LOW  = "graphics/ui/life1.jpg";
const GP_ICON      = "graphics/ui/coins.jpg";
const ARROWS_ICON  = "graphics/ui/arrows.jpg";
const NO_ITEM_ICON = "graphics/items/0.gif";




//Classes
export class UI {
    static initialize() {
        if( ui !== null )
            throw new Error( "UI singleton already initialized!" );

        const singleton = new UI();
        singleton.create();
        setUI( singleton );
    }

    constructor() {
        //UI elements
        this._leftPane              = null;
        this._rightPane             = null;
        this._sidebar               = null;
        this._gp                    = null;
        this._arrows                = null;
        this._hpIcon                = null;
        this._hp                    = null;
        this._maxHP                 = null;
        this._items                 = null;
        this._itemTextures          = null;
        this._equipment             = null;
        this._equipmentTextures     = null;
        this._stats                 = null;
        this._xp                    = null;
        this._levelUpXP             = null;
        this._eqAtt                 = null;
        this._eqDef                 = null;
        this._runes                 = null;
        this._inventoryPage         = null;
        this._statsPage             = null;
        this._magicPage             = null;
        this._graphicsLoading       = null;
        
        this._mainMenu              = null;
        this._gameContainer         = null;

        //UI state
        this.gameShown              = false;

        //Hooks
        this.onItemSlotClicked      = null;
        this.onEquipmentSlotClicked = null;
        this.onShowPlayerStatXP     = null;
    }

    create() {
        //Pane layout
        const panes = document.createElement( "div" );
        panes.id = "panes";
        panes.dir = "ltr";

        const leftPane = document.createElement( "div" );
        leftPane.id = "left-pane";
        panes.appendChild( leftPane );
        this._leftPane = leftPane;

        const rightPane = document.createElement( "div" );
        rightPane.id = "right-pane";
        panes.appendChild( rightPane );
        this._rightPane = rightPane;

        const sidebar = document.createElement( "div" );
        sidebar.id = "sidebar";
        leftPane.appendChild( sidebar );
        this._sidebar = sidebar;

        //Meters
        this.createResourceMeters();

        //Save Game
        this.createSaveGame();

        //Inventory Page
        this.createInventoryPage();

        //Stats Page
        this.createStatsPage();

        //Magic Page
        this.createMagicPage();

        //Graphics loading indicator
        this.createGraphicsLoading();

        //Main Menu Screen
        const mainMenu = new MainMenu();
        mainMenu.create( rightPane );
        this._mainMenu = mainMenu;

        //Game Container (initially hidden)
        const gameContainer = new GameContainer();
        gameContainer.create( rightPane );
        this._gameContainer = gameContainer;

        //Add to document
        document.body.appendChild( panes );
    }

    createResourceMeters() {
        const meters = document.createElement( "div" );
        meters.id = "meters";

        //GP meter
        this.createGPMeter( meters );

        meters.appendChild( document.createElement( "br" ) );
        
        //Arrows meter
        this.createArrowMeter( meters );

        meters.appendChild( document.createElement( "br" ) );

        //HP meter
        this.createHPMeter( meters );

        this._sidebar.appendChild( meters );
    }

    createGPMeter( meters ) {
        //Icon
        const gpIcon = document.createElement( "img" );
        gpIcon.src = GP_ICON;
        meters.appendChild( gpIcon );

        //Meter
        const gp = document.createElement( "span" );
        gp.classList.add( "meter" );
        gp.textContent = "0";

        meters.appendChild( gp );

        //Set references
        this._gp = gp;
    }

    createArrowMeter( meters ) {
        //Icon
        const arrowsIcon = document.createElement( "img" );
        arrowsIcon.src = ARROWS_ICON;

        meters.appendChild( arrowsIcon );

        //Meter
        const arrows = document.createElement( "span" );
        arrows.classList.add( "meter" );
        arrows.textContent = "0";
        
        meters.appendChild( arrows );

        //Set references
        this._arrows = arrows;
    }

    createHPMeter( meters ) {
        //HP Icon
        const hpIcon = document.createElement( "img" );
        hpIcon.src   = HP_ICON_HIGH;

        meters.appendChild( hpIcon );
        
        //HP
        const hp = document.createElement( "span" );
        hp.classList.add( "meter" );
        hp.textContent = "0"

        meters.appendChild( hp );

        //Separator
        meters.appendChild( document.createTextNode( " / " ) );

        //Max HP
        const maxHP = document.createElement( "span" );
        maxHP.classList.add( "meter" );
        maxHP.textContent = "0";

        meters.appendChild( maxHP );

        //Set references
        this._hpIcon = hpIcon;
        this._hp     = hp;
        this._maxHP  = maxHP;
    }

    createSaveGame() {
        const saveGameDiv = document.createElement( "div" );
        saveGameDiv.id = "save-game";

        const saveGame = makeFakeLink( "Save Game", () => {
            this._mainMenu._loadButton.disabled              = true;
            this._mainMenu._saveButton.disabled              = false;
            this._mainMenu._newPlayerButton.disabled         = true;
            this._mainMenu._characterSelect.style.visibility = "hidden";
            this.showMainMenu();
            event.preventDefault();
        } );

        saveGameDiv.appendChild( saveGame );

        this._sidebar.appendChild( saveGameDiv );

        //Set references
        this._saveGame = saveGame;
    }

    createInventoryPage() {
        const items     = [], itemTextures      = [];
        const equipment = [], equipmentTextures = [];

        const inventoryPage = document.createElement( "div" );
        inventoryPage.classList.add( "ui-page" );

        let table = document.createElement( "table" );
        table.border = 3;
        table.cellPadding = 0;
        table.cellSpacing = 0;
        
        let tableBody = table.createTBody();

        //Page Navigation
        let tableRow = tableBody.insertRow();
        tableRow.classList.add( "ui-page-title" );
        
        let tableCell = tableRow.insertCell();
        this.addNavigation( tableCell, 0 );

        //Inventory Slots Table
        tableRow = tableBody.insertRow();
        tableRow.classList.add( "ui-page-body" );
        
        tableCell = tableRow.insertCell();

        let table2 = document.createElement( "table" );
        table2.border = 1;
        table2.cellPadding = 0;
        table2.cellSpacing = 0;
        
        let tableBody2 = table2.createTBody();
        
        let slot = 0;
        let tableRow2, tableCell2, item;
        for( let r = 0; r < INVENTORY_ROWS; ++r ) {
            tableRow2 = tableBody2.insertRow();
            for( let c = 0; c < INVENTORY_COLUMNS; ++c, ++slot ) {
                tableCell2 = tableRow2.insertCell();

                item = document.createElement( "div" );
                item.classList.add( "item" );
                item.addEventListener( "click", this.clickItemSlot.bind( this, slot ) );
                items.push( item );
                itemTextures.push( NO_TEXTURE );

                tableCell2.appendChild( item );
            }
        }

        tableCell.appendChild( table2 );

        inventoryPage.appendChild( table );

        //Equipment
        table = document.createElement( "table" );
        table.border = 3;
        table.cellPadding = 0;
        table.cellSpacing = 0;
        tableBody = table.createTBody();

        tableRow = tableBody.insertRow();
        tableRow.classList.add( "ui-page-title" );
        
        tableCell = tableRow.insertCell();
        
        const span = document.createElement( "span" )
        span.textContent = "Equipped Items";
        
        tableCell.appendChild( span );

        tableRow = tableBody.insertRow();
        tableRow.classList.add( "ui-page-body" );
        
        tableCell = tableRow.insertCell();

        //Equipment Slots Table
        table2 = document.createElement( "table" );
        table2.border = 1;
        table2.cellPadding = 0;
        table2.cellSpacing = 0;

        tableBody2 = table2.createTBody();

        slot = 0;
        for( let r = 0; r < EQUIPMENT_ROWS; ++r ) {
            tableRow2 = tableBody2.insertRow();
            //NOTE: same number of columns as the inventory but different number of slots
            for( let c = 0; c < INVENTORY_COLUMNS; ++c, ++slot ) {
                tableCell2 = tableRow2.insertCell();
                if( slot < EQUIPMENT_SLOTS ) {
                    item = document.createElement( "div" );
                    item.classList.add( "item" );
                    item.title = EQ_SLOTS[ slot ];
                    item.addEventListener( "click", this.clickEquipmentSlot.bind( this, slot ) );
                    equipment.push( item );
                    equipmentTextures.push( NO_TEXTURE );

                    tableCell2.appendChild( item );
                } else {
                    tableCell2.classList.add( "unused-slot" );
                }
            }
        }

        tableCell.appendChild( table2 );

        inventoryPage.appendChild( table );

        this._sidebar.appendChild( inventoryPage );

        //Set references
        this._items             = items;
        this._itemTextures      = itemTextures;
        this._equipment         = equipment;
        this._equipmentTextures = equipmentTextures;
        this._inventoryPage     = inventoryPage;
    }

    createStatsPage() {
        const stats = [];

        const statsPage = document.createElement( "div" );
        statsPage.classList.add( "ui-page" );
        statsPage.style.display = "none";

        const table = document.createElement( "table" );
        table.border = 3;
        table.cellPadding = 0;
        table.cellSpacing = 0;
        
        const tableBody = table.createTBody();

        let tableRow = tableBody.insertRow();
        tableRow.classList.add( "ui-page-title" );
        
        let tableCell = tableRow.insertCell();
        this.addNavigation( tableCell, 1 );

        tableRow = tableBody.insertRow();
        tableRow.classList.add( "ui-page-body" );
        
        tableCell = tableRow.insertCell();

        //Stats table
        const table2 = document.createElement( "table" );
        table2.id = "stats";
        table2.border = 1;
        table2.cellPadding = 0;
        table2.cellSpacing = 0;
        
        const tableBody2 = table2.createTBody();
        
        let tableRow2, tableCell2, span, stat;
        let slot = 0;
        for( let r = 0; r < STAT_ROWS; ++r ) {
            tableRow2 = tableBody2.insertRow();
            for( let c = 0; c < STAT_COLUMNS; ++c, ++slot ) {
                tableCell2 = tableRow2.insertCell();

                if( slot < STATS.length ) {
                    span = document.createElement( "span" );
                    span.appendChild( document.createTextNode( `${STATS[slot].name}: ` ) );

                    stat = document.createElement( "span" );
                    stat.textContent = "1";
                    stats.push( stat );

                    span.appendChild( stat );
                    tableCell2.appendChild( span );

                    //Set up hooks
                    tableCell2.addEventListener( "mouseenter", this.showPlayerStatXP.bind( this, slot ) );
                }
            }
        }
        tableCell.appendChild( table2 );

        //XP meters / equipment stat bonuses
        tableRow = tableBody.insertRow();
        tableRow.classList.add( "ui-page-body-2" );
        tableCell = tableRow.insertCell();

        span = document.createElement( "span" );
        span.appendChild( document.createTextNode( "EXP: " ));
        
        //XP meter
        const xp = document.createElement( "span" );
        xp.classList.add( "xp-meter" );
        xp.textContent = "0";
        span.appendChild( xp );

        span.appendChild( document.createTextNode( " Next Level at: " ));

        //Level Up XP meter
        const levelUpXP = document.createElement( "span" );
        levelUpXP.classList.add( "xp-meter" );
        levelUpXP.textContent = "100";
        span.appendChild( levelUpXP );

        span.appendChild( document.createElement( "br" ) );

        //Equipment attack bonus
        span.appendChild( document.createTextNode( "Equipped Att: " ) );

        const eqAtt = document.createElement( "span" );
        eqAtt.classList.add( "xp-meter" );
        eqAtt.textContent = "0"; //TEMP
        span.appendChild( eqAtt );

        span.appendChild( document.createElement( "br" ) );

        //Equipment defense bonus
        span.appendChild( document.createTextNode( "Equipped Def: " ) );

        const eqDef = document.createElement( "span" );
        eqDef.classList.add( "xp-meter" );
        eqDef.textContent = "0"; //TEMP
        span.appendChild( eqDef );

        tableCell.appendChild( span );

        statsPage.append( table );

        this._sidebar.appendChild( statsPage );

        //Set up hooks
        statsPage.addEventListener( "mouseleave", ( event ) => {
            this.xp = 0;
            this.levelUpXP = 0;
        } );

        //Set references
        this._stats     = stats;
        this._xp        = xp;
        this._levelUpXP = levelUpXP;
        this._eqAtt     = eqAtt;
        this._eqDef     = eqDef;
        this._statsPage = statsPage;
    }

    createMagicPage() {
        const magicPage = document.createElement( "div" );
        magicPage.classList.add( "ui-page" );
        magicPage.style.display = "none";

        const table = document.createElement( "table" );
        table.border = 3;
        table.cellPadding = 0;
        table.cellSpacing = 0;

        const tableBody = table.createTBody();

        let tableRow = tableBody.insertRow();
        tableRow.classList.add( "ui-page-title" );
        
        let tableCell = tableRow.insertCell();
        this.addNavigation( tableCell, 2 );

        tableRow = tableBody.insertRow();
        tableRow.classList.add( "ui-page-body-2" );

        tableCell = tableRow.insertCell();

        //Runes table
        const table2 = document.createElement( "table" );
        table2.id = "magic";
        table2.border = 1;
        table2.cellPadding = 0;
        table2.cellSpacing = 0;

        const tableBody2 = table2.createTBody();
        
        let tableRow2, tableCell2, img, span;
        let slot = 0;
        const runes = [];
        for( let r = 0; r < RUNES_ROWS; ++r ) {
            tableRow2 = tableBody2.insertRow();
            for( let c = 0; c < RUNES_COLUMNS; ++c, ++slot ) {
                tableCell2 = tableRow2.insertCell();

                if( slot < RUNES.length ) {
                    img = document.createElement( "div" );
                    img.classList.add( "item", "rune" );
                    img.title = RUNES[slot].name + "s";
                    runes.push( img );
                    tableCell2.appendChild( img );

                    span = document.createElement( "span" );
                    span.textContent = ":0/0";
                    tableCell2.appendChild( span );
                }
            }
        }
        tableCell.appendChild( table2 );

        //Useless "Use Spell" text
        const div = document.createElement( "div" );
        div.id = "use-spell";
        div.textContent = "Use Spell";

        tableCell.appendChild( div );

        magicPage.appendChild( table );

        this._sidebar.appendChild( magicPage );

        //Set references
        this._runes     = runes;
        this._magicPage = magicPage;
    }

    createGraphicsLoading() {
        const img = document.createElement( "img" );
        img.id    = "graphics-loading";
        img.src   = "graphics/ui/dunescapeLoad.gif";

        //Build DOM
        this._sidebar.appendChild( img )

        //Set references
        this._graphicsLoading = img;
    }

    //Add navigation to the top of each UI page
    addNavigation( cell, forPage ) {
        let span = document.createElement( "span" );
        let link;
        
        if( forPage === 0 ) {
            span.appendChild( document.createTextNode( "Items | " ) );
        } else {
            link = document.createElement( "a" );
            link.href = "#";
            link.textContent = "Items";
            link.addEventListener( "click", ( event ) => { event.preventDefault(); this.showPage( 0 ) } );

            span.appendChild( link );
            span.appendChild( document.createTextNode( " | " ) );
        }
        
        if( forPage === 1 ) {
            span.appendChild( document.createTextNode( "Stats | " ) );
        } else {
            link = document.createElement( "a" );
            link.href = "#";
            link.textContent = "Stats";
            link.addEventListener( "click", ( event ) => { event.preventDefault(); this.showPage( 1 ) } );

            span.appendChild( link );
            span.appendChild( document.createTextNode( " | " ) );
        }
        
        if( forPage === 2 ) {
            span.appendChild( document.createTextNode( "Magic" ) );
        } else {
            link = document.createElement( "a" );
            link.href = "#";
            link.textContent = "Magic";
            link.addEventListener( "click", ( event ) => { event.preventDefault(); this.showPage( 2 ) } );

            span.appendChild( link );
        }
        
        cell.appendChild( span );
    }

    //Update GP
    set gp( gp ) {
        this._gp.textContent = String( gp );
    }

    //Update arrows
    set arrows( arrows ) {
        this._arrows.textContent = String( arrows );
    }

    //Update HP and HP icon
    set hp( hp ) {
        this._hp.textContent = String( hp );

        //NOTE: left this semi-broken like it was originally
        const ratio = hp / Number.parseInt( this._maxHP.textContent );
        if( ratio > 0.75 ) { this._hpIcon.src = HP_ICON_HIGH; }
        if( ratio < 0.75 ) { this._hpIcon.src = HP_ICON_MED;  }
        if( ratio < 0.25 ) { this._hpIcon.src = HP_ICON_LOW;  }
    }

    //Update max HP and HP icon
    set maxHP( maxHP ) {
        this._maxHP.textContent = String( maxHP );

        const hp = Number.parseInt( this._hp.textContent );
        
        //NOTE: left this broken like it was originally
        if( hp >= 75 % maxHP ) { this._hpIcon.src = HP_ICON_HIGH; }
        if( hp <= 75 % maxHP ) { this._hpIcon.src = HP_ICON_MED; }
        if( hp <= 25 % maxHP ) { this._hpIcon.src = HP_ICON_LOW; }
    }

    //Update XP
    set xp( xp ) {
        this._xp.textContent = String( xp );
    }

    //Update level up XP
    set levelUpXP( levelUpXP ) {
        this._levelUpXP.textContent = String( levelUpXP );
    }

    //Update equipment attack bonus
    set eqAtt( eqAtt ) {
        this._eqAtt.textContent = String( eqAtt );
    }

    //Update equipment defense bonus
    set eqDef( eqDef ) {
        this._eqDef.textContent = String( eqDef );
    }

    //Set the item stack displayed in the given inventory slot.
    //Pass null for itemStack to display no item.
    setItem( slot, itemStack ) {
        if( slot < 0 || slot >= INVENTORY_SLOTS ) {
            throw new Error( "Inventory slot index out of range." );
        }

        const texture = ( itemStack !== null ) ? itemStack.item.texture : NO_TEXTURE;
        this._items[slot].style.backgroundPosition = `-${texture.x}px -${texture.y}px`;
        this._itemTextures[slot] = texture;
    }

    //Set the item stack displayed in the given equipment slot.
    //Pass null for itemStack to display no item.
    setEquipment( slot, itemStack ) {
        if( slot < 0 || slot >= EQUIPMENT_SLOTS ) {
            throw new Error( "Equipment slot index out of range." );
        }
        const texture = ( itemStack !== null ) ? itemStack.item.texture : NO_TEXTURE;
        this._equipment[slot].style.backgroundPosition = `-${texture.x}px -${texture.y}px`;
        this._equipmentTextures[slot] = texture;
    }

    clickItemSlot( slot ) {
        const hook = this.onItemSlotClicked;
        if( hook ) {
            try {
                hook( slot );
            } catch( e ) {
                console.error( "Error calling item slot click hook:", e );
            }
        }
    }

    clickEquipmentSlot( slot ) {
        const hook = this.onEquipmentSlotClicked;
        if( hook ) {
            try {
                hook( slot );
            } catch( e ) {
                console.error( "Error calling equipment slot click hook:", e );
            }
        }
    }
    
    setStatLevel( statID, level ) {
        this._stats[statID].textContent = level;
    }

    showPlayerStatXP( statID ) {
        const hook = this.onShowPlayerStatXP;
        if( hook ) {
            try {
                hook( statID );
            } catch( e ) {
                console.error( "Error calling player stat hover hook:", e );
            }
        }
    }

    //Switch to the given page
    showPage( page ) {
        if( page === 0 ) {
            this._inventoryPage.style.display = "block";
            this._statsPage    .style.display = "none";
            this._magicPage    .style.display = "none";
        } else if( page === 1 ) {
            this._inventoryPage.style.display = "none";
            this._statsPage    .style.display = "block";
            this._magicPage    .style.display = "none";
        } else if( page === 2 ) {
            this._inventoryPage.style.display = "none";
            this._statsPage    .style.display = "none";
            this._magicPage    .style.display = "block";
        }
    }

    setGraphicsLoadingVisible( visible ) {
        this._graphicsLoading.style.visibility = ( visible ? "visible" : "hidden" );
    }

    onTexturesUpdated( atlasURL ) {
        const items      = this._items;
        const equipment  = this._equipment;
        const runes      = this._runes;

        let is;
        if( atlasURL !== null ) {
            const itemTextures      = this._itemTextures;
            const equipmentTextures = this._equipmentTextures;
            let texture;

            const atlasURL2 = `url("${atlasURL}")`;

            //Update inventory items
            for( let i = 0; i < INVENTORY_SLOTS; ++i ) {
                is = items[i].style;
                texture = itemTextures[i];
                is.backgroundImage    = atlasURL2;
                is.backgroundPosition = `-${texture.x}px -${texture.y}px`;
            }

            //Update equipment items
            for( let i = 0; i < EQUIPMENT_SLOTS; ++i ) {
                is = equipment[i].style;
                texture = equipmentTextures[i];
                is.backgroundImage    = atlasURL2;
                is.backgroundPosition = `-${texture.x}px -${texture.y}px`;
            }

            //Update runes
            for( let i = 0; i < RUNES.length; ++i ) {
                is = runes[i].style;
                texture = RUNES[i].texture;
                is.backgroundImage    = atlasURL2;
                is.backgroundPosition = `-${texture.x}px -${texture.y}px`;
            }
        } else {
            //Update inventory items            
            for( let i = 0; i < INVENTORY_SLOTS; ++i ) {
                is = items[i].style;
                is.removeProperty( "background-image"    );
                is.removeProperty( "background-position" );
            }

            //Update equipment items
            for( let i = 0; i < EQUIPMENT_SLOTS; ++i ) {
                is = equipment[i].style;
                is.removeProperty( "background-image"    );
                is.removeProperty( "background-position" );
            }

            //Update runes
            for( let i = 0; i < RUNES.length; ++i ) {
                is = runes[i].style;
                is.removeProperty( "background-image"    );
                is.removeProperty( "background-position" );
            }
        }

        //Update main menu
        this._mainMenu.onTexturesUpdated( atlasURL );
    }

    //Switch from the game container to the main menu
    showMainMenu() {
        this._gameContainer.hide();
        this._mainMenu.show();
        this.gameShown = false;
    }

    //Switch from the main menu to the game container
    showGame() {
        this._mainMenu.hide();
        this._gameContainer.show();
        this.gameShown = true;
    }

    //Return the game container <div> the game takes place in.
    getGameContainer() {
        return this._gameContainer._container;
    }

    setStatus( text, priority ) {
        if( priority === undefined ) {
            priority = 0;
        }

        if( priority < this._gameContainer.statusPriority ) {
            return;
        }

        this._gameContainer.status         = text;
        this._gameContainer.statusPriority = priority;
    }

    //Clears the status text and status priority if the given priority is greater than or equal to the current status priority.
    clearStatus( priority ) {
        if( priority === undefined ) {
            priority = 0;
        }

        if( priority < this._gameContainer.statusPriority ) {
            return;
        }

        this.clearStatusPriority( priority );
        this.setStatus( "Playing Dunescape" );
    }

    //Resets status priority to 0 if the given priority is greater than or equal to the current status priority.
    clearStatusPriority( priority ) {
        if( priority === undefined ) {
            priority = 0;
        }

        if( priority < this._gameContainer.statusPriority ) {
            return;
        }
        this._gameContainer.statusPriority = 0;
    }

    set loadGameDisabled( disabled ) {
        this._mainMenu._loadButton.disabled = disabled;
    }

    set onLoadGame( hook ) {
        this._mainMenu.onLoadGame     = hook;
    }

    set onSaveGame( hook ) {
        this._mainMenu.onSaveGame     = hook;
    }

    set onStartNewGame( hook ) {
        this._mainMenu.onStartNewGame = hook;
    }
}

//Main menu screen
class MainMenu {
    constructor() {
        //Elements
        this._container       = null;
        this._loadButton      = null;
        this._saveButton      = null;
        this._newPlayerButton = null;
        this._characterSelect = null;
        this._skins           = [];

        //Hooks
        this.onLoadGame       = null;
        this.onSaveGame       = null;
        this.onStartNewGame   = null;
    }

    //Create the main menu
    create( rightPane ) {
        this.createContainer();
        this.createButtons();
        this.createCharacterSelect();

        //Build DOM
        rightPane.appendChild( this._container );
    }

    createContainer() {
        //Create element
        const container = document.createElement( "div" );
        container.id = "main-menu";

        //Set references
        this._container = container;
    }

    //Create the buttons for the main menu
    createButtons() {
        //Create container
        const buttons = document.createElement( "div" );
        buttons.id = "main-menu-buttons";

        this.createLoadButton( buttons );
        this.createSaveButton( buttons );
        this.createNewPlayerButton( buttons );

        //Build DOM
        this._container.appendChild( buttons );
    }

    //Create the "Load" button
    createLoadButton( buttons ) {
        //Create element
        const loadButton = document.createElement( "button" );
        loadButton.textContent = "Load";
        loadButton.disabled = true;

        //Set up hooks
        loadButton.addEventListener( "click", event => {
            this.loadGame();
        } );

        //Build DOM
        buttons.appendChild( loadButton );

        //Set references
        this._loadButton = loadButton;
    }

    //Create the "Save" button
    createSaveButton( buttons ) {
        //Create element
        const saveButton = document.createElement( "button" );
        saveButton.textContent = "Save";
        saveButton.disabled = true;

        //Set up hooks
        saveButton.addEventListener( "click", event => {
            this.saveGame();
        } );

        //Build DOM
        buttons.appendChild( saveButton );

        //Set references
        this._saveButton = saveButton;
    }

    //Create the "New Player" button
    createNewPlayerButton( buttons ) {
        //Create element
        const newPlayerButton = document.createElement( "button" );
        newPlayerButton.textContent = "New Player";

        //Set up hooks
        newPlayerButton.addEventListener( "click", event => {
            alert( "Select your character below." );
            this._characterSelect.style.visibility = "visible";
        } );

        //Build DOM
        buttons.appendChild( newPlayerButton );

        //Set references
        this._newPlayerButton = newPlayerButton;
    }

    createCharacterSelect() {
        //New character select
        const characterSelect = document.createElement( "div" );
        characterSelect.style.visibility = "hidden";

        //Add character skins
        const skins = [];
        let elem;
        for( let i = 0; i < SKINS; ++i ) {
            elem = document.createElement( "div" );
            elem.classList.add( "player-skin" );
            elem.skin = i;

            skins.push( elem );

            characterSelect.appendChild( elem );
        }

        //Set up hooks
        characterSelect.addEventListener( "click", event => {
            const target = event.target;
            if( "skin" in target ) {
                this.startNewGame( target.skin );
            }
        } );

        //Build DOM
        this._container.appendChild( characterSelect );

        //Set references
        this._characterSelect = characterSelect;
        this._skins = skins;
    }

    //Show the main menu
    show() {
        this._container.style.removeProperty( "display" );
    }

    //Hide the main menu
    hide() {
        this._container.style.display = "none";
    }

    //Start a new game
    startNewGame( skin ) {
        this._loadButton.disabled              = true;
        this._saveButton.disabled              = true;
        this._newPlayerButton.disabled         = true;
        this._characterSelect.style.visibility = "hidden";

        const hook = this.onStartNewGame;
        if( hook !== null ) {
            try {
                hook( skin );
            } catch( e ) {
                console.error( "Error calling start new game hook:", e );
            }
        }
    }

    //Continue from a saved game
    loadGame() {
        //TODO
        const hook = this.onLoadGame;
        if( hook !== null ) {
            try {
                hook();
            } catch( e ) {
                console.error( "Error calling load game hook:", e );
            }
        }
    }

    //Save the game
    saveGame() {
        //TODO
        const hook = this.onSaveGame;
        if( hook !== null ) {
            try {
                hook();
            } catch( e ) {
                console.error( "Error calling save game hook:", e );
            }
        }
    }

    onTexturesUpdated( atlasURL ) {
        let ss;
        if( atlasURL !== null ) {
            let texture;

            atlasURL = `url("${atlasURL}")`;

            for( const skin of this._skins ) {
                texture               = getPlayerSkin( skin.skin ).textures[3][0];
                ss                    = skin.style;
                ss.backgroundImage    = atlasURL;
                ss.backgroundPosition = `-${texture.x}px -${texture.y}px`;
            }
        } else {
            for( const skin of this._skins ) {
                ss = skin.style;
                ss.removeProperty( "background-image"    );
                ss.removeProperty( "background-position" );
            }
        }
        
    }
}

//Game container.
//The game itself takes place inside this container.
class GameContainer {
    constructor() {
        this._container     = null;
        this._status        = null;
        this.statusPriority = 0;
    }

    //Create the game screen
    create( rightPane ) {
        this.createContainer();
        this.createStatus();

        //Build DOM
        rightPane.appendChild( this._container );
    }

    createContainer() {
        //Create element
        const container = document.createElement( "div" );
        container.id = "game";
        container.style.display = "none";

        //Set references
        this._container = container;
    }

    //Create the status text at the bottom of the game container
    createStatus() {
        //Create element
        const status = document.createElement( "div" );
        status.id = "status";
        status.textContent = "Loading this screen... please wait.";

        //Build DOM
        this._container.appendChild( status );

        //Set references
        this._status = status;
    }

    set status( text ) {
        if( text instanceof DocumentFragment ) {
            this._status.replaceChildren( text );
        } else {
            this._status.textContent = text;
        }
    }

    get status() {
        return this._status.textContent;
    }

    //Show the game screen
    show() {
        this._container.style.removeProperty( "display" );
    }

    //Hide the game screen
    hide() {
        this._container.style.display = "none";
    }
}


