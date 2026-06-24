"use strict";

//Imports
import {
    MAP_WIDTH,
    MAP_HEIGHT,

    FLUID_MILK
} from "./constants.js";

import {
    resources,
    ui,
    game,
    player,
    combat
} from "./globals.js";

import {
    NO_TEXTURE
} from "./resource.js";

import {
    Entity,
    registerEntity,
    EUF_TEXTURE
} from "./entity.js";

import {
    ItemStackEntity
} from "./item.js";

import {
    randomWeightedChoice
} from "./util.js";




//Globals
const ENEMY = new Map();




//Classes

//Each object of this class defines the characteristics for a type of enemy.
export class EnemyType {
    constructor( id, name, graphics, hp, attack, defense, exp, drops, aggressive, facings, defaultFacing ) {
        this.id         = id;
        this.name       = name;
        this.graphics   = graphics;
        this.facings    = facings;

        const textures  = [];
        for( let d = 0; d < 4; ++d ) {
            textures[d] = ( facings[d] === true ? resources.add( `graphics/npc/${graphics}/${d}.gif` ) : NO_TEXTURE );
        }
        this.textures   = textures;

        //Set valid default facing direction
        if( defaultFacing === undefined || facings[ defaultFacing ] !== true ) {
            for( let d = 0; d < 4; ++d ) {
                if( facings[d] === true ) {
                    defaultFacing = d;
                    break;
                }
            }
        }
        this.defaultFacing = defaultFacing;

        this.hp         = hp;
        this.attack     = attack;
        this.defense    = defense;
        this.exp        = exp;
        this.drops      = drops;
        this.aggressive = aggressive;
    }

    onItemUsed( enemy, slot, itemStack ) {
        //Do nothing by default
    }

    getDrops( ranged ) {
        return this.drops;
    }
}

//White knights drop a different set of items depending on if they were killed with a melee attack or with ranged.
export class WhiteKnight extends EnemyType {
    constructor( id, name, graphics, hp, attack, defense, exp, drops, rangedDrops, aggressive, facings, defaultFacing ) {
        super( id, name, graphics, hp, attack, defense, exp, drops, aggressive, facings, defaultFacing );
        this.rangedDrops = rangedDrops;

    }

    //In the original game, White Knights were affected by a BUG where the large helmets they could drop would be bronze if killed by melee and iron if killed by ranged.
    //It actually kind of reminds me of Minecraft, how creepers will drop music disks, but only if a skeleton shoots them with an arrow.
    getDrops( ranged ) {
        return ranged ? this.rangedDrops : this.drops;
    }
}

//Cows can be milked
export class Cow extends EnemyType {
    onItemUsed( enemy, slot, itemStack ) {
        const item = itemStack.item;
        //Bucket used
        if( item.id !== 159 )
            return;
        item.fill( FLUID_MILK, slot );
        ui.clearStatusPriority( 1 );
        ui.setStatus( "You fill the bucket with calcium rich milk." );
    }
}

//Objects of this class are instances of an EnemyType.
export class Enemy extends Entity {
    constructor( enemyType ) {
        super();

        this.enemyType   = enemyType;
        this._hp         = enemyType.hp;
        this._maxHP      = enemyType.hp;
        this._facing     = enemyType.defaultFacing;

        //Aggressive enemies chase the player
        this._aggressive = enemyType.aggressive;

        //Player and other enemies don't collide with enemies
        this._collides = false;
        
        //Create image element
        this._elem = null;
        this.createElement();
    }

    //Returns the entity type
    get type() {
        return this.enemyType.id;
    }

    set hp( hp ) {
        this._hp = Math.max( 0, Math.min( this._maxHP, hp ) );
    }

    get hp() {
        return this._hp;
    }

    set maxHP( maxHP ) {
        this._maxHP = maxHP;
    }

    get maxHP() {
        return this._maxHP;
    }

    get att() {
        return this.enemyType.attack;
    }

    get def() {
        return this.enemyType.defense;
    }

    set aggressive( aggressive ) {
        this._aggressive = aggressive;
    }

    get aggressive() {
        return this._aggressive;
    }

    set facing( facing ) {
        //Don't change facing direction unless it's a valid direction for this enemy type.
        //A lot of NPCs don't have a full set of graphics unfortunately.
        if( this.enemyType.facings[facing] !== true )
            return;

        this._facing = facing;
        this.needsUpdate( EUF_TEXTURE );
    }

    createElement() {
        //Create element
        const elem = document.createElement( "div" );
        elem.classList.add( "entity", "npc" );
        elem.addEventListener( "click", this.onClick.bind( this ) );

        //Add element
        this.addElement( elem );

        //Set references
        this._elem = elem;

        //Set texture atlas and texture
        this.onTexturesUpdated( resources.atlasURL );
    }

    die() {
        this.remove();
        game.onEnemyDead( this );
    }

    dropItems( ranged ) {
        const drop = randomWeightedChoice( this.enemyType.getDrops( ranged ) );
        if( drop !== null ) {
            const ise = new ItemStackEntity();
            ise.itemStack = drop;
            ise.setPos( this.getPos() );
            ise.zIndex = this.zIndex;   //NOTE: some enemies have modified z-index to appear on top of scenery, dropped item would share this in the original game.
            ise.spawn();
        }
    }

    moveRight() {
        //Can't move further right when at the right map edge
        if( this.x === MAP_WIDTH )
            return false;
        
        //Save current position
        this._lastX = this._x;
        this._lastY = this._y;

        //Move (no animation as it was in the original game)
        this.x += 1;

        //TODO: original game had a BUG when moving right where collision was tested and resolved before movement occurred, could reproduce this here.
        this.moved();

        return true;
    }

    moveUp() {
        //Can't move further up when at the top map edge
        if( this.y === 1 )
            return false;

        //Save current position
        this._lastX = this._x;
        this._lastY = this._y;

        //Move (no animation as it was in the original game)
        this.y -= 1;

        this.moved();

        return true;
    }

    moveLeft() {
        //Can't move further left when at the left map edge
        if( this.x === 0 )
            return false;

        //Save current position
        this._lastX = this._x;
        this._lastY = this._y;

        //Move (no animation as it was in the original game)
        this.x -= 1;

        this.moved();

        return true;
    }

    moveDown() {
        //Can't move further down when at the bottom map edge
        if( this.y === MAP_HEIGHT )
            return false;

        //Save current position
        this._lastX = this._x;
        this._lastY = this._y;

        //Move (no animation as it was in the original game)
        this.y += 1;

        this.moved();

        return true;
    }

    moved() {
        const x = this.x;
        const y = this.y;
        const level = game._level;
        if( level === null ) {
            return;
        }

        //Enemy moved onto water
        if( level.isWater( x, y ) ) {
            ui.setStatus( "An enemy drowned..." );
            this.die();
        //Test and resolve collision
        } else if( game.testCollision( this ) ) {
            this.resolveCollision();
        }
    }

    resolveCollision() {
        this.x = this._lastX;
        this.y = this._lastY;
    }

    //React to player moving
    onPlayerMoved() {
        if( !this._aggressive )
            return;

        this.moveTowardsPlayer();
    }

    moveTowardsPlayer() {
        const px = player.x;
        const py = player.y;
        const ex = this.x;
        const ey = this.y;
        if( py < ey ) {
            this.moveUp();
        } else if( py > ey ) {
            this.moveDown();
        } else if( px > ex ) {
            this.moveRight();
        } else if( px < ex ) {
            this.moveLeft();
        }

        //If the enemy is cardinally adjacent to the player, the enemy initiates combat with the player:
        if( this.isCardinallyAdjacent( player ) ) {
            combat.add( this, false );
        }
    }

    //Attack the player
    attack() {
        const randomDamage = Math.floor( 3 * Math.random() );
        const damage = Math.max( 1, this.att + randomDamage - player.defTotal );

        player.addHP( -damage );

        ui.setStatus( `You are attacked by an enemy and suffer ${damage} damage!` );
        return ( player.hp <= 0 );
    }

    update( flags ) {
        super.update( flags );

        if( ( flags & EUF_TEXTURE ) !== 0 ) {
            this.updateAppearance();
        }
    }

    updateAppearance() {
        const texture = this.enemyType.textures[this._facing];
        this._elem.style.backgroundPosition = `-${texture.x}px -${texture.y}px`;
    }

    onTexturesUpdated( atlasURL ) {
        const es = this._elem.style;
        if( atlasURL !== null ) {
            //Use the new texture atlas
            es.backgroundImage = `url("${atlasURL}")`;

            //Choose the right texture from the atlas
            this.updateAppearance();
        } else {
            es.removeProperty( "background-image" );
            es.removeProperty( "background-position" );
        }
    }

    onClick() {
        //Player isn't using an item, or the player isn't adjacent to the enemy
        const slot = player.itemInUse;
        if( slot === null || !player.isCardinallyAdjacent( this ) )
            return;

        //No item in the slot the player is using
        const itemStack = player.getItem( slot );
        if( itemStack === null )
            return;

        this.enemyType.onItemUsed( this, slot, itemStack );
    }

    loadFromJSON( json ) {
        super.loadFromJSON( json );

        if( json.facing !== undefined ) {
            this.facing = json.facing;
        }

        if( json.aggressive !== undefined ) {
            this._aggressive = json.aggressive;
        }
    }
}




//Functions
export function registerEnemyType( enemyType ) {
    if( ENEMY.has( enemyType.id ) ) {
        throw new Error( "An enemy type with this ID is already registered." );
    }
    ENEMY.set( enemyType.id, enemyType );

    registerEntity( enemyType.id, () => {
        return new Enemy( enemyType );
    } );
}

export function getEnemyTypeByID( id ) {
    const enemyType = ENEMY.get( id );
    if( enemyType === undefined )
        throw new Error( "An enemy type with this ID was not found." );
    return enemyType;
}
