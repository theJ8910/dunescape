/*
This script handles computer Artifical Intelligence (A.I.)
and Player to Computer Combat, and Arrow Shooting.
*/

const special = parent.frames[0];
const game    = parent.frames[1];

var hitOb = 0;
function arrowShoot() {
    special.setAW( -1 );
    arrow.style.pixelLeft = document.images['Player'].style.pixelLeft;
    arrow.style.pixelTop  = document.images['Player'].style.pixelTop;
    if( game.document.images['Player'].src.indexOf( "Front" ) != -1 ) { arrowDown();  }
    if( game.document.images['Player'].src.indexOf( "Back"  ) != -1 ) { arrowUp();    }
    if( game.document.images['Player'].src.indexOf( "Left"  ) != -1 ) { arrowLeft();  }
    if( game.document.images['Player'].src.indexOf( "Right" ) != -1 ) { arrowRight(); }
}

function arrowUp() {
    arrow.style.pixelTop = arrow.style.pixelTop - 30;
    arrow.src            = special.additions[400].rot[1].src;
    setTimeout( () => {
        arrow.style.pixelTop = arrow.style.pixelTop - 30;
        checkArrow( 'arrowUp()' );
    }, 100 );
    setTimeout( () => {
        arrow.style.pixelTop = arrow.style.pixelTop - 30;
        checkArrow( 'arrowUp()' );
    }, 200 );
    setTimeout( () => {
        arrow.style.pixelTop = arrow.style.pixelTop - 30;
        checkArrow( 'arrowUp()' );
    }, 300 );
    setTimeout( () => {
        arrow.style.pixelTop = arrow.style.pixelTop - 30;
        checkArrow( 'arrowUp()' );
    }, 400 );
    setTimeout( () => {
        arrow.style.pixelTop = arrow.style.pixelTop - 30;
        checkArrow( 'arrowUp()' );
    }, 500 );
    setTimeout( () => {
        if( hitOb ) {
            hitOb = 0;
        }
        moving = 0;
        arrow.src = special.additions[401].rot[1].src;
    }, 600 );
}

function arrowDown() {
    arrow.style.pixelTop = arrow.style.pixelTop + 30;
    arrow.src            = special.additions[400].rot[3].src;

    setTimeout( () => {
        arrow.style.pixelTop = arrow.style.pixelTop + 30;
        checkArrow( 'arrowDown()' );
    }, 100 );
    setTimeout( () => {
        arrow.style.pixelTop = arrow.style.pixelTop + 30;
        checkArrow( 'arrowDown()' );
    }, 200 );
    setTimeout( () => {
        arrow.style.pixelTop = arrow.style.pixelTop + 30;
        checkArrow( 'arrowDown()' );
    }, 300 );
    setTimeout( () => {
        arrow.style.pixelTop = arrow.style.pixelTop + 30;
        checkArrow( 'arrowDown()' );
    }, 400 );
    setTimeout( () => {
        arrow.style.pixelTop = arrow.style.pixelTop + 30;
        checkArrow( 'arrowDown()' );
    }, 500 );
    setTimeout( () => {
        if( hitOb ) {
            hitOb = 0;
        }
        moving = 0;
        arrow.src = special.additions[401].rot[1].src;
    }, 600 );
}

function arrowLeft() {
    arrow.style.pixelLeft = arrow.style.pixelLeft - 30;
    arrow.src             = special.additions[400].rot[4].src;

    setTimeout( () => {
        arrow.style.pixelLeft = arrow.style.pixelLeft - 30;
        checkArrow( 'arrowLeft()' );
    }, 100 );

    setTimeout( () => {
        arrow.style.pixelLeft = arrow.style.pixelLeft - 30;
        checkArrow( 'arrowLeft()' );
    }, 200 );
    setTimeout( () => {
        arrow.style.pixelLeft = arrow.style.pixelLeft - 30;
        checkArrow( 'arrowLeft()' );
    }, 300 );
    setTimeout( () => {
        arrow.style.pixelLeft = arrow.style.pixelLeft - 30;
        checkArrow( 'arrowLeft()' );
    }, 400 );
    setTimeout( () => {
        arrow.style.pixelLeft = arrow.style.pixelLeft - 30;
        checkArrow( 'arrowLeft()' );
    }, 500 );
    setTimeout( () => {
        if( hitOb ) {
            hitOb = 0;
        }
        moving = 0;
        arrow.src = special.additions[401].rot[1].src;
    }, 600 );
}

function arrowRight() {
    arrow.style.pixelLeft = arrow.style.pixelLeft + 30;
    arrow.src             = special.additions[400].rot[2].src;

    setTimeout( () => {
        arrow.style.pixelLeft = arrow.style.pixelLeft + 30;
        checkArrow( 'arrowRight()' );
    }, 100 );
    setTimeout( () => {
        arrow.style.pixelLeft = arrow.style.pixelLeft + 30;
        checkArrow( 'arrowRight()' )
    }, 200 );
    setTimeout( () => {
        arrow.style.pixelLeft = arrow.style.pixelLeft + 30;
        checkArrow( 'arrowRight()' );
    }, 300 );
    setTimeout( () => {
        arrow.style.pixelLeft = arrow.style.pixelLeft + 30;
        checkArrow( 'arrowRight()' );
    }, 400 );
    setTimeout( () => {
        arrow.style.pixelLeft = arrow.style.pixelLeft + 30;
        checkArrow( 'arrowRight()' );
    }, 500 );
    setTimeout( () => {
        if( hitOb ) {
            hitOb = 0;
        }
        moving = 0;
        arrow.src = special.additions[401].rot[1].src;
    }, 600 );
}

function checkArrow( dir ) {
    if( !hitOb ) {
        if( arrow.style.pixelTop  ==   0 ) { moving = 0; arrow.style.pixelLeft = -60; arrow.style.pixelTop = -60; }
        if( arrow.style.pixelLeft == 480 ) { moving = 0; arrow.style.pixelLeft = -60; arrow.style.pixelTop = -60; }
        if( arrow.style.pixelTop  == 390 ) { moving = 0; arrow.style.pixelLeft = -60; arrow.style.pixelTop = -60; }
        if( arrow.style.pixelLeft ==   0 ) { moving = 0; arrow.style.pixelLeft = -60; arrow.style.pixelTop = -60; }
        for( n = 0; n <= document.images.length-1; n++ ) {
            //Arrow on Wall Tile
            if( document.images[n].type != undefined && document.images[n].type == "Wall" ) {
                //Arrow on tile
                if(
                    arrow.style.pixelLeft == document.images[n].style.pixelLeft &&
                    arrow.style.pixelTop  == document.images[n].style.pixelTop
                ) {
                    moving                =   0;
                    arrow.style.pixelLeft = -60;
                    arrow.style.pixelTop  = -60;
                }
            }

            //Arrow on enemy
            if(
                document.images[n].type != undefined &&
                (
                    document.images[n].type == "farmer"      ||
                    document.images[n].type == "cow"         ||
                    document.images[n].type == "goblin2"     ||
                    document.images[n].type == "rat"         ||
                    document.images[n].type == "man"         ||
                    document.images[n].type == "goblin"      ||
                    document.images[n].type == "WhiteKnight" ||
                    document.images[n].type == "spider"
                )
            ) {
                //Arrow on tile
                if(
                    arrow.style.pixelLeft == document.images[n].style.pixelLeft &&
                    arrow.style.pixelTop  == document.images[n].style.pixelTop
                ) {
                    randomAdd = Math.floor( Math.random() * 3 );
                    amount = special.Astats + 3 + randomAdd;
                    var EHP = parseFloat( document.images[n].HP ) - amount;
                    document.images[n].HP = "" + EHP;
                    if( EHP <= 0 ) {
                        moving = 0
                        incombat = 0
                        newMessage( "You attack the enemy and it dies." );
                        if( document.images[n].type == "farmer" ) {
                            theNextOne = randomItem( "I000", "I057", "I007", "I029", "I160" );
                            document.images[n].src   = theNextOne.src;
                            document.images[n].type  = theNextOne.type;
                            document.images[n].worth = "18";
                        }

                        if( document.images[n].type == "cow" ) {
                            theNextOne = randomItem( "I201", "I115" );
                            document.images[n].src   = theNextOne.src;
                            document.images[n].type  = theNextOne.type;
                            document.images[n].worth = "40";
                        }

                        if( document.images[n].type == "WhiteKnight" ) {
                            theNextOne = randomItem( "I171", "I012", "I181", "I029", "I186" );
                            document.images[n].src   = theNextOne.src;
                            document.images[n].type  = theNextOne.type;
                            document.images[n].worth = "40";
                        }

                        if( document.images[n].type == "goblin2" ) {
                            theNextOne               = randomItem( "I000", "I150", "I029" );
                            document.images[n].src   = theNextOne.src;
                            document.images[n].type  = theNextOne.type;
                            document.images[n].worth = "20"
                        }

                        if( document.images[n].type == "rat" ) {
                            theNextOne               = randomItem( "I000", "I201", "I029" );
                            document.images[n].src   = theNextOne.src;
                            document.images[n].type  = theNextOne.type;
                            document.images[n].worth = "4";
                        } else if( document.images[n].type == "goblin" ) {
                            theNextOne               = randomItem( "I000","I021","I002","I029" );
                            document.images[n].src   = theNextOne.src;
                            document.images[n].type  = theNextOne.type;
                            document.images[n].worth = "18";
                        }

                        else if( document.images[n].type == "spider" ) {
                            theNextOne = randomItem( "I000", "I029" );
                            document.images[n].src   = theNextOne.src;
                            document.images[n].type  = theNextOne.type;
                            document.images[n].worth = "1";
                        } else if( document.images[n].type == "man" ) {
                            theNextOne = randomItem( "I000", "I001", "I029" );
                            document.images[n].src   = theNextOne.src;
                            document.images[n].type  = theNextOne.type;
                            document.images[n].worth = "7";
                        }

                        special.setEXP( parseFloat( document.images[n].exp ) );
                    } else {
                        chase( document.images[n] );
                        newMessage( "You attack the enemy and he suffers " + amount + " damage!" );
                    }
                    moving = 0;
                    arrow.style.pixelLeft = -60;
                    arrow.style.pixelTop  = -60;
                }
            }
        }
    }
}





















//Check enemy obstructions
function checkOb( enemy ) {
    for( m = 0; m <= document.images.length - 1; m++ ) {
        //Wall Tile
        if(
            document.images[m].type != undefined &&
            document.images[m].type == "Wall"
        ) {
            //Enemy on tile
            if(
                enemy.style.pixelLeft == document.images[m].style.pixelLeft &&
                enemy.style.pixelTop  == document.images[m].style.pixelTop
            ) {
                enemy.style.pixelLeft = enemy.lastX;
                enemy.style.pixelTop  = enemy.lastY;
            }
        }

        //Water title
        if( document.images[m].type != undefined && document.images[m].type == "Water" ) {
            //Enemy on tile
            if(
                enemy.style.pixelLeft == document.images[m].style.pixelLeft &&
                enemy.style.pixelTop  == document.images[m].style.pixelTop
            ) {
                newMessage( "An enemy drowned..." )
                enemy.style.pixelLeft = -30;
                enemy.style.pixelTop  = -30;
                enemy.type            = "I000";
            }
        }

        //Enemy on Player(it can happen)
        if(
            document.images[m].type != undefined &&
            document.images[m].type == "Play"
        ) {
            //Enemy on tile
            if(
                enemy.style.pixelLeft == document.images[m].style.pixelLeft &&
                enemy.style.pixelTop  == document.images[m].style.pixelTop
            ) {
                enemy.style.pixelLeft = enemy.lastX;
                enemy.style.pixelTop  = enemy.lastY;
            }
        }
    }
}









//Order enemy to move to the left
function enemyMoveleft( enemy ) {
    enemy.style.pixelLeft = enemy.style.pixelLeft - 30;
    checkOb( enemy );
    if(
        document.images['Player'].style.pixelTop  == enemy.style.pixelTop - 30 &&
        document.images['Player'].style.pixelLeft == enemy.style.pixelLeft
    ) {
        enemyAttack( enemy );
    }
    if(
        document.images['Player'].style.pixelTop  == enemy.style.pixelTop + 30 &&
        document.images['Player'].style.pixelLeft == enemy.style.pixelLeft
    ) {
        enemyAttack( enemy );
    }
    if(
        document.images['Player'].style.pixelLeft == enemy.style.pixelLeft - 30 &&
        document.images['Player'].style.pixelTop  == enemy.style.pixelTop
    ) {
        enemyAttack( enemy );
    }
    if(
        document.images['Player'].style.pixelLeft == enemy.style.pixelLeft + 30 &&
        document.images['Player'].style.pixelTop  == enemy.style.pixelTop
    ) {
        enemyAttack( enemy );
    }
}

//Order enemy to move up
function enemyMoveup( enemy ) {
    enemy.style.pixelTop = enemy.style.pixelTop - 30;
    checkOb( enemy );
    if(
        document.images['Player'].style.pixelLeft == enemy.style.pixelLeft - 30 &&
        document.images['Player'].style.pixelTop  == enemy.style.pixelTop
    ) {
        enemyAttack( enemy );
    }
    if(
        document.images['Player'].style.pixelTop  == enemy.style.pixelTop + 30 &&
        document.images['Player'].style.pixelLeft == enemy.style.pixelLeft
    ) {
        enemyAttack( enemy );
    }
    if(
        document.images['Player'].style.pixelTop  == enemy.style.pixelTop - 30 &&
        document.images['Player'].style.pixelLeft == enemy.style.pixelLeft
    ) {
        enemyAttack( enemy );
    }
    if(
        document.images['Player'].style.pixelLeft == enemy.style.pixelLeft + 30 &&
        document.images['Player'].style.pixelTop  == enemy.style.pixelTop
    ) {
        enemyAttack( enemy );
    }
}


//Order enemy to move down
function enemyMovedown( enemy ) {
    enemy.style.pixelTop = enemy.style.pixelTop + 30;
    checkOb( enemy );
    if(
        document.images['Player'].style.pixelLeft == enemy.style.pixelLeft - 30 &&
        document.images['Player'].style.pixelTop  == enemy.style.pixelTop
    ) {
        enemyAttack(enemy)
    }
    if(
        document.images['Player'].style.pixelTop  == enemy.style.pixelTop + 30 &&
        document.images['Player'].style.pixelLeft == enemy.style.pixelLeft
    ) {
        enemyAttack(enemy)
    }
    if(
        document.images['Player'].style.pixelTop  == enemy.style.pixelTop - 30 &&
        document.images['Player'].style.pixelLeft == enemy.style.pixelLeft
    ) {
        enemyAttack( enemy );
    }
    if(
        document.images['Player'].style.pixelLeft == enemy.style.pixelLeft + 30 &&
        document.images['Player'].style.pixelTop  == enemy.style.pixelTop
    ) {
        enemyAttack( enemy );
    }
}

//Order Enemy to move to the right
function enemyMoveright( enemy ) {
    //NOTE: BUG here, we're doing enemy collision detection and resolution before the enemy has moved.
    checkOb( enemy );
    enemy.style.pixelLeft = enemy.style.pixelLeft + 30;
    if(
        document.images['Player'].style.pixelTop  == enemy.style.pixelTop + 30 &&
        document.images['Player'].style.pixelLeft == enemy.style.pixelLeft
    ) {
        enemyAttack( enemy );
    }
    if(
        document.images['Player'].style.pixelTop  == enemy.style.pixelTop - 30 &&
        document.images['Player'].style.pixelLeft == enemy.style.pixelLeft
    ) {
        enemyAttack( enemy );
    }
    if(
        document.images['Player'].style.pixelLeft == enemy.style.pixelLeft - 30 &&
        document.images['Player'].style.pixelTop  == enemy.style.pixelTop
    ) {
        enemyAttack( enemy );
    }
    if(
        document.images['Player'].style.pixelLeft == enemy.style.pixelLeft + 30 &&
        document.images['Player'].style.pixelTop  == enemy.style.pixelTop
    ) {
        enemyAttack( enemy );
    }
}


//Follow and attack player
function chase( enemy ) {
    enemy.lastX = enemy.style.pixelLeft;
    enemy.lastY = enemy.style.pixelTop;

    if( document.images['Player'].style.pixelTop < enemy.style.pixelTop ) {
        enemyMoveup( enemy );
        return false;
    }

    if( document.images['Player'].style.pixelTop > enemy.style.pixelTop ) {
        enemyMovedown( enemy );
        return false;
    }

    if( document.images['Player'].style.pixelLeft > enemy.style.pixelLeft ) {
        enemyMoveright( enemy );
        return false;
    }

    if( document.images['Player'].style.pixelLeft < enemy.style.pixelLeft ) {
        enemyMoveleft( enemy );
        return false;
    }
}




//Enemy attacks player
function enemyAttack( enemy ) {
    randomAdd = Math.floor( Math.random() * 3 )
    amount = parseFloat( enemy.attack ) + randomAdd - special.defense;
    if( amount <= 0 ) {
        amount = 1;
    }
    special.setHP( -amount );
    newMessage( "You are attacked by an enemy and suffer " + amount + " damage!" );
    thisone = enemy;
    if(
        document.images['Player'].style.pixelLeft == enemy.style.pixelLeft     &&
        document.images['Player'].style.pixelTop  == enemy.style.pixelTop - 30
    ) {
        incombat = 1;
        moving   = 1;
        setTimeout( () => {
            attack( thisone );
        }, 1000 );
    }

    if(
        document.images['Player'].style.pixelLeft == enemy.style.pixelLeft     &&
        document.images['Player'].style.pixelTop  == enemy.style.pixelTop + 30
    ) {
        incombat = 1;
        moving   = 1;
        setTimeout( () => {
            attack( thisone );   
        }, 1000 );
    }

    if(
        document.images['Player'].style.pixelLeft == enemy.style.pixelLeft - 30 &&
        document.images['Player'].style.pixelTop  == enemy.style.pixelTop
    ) {
        incombat = 1;
        moving   = 1;
        setTimeout( () => {
            attack( thisone );
        }, 1000 );
    }

    if(
        document.images['Player'].style.pixelLeft == enemy.style.pixelLeft + 30 &&
        document.images['Player'].style.pixelTop  == enemy.style.pixelTop
    ) {
        incombat = 1;
        moving   = 1;
        setTimeout( () => {
            attack( thisone );
        }, 1000 );
    }
}

var thisone = 0;

//Player atacks enemy
function attack( enemy ) {
    randomAdd = Math.floor( Math.random() * 3 );
    amount = special.attack + randomAdd - parseFloat( enemy.defense );
    if( amount <= 0 ) {
        amount = 1;
    }
    var EHP = parseFloat( enemy.HP ) - amount;
    enemy.HP = "" + EHP;
    if( EHP <= 0 ) {
        moving = 0
        incombat = 0
        newMessage( "You attack the enemy and it dies." );
        if( enemy.type == "farmer" ) {
            theNextOne  = randomItem( "I000", "I057", "I007", "I029", "I160" );
            enemy.src   = theNextOne.src;
            enemy.type  = theNextOne.type;
            enemy.worth = "18";
        }

        if( enemy.type == "cow" ) {
            theNextOne  = randomItem( "I201", "I115" );
            enemy.src   = theNextOne.src;
            enemy.type  = theNextOne.type;
            enemy.worth = "0";
        }

        if( enemy.type == "goblin2" ) {
            theNextOne  = randomItem( "I000", "I150", "I029" );
            enemy.src   = theNextOne.src;
            enemy.type  = theNextOne.type;
            enemy.worth = "20";
        }

        if( enemy.type == "WhiteKnight" ) {
            //NOTE: There's a BUG here where it drops a bronze large helmet ("I170") instead of an iron large helmet ("I171").
            //      This was fixed for the case when an arrow kills a white knight, but not for the case where he dies to melee.
            theNextOne  = randomItem( "I170","I012","I181","I029","I186" );
            enemy.src   = theNextOne.src;
            enemy.type  = theNextOne.type;
            enemy.worth = "40";
        }
        if( enemy.type == "rat" ) {
            theNextOne  = randomItem( "I000", "I201", "I029" );
            enemy.src   = theNextOne.src;
            enemy.type  = theNextOne.type;
            enemy.worth = "4";
        } else if( enemy.type == "goblin" ) {
            theNextOne  = randomItem( "I000", "I021", "I002", "I029" );
            enemy.src   = theNextOne.src;
            enemy.type  = theNextOne.type;
            enemy.worth = "18";
        } else if( enemy.type == "spider" ) {
            theNextOne  = randomItem( "I000", "I029" );
            enemy.src   = theNextOne.src;
            enemy.type  = theNextOne.type;
            enemy.worth = "1";
        } else if( enemy.type == "man" ) {
            theNextOne  = randomItem( "I000", "I001", "I029" );
            enemy.src   = theNextOne.src;
            enemy.type  = theNextOne.type;
            enemy.worth = "7";
        }

        special.setEXP( parseFloat( enemy.exp ) );
    } else {
        thisone = enemy;
        if(
            document.images['Player'].style.pixelLeft == enemy.style.pixelLeft     &&
            document.images['Player'].style.pixelTop  == enemy.style.pixelTop - 30
        ) {
            incombat = 1;
            moving   = 1;
            setTimeout( () => {
                enemyAttack( thisone );
            }, 1000 );
            newMessage( "You attack the enemy and he suffers " + amount + " damage!" );
        }
        if(
            document.images['Player'].style.pixelLeft == enemy.style.pixelLeft     &&
            document.images['Player'].style.pixelTop  == enemy.style.pixelTop + 30
        ) {
            incombat = 1;
            moving   = 1;
            setTimeout( () => {
                enemyAttack( thisone );
            }, 1000 );
            newMessage( "You attack the enemy and he suffers " + amount + " damage!" );
        }
        if(
            document.images['Player'].style.pixelLeft == enemy.style.pixelLeft - 30 &&
            document.images['Player'].style.pixelTop  == enemy.style.pixelTop
        ) {
            incombat = 1;
            moving   = 1;
            setTimeout( () => {
                enemyAttack( thisone );
            }, 1000 );
            newMessage( "You attack the enemy and he suffers " + amount + " damage!" );
        }
        if(
            document.images['Player'].style.pixelLeft == enemy.style.pixelLeft + 30 &&
            document.images['Player'].style.pixelTop  == enemy.style.pixelTop
        ) {
            incombat = 1;
            moving   = 1;
            setTimeout( () => {
                enemyAttack( thisone );
            }, 1000 );
            newMessage( "You attack the enemy and he suffers " + amount + " damage!" );
        }
    }

}
