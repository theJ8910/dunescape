//Scenery Usage-or the onclick function.
const special = parent.frames[0];

//For use on the S025 and S026 scenery objects
function sign( message ) {
    newMessage( message );
}

//For use on the cow enemy object (cows are the exception to the interactive items)
function cowIt() {
    if( special.itemInUse.type == "I159" ) {
        if(
            document.images['Player'].style.pixelLeft == this.style.pixelLeft     &&
            document.images['Player'].style.pixelTop  == this.style.pixelTop - 30
        ) {
            newItem = {};
            if( special.itemInUse.type == "I159" ) {
                newItem.src  = "graphics/items/I059.gif";
                newItem.type = "I059";
            }

            special.dropItem();
            special.recieveItems( newItem );
            newMessage( "You fill the bucket with calcium rich milk." );
        }

        if(
            document.images['Player'].style.pixelLeft == this.style.pixelLeft     &&
            document.images['Player'].style.pixelTop  == this.style.pixelTop + 30
        ) {
            newItem = {};
            if( special.itemInUse.type == "I159" ) {
                newItem.src  = "graphics/items/I059.gif";
                newItem.type = "I059";
            }

            special.dropItem();
            special.recieveItems( newItem );
            newMessage( "You fill the bucket with calcium rich milk." );
        }

        if(
            document.images['Player'].style.pixelLeft == this.style.pixelLeft - 30 &&
            document.images['Player'].style.pixelTop==this.style.pixelTop
        ) {
            newItem = {};
            if( special.itemInUse.type == "I159" ) {
                newItem.src  = "graphics/items/I059.gif";
                newItem.type = "I059";
            }

            special.dropItem();
            special.recieveItems( newItem );
            newMessage( "You fill the bucket with calcium rich milk." );
        }

        if(
            document.images['Player'].style.pixelLeft == this.style.pixelLeft + 30 &&
            document.images['Player'].style.pixelTop  == this.style.pixelTop
        ) {
            newItem = new Object();
            if( special.itemInUse.type == "I159" ) {
                newItem.src  = "graphics/items/I059.gif";
                newItem.type = "I059";
            }

            special.dropItem();
            special.recieveItems( newItem );
            newMessage( "You fill the bucket with calcium rich milk." );
        }
    }
}

//For use on the S018 scenery object 
function well() {
    if( special.itemInUse.type == "I159" ) {
        if(
            document.images['Player'].style.pixelLeft == this.style.pixelLeft     &&
            document.images['Player'].style.pixelTop  == this.style.pixelTop - 30
        ) {
            newItem = {};
            if( special.itemInUse.type == "I159" ) {
                newItem.src  = "graphics/items/I161.gif";
                newItem.type = "I161";
            }

            special.dropItem();
            special.recieveItems( newItem );
            newMessage( "You fill the bucket with water." );
        }

        if(
            document.images['Player'].style.pixelLeft == this.style.pixelLeft     &&
            document.images['Player'].style.pixelTop  == this.style.pixelTop + 30
        ) {
            newItem = {};
            if( special.itemInUse.type == "I159" ) {
                newItem.src  = "graphics/items/I161.gif";
                newItem.type = "I161";
            }

            special.dropItem();
            special.recieveItems( newItem );
            newMessage( "You fill the bucket with water." );
        }

        if(
            document.images['Player'].style.pixelLeft == this.style.pixelLeft - 30 &&
            document.images['Player'].style.pixelTop==this.style.pixelTop
        ) {
            newItem = new Object();
            if( special.itemInUse.type == "I159" ) {
                newItem.src  = "graphics/items/I161.gif";
                newItem.type = "I161";
            }

            special.dropItem();
            special.recieveItems( newItem );
            newMessage( "You fill the bucket with water." );
        }

        if(
            document.images['Player'].style.pixelLeft == this.style.pixelLeft + 30 &&
            document.images['Player'].style.pixelTop  == this.style.pixelTop
        ) {
            newItem=new Object()
            if(special.itemInUse.type == "I159") {
                newItem.src="graphics/items/I161.gif"
                newItem.type="I161"
            }

            special.dropItem();
            special.recieveItems( newItem );
            newMessage( "You fill the bucket with water." );
        }
    }
}

// For use on the S003 scenery object
function potatoe() {
    if(
        document.images['Player'].style.pixelLeft == this.style.pixelLeft     &&
        document.images['Player'].style.pixelTop  == this.style.pixelTop - 30
    ) {
        newMessage( "You pick the potatoe." );
        newItem      = {};
        newItem.src  = "graphics/items/I112.gif";
        newItem.type = "I112";
        special.recieveItems( newItem );
    }

    if(
        document.images['Player'].style.pixelLeft == this.style.pixelLeft     &&
        document.images['Player'].style.pixelTop  == this.style.pixelTop + 30
    ) {
        newMessage( "You pick the potatoe." );
        newItem      = {};
        newItem.src  = "graphics/items/I112.gif";
        newItem.type = "I112";
        special.recieveItems( newItem );
    }

    if(
        document.images['Player'].style.pixelLeft == this.style.pixelLeft - 30 &&
        document.images['Player'].style.pixelTop  == this.style.pixelTop
    ) {
        newMessage( "You pick the potatoe." );
        newItem      = {};
        newItem.src  = "graphics/items/I112.gif";
        newItem.type = "I112";
        special.recieveItems( newItem );
    }

    if(
        document.images['Player'].style.pixelLeft == this.style.pixelLeft + 30 &&
        document.images['Player'].style.pixelTop  == this.style.pixelTop
    ) {
        newMessage( "You pick the potatoe." );
        newItem      = {};
        newItem.src  = "graphics/items/I112.gif";
        newItem.type = "I112";
        special.recieveItems( newItem );
    }
}





// For use on the S002 scenery object
function grain() {
    if(
        document.images['Player'].style.pixelLeft == this.style.pixelLeft     &&
        document.images['Player'].style.pixelTop  == this.style.pixelTop - 30
    ) {
        newMessage( "You pick the wheat and get some grain." );
        newItem      = {};
        newItem.src  = "graphics/items/I057.gif";
        newItem.type = "I057";
        special.recieveItems( newItem );
    }

    if(
        document.images['Player'].style.pixelLeft == this.style.pixelLeft     &&
        document.images['Player'].style.pixelTop  == this.style.pixelTop + 30
    ) {
        newMessage( "You pick the wheat and get some grain." );
        newItem      = {};
        newItem.src  = "graphics/items/I057.gif";
        newItem.type = "I057";
        special.recieveItems( newItem );
    }

    if(
        document.images['Player'].style.pixelLeft == this.style.pixelLeft - 30 &&
        document.images['Player'].style.pixelTop  == this.style.pixelTop
    ) {
        newMessage( "You pick the wheat and get some grain." );
        newItem      =  {};
        newItem.src  = "graphics/items/I057.gif";
        newItem.type = "I057";
        special.recieveItems( newItem );
    }

    if(
        document.images['Player'].style.pixelLeft == this.style.pixelLeft + 30 &&
        document.images['Player'].style.pixelTop  == this.style.pixelTop
    ) {
        newMessage( "You pick the wheat and get some grain." );
        newItem      = {};
        newItem.src  = "graphics/items/I057.gif";
        newItem.type = "I057";
        special.recieveItems( newItem );
    }
}




//For use on the S037 scenery objects
function cradle() {
    if( special.itemInUse.type == "I057" ) {
        if( document.images['Player'].style.pixelLeft == this.style.pixelLeft     &&
            document.images['Player'].style.pixelTop  == this.style.pixelTop - 30
        ) {
            special.dropItem();
            newMessage( "The wheat slides down into the chute." );
            special.flourInChute = 1;
        }

        if(
            document.images['Player'].style.pixelLeft == this.style.pixelLeft     &&
            document.images['Player'].style.pixelTop  == this.style.pixelTop + 30
        ) {
            special.dropItem();
            newMessage( "The wheat slides down into the chute." );
            special.flourInChute = 1;
        }

        if(
            document.images['Player'].style.pixelLeft == this.style.pixelLeft - 30 &&
            document.images['Player'].style.pixelTop  == this.style.pixelTop
        ) {
            special.dropItem();
            newMessage( "The wheat slides down into the chute." );
            special.flourInChute = 1;
        }

        if(
            document.images['Player'].style.pixelLeft == this.style.pixelLeft + 30 &&
            document.images['Player'].style.pixelTop  == this.style.pixelTop
        ) {
            special.dropItem();
            newMessage( "The wheat slides down into the chute." );
            special.flourInChute = 1;
        }
    }
}




//For use on the S045 scenery objects
function chute() {
    if( special.itemInUse.type == "I054" && this.type != "Wall" ) {
        if(
            document.images['Player'].style.pixelLeft == this.style.pixelLeft     &&
            document.images['Player'].style.pixelTop  == this.style.pixelTop - 30
        ) {
            special.dropItem();
            newMessage( "You put the flour in the pot." );
            special.flourInChute = 0;

            var newItem  = {};
            newItem.src  = "graphics/items/I056.gif";
            newItem.type = "I056";
            special.recieveItems( newItem );

            this.type = "Wall";
            this.src  = "../graphics/scenery/S039.gif";
        }

        if(
            document.images['Player'].style.pixelLeft == this.style.pixelLeft     &&
            document.images['Player'].style.pixelTop  == this.style.pixelTop + 30
        ) {
            special.dropItem();
            newMessage( "You put the flour in the pot." );
            special.flourInChute = 0;

            var newItem  = {};
            newItem.src  = "graphics/items/I056.gif";
            newItem.type = "I056";
            special.recieveItems( newItem );

            this.type = "Wall";
            this.src  = "../graphics/scenery/S039.gif";
        }

        if(
            document.images['Player'].style.pixelLeft == this.style.pixelLeft - 30 &&
            document.images['Player'].style.pixelTop  == this.style.pixelTop
        ) {
            special.dropItem();
            newMessage( "You put the flour in the pot." );
            special.flourInChute = 0;

            var newItem  = {};
            newItem.src  = "graphics/items/I056.gif";
            newItem.type = "I056";
            special.recieveItems( newItem );
            
            this.type = "Wall";
            this.src  = "../graphics/scenery/S039.gif";
        }

        if(
            document.images['Player'].style.pixelLeft == this.style.pixelLeft + 30 &&
            document.images['Player'].style.pixelTop  == this.style.pixelTop
        ) {
            special.dropItem();
            newMessage( "You put the flour in the pot." );
            special.flourInChute = 0;
            
            var newItem  = {};
            newItem.src  = "graphics/items/I056.gif";
            newItem.type = "I056";
            special.recieveItems( newItem );

            this.type = "Wall";
            this.src  = "../graphics/scenery/S039.gif";
        }
    }
}





//To be used on the S016 or S017 scenery objects
function fountain() {
    if(
        special.itemInUse.type == "I055" ||
        special.itemInUse.type == "I159"
    ) {
        if(
            document.images['Player'].style.pixelLeft == this.style.pixelLeft     &&
            document.images['Player'].style.pixelTop  == this.style.pixelTop - 30
        ) {
            newItem = {};
            if( special.itemInUse.type == "I055" ) {
                newItem.src  = "graphics/items/I160.gif";
                newItem.type = "I160";
            }

            if( special.itemInUse.type == "I159" ) {
                newItem.src  = "graphics/items/I161.gif";
                newItem.type = "I161";
            }
            special.dropItem();
            special.recieveItems( newItem );
            newMessage( "You put some water in the container." );
        }

        if(
            document.images['Player'].style.pixelLeft == this.style.pixelLeft     &&
            document.images['Player'].style.pixelTop  == this.style.pixelTop + 30
        ) {
            newItem = {};
            if( special.itemInUse.type == "I055" ) {
                newItem.src  = "graphics/items/I160.gif";
                newItem.type = "I160";
            }

            if( special.itemInUse.type == "I159" ) {
                newItem.src  = "graphics/items/I161.gif";
                newItem.type = "I161";
            }
            special.dropItem();
            special.recieveItems( newItem );
            newMessage( "You put some water in the container." );
        }

        if(
            document.images['Player'].style.pixelLeft == this.style.pixelLeft - 30 &&
            document.images['Player'].style.pixelTop  == this.style.pixelTop
        ) {
            newItem = {};
            if( special.itemInUse.type == "I055") {
                newItem.src  = "graphics/items/I160.gif";
                newItem.type = "I160";
            }

            if( special.itemInUse.type == "I159" ) {
                newItem.src  = "graphics/items/I161.gif";
                newItem.type = "I161";
            }
            special.dropItem();
            special.recieveItems( newItem );
            newMessage( "You put some water in the container." );
        }

        if(
            document.images['Player'].style.pixelLeft == this.style.pixelLeft + 30 &&
            document.images['Player'].style.pixelTop  == this.style.pixelTop
        ) {
            newItem = {};
            if( special.itemInUse.type == "I055" ) {
                newItem.src  = "graphics/items/I160.gif";
                newItem.type = "I160";
            }

            if( special.itemInUse.type == "I159" ) {
                newItem.src  = "graphics/items/I161.gif";
                newItem.type = "I161";
            }
            special.dropItem();
            special.recieveItems( newItem );
            newMessage( "You put some water in the container." );
        }
    }
}


function treespec() {
    if(this.type == "S014s" ) {
        if( special.itemInUse.type == "I027" ) {
            if(
                document.images['Player'].style.pixelLeft == this.style.pixelLeft     &&
                document.images['Player'].style.pixelTop  == this.style.pixelTop - 30
            ) {
                newMessage( "Woah! That thing is on fire!" );
                this.src  = "../graphics/scenery/S057.gif";
                this.type = "S057";
            }

            if(
                document.images['Player'].style.pixelLeft == this.style.pixelLeft &&
                document.images['Player'].style.pixelTop  == this.style.pixelTop + 30
            ) {
                newMessage( "Woah! That thing is on fire!" );
                this.src  = "../graphics/scenery/S057.gif";
                this.type = "S057";
            }

            if(
                document.images['Player'].style.pixelLeft == this.style.pixelLeft - 30 &&
                document.images['Player'].style.pixelTop  == this.style.pixelTop
            ) {
                newMessage( "Woah! That thing is on fire!" );
                this.src  = "../graphics/scenery/S057.gif";
                this.type = "S057";
            }

            if(
                document.images['Player'].style.pixelLeft == this.style.pixelLeft + 30 &&
                document.images['Player'].style.pixelTop  == this.style.pixelTop
            ) {
                newMessage( "Woah! That thing is on fire!" );
                this.src  = "../graphics/scenery/S057.gif";
                this.type = "S057";
            }
        }
    }
}





//This is to be used with the S000 or S014 Scenery Objects only
function tree() {
    //Tree
    if(this.type == "S000" ) {
        if( special.itemInUse.type == "I027" ) {
            if(
                document.images['Player'].style.pixelLeft == this.style.pixelLeft     &&
                document.images['Player'].style.pixelTop  == this.style.pixelTop - 30
            ) {
                newMessage( "You chop down a tree and get some wood." );
                this.src  = "../graphics/items/I060.gif";
                this.type = "I060";
            }

            if(
                document.images['Player'].style.pixelLeft == this.style.pixelLeft     &&
                document.images['Player'].style.pixelTop  == this.style.pixelTop + 30
            ) {
                newMessage( "You chop down a tree and get some wood." );
                this.src  = "../graphics/items/I060.gif";
                this.type = "I060";
            }

            if(
                document.images['Player'].style.pixelLeft == this.style.pixelLeft - 30 &&
                document.images['Player'].style.pixelTop==this.style.pixelTop
            ) {
                newMessage( "You chop down a tree and get some wood." );
                this.src  = "../graphics/items/I060.gif";
                this.type = "I060";
            }

            if(
                document.images['Player'].style.pixelLeft == this.style.pixelLeft + 30 &&
                document.images['Player'].style.pixelTop  == this.style.pixelTop
            ) {
                newMessage( "You chop down a tree and get some wood." );
                this.src  = "../graphics/items/I060.gif";
                this.type = "I060";
            }
        }
    }

    //Logs
    if( this.type == "I060" ) {
        if( special.itemInUse.type == "I158" ) {
            if(
                document.images['Player'].style.pixelLeft == this.style.pixelLeft     &&
                document.images['Player'].style.pixelTop  == this.style.pixelTop - 30
            ) {
                newMessage( "You set fire to the logs." );
                this.src  = "../graphics/scenery/S028.gif";
                this.type = "S028";
            }

            if(
                document.images['Player'].style.pixelLeft == this.style.pixelLeft &&
                document.images['Player'].style.pixelTop  == this.style.pixelTop + 30
            ) {
                newMessage( "You set fire to the logs." );
                this.src  = "../graphics/scenery/S028.gif";
                this.type = "S028";
            }

            if(
                document.images['Player'].style.pixelLeft == this.style.pixelLeft - 30 &&
                document.images['Player'].style.pixelTop  == this.style.pixelTop
            ) {
                newMessage( "You set fire to the logs." );
                this.src  = "../graphics/scenery/S028.gif";
                this.type = "S028";
            }

            if(
                document.images['Player'].style.pixelLeft == this.style.pixelLeft + 30 &&
                document.images['Player'].style.pixelTop  == this.style.pixelTop
            ) {
                newMessage( "You set fire to the logs." );
                this.src  = "../graphics/scenery/S028.gif";
                this.type = "S028";
            }
        }
    }

    //Meat and Eats
    if( this.type == "S028" ) {
        if(
            special.itemInUse.type == "I201" &&
            special.cooking        >= 1
        ) {
            if(
                document.images['Player'].style.pixelLeft == this.style.pixelLeft     &&
                document.images['Player'].style.pixelTop  == this.style.pixelTop - 30
            ) {
                var chance = "";
                for( c = 0; c <= special.cooking; c++ ) {
                    chance = chance + ',"I032"';
                }
                special.dropItem();
                newMessage( "You try cooking the meat..." );
                moving = 1;
                setTimeout( () => {
                    var hang    = eval( 'randomItem( "I202"' + chance + ' )' );
                    var result  = new Image();
                    result.src  = hang.src;
                    result.type = hang.type;
                    moving = 0;
                    special.recieveItems( result );
                    if( result.type == "I032" ) {
                        special.setCookingEXP(5)
                    }
                }, 1000 );
            }

            if(
                document.images['Player'].style.pixelLeft == this.style.pixelLeft     &&
                document.images['Player'].style.pixelTop  == this.style.pixelTop + 30
            ) {
                var chance = "";
                for( c = 0; c <= special.cooking; c++ ) {
                    chance = chance + ',"I032"';
                }
                special.dropItem();
                newMessage( "You try cooking the meat..." );
                moving = 1;
                setTimeout( () => {
                    var hang    = eval( 'randomItem( "I202"' + chance + ' )' );
                    var result  = new Image();
                    result.src  = hang.src;
                    result.type = hang.type;
                    moving = 0;
                    special.recieveItems(result);
                    if( result.type == "I032" ) {
                        special.setCookingEXP(5);
                    }
                }, 1000 );
            }

            if(
                document.images['Player'].style.pixelLeft == this.style.pixelLeft - 30 &&
                document.images['Player'].style.pixelTop==this.style.pixelTop
            ) {
                var chance = "";
                for( c = 0; c <= special.cooking; c++ ) {
                    chance = chance + ',"I032"';
                }
                special.dropItem();
                newMessage( "You try cooking the meat..." );
                moving = 1;
                setTimeout( () => {
                    var hang    = eval( 'randomItem( "I202"' + chance + ' )' );
                    var result  = new Image();
                    result.src  = hang.src;
                    result.type = hang.type;
                    moving = 0;
                    special.recieveItems( result );
                    if( result.type == "I032" ) {
                        special.setCookingEXP( 5 );
                    }
                }, 1000 );
            }

            if(
                document.images['Player'].style.pixelLeft == this.style.pixelLeft + 30 &&
                document.images['Player'].style.pixelTop  == this.style.pixelTop
            ) {
                var chance = "";
                for( c = 0; c <= special.cooking; c++ ) {
                    chance = chance + ',"I032"';
                }
                special.dropItem();
                newMessage( "You try cooking the meat..." );
                moving = 1;
                setTimeout( () => {
                    var hang = eval( 'randomItem( "I202"' + chance + ' )' );
                    var result  = new Image();
                    result.src  = hang.src;
                    result.type = hang.type;
                    moving = 0;
                    special.recieveItems( result );
                    if( result.type == "I032" ) {
                        special.setCookingEXP( 5 );
                    }
                }, 1000 );
            }
        }

        //Bread
        if(
            special.itemInUse.type == "I124" &&
            special.cooking        >= 2
        ) {
            newMessage( "Bread must be baked on a range." );
        }
    }
}


//To be used only with the S004 scenery object
function Range() {
    //Meat and Eats
    if(
        special.itemInUse.type == "I201" &&
        special.cooking        >= 1
    ) {
        if(
            document.images['Player'].style.pixelLeft == this.style.pixelLeft     &&
            document.images['Player'].style.pixelTop  == this.style.pixelTop - 30
        ) {
            var chance = "";
            for( c = 0; c <= special.cooking; c++ ) {
                chance = chance + ',"I032"';
            }
            special.dropItem();
            newMessage( "You try cooking the meat..." );
            moving = 1;
            setTimeout( () => {
                var hang    = eval( 'randomItem( "I202"' + chance + ' )' );
                var result  = new Image();
                result.src  = hang.src;
                result.type = hang.type;
                moving = 0;
                special.recieveItems( result );
                if( result.type == "I032" ) {
                    special.setCookingEXP( 5 );
                }
            }, 1000 );
        }

        if(
            document.images['Player'].style.pixelLeft == this.style.pixelLeft     &&
            document.images['Player'].style.pixelTop  == this.style.pixelTop + 30
        ) {
            var chance = "";
            for( c = 0; c <= special.cooking; c++ ) {
                chance = chance+',"I032"';
            }
            special.dropItem();
            newMessage( "You try cooking the meat..." );
            moving = 1;
            setTimeout( () => {
                var hang    = eval( 'randomItem( "I202"' + chance + ' )' );
                var result  = new Image();
                result.src  = hang.src;
                result.type = hang.type;
                moving = 0;
                special.recieveItems( result );
                if( result.type == "I032" ) {
                    special.setCookingEXP( 5 );
                }
            }, 1000 );
        }

        if(
            document.images['Player'].style.pixelLeft == this.style.pixelLeft - 30 &&
            document.images['Player'].style.pixelTop  == this.style.pixelTop
        ) {
            var chance = "";
            for( c = 0; c <= special.cooking; c++ ) {
                chance = chance+',"I032"';
            }
            special.dropItem();
            newMessage( "You try cooking the meat..." );
            moving = 1;
            setTimeout( () => {
                var hang    = eval( 'randomItem( "I202"' + chance +' )' );
                var result  = new Image();
                result.src  = hang.src;
                result.type = hang.type;
                moving = 0;
                special.recieveItems( result );
                if( result.type == "I032" ) {
                    special.setCookingEXP( 5 );
                }
            }, 1000 );
        }

        if(
            document.images['Player'].style.pixelLeft == this.style.pixelLeft + 30 &&
            document.images['Player'].style.pixelTop  == this.style.pixelTop
        ) {
            var chance = "";
            for( c = 0; c <= special.cooking; c++ ) {
                chance = chance + ',"I032"';
            }
            special.dropItem();
            newMessage( "You try cooking the meat..." );
            moving = 1;
            setTimeout( () => {
                var hang    = eval( 'randomItem( "I202"' + chance + ' )' );
                var result  = new Image();
                result.src  = hang.src;
                result.type = hang.type;
                moving = 0;
                special.recieveItems( result );
                if( result.type == "I032" ) {
                    special.setCookingEXP( 5 );
                }
            }, 1000 );
        }
    }

    //Bread
    if(
        special.itemInUse.type == "I124" &&
        special.cooking        >= 2
    ) {
        if(
            document.images['Player'].style.pixelLeft == this.style.pixelLeft     &&
            document.images['Player'].style.pixelTop  == this.style.pixelTop - 30
        ) {
            var chance = "";
            for( c = 0; c <= special.cooking; c++ ) {
                chance = chance + ',"I033"';
            }
            special.dropItem();
            newMessage( "You try baking the bread..." );
            moving = 1;
            setTimeout( () => {
                var hang    = eval( 'randomItem( "I203"' + chance + ' )' );
                var result  = new Image();
                result.src  = hang.src;
                result.type = hang.type;
                moving      = 0;
                special.recieveItems( result );
                if( result.type == "I033" ) {
                    special.setCookingEXP( 25 );
                }
            }, 1000 );
        }

        if(
            document.images['Player'].style.pixelLeft == this.style.pixelLeft     &&
            document.images['Player'].style.pixelTop  == this.style.pixelTop + 30
        ) {
            var chance = "";
            for( c = 0; c <= special.cooking; c++ ) {
                chance = chance + ',"I033"';
            }
            special.dropItem();
            newMessage( "You try baking the bread..." );
            moving = 1;
            setTimeout( () => {
                var hang    = eval( 'randomItem( "I203"' + chance + ')' );
                var result  = new Image();
                result.src  = hang.src;
                result.type = hang.type;
                moving = 0;
                special.recieveItems( result );
                if( result.type == "I033" ) {
                    special.setCookingEXP( 25 );
                }
            }, 1000 );
        }

        if(
            document.images['Player'].style.pixelLeft == this.style.pixelLeft - 30 &&
            document.images['Player'].style.pixelTop  == this.style.pixelTop
        ) {
            var chance = "";
            for( c = 0; c <= special.cooking; c++ ) {
                chance = chance + ',"I033"';
            }
            special.dropItem();
            newMessage( "You try baking the bread..." );
            moving = 1;
            setTimeout( () => {
                var hang    = eval( 'randomItem( "I203"' + chance + ')' );
                var result  = new Image();
                result.src  = hang.src;
                result.type = hang.type;
                moving = 0;
                special.recieveItems( result );
                if( result.type == "I033" ) {
                    special.setCookingEXP(25);
                }
            }, 1000 );
        }

        if(
            document.images['Player'].style.pixelLeft == this.style.pixelLeft + 30 &&
            document.images['Player'].style.pixelTop  == this.style.pixelTop
        ) {
            var chance = "";
            for( c = 0; c <= special.cooking; c++ ) {
                chance = chance + ',"I033"';
            }
            special.dropItem();
            newMessage( "You try baking the bread..." );
            moving = 1;
            setTimeout( () => {
                var hang    = eval( 'randomItem( "I203"' + chance + ' )' );
                var result  = new Image();
                result.src  = hang.src;
                result.type = hang.type;
                moving = 0;
                special.recieveItems( result );
                if( result.type == "I033" ) {
                    special.setCookingEXP( 25 );
                }
            }, 1000 );
        }
    }
}

for( i = 0; i <= document.images.length - 1; i++ ) {
    //Grain
    if(
        document.images[i].type != undefined &&
        document.images[i].type == "S002"
    ) {
        document.images[i].onclick = grain;
    }

    //Potatoe
    if(
        document.images[i].type != undefined &&
        document.images[i].type == "S003"
    ) {
        document.images[i].onclick = potatoe;
    }

    //Tree, logs, fire, food
    if(
        document.images[i].type != undefined &&
        document.images[i].type == "S000"
    ) {
        document.images[i].onclick = tree;
    }

    //Special Dead Tree
    if(
        document.images[i].type != undefined &&
        document.images[i].type == "S014s"
    ) {
        document.images[i].onclick = treespec;
    }

    //Range
    if(
        document.images[i].type != undefined &&
        document.images[i].type == "S004"
    ) {
        document.images[i].onclick = Range;
    }

    //Sink
    if(
        document.images[i].type != undefined &&
        document.images[i].type == "S016"
    ) {
        document.images[i].onclick = fountain;
    }

    //Fountain
    if( document.images[i].type != undefined &&
        document.images[i].type == "S017"
    ) {
        document.images[i].onclick = fountain;
    }

    //Windmill Chute
    if(
        document.images[i].type != undefined &&
        document.images[i].type == "S039"
    ) {
        document.images[i].type = "Wall";
    }

    //Windmill Chute with Flour
    if(
        document.images[i].type != undefined &&
        document.images[i].type == "S045"
    ) {
        document.images[i].onclick = chute;
    }

    //Windmill Cradle
    if(
        document.images[i].type != undefined &&
        document.images[i].type == "S037"
    ) {
        document.images[i].onclick = cradle;
        document.images[i].type    = "Wall";
    }

    //Mill Stones
    if(
        document.images[i].type != undefined &&
        document.images[i].type == "S038"
    ) {
        document.images[i].type = "Wall";
    }

    //Lumber
    if(
        document.images[i].type != undefined &&
        document.images[i].type == "S036"
    ) {
        document.images[i].type = "Wall";
    }

    //Cows
    if( document.images[i].type != undefined &&
        document.images[i].type == "cow"
    ) {
        document.images[i].onclick = cowIt;
    }

    //Well
    if(
        document.images[i].type != undefined &&
        document.images[i].type == "S018"
    ) {
        document.images[i].onclick = well;
    }
}
