"use strict";

//Imports
import {
    resources,
    game,
    player,
    ui
} from "./globals.js";

import {
    NO_TEXTURE
} from "./resource.js";

import {
    Entity,
    registerEntity,
    createEntity,
    EUF_TEXTURE
} from "./entity.js";

import {
    EQUIPMENT_SLOTS,
    EQ_WEAPON,
    EQ_HELMET,
    EQ_GLOVES,
    EQ_CHEST,
    EQ_LEGS,
    EQ_NECK,
    EQ_SHIELD,
    EQ_CAPE,

    STAT_COOKING,

    CS_CAMPFIRE,
    CS_RANGE,

    FLUID_WATER,
    FLUID_MILK,
    FLUID_FLOUR,

    SHOP_GENERAL,
    SHOP_SHIELD,
    SHOP_SWORD,
    SHOP_PLATE,
    SHOP_VEST,
    SHOP_CLOTHING,
    SHOP_GREAVES

} from "./constants.js";

import {
    sleep,
    randomWeightedChoice,
    makeFakeLink
} from "./util.js";




//Classes

//Item action class.
//The player can interact with an item in their inventory to be presented with a list of actions they can perform with it.
//name describes the action (e.g. "Drop Item"), and hook is a function that runs when the user clicks on it, which is given the slot # of the item in the player's inventory.
export class ItemAction {
    constructor( name, hook ) {
        this.name = name;
        this.hook = hook;
    }
}

//Item class.
//Each instance of this class defines a type of item.
export class Item {
    constructor( id, name, value, sellAt ) {
        this.id      = id;
        this.name    = name;
        this.value   = value ?? 0;
        this.sellAt  = new Set( sellAt );
        this.texture = resources.add( `graphics/items/${this.id}.gif` );
    }

    getActions() {
        const actions = [
            Item.DROP_ITEM_ACTION,
            Item.CANCEL_ACTION
        ];

        //Are we currently at a shop that is willing to buy this item?
        //Alternatively stated, does the item's set of shop categories overlap with the set of shop categories for the shop we're currently at?
        const sellCategories = game.shop?.categories;
        if( sellCategories !== undefined && !this.sellAt.isDisjointFrom( sellCategories ) ) {
            actions.push( Item.SELL_ACTION );
        }

        return actions;
    }

    //Called when the player uses an item on an item in their inventory.
    //slot and itemStack are the inventory slot # and the ItemStack object of the item that the other item is being used on.
    //usedSlot and usedItemStack are the inventory slot # and the ItemStack object of the item being used.
    //This method should return true if using the item had an effect, and false if there was no effect (in which case any default behavior applies).
    onItemUsed( slot, itemStack, usedSlot, usedItemStack ) {
        //Do nothing by default.
        return false;
    }

    //Called when the player uses an item on an item stack entity (an item in the world).
    //This method should return true if using the item had an effect, and false if there was no effect (in which case any default behavior applies).
    //itemStackEntity is the ItemStackEntity object the other item is being used on.
    //usedSlot and usedItemStack are the inventory slot # and the ItemStack object of the item being used.
    onItemUsedOnEntity( itemStackEntity, usedSlot, usedItemStack ) {
        //Do nothing by default.
        return false;
    }

    //Create DOM shown in the status element when the item is clicked.
    makeStatusDOM( slot ) {
        const df = new DocumentFragment();
        df.append( this.name + ": " );

        const actions = this.getActions();
        const iter = Iterator.from( actions );
        let action = iter.next();
        if( action.done )
            return;
        
        const makeActionLink = ( action ) => {
            let a = makeFakeLink( action.name, ( event ) => {
                player.itemInUse = null;
                ui.clearStatus( 1 );
                action.hook.call( this, slot );
            } );

            df.append( a );
        };

        makeActionLink( action.value );
        for( action of iter ) {
            df.append( " " );
            makeActionLink( action );
        }

        return df;
    }

    static DROP_ITEM_ACTION = new ItemAction( "Drop Item", function( slot ) {
        player.dropItem( slot );
    } );

    static CANCEL_ACTION = new ItemAction( "Cancel", function( slot ) {} );

    static SELL_ACTION = new ItemAction( "Sell", function( slot ) {
        player.setItem( slot, null );
        player.addGP( this.value );
    } );
}

//ItemStack class.
//Represents a stack of one or more items of the given type.
export class ItemStack {
    constructor( item, amount ) {
        this.item   = item;
        this.amount = amount;
    }
}

//ItemStackEntity class.
//Used to give item stacks a presence in the game world.
export class ItemStackEntity extends Entity {
    static type = "item";

    constructor() {
        super();
        
        this._itemStack = null;

        //Create element
        this.createElement();
    }

    set itemStack( itemStack ) {
        this._itemStack = itemStack;
        this.needsUpdate( EUF_TEXTURE );
    }

    get itemStack() {
        return this._itemStack;
    }

    onClick() {
        const itemStack = this._itemStack;
        if( itemStack === null )
            return;

        //Player isn't using an item, or the player isn't adjacent to the item stack entity
        const slot = player.itemInUse;
        if( slot === null || !player.isCardinallyAdjacent( this ) )
            return;

        //No item in the slot the player is using
        const usedItemStack = player.getItem( slot );
        if( usedItemStack === null )
            return;

        itemStack.item.onItemUsedOnEntity( this, slot, usedItemStack );
    }

    //Items are picked up automatically when the player walks over them.
    onPlayerHere() {
        player.pickupItem( this );
    }

    //Players can pick up items even if they're positioned on something colliding.
    onPlayerHereBeforeResolution() {
        player.pickupItem( this );
    }

    createElement() {
        //Create element
        const elem = document.createElement( "div" );
        elem.classList.add( "entity", "item" );

        //Set up hooks
        elem.addEventListener( "click", this.onClick.bind( this ) );

        //Add to elements list
        this.addElement( elem );

        //Set references
        this._elem = elem;

        //Set textures
        this.onTexturesUpdated( resources.atlasURL );
    }

    loadFromJSON( json ) {
        super.loadFromJSON( json );
        this.itemStack = new ItemStack( getItemByID( json.item ), json.amount ?? 1 );
    }

    update( flags ) {
        super.update( flags );

        if( ( flags & EUF_TEXTURE ) !== 0 ) {
            this.updateAppearance();
        }
    }

    updateAppearance() {
        const itemStack = this._itemStack;
        const texture = ( itemStack !== null ? itemStack.item.texture : NO_TEXTURE );
        this._elem.style.backgroundPosition = `-${texture.x}px -${texture.y}px`;
    }

    onTexturesUpdated( atlasURL ) {
        const es = this._elem.style;
        if( atlasURL !== null ) {
            this._elem.style.backgroundImage = `url("${atlasURL}")`;
            this.updateAppearance();
        } else {
            es.removeProperty( "background-image"    );
            es.removeProperty( "background-position" );
        }
    }
}

//EquipmentItem class.
//Each instance of this class defines an equippable item type.
//While equipped, the item occupies the given slots and grants the player the given bonuses to their attack and defense.
export class EquipmentItem extends Item {
    constructor( id, name, value, sellAt, slots, att, def, hasEquipmentGraphics, isAnimated ) {
        super( id, name, value, sellAt );

        for( const slot of slots ) {
            if( slot < 0 || slot >= EQUIPMENT_SLOTS ) {
                throw new Error( "Invalid equipment slot." );
            }
        }

        this.slots    = slots;
        this.att      = att;
        this.def      = def;

        //Load equipment overlay textures for this item
        const textures = [];
        if( hasEquipmentGraphics ) {
            if( isAnimated ) {
                let frames;
                for( let i = 0; i < 4; ++i ) {
                    frames = [];
                    for( let f = 0; f < 3; ++f ) {
                        frames.push( resources.add( `graphics/equipment/${id}/${i}/${f}.gif` ) );
                    }
                    textures.push( frames );
                }
            } else {
                for( let i = 0; i < 4; ++i ) {
                    textures.push( resources.add( `graphics/equipment/${id}/${i}.gif` ) );
                }
            }
        }
        this.textures = textures;
        this.hasEquipmentGraphics = hasEquipmentGraphics;
        this.isAnimated = isAnimated;
    }

    getActions() {
        const actions = super.getActions();
        actions.unshift( EquipmentItem.EQUIP_ACTION );
        return actions;
    }

    getTexture( dir, anim ) {
        if( !this.hasEquipmentGraphics )
            return NO_TEXTURE;
        if( this.isAnimated ) {
            return this.textures[dir][anim];
        } else {
            return this.textures[dir];
        }
        return
    }

    static EQUIP_ACTION = new ItemAction( "Equip", function( slot ) {
        player.equip( slot );
    } );
}

export class FoodItem extends Item {
    constructor( id, name, value, sellAt, hp ) {
        super( id, name, value, sellAt );
        this.hp = hp;
    }

    getActions() {
        const actions = super.getActions();
        actions.unshift( FoodItem.EAT_ACTION );
        return actions;
    }

    static EAT_ACTION = new ItemAction( "Eat", function( slot ) {
        player.setItem( slot, null );
        player.addHP( this.hp );
        ui.setStatus( "Hey that tasted good" );
    } );
}

export class RawFoodItem extends Item {
    constructor( id, name, value, sellAt, level, xp, stations ) {
        super( id, name, value, sellAt );

        //Item object produced if cooking fails
        this.burntItem  = null;

        //Item object produced if cooking succeeds
        this.cookedItem = null;

        //Minimum cooking level required
        this.level      = level;

        //Cooking XP rewarded on success
        this.xp         = xp;

        //Valid stations that this item can be cooked at
        this.stations   = new Set( stations );

        //Message displayed when trying to cook the item
        this.tryMessage = null;

        //Message displayed when trying to cook the item at the wrong station
        this.wrongStationMessage = null;
    }

    async cook( station, slot ) {
        //Make sure player's cooking level is at least the required level
        const cooking = player.getStatLevel( STAT_COOKING );
        if( cooking < this.level )
            return;

        //Make sure the item is being cooked at the proper station
        if( !this.stations.has( station ) ) {
            if( this.wrongStationMessage !== null ) {
                ui.clearStatusPriority( 1 );
                ui.setStatus( this.wrongStationMessage );
            }
            return;
        }

        //Remove the item
        player.setItem( slot, null );

        //Update status
        ui.clearStatusPriority( 1 );
        ui.setStatus( this.tryMessage );

        //Wait a bit.
        await sleep( 1000 );

        //Randomly determine the outcome - give burnt item or cooked item to the player, with a higher chance of getting the cooked item with increased cooking skill level
        //NOTE: Possible BUG here, we don't subtract the minimum cooking level from the player's cooking skill level, so higher level foods are just as easy to cook as lower level foods.
        const item = randomWeightedChoice( [
            [ 1,       this.burntItem  ],
            [ cooking, this.cookedItem ]
        ] );
        player.addItem( new ItemStack( item, 1 ) );

        //If cooking was successful, give player cooking experience
        if( item === this.cookedItem ) {
            player.addSkillXP( STAT_COOKING, this.xp );
        }
    }
}

export class EmptyContainerItem extends Item {
    constructor( id, name, value, sellAt ) {
        super( id, name, value, sellAt );
        this.fluidMap = new Map();
    }

    fill( fluid, slot ) {
        //Find the variant of this item filled with the given fluid, or fail if it wasn't found
        const filledItem = this.fluidMap.get( fluid );
        if( filledItem === undefined )
            return false;

        //Remove the empty container item
        player.setItem( slot, null );

        //Add a new container item filled with the given fluid
        player.addItem( new ItemStack( filledItem, 1 ) );

        return true;
    }

    //Add a mapping between fluid and filled container item
    addFluid( fluid, item ) {
        this.fluidMap.set( fluid, item );
    }
}

export class FilledContainerItem extends Item {
    constructor( id, name, value, sellAt ) {
        super( id, name, value, sellAt );
        this.emptyItem = null;
    }

    empty( slot ) {
        //Remove the filled container item
        player.setItem( slot, null );

        //Add a new empty container item
        player.addItem( new ItemStack( this.emptyItem, 1 ) );
    }
}

export class FlourItem extends FilledContainerItem {
    constructor( id, name, value, sellAt ) {
        super( id, name, value, sellAt );
    }

    onItemUsed( slot, itemStack, usedSlot, usedItemStack ) {
        const usedItem = usedItemStack.item;

        //Only interactions supported are using containers filled with water
        if( !( usedItem instanceof FilledContainerItem ) || usedItem.fluid !== FLUID_WATER )
            return false;
        
        const df = new DocumentFragment();
        df.append( "What type of dough do you want to make? " );

        //Bread dough
        let link = makeFakeLink( "Bread dough", () => {
            //TODO make bread dough

            //NOTE: Searching the inventory for the flour / water items from the start instead of using slot and usedSlot for consistency with the original game
            const slotFlour = player.findItemSlot( itemStack );
            if( slotFlour === null )
                return;

            const slotWater = player.findItemSlot( usedItemStack );
            if( slotWater === null )
                return;

            //Remove items
            player.setItem( slotFlour, null );
            player.setItem( slotWater, null );

            //Add empty flour container
            player.receiveItem( new ItemStack( itemStack.item.emptyItem, 1 ) );

            //Add empty water container
            player.receiveItem( new ItemStack( usedItemStack.item.emptyItem, 1 ) );

            //Add bread dough
            player.receiveItem( new ItemStack( getItemByID( 124 ), 1 ) );

            //Update status
            ui.clearStatusPriority( 1 );
            ui.setStatus( "You mix the flour and water and get some bread dough." );

        } );
        df.append( link );
        df.append( " " );

        //Pie dough
        link = makeFakeLink( "Pie dough", () => { /*Does nothing*/ } );
        df.append( link );
        df.append( " " );

        //Pizza dough
        link = makeFakeLink( "Pizza dough", () => { /*Does nothing*/ } );
        df.append( link );
        df.append( " " );

        link = makeFakeLink( "Cancel", () => {
            ui.clearStatus( 1 );
        } );
        df.append( link );
        
        ui.setStatus( df, 1 );

        return true;
    }
}

export class LogsItem extends Item {
    onItemUsed( slot, itemStack, usedSlot, usedItemStack ) {
        //Player isn't using matches
        if( usedItemStack.item.id !== 158 )
            return false;

        //Tell player how to make a campfire.
        ui.clearStatusPriority( 1 );
        ui.setStatus( "You cant set fire to the logs unless they are on the ground." );

        //While there was no real effect from this interaction, the result is still an exception to the default behavior.
        return true;
    }

    onItemUsedOnEntity( itemStackEntity, usedSlot, usedItemStack ) {
        //Player isn't using matches
        if( usedItemStack.item.id !== 158 )
            return false;

        //Make the fire and remove the logs
        const campfire = createEntity( "campfire" );
        campfire.setPos( itemStackEntity.getPos() );
        itemStackEntity.remove();
        campfire.spawn();

        //Update status
        ui.clearStatusPriority( 1 );
        ui.setStatus( "You set fire to the logs." );

        //Don't use the default behavior.
        return true;
    }
}

const ITEMS = [];

export function registerItem( item ) {
    if( item.id in ITEMS )
        throw new Error( "An Item with this ID is already registered." );

    ITEMS[ item.id ] = item;
}

export function getItemByID( id ) {
    const item = ITEMS[ id ];
    if( item === undefined )
        throw new Error( "An Item with this ID was not found." );

    return item;
}

//Dumb hack
export let RUNES = null;

export function setRunes( runes ) {
    RUNES = runes;
}
