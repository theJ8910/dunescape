let incombat = 0;
const special = parent.frames[0];

//Decides direction
function moveChar() {
    //retreat
    //NOTE: 16 = shift
    if( event.keyCode == 16 && incombat ) {
        moveright();
        incombat = 0;
        newMessage( "You ran away." );
    }
    
    if( !moving ) {
        //scan for enemies to attack
        //NOTE: 32 = Space
        if( event.keyCode == 32 ) {
            if(
                special.weapon.type == "I030" &&
                special.AW          >   0
            ) {
                arrowShoot();
                moving = 1;
            }
            if(
                special.weapon.type == "I030" &&
                special.AW          <= 0
            ) {
                newMessage( "You're out of arrows!" );
            }

            for( let a = 0; a <= document.images.length - 1; a++ ) {

                if( document.images[a].type != undefined ) {
                    if(
                        document.images[a].type == "farmer"      ||
                        document.images[a].type == "cow"         ||
                        document.images[a].type == "rat"         ||
                        document.images[a].type == "goblin"      ||
                        document.images[a].type == "goblin2"     ||
                        document.images[a].type == "man"         ||
                        document.images[a].type == "WhiteKnight" ||
                        document.images[a].type == "spider"      ||
                        document.images[a].type == "skeleton"
                    ) {
                        if(
                            document.images['Player'].style.pixelLeft == document.images[a].style.pixelLeft     &&
                            document.images['Player'].style.pixelTop  == document.images[a].style.pixelTop + 30
                        ) {
                            attack( document.images[a] );
                        }

                        if(
                            document.images['Player'].style.pixelLeft == document.images[a].style.pixelLeft     &&
                            document.images['Player'].style.pixelTop  == document.images[a].style.pixelTop - 30
                        ) {
                            attack( document.images[a] );
                        }

                        if(
                            document.images['Player'].style.pixelTop  == document.images[a].style.pixelTop       &&
                            document.images['Player'].style.pixelLeft == document.images[a].style.pixelLeft + 30
                        ) {
                            attack( document.images[a] );
                        }

                        if(
                            document.images['Player'].style.pixelTop  == document.images[a].style.pixelTop       &&
                            document.images['Player'].style.pixelLeft == document.images[a].style.pixelLeft - 30
                        ) {
                            attack( document.images[a] );
                        }
                    }
                }
            }
        }
        
        lastX = document.images['Player'].style.pixelLeft;
        lastY = document.images['Player'].style.pixelTop;

        //NOTE: Movement is prevented if you would cross a map edge by doing so.
        //NOTE: 37 = left arrow key
        if( event.keyCode == 37 && document.images['Player'].style.pixelLeft !=  30 ){ moveleft();  }
        //NOTE: 38 = up arrow key
        if( event.keyCode == 38 && document.images['Player'].style.pixelTop  !=  30 ){ moveup();    }
        //NOTE: 27 = right arrow key
        if( event.keyCode == 39 && document.images['Player'].style.pixelLeft != 450 ){ moveright(); }
        //NOTE: 40 = down arrow key
        if( event.keyCode == 40 && document.images['Player'].style.pixelTop  != 360 ){ movedown();  }
    }
}

function moveleft() {
    moving = 1;
    setTimeout( () => {
        document.images['Player'].style.pixelLeft = document.images['Player'].style.pixelLeft - 5;
        document.images['Player'].src             = leftMoves[1].src;
        document.images['Shadow'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['Shadow'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['shield'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['shield'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['weapon'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['weapon'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['helmet'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['helmet'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['vest'  ].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['vest'  ].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['cape'  ].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['cape'  ].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['legs'  ].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['legs'  ].style.pixelTop  = document.images['Player'].style.pixelTop;
        weapon.src                                = special.equipWeapon.rot[2].src;
        shield.src                                = special.equipShield.rot[2].src;
        helmet.src                                = special.equipHelmet.rot[2].src;
        vest.src                                  = special.equipVest  .rot[2].src;
        gloves.src                                = special.equipGloves.rot[2].src;
        document.images['gloves'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['gloves'].style.pixelTop  = document.images['Player'].style.pixelTop;
        cape.src                                  = special.equipCape  .rot[2].src;
        legs.src                                  = special.equipLegs  .rot[2].ani1.src;
    }, 100 );
    setTimeout( () => {
        document.images['Player'].style.pixelLeft = document.images['Player'].style.pixelLeft - 5;
        document.images['Player'].src             = leftMoves[0].src;
        document.images['Shadow'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['Shadow'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['shield'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['shield'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['weapon'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['weapon'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['helmet'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['helmet'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['vest'  ].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['vest'  ].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['gloves'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['gloves'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['cape'  ].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['cape'  ].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['legs'  ].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['legs'  ].style.pixelTop  = document.images['Player'].style.pixelTop;
        legs.src                                  = special.equipLegs.rot[2].src;
    }, 200 );
    setTimeout( () => {
        document.images['Player'].style.pixelLeft = document.images['Player'].style.pixelLeft - 5;
        document.images['Player'].src             = leftMoves[2].src;
        document.images['Shadow'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['Shadow'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['shield'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['shield'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['weapon'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['weapon'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['helmet'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['helmet'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['vest'  ].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['vest'  ].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['gloves'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['gloves'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['cape'  ].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['cape'  ].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['legs'  ].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['legs'  ].style.pixelTop  = document.images['Player'].style.pixelTop;
        legs.src                                  = special.equipLegs.rot[2].ani2.src;
    }, 300 );
    setTimeout( () => {
        document.images['Player'].style.pixelLeft = document.images['Player'].style.pixelLeft - 5;
        document.images['Player'].src             = leftMoves[0].src;
        document.images['Shadow'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['Shadow'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['shield'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['shield'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['weapon'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['weapon'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['helmet'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['helmet'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['vest'  ].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['vest'  ].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['gloves'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['gloves'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['cape'  ].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['cape'  ].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['legs'  ].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['legs'  ].style.pixelTop  = document.images['Player'].style.pixelTop;
        legs.src                                  = special.equipLegs.rot[2].src;
    }, 400 );
    setTimeout( () => {
        document.images['Player'].style.pixelLeft = document.images['Player'].style.pixelLeft - 5;
        document.images['Player'].src             = leftMoves[1].src
        document.images['Shadow'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['Shadow'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['shield'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['shield'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['weapon'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['weapon'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['helmet'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['helmet'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['vest'].style.pixelLeft   = document.images['Player'].style.pixelLeft;
        document.images['vest'].style.pixelTop    = document.images['Player'].style.pixelTop;
        document.images['gloves'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['gloves'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['cape'].style.pixelLeft   = document.images['Player'].style.pixelLeft;
        document.images['cape'].style.pixelTop    = document.images['Player'].style.pixelTop;
        document.images['legs'].style.pixelLeft   = document.images['Player'].style.pixelLeft;
        document.images['legs'].style.pixelTop    = document.images['Player'].style.pixelTop;
        legs.src                                  = special.equipLegs.rot[2].ani1.src;
    }, 500 );
    setTimeout( () => {
        document.images['Player'].style.pixelLeft = document.images['Player'].style.pixelLeft - 5;
        moving = 0;
        document.images['Player'].src             = leftMoves[0].src;
        checkstuff();
        document.images['Shadow'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['Shadow'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['shield'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['shield'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['weapon'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['weapon'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['helmet'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['helmet'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['vest'  ].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['vest'  ].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['gloves'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['gloves'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['cape'  ].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['cape'  ].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['legs'  ].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['legs'  ].style.pixelTop  = document.images['Player'].style.pixelTop;
        legs.src                                  = special.equipLegs.rot[2].src;
    }, 600 );
}

function movedown() {
    moving = 1;

    setTimeout( () => {
        document.images['Player'].style.pixelTop  = document.images['Player'].style.pixelTop + 5;
        document.images['Player'].src             = downMoves[1].src;
        document.images['Shadow'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['Shadow'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['shield'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['shield'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['weapon'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['weapon'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['helmet'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['helmet'].style.pixelTop  = document.images['Player'].style.pixelTop + 1;  //NOTE: There is a little bit of head bob on the character when moving down, this is an adjustment.
        document.images['vest'].style.pixelLeft   = document.images['Player'].style.pixelLeft;
        document.images['vest'].style.pixelTop    = document.images['Player'].style.pixelTop;
        document.images['cape'].style.pixelLeft   = document.images['Player'].style.pixelLeft;
        document.images['cape'].style.pixelTop    = document.images['Player'].style.pixelTop;
        document.images['legs'].style.pixelLeft   = document.images['Player'].style.pixelLeft;
        document.images['legs'].style.pixelTop    = document.images['Player'].style.pixelTop;
        weapon.src                                = special.equipWeapon.rot[1].src;
        shield.src                                = special.equipShield.rot[1].src;
        helmet.src                                = special.equipHelmet.rot[1].src;
        vest.src                                  = special.equipVest.rot[1].src;
        gloves.src                                = special.equipGloves.rot[1].src;
        document.images['gloves'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['gloves'].style.pixelTop  = document.images['Player'].style.pixelTop;
        cape.src                                  = special.equipCape.rot[1].src;
        legs.src                                  = special.equipLegs.rot[1].ani1.src;
    }, 100 );
    setTimeout( () => {
        document.images['Player'].style.pixelTop  = document.images['Player'].style.pixelTop + 5;
        document.images['Player'].src             = downMoves[0].src;
        document.images['Shadow'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['Shadow'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['shield'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['shield'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['weapon'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['weapon'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['helmet'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['helmet'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['vest'].style.pixelLeft   = document.images['Player'].style.pixelLeft;
        document.images['vest'].style.pixelTop    = document.images['Player'].style.pixelTop;
        document.images['gloves'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['gloves'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['cape'].style.pixelLeft   = document.images['Player'].style.pixelLeft;
        document.images['cape'].style.pixelTop    = document.images['Player'].style.pixelTop;
        document.images['legs'].style.pixelLeft   = document.images['Player'].style.pixelLeft;
        document.images['legs'].style.pixelTop    = document.images['Player'].style.pixelTop;
        legs.src                                  = special.equipLegs.rot[1].src;
    }, 200 );
    setTimeout( () => {
        document.images['Player'].style.pixelTop  = document.images['Player'].style.pixelTop + 5;
        document.images['Player'].src             = downMoves[2].src;
        document.images['Shadow'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['Shadow'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['shield'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['shield'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['weapon'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['weapon'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['helmet'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['helmet'].style.pixelTop  = document.images['Player'].style.pixelTop - 1;  //NOTE: There is a little bit of head bob on the character when moving up, this is an adjustment.
        document.images['vest'].style.pixelLeft   = document.images['Player'].style.pixelLeft;
        document.images['vest'].style.pixelTop    = document.images['Player'].style.pixelTop;
        document.images['gloves'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['gloves'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['cape'].style.pixelLeft   = document.images['Player'].style.pixelLeft;
        document.images['cape'].style.pixelTop    = document.images['Player'].style.pixelTop;
        document.images['legs'].style.pixelLeft   = document.images['Player'].style.pixelLeft;
        document.images['legs'].style.pixelTop    = document.images['Player'].style.pixelTop;
        legs.src                                  = special.equipLegs.rot[1].ani2.src;
    }, 300 );
    setTimeout( () => {
        document.images['Player'].style.pixelTop  = document.images['Player'].style.pixelTop + 5;
        document.images['Player'].src             = downMoves[0].src;
        document.images['Shadow'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['Shadow'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['shield'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['shield'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['weapon'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['weapon'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['helmet'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['helmet'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['vest'].style.pixelLeft   = document.images['Player'].style.pixelLeft;
        document.images['vest'].style.pixelTop    = document.images['Player'].style.pixelTop;
        document.images['gloves'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['gloves'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['cape'].style.pixelLeft   = document.images['Player'].style.pixelLeft;
        document.images['cape'].style.pixelTop    = document.images['Player'].style.pixelTop;
        document.images['legs'].style.pixelLeft   = document.images['Player'].style.pixelLeft;
        document.images['legs'].style.pixelTop    = document.images['Player'].style.pixelTop;
        legs.src                                  = special.equipLegs.rot[1].src;
    }, 400 );
    setTimeout( () => {
        document.images['Player'].style.pixelTop  = document.images['Player'].style.pixelTop + 5;
        document.images['Player'].src             = downMoves[1].src;
        document.images['Shadow'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['Shadow'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['shield'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['shield'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['weapon'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['weapon'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['helmet'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['helmet'].style.pixelTop  = document.images['Player'].style.pixelTop + 1;
        document.images['vest'].style.pixelLeft   = document.images['Player'].style.pixelLeft;
        document.images['vest'].style.pixelTop    = document.images['Player'].style.pixelTop;
        document.images['gloves'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['gloves'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['cape'].style.pixelLeft   = document.images['Player'].style.pixelLeft;
        document.images['cape'].style.pixelTop    = document.images['Player'].style.pixelTop;
        document.images['legs'].style.pixelLeft   = document.images['Player'].style.pixelLeft;
        document.images['legs'].style.pixelTop    = document.images['Player'].style.pixelTop;
        legs.src                                  = special.equipLegs.rot[1].ani1.src;
    }, 500 );
    setTimeout( () => {
        document.images['Player'].style.pixelTop  = document.images['Player'].style.pixelTop + 5;
        moving = 0;
        document.images['Player'].src             = downMoves[0].src;
        checkstuff();
        document.images['Shadow'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['Shadow'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['shield'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['shield'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['weapon'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['weapon'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['helmet'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['helmet'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['vest'].style.pixelLeft   = document.images['Player'].style.pixelLeft;
        document.images['vest'].style.pixelTop    = document.images['Player'].style.pixelTop;
        document.images['gloves'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['gloves'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['cape'].style.pixelLeft   = document.images['Player'].style.pixelLeft;
        document.images['cape'].style.pixelTop    = document.images['Player'].style.pixelTop;
        cape.src                                  = special.equipCape.rot[1].src;
        document.images['legs'].style.pixelLeft   = document.images['Player'].style.pixelLeft;
        document.images['legs'].style.pixelTop    = document.images['Player'].style.pixelTop;
        legs.src                                  = special.equipLegs.rot[1].src;
    }, 600 );
}

function moveup() {
    moving = 1;
    setTimeout( () => {
        document.images['Player'].style.pixelTop  = document.images['Player'].style.pixelTop - 5;
        document.images['Player'].src             = upMoves[1].src;
        document.images['Shadow'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['Shadow'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['shield'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['shield'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['weapon'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['weapon'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['helmet'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['helmet'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['vest'].style.pixelLeft   = document.images['Player'].style.pixelLeft;
        document.images['vest'].style.pixelTop    = document.images['Player'].style.pixelTop;
        document.images['cape'].style.pixelLeft   = document.images['Player'].style.pixelLeft;
        document.images['cape'].style.pixelTop    = document.images['Player'].style.pixelTop;
        document.images['legs'].style.pixelLeft   = document.images['Player'].style.pixelLeft;
        document.images['legs'].style.pixelTop    = document.images['Player'].style.pixelTop;
        weapon.src                                = special.equipWeapon.rot[3].src;
        shield.src                                = special.equipShield.rot[3].src;
        helmet.src                                = special.equipHelmet.rot[3].src;
        vest.src                                  = special.equipVest.rot[3].src;
        gloves.src                                = special.equipGloves.rot[3].src;
        document.images['gloves'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['gloves'].style.pixelTop  = document.images['Player'].style.pixelTop;
        cape.src                                  = special.equipCape.rot[3].src;
        legs.src                                  = special.equipLegs.rot[3].ani1.src;
    }, 100 );
    setTimeout( () => {
        document.images['Player'].style.pixelTop  = document.images['Player'].style.pixelTop - 5;
        document.images['Player'].src             = upMoves[0].src;
        document.images['Shadow'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['Shadow'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['shield'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['shield'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['weapon'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['weapon'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['helmet'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['helmet'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['vest'].style.pixelLeft   = document.images['Player'].style.pixelLeft;
        document.images['vest'].style.pixelTop    = document.images['Player'].style.pixelTop;
        document.images['gloves'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['gloves'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['cape'].style.pixelLeft   = document.images['Player'].style.pixelLeft;
        document.images['cape'].style.pixelTop    = document.images['Player'].style.pixelTop;
        document.images['legs'].style.pixelLeft   = document.images['Player'].style.pixelLeft;
        document.images['legs'].style.pixelTop    = document.images['Player'].style.pixelTop;
        legs.src                                  = special.equipLegs.rot[3].src;
    }, 200 );
    setTimeout(() => {
        document.images['Player'].style.pixelTop  = document.images['Player'].style.pixelTop - 5;
        document.images['Player'].src             = upMoves[2].src;
        document.images['Shadow'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['Shadow'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['shield'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['shield'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['weapon'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['weapon'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['helmet'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['helmet'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['vest'].style.pixelLeft   = document.images['Player'].style.pixelLeft;
        document.images['vest'].style.pixelTop    = document.images['Player'].style.pixelTop;
        document.images['gloves'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['gloves'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['cape'].style.pixelLeft   = document.images['Player'].style.pixelLeft;
        document.images['cape'].style.pixelTop    = document.images['Player'].style.pixelTop;
        document.images['legs'].style.pixelLeft   = document.images['Player'].style.pixelLeft;
        document.images['legs'].style.pixelTop    = document.images['Player'].style.pixelTop;
        legs.src                                  = special.equipLegs.rot[3].ani2.src;
    }, 300 );
    setTimeout( () => {
        document.images['Player'].style.pixelTop  = document.images['Player'].style.pixelTop - 5;
        document.images['Player'].src             = upMoves[0].src;
        document.images['Shadow'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['Shadow'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['shield'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['shield'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['weapon'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['weapon'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['helmet'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['helmet'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['vest'].style.pixelLeft   = document.images['Player'].style.pixelLeft;
        document.images['vest'].style.pixelTop    = document.images['Player'].style.pixelTop;
        document.images['gloves'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['gloves'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['cape'].style.pixelLeft   = document.images['Player'].style.pixelLeft;
        document.images['cape'].style.pixelTop    = document.images['Player'].style.pixelTop;
        document.images['legs'].style.pixelLeft   = document.images['Player'].style.pixelLeft;
        document.images['legs'].style.pixelTop    = document.images['Player'].style.pixelTop;
        legs.src                                  = special.equipLegs.rot[3].src;
    }, 400 );
    setTimeout( () => {
        document.images['Player'].style.pixelTop  = document.images['Player'].style.pixelTop - 5;
        document.images['Player'].src             = upMoves[1].src;
        document.images['Shadow'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['Shadow'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['shield'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['shield'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['weapon'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['weapon'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['helmet'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['helmet'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['vest'].style.pixelLeft   = document.images['Player'].style.pixelLeft;
        document.images['vest'].style.pixelTop    = document.images['Player'].style.pixelTop;
        document.images['gloves'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['gloves'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['cape'].style.pixelLeft   = document.images['Player'].style.pixelLeft;
        document.images['cape'].style.pixelTop    = document.images['Player'].style.pixelTop;
        document.images['legs'].style.pixelLeft   = document.images['Player'].style.pixelLeft;
        document.images['legs'].style.pixelTop    = document.images['Player'].style.pixelTop;
        legs.src                                  = special.equipLegs.rot[3].ani1.src;
    }, 500 );
    setTimeout( () => {
        document.images['Player'].style.pixelTop = document.images['Player'].style.pixelTop - 5;
        moving = 0;
        document.images['Player'].src = upMoves[0].src;
        checkstuff();
        document.images['Shadow'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['Shadow'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['shield'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['shield'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['weapon'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['weapon'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['helmet'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['helmet'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['vest'].style.pixelLeft   = document.images['Player'].style.pixelLeft;
        document.images['vest'].style.pixelTop    = document.images['Player'].style.pixelTop;
        document.images['gloves'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['gloves'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['cape'].style.pixelLeft   = document.images['Player'].style.pixelLeft;
        document.images['cape'].style.pixelTop    = document.images['Player'].style.pixelTop;
        document.images['legs'].style.pixelLeft   = document.images['Player'].style.pixelLeft;
        document.images['legs'].style.pixelTop    = document.images['Player'].style.pixelTop;
        legs.src                                  = special.equipLegs.rot[3].src;
    }, 600 );
}

function moveright() {
    moving = 1;
    setTimeout( () => {
        document.images['Player'].style.pixelLeft = document.images['Player'].style.pixelLeft + 5;
        document.images['Player'].src             = rightMoves[1].src;
        document.images['Shadow'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['Shadow'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['shield'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['shield'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['weapon'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['weapon'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['helmet'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['helmet'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['vest'].style.pixelLeft   = document.images['Player'].style.pixelLeft;
        document.images['vest'].style.pixelTop    = document.images['Player'].style.pixelTop;
        document.images['gloves'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['gloves'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['cape'].style.pixelLeft   = document.images['Player'].style.pixelLeft;
        document.images['cape'].style.pixelTop    = document.images['Player'].style.pixelTop;
        document.images['legs'].style.pixelLeft   = document.images['Player'].style.pixelLeft;
        document.images['legs'].style.pixelTop    = document.images['Player'].style.pixelTop;
        weapon.src                                = special.equipWeapon.rot[4].src;
        shield.src                                = special.equipShield.rot[4].src;
        helmet.src                                = special.equipHelmet.rot[4].src;
        vest.src                                  = special.equipVest.rot[4].src;
        gloves.src                                = special.equipGloves.rot[4].src;
        cape.src                                  = special.equipCape.rot[4].src;
        legs.src                                  = special.equipLegs.rot[4].ani1.src;
    }, 100 );
    setTimeout( () => {
        document.images['Player'].style.pixelLeft = document.images['Player'].style.pixelLeft + 5;
        document.images['Player'].src             = rightMoves[0].src;
        document.images['Shadow'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['Shadow'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['shield'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['shield'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['weapon'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['weapon'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['helmet'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['helmet'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['vest'].style.pixelLeft   = document.images['Player'].style.pixelLeft;
        document.images['vest'].style.pixelTop    = document.images['Player'].style.pixelTop;
        document.images['gloves'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['gloves'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['cape'].style.pixelLeft   = document.images['Player'].style.pixelLeft;
        document.images['cape'].style.pixelTop    = document.images['Player'].style.pixelTop;
        document.images['legs'].style.pixelLeft   = document.images['Player'].style.pixelLeft;
        document.images['legs'].style.pixelTop    = document.images['Player'].style.pixelTop;
        legs.src                                  = special.equipLegs.rot[4].src;
    }, 200 );
    setTimeout( () => {
        document.images['Player'].style.pixelLeft = document.images['Player'].style.pixelLeft + 5;
        document.images['Player'].src             = rightMoves[2].src;
        document.images['Shadow'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['Shadow'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['shield'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['shield'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['weapon'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['weapon'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['helmet'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['helmet'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['vest'].style.pixelLeft   = document.images['Player'].style.pixelLeft;
        document.images['vest'].style.pixelTop    = document.images['Player'].style.pixelTop;
        document.images['gloves'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['gloves'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['cape'].style.pixelLeft   = document.images['Player'].style.pixelLeft;
        document.images['cape'].style.pixelTop    = document.images['Player'].style.pixelTop;
        document.images['legs'].style.pixelLeft   = document.images['Player'].style.pixelLeft;
        document.images['legs'].style.pixelTop    = document.images['Player'].style.pixelTop;
        legs.src                                  = special.equipLegs.rot[4].ani2.src;
    }, 300 );
    setTimeout( () => {
        document.images['Player'].style.pixelLeft = document.images['Player'].style.pixelLeft + 5;
        document.images['Player'].src             = rightMoves[0].src;
        document.images['Shadow'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['Shadow'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['shield'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['shield'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['weapon'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['weapon'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['helmet'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['helmet'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['vest'].style.pixelLeft   = document.images['Player'].style.pixelLeft;
        document.images['vest'].style.pixelTop    = document.images['Player'].style.pixelTop;
        document.images['gloves'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['gloves'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['cape'].style.pixelLeft   = document.images['Player'].style.pixelLeft;
        document.images['cape'].style.pixelTop    = document.images['Player'].style.pixelTop;
        document.images['legs'].style.pixelLeft   = document.images['Player'].style.pixelLeft;
        document.images['legs'].style.pixelTop    = document.images['Player'].style.pixelTop;
        legs.src                                  = special.equipLegs.rot[4].src;
    }, 400 );
    setTimeout( () => {
        document.images['Player'].style.pixelLeft = document.images['Player'].style.pixelLeft + 5;
        document.images['Player'].src             = rightMoves[1].src;
        document.images['Shadow'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['Shadow'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['shield'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['shield'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['weapon'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['weapon'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['helmet'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['helmet'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['vest'].style.pixelLeft   = document.images['Player'].style.pixelLeft;
        document.images['vest'].style.pixelTop    = document.images['Player'].style.pixelTop;
        document.images['gloves'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['gloves'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['cape'].style.pixelLeft   = document.images['Player'].style.pixelLeft;
        document.images['cape'].style.pixelTop    = document.images['Player'].style.pixelTop;
        document.images['legs'].style.pixelLeft   = document.images['Player'].style.pixelLeft;
        document.images['legs'].style.pixelTop    = document.images['Player'].style.pixelTop;
        legs.src                                  = special.equipLegs.rot[4].ani1.src;
    }, 500 );
    setTimeout( () => {
        document.images['Player'].style.pixelLeft=document.images['Player'].style.pixelLeft + 5;
        moving = 0;
        document.images['Player'].src = rightMoves[0].src;
        checkstuff();
        document.images['Shadow'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['Shadow'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['shield'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['shield'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['weapon'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['weapon'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['helmet'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['helmet'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['vest'].style.pixelLeft   = document.images['Player'].style.pixelLeft;
        document.images['vest'].style.pixelTop    = document.images['Player'].style.pixelTop;
        document.images['gloves'].style.pixelLeft = document.images['Player'].style.pixelLeft;
        document.images['gloves'].style.pixelTop  = document.images['Player'].style.pixelTop;
        document.images['cape'].style.pixelLeft   = document.images['Player'].style.pixelLeft;
        document.images['cape'].style.pixelTop    = document.images['Player'].style.pixelTop;
        document.images['legs'].style.pixelLeft   = document.images['Player'].style.pixelLeft;
        document.images['legs'].style.pixelTop    = document.images['Player'].style.pixelTop;
        legs.src                                  = special.equipLegs.rot[4].src;
    }, 600 );
}

document.onkeydown = moveChar;
