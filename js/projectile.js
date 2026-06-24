"use strict";

import {
    MAP_WIDTH,
    MAP_HEIGHT
} from "./constants.js";

import {
    resources,
    ui,
    game,
    player
} from "./globals.js";

import {
    Entity,
    EUF_TEXTURE
} from "./entity.js";

import {
    Enemy
} from "./enemy.js";

import {
    sleep
} from "./util.js"

export class ArrowProjectile extends Entity {
    static textures = null;

    //Load arrow textures.
    static loadResources() {
        this.textures = [
            resources.add( "graphics/projectile/arrow/0.gif" ),
            resources.add( "graphics/projectile/arrow/1.gif" ),
            resources.add( "graphics/projectile/arrow/2.gif" ),
            resources.add( "graphics/projectile/arrow/3.gif" ),
            resources.add( "graphics/projectile/arrow.gif"   )
        ];
    }

    //Constructor.
    constructor() {
        super();

        this._facing   = 0;
        this._impacted = false;
        this._elem     = null;
        this._movelock = player.getMoveLock();
        this._moveSpeed = 100 / 30;

        this.createElement();
    }

    //Create DOM element.
    createElement() {
        //Create element
        const elem = document.createElement( "div" );
        elem.classList.add( "entity", "projectile" );

        //Add element
        this.addElement( elem );

        //Set references
        this._elem = elem;

        //Set textures
        this.onTexturesUpdated( resources.atlasURL );
    }

    //Handle the motion of the arrow.
    async automove() {
        //Select move function based on facing direction
        let move;
        switch( this._facing ) {
        case 0:
            move = this.moveRight;
            break;
        case 1:
            move = this.moveUp;
            break;
        case 2:
            move = this.moveLeft;
            break;
        case 3:
            move = this.moveDown;
            break;
        default:
            throw new Error( "Invalid facing direction." );
        }

        //Default delay = 100ms
        const delay = 30 * this._moveSpeed;
        this._movelock.lock();
        try {
            //Arrow can move up to 5 tiles from it's starting position
            let outcome;
            for( let i = 0; i < 5; ++i ) {
                await sleep( delay );

                outcome = move.call( this );

                //Arrow hit something with collision.
                //NOTE: In the original game it would just get removed.
                if( outcome === 1 ) {
                    break;
                //Arrow hit an enemy or went off of the map edge
                } else if( outcome === 2 ) {
                    this.remove();
                    return;
                }
            }

            //Did the arrow land in water? If so, remove it.
            const level = game._level;
            if( level !== null && level.isWater( this.x, this.y ) ) {
                this.remove();
                return;
            }

            //Arrow impacted upon something or just didn't hit anything.
            this.impacted = true;
        } finally {
            this._movelock.unlock();
        }
    }

    //Keep track of spawned arrows.
    onSpawn( container ) {
        super.onSpawn( container );
        game.trackArrow( this );
    }

    //Stop tracking arrows after they're removed, and make sure the arrow's movelock on the player is released.
    onRemove() {
        super.onRemove();
        game.untrackArrow( this );
        this._movelock.unlock();
    }

    //Move arrow right one tile.
    moveRight() {
        this.x += 1;
        return this.moved();
    }

    //Move arrow up one tile.
    moveUp() {
        this.y -= 1;
        return this.moved();
    }

    //Move arrow left one tile.
    moveLeft() {
        this.x -= 1;
        return this.moved();
    }

    //Move arrow down one tile.
    moveDown() {
        this.y += 1;
        return this.moved();
    }

    //Runs after the arrow moves.
    //Checks if it hit anything or went off of the edge of the map.
    //The caller should remove the arrow if this function returns 2, impact the arrow if this function returns 1, or allow it to continue moving if this function returns 0.
    moved() {
        const x = this.x;
        const y = this.y;

        //Check if arrow is at map boundaries.
        let outcome = 0;
        if(
            x === 0         ||
            x === MAP_WIDTH ||
            y === 0         ||
            y === MAP_HEIGHT
        ) {
            outcome = 2;
        }

        //Check if arrow hit an obstacle.
        //NOTE: Water is considered an obstacle for the player, but not for arrows.
        const level = game._level;
        if( level !== null && level.collides( x, y ) && !level.isWater( x, y ) ) {
            return 1;
        }

        //Check if arrow hit an entity.
        for( const entity of game.entities ) {
            //Arrow and this entity are at different positions.
            if( entity.x !== x || entity.y !== y ) {
                continue;
            }

            //Arrow hit an enemy
            if( entity instanceof Enemy ) {
                //NOTE:
                //    BUG here from the original game. Enemy defense isn't taken into account, making the bow a cheesy way to kill heavily armored enemies.
                //    Also see notes on damage in Player#attack().
                const randomDamage = Math.floor( 3 * Math.random() );
                const damage = Math.max( 1, player.att + 3 + randomDamage );
                entity.hp -= damage;
                if( entity.hp === 0 ) {
                    ui.setStatus( "You attack the enemy and it dies." );
                    entity.dropItems( true );
                    entity.die();
                    player.addXP( entity.enemyType.exp );
                } else {
                    entity.moveTowardsPlayer();
                    ui.setStatus( `You attack the enemy and he suffers ${damage} damage!` );
                }
                outcome = 2;
            //Arrow hit an entity that was not an Enemy but did have collision:
            } else if( outcome !== 2 && entity.collides ) {
                outcome = 1;
            }
        }

        return outcome;
    }

    //Set the arrow's facing direction.
    set facing( facing ) {
        this._facing = facing;

        this.needsUpdate( EUF_TEXTURE );
    }

    //Get the arrow's facing direction.
    get facing() {
        return this._facing;
    }

    //Set whether or not the arrow has impacted on an obstacle.
    set impacted( impacted ) {
        this._impacted = impacted;

        this.needsUpdate( EUF_TEXTURE );
    }

    //Get whether or not the arrow has impacted on an obstacle.
    get impacted() {
        return this._impacted;
    }

    //Runs after the player moves if they are standing on top of us after collision resolution.
    onPlayerHere() {
        this.retrieve();
    }

    //Runs after the player moves if they are standing on top of us before collision resolution.
    onPlayerHereBeforeResolution() {
        this.retrieve();
    }

    //Causes the player to pick up the arrow.
    //The player gains 1 arrow and the ArrowProjectile is removed.
    //NOTE: This wasn't in the original game.
    retrieve() {
        player.addArrows( 1 );
        this.remove();
        ui.setStatus( "You retrieve one of your arrows." );
    }

    //Called soon after the arrow is marked as needing to be updated.
    update( flags ) {
        super.update( flags );
        
        if( ( flags & EUF_TEXTURE ) !== 0 ) {
            this.updateAppearance();
        }
    }

    //Changes the arrow texture according to whether or not it is impacted and its facing direction.
    //Called when textures are updated or when the arrow's impacted status or facing direction changes.
    updateAppearance() {
        const texture = this.constructor.textures[ this._impacted ? 4 : this._facing ];
        this._elem.style.backgroundPosition = `-${texture.x}px -${texture.y}px`;
    }

    //Runs to update the DOM element's texture-related CSS properties.
    //Called when the DOM element is first created and whenever the texture atlas changes.
    onTexturesUpdated( atlasURL ) {
        const es = this._elem.style;
        if( atlasURL !== null ) {
            es.backgroundImage = `url("${atlasURL}")`;

            //Set background position of elements in updateAppearance()
            this.updateAppearance();
        } else {
            es.removeProperty( "background-image"    );
            es.removeProperty( "background-position" );
        }
    }
}
