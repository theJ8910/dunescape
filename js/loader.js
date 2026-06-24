"use strict";

//Imports
import {
    SKINS,
    
    EQ_WEAPON,
    EQ_HELMET,
    EQ_GLOVES,
    EQ_CHEST,
    EQ_LEGS,
    EQ_NECK,
    EQ_SHIELD,
    EQ_CAPE,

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
    Tile,
    registerTile
} from "./tile.js";

import {
    registerEntity
} from "./entity.js";

import {
    Player,
    PlayerSkin,
    registerPlayerSkin
} from "./player.js";

import {
    Item,
    ItemStack,
    ItemStackEntity,
    EquipmentItem,
    RawFoodItem,
    FoodItem,
    EmptyContainerItem,
    FilledContainerItem,
    FlourItem,
    LogsItem,
    getItemByID,
    registerItem,
    setRunes
} from "./item.js";

import {
    SceneryType,
    Scenery,
    DoorType,
    Door,
    TutorialDoor,
    DungeonDoor,
    Portal,
    Ladder,
    Tree,
    ExplodingTree,
    Wheat,
    BuggedWheat,
    Potato,
    Campfire,
    CookingRange,
    Sink,
    Fountain,
    Well,
    WindmillChute,
    WindmillCradle,
    Sign,
    DarkGlow,
    Mist,
    registerSceneryType
} from "./scenery.js";

import {
    EnemyType,
    WhiteKnight,
    Cow,
    registerEnemyType
} from "./enemy.js";

import {
    NPCType,
    registerNPCType
} from "./npc.js";

import {
    ArrowProjectile
} from "./projectile.js";




//Functions
export function registerAll() {
    registerTiles();
    registerPlayerSkins();
    registerItems();
    registerScenery();
    registerEnemies();
    registerNPCs();
    
    loadMiscellaneous();
}


export function registerTiles() {
    registerTile( new Tile(  0, "graphics/tile/surface/grass.jpg",                   false, false ) ); //GrassWhole.jpg
    registerTile( new Tile(  1, "graphics/tile/floor/wood.jpg",                      false, false ) ); //wood.jpg
    registerTile( new Tile(  2, "graphics/tile/floor/stone.jpg",                     false, false ) ); //Interior/stone.jpg
    registerTile( new Tile(  3, "graphics/tile/wall/stone/stone.jpg",                true,  false ) ); //Wall/stone.jpg

    registerTile( new Tile(  4, "graphics/tile/roof/roof.jpg",                       false, false ) ); //RoofWhole.jpg
    registerTile( new Tile(  5, "graphics/tile/roof/side-0.gif",                     false, false ) ); //Roof_Side_2.gif
    registerTile( new Tile(  6, "graphics/tile/roof/side-1.gif",                     false, false ) ); //Roof_Side_1.gif
    registerTile( new Tile(  7, "graphics/tile/roof/side-2.gif",                     false, false ) ); //Roof_Side_4.gif
    registerTile( new Tile(  8, "graphics/tile/roof/side-3.gif",                     false, false ) ); //Roof_Side_3.gif
    registerTile( new Tile(  9, "graphics/tile/roof/corner-0.gif",                   false, false ) ); //Roof_Corner_1.gif
    registerTile( new Tile( 10, "graphics/tile/roof/corner-1.gif",                   false, false ) ); //Roof_Corner_4.gif
    registerTile( new Tile( 11, "graphics/tile/roof/corner-2.gif",                   false, false ) ); //Roof_Corner_3.gif
    registerTile( new Tile( 12, "graphics/tile/roof/corner-3.gif",                   false, false ) ); //Roof_Corner_2.gif

    registerTile( new Tile( 13, "graphics/tile/wall/gate/0-1.gif",                   true,  false ) ); //gateC1.gif
    registerTile( new Tile( 14, "graphics/tile/wall/gate/0-2.gif",                   true,  false ) ); //gateH.gif
    registerTile( new Tile( 15, "graphics/tile/wall/gate/0-3.gif",                   true,  false ) ); //gateC2.gif
    registerTile( new Tile( 16, "graphics/tile/wall/gate/1-2.gif",                   true,  false ) ); //gateC4.gif
    registerTile( new Tile( 17, "graphics/tile/wall/gate/1-3.gif",                   true,  false ) ); //gateV.gif
    registerTile( new Tile( 18, "graphics/tile/wall/gate/2-3.gif",                   true,  false ) ); //gateC3.gif

    registerTile( new Tile( 19, "graphics/tile/road/0-2.gif",                        false, false ) ); //W-E_Road.gif
    registerTile( new Tile( 20, "graphics/tile/road/1-3.gif",                        false, false ) ); //N-S_Road.gif
    registerTile( new Tile( 21, "graphics/tile/road/0-1.gif",                        false, false ) ); //N-E_Road.gif
    registerTile( new Tile( 22, "graphics/tile/road/1-2.gif",                        false, false ) ); //N-W_Road.gif
    registerTile( new Tile( 23, "graphics/tile/road/2-3.gif",                        false, false ) ); //W-S_Road.gif
    registerTile( new Tile( 24, "graphics/tile/road/0-3.gif",                        false, false ) ); //S-E_Road.gif
    registerTile( new Tile( 25, "graphics/tile/road/0-1-2.gif",                      false, false ) ); //N-W-E_Road.gif
    registerTile( new Tile( 26, "graphics/tile/road/1-2-3.gif",                      false, false ) ); //N-S-W_Road.gif
    registerTile( new Tile( 27, "graphics/tile/road/0-2-3.gif",                      false, false ) ); //W-E-S_Road.gif
    registerTile( new Tile( 28, "graphics/tile/road/0-1-3.gif",                      false, false ) ); //N-E-S_Road.gif
    registerTile( new Tile( 29, "graphics/tile/road/0-1-2-3.gif",                    false, false ) ); //N-W-S-E_Road.gif

    registerTile( new Tile( 30, "graphics/tile/bridge/0-2.gif",                      false, false ) ); //W-E_Bridge.gif
    registerTile( new Tile( 31, "graphics/tile/bridge/1-3.gif",                      false, false ) ); //N-S_Bridge.gif

    registerTile( new Tile( 32, "graphics/tile/transition/road-bridge/side-1.gif",   false, false ) ); //N-S_Bridge_Cutoff_1.gif
    registerTile( new Tile( 33, "graphics/tile/transition/road-bridge/side-3.gif",   false, false ) ); //N-S_Bridge_Cutoff_2.gif

    registerTile( new Tile( 34, "graphics/tile/light/light.jpg",                     false, false ) ); //Light.jpg
    registerTile( new Tile( 35, "graphics/tile/light/side-0.gif",                    false, false ) ); //Side_3.gif
    registerTile( new Tile( 36, "graphics/tile/light/side-1.gif",                    false, false ) ); //Side_2.gif
    registerTile( new Tile( 37, "graphics/tile/light/side-2.gif",                    false, false ) ); //Side_1.gif
    registerTile( new Tile( 38, "graphics/tile/light/side-3.gif",                    false, false ) ); //Side_4.gif
    registerTile( new Tile( 39, "graphics/tile/light/corner-0.gif",                  false, false ) ); //Corner_2.gif
    registerTile( new Tile( 40, "graphics/tile/light/corner-1.gif",                  false, false ) ); //Corner_1.gif
    registerTile( new Tile( 41, "graphics/tile/light/corner-2.gif",                  false, false ) ); //Corner_4.gif
    registerTile( new Tile( 42, "graphics/tile/light/corner-3.gif",                  false, false ) ); //Corner_3.gif

    registerTile( new Tile( 43, "graphics/tile/surface/snow.jpg",                    false, false ) ); //SnowWhole.jpg

    registerTile( new Tile( 44, "graphics/tile/water/0.jpg",                         true,  true  ) ); //WaterWholeAni0.jpg
    registerTile( new Tile( 45, "graphics/tile/transition/grass-water/side-0.jpg",   true,  true  ) ); //water-grass_side_1.jpg
    registerTile( new Tile( 46, "graphics/tile/transition/grass-water/side-1.jpg",   true,  true  ) ); //water-grass_side_4.jpg
    registerTile( new Tile( 47, "graphics/tile/transition/grass-water/side-2.jpg",   true,  true  ) ); //water-grass_side_3.jpg
    registerTile( new Tile( 48, "graphics/tile/transition/grass-water/side-3.jpg",   true,  true  ) ); //water-grass_side_2.jpg
    registerTile( new Tile( 49, "graphics/tile/transition/grass-water/corner-0.jpg", true,  true  ) ); //water-grass_corner_4.jpg
    registerTile( new Tile( 50, "graphics/tile/transition/grass-water/corner-1.jpg", true,  true  ) ); //water-grass_corner_3.jpg
    registerTile( new Tile( 51, "graphics/tile/transition/grass-water/corner-2.jpg", true,  true  ) ); //water-grass_corner_2.jpg
    registerTile( new Tile( 52, "graphics/tile/transition/grass-water/corner-3.jpg", true,  true  ) ); //water-grass_corner_1.jpg
    registerTile( new Tile( 53, "graphics/tile/transition/grass-water/corner-4.jpg", true,  true  ) ); //water-grass_corner_6.jpg
    registerTile( new Tile( 54, "graphics/tile/transition/grass-water/corner-5.jpg", true,  true  ) ); //water-grass_corner_5.jpg
    registerTile( new Tile( 55, "graphics/tile/transition/grass-water/corner-6.jpg", true,  true  ) ); //water-grass_corner_8.jpg
    registerTile( new Tile( 56, "graphics/tile/transition/grass-water/corner-7.jpg", true,  true  ) ); //water-grass_corner_7.jpg

    registerTile( new Tile( 57, "graphics/items/0.gif",                              false, false ) ); //invisible surface
    registerTile( new Tile( 58, "graphics/items/0.gif",                              true,  false ) ); //invisible wall

    registerTile( new Tile( 59, "graphics/tile/surface/dirt.jpg",                    false, false ) ); //DirtWhole.jpg

    registerTile( new Tile( 60, "graphics/tile/wall/stone-opening/0.gif",            false, false ) ); //Wall/Stone2.gif
    registerTile( new Tile( 61, "graphics/tile/wall/stone-opening/3.gif",            false, false ) ); //Wall/Stone.gif
}

export function registerPlayerSkins() {
    for( let i = 0; i < SKINS; ++i ) {
        registerPlayerSkin( new PlayerSkin( i ) );
    }
}

export function registerItems() {
    //Register Entities
    registerEntity( "item", () => { return new ItemStackEntity(); } );

    //Register Items
    registerItem( new EquipmentItem(         1, "Bronze Dagger",                    3, [ SHOP_GENERAL              ], [ EQ_WEAPON            ],  1,  0, true,  false ) );
    registerItem( new EquipmentItem(         2, "Iron Dagger",                      8, [ SHOP_GENERAL              ], [ EQ_WEAPON            ],  3,  0, true,  false ) );
    registerItem( new EquipmentItem(         3, "Steel Dagger",                    30, [ SHOP_GENERAL              ], [ EQ_WEAPON            ],  6,  0, true,  false ) );
    registerItem( new EquipmentItem(         4, "Mitheral Dagger",                 60, [ SHOP_GENERAL              ], [ EQ_WEAPON            ],  8,  0, true,  false ) );
    registerItem( new EquipmentItem(         5, "Adamantite Dagger",              120, [ SHOP_GENERAL              ], [ EQ_WEAPON            ], 12,  0, true,  false ) );
    registerItem( new EquipmentItem(         6, "Bronze Short Sword",               6, [ SHOP_GENERAL              ], [ EQ_WEAPON            ],  4,  0, true,  false ) );
    registerItem( new EquipmentItem(         7, "Iron Short Sword",                12, [ SHOP_GENERAL              ], [ EQ_WEAPON            ],  6,  0, true,  false ) );
    registerItem( new EquipmentItem(         8, "Steel Short Sword",               57, [ SHOP_GENERAL              ], [ EQ_WEAPON            ],  8,  0, true,  false ) );
    registerItem( new EquipmentItem(         9, "Mitheral Short Sword",           107, [ SHOP_GENERAL              ], [ EQ_WEAPON            ], 11,  0, true,  false ) );
    registerItem( new EquipmentItem(        10, "Adamantite Short Sword",         150, [ SHOP_GENERAL              ], [ EQ_WEAPON            ], 14,  0, true,  false ) );
    registerItem( new EquipmentItem(        11, "Bronze Long Sword",                7, [ SHOP_GENERAL              ], [ EQ_WEAPON            ],  5,  0, true,  false ) );
    registerItem( new EquipmentItem(        12, "Iron Long Sword",                 15, [ SHOP_GENERAL              ], [ EQ_WEAPON            ],  7,  0, true,  false ) );
    registerItem( new EquipmentItem(        13, "Steel Long Sword",                60, [ SHOP_GENERAL              ], [ EQ_WEAPON            ], 10,  0, true,  false ) );
    registerItem( new EquipmentItem(        14, "Mitheral Long Sword",            149, [ SHOP_GENERAL              ], [ EQ_WEAPON            ], 13,  0, true,  false ) );
    registerItem( new EquipmentItem(        15, "Adamantite Long Sword",          293, [ SHOP_GENERAL              ], [ EQ_WEAPON            ], 15,  0, true,  false ) );
    registerItem( new EquipmentItem(        16, "Bronze Double Handed Sword",      12, [ SHOP_GENERAL              ], [ EQ_WEAPON, EQ_SHIELD ],  7,  0, false, false ) ); //NOTE: Never made any equipment graphics for the double-handed swords unfortunately.
    registerItem( new EquipmentItem(        17, "Iron Double Handed Sword",        20, [ SHOP_GENERAL              ], [ EQ_WEAPON, EQ_SHIELD ], 12,  0, false, false ) );
    registerItem( new EquipmentItem(        18, "Steel Double Handed Sword",       90, [ SHOP_GENERAL              ], [ EQ_WEAPON, EQ_SHIELD ], 18,  0, false, false ) );
    registerItem( new EquipmentItem(        19, "Mitheral Double Handed Sword",   201, [ SHOP_GENERAL              ], [ EQ_WEAPON, EQ_SHIELD ], 19,  0, false, false ) );
    registerItem( new EquipmentItem(        20, "Adamantite Double Handed Sword", 491, [ SHOP_GENERAL              ], [ EQ_WEAPON, EQ_SHIELD ], 29,  0, false, false ) );
    registerItem( new EquipmentItem(        21, "Wooden Shield",                   10, [ SHOP_GENERAL, SHOP_SHIELD ], [ EQ_SHIELD            ],  0,  2, true,  false ) );
    registerItem( new EquipmentItem(        22, "Bronze Shield",                   12, [ SHOP_GENERAL, SHOP_SHIELD ], [ EQ_SHIELD            ],  0,  5, true,  false ) );
    registerItem( new EquipmentItem(        23, "Iron Shield",                     15, [ SHOP_GENERAL, SHOP_SHIELD ], [ EQ_SHIELD            ],  0,  7, true,  false ) );
    registerItem( new EquipmentItem(        24, "Steel Shield",                    45, [ SHOP_GENERAL, SHOP_SHIELD ], [ EQ_SHIELD            ],  0, 10, true,  false ) );
    registerItem( new EquipmentItem(        25, "Mitheral Shield",                 60, [ SHOP_GENERAL, SHOP_SHIELD ], [ EQ_SHIELD            ],  0, 16, true,  false ) );
    registerItem( new EquipmentItem(        26, "Adamantite Shield",               95, [ SHOP_GENERAL, SHOP_SHIELD ], [ EQ_SHIELD            ],  0, 22, true,  false ) );
    registerItem( new Item(                 27, "Hatchet",                         10, [ SHOP_GENERAL              ]                                                 ) );
    //registerItem( new Item(               28, "Pickaxe",                          1, [ SHOP_GENERAL              ]                                                 ) );
    registerItem( new Item(                 29, "Gold",                             1, [                           ]                                                 ) );
    registerItem( new EquipmentItem(        30, "Bow",                             20, [ SHOP_GENERAL              ], [ EQ_WEAPON, EQ_SHIELD ],  1,  0, true, false  ) );
    registerItem( new Item(                 31, "Arrow",                            0, [                           ]                                                 ) );
    registerItem( new FoodItem(             32, "Cooked Meat",                      0, [ SHOP_GENERAL              ], 1                                              ) );
    registerItem( new FoodItem(             33, "Bread",                            0, [ SHOP_GENERAL              ], 5                                              ) );
    //34-53:   A lot of fish and food items here that have graphics but were never added to the game
    //34:      Shrimp?
    //35:      Herring?
    //36:      Sardine?
    //37:      Redberry Pie?
    //38:      Anchovies?
    //39:      Trout?
    //40:      Pike?
    //41:      Meat Pie?
    //42:      Salmon?
    //43:      Soup of some kind?
    //44:      Apple
    //45:      Apple Pie?
    //46:      Tuna?
    //47:      Cheese Pizza?
    //48:      Wine
    //49-50:   No graphics
    //51:      Swordfish?
    //52:      Meaty Pizza?
    //53:      Anchovy Pizza?
    registerItem( new EmptyContainerItem(   54, "Pot",                              1, [ SHOP_GENERAL              ]                                                 ) );
    registerItem( new EmptyContainerItem(   55, "Jug",                              1, [ SHOP_GENERAL              ]                                                 ) );
    registerItem( new FlourItem(            56, "Flour",                            1, [ SHOP_GENERAL              ]                                                 ) );
    registerItem( new Item(                 57, "Grain",                            0, [ SHOP_GENERAL              ]                                                 ) );
    registerItem( new Item(                 58, "Egg",                              0, [ SHOP_GENERAL              ]                                                 ) );
    registerItem( new FilledContainerItem(  59, "Milk",                             0, [ SHOP_GENERAL              ]                                                 ) );
    registerItem( new LogsItem(             60, "Logs",                             0, [ SHOP_GENERAL              ]                                                 ) );
    //61:     Pie Dish?
    //62:     Pie Shell?
    registerItem( new Item(                 63, "Hammer",                           0, [ SHOP_GENERAL              ]                                                 ) );
    registerItem( new Item(                 64, "Chisel",                           1, [ SHOP_GENERAL              ]                                                 ) );
    //registerItem( new Item(               65, "Tin Ore",                          0, [ SHOP_GENERAL              ]                                                 ) );
    //registerItem( new Item(               66, "Copper Ore",                       0, [ SHOP_GENERAL              ]                                                 ) );
    //registerItem( new Item(               67, "Iron Ore",                         0, [ SHOP_GENERAL              ]                                                 ) );
    //registerItem( new Item(               68, "Coal",                             0, [ SHOP_GENERAL              ]                                                 ) );
    //registerItem( new Item(               69, "Mitheral Ore",                     0, [ SHOP_GENERAL              ]                                                 ) );
    //registerItem( new Item(               70, "Adamantite Ore",                   0, [ SHOP_GENERAL              ]                                                 ) );
    // 71:     Raw Sapphire
    // 72:     Raw Ruby
    // 73:     Raw Emerald
    // 74:     Raw Diamond
    // 75:     Cut Sapphire
    // 76:     Cut Ruby
    // 77:     Cut Emerald
    // 78:     Cut Diamond
    // 79:     Gold Nugget?
    // 80:     Gold Ingot?
    // 81:     Gold Ring?
    // 82:     Amulet
    // 83:     Necklace
    // 84:     Raw Clay?
    // 85:     Wet Clay?
    // 86:     Bronze Ingot
    // 87:     Iron Ingot
    // 88:     Steel Ingot
    // 89:     Mitheral Ingot
    // 90:     Adamantite Ingot
    //NOTE:
    //    Items 91-96 weren't really in the game originally, there were graphics for these items but very little associated code or data to go off of.
    //    The only data I could find was from an unused shop in WKW/WKW12.html.
    //    The value of these items is derived from that data, but all other data has been guessed based on similar items in RSC.
    registerItem( new Item(                 91, "Fishing Net",                      1, [ SHOP_GENERAL              ]                                                 ) );
    registerItem( new Item(                 92, "Fishing Rod",                      7, [ SHOP_GENERAL              ]                                                 ) );
    registerItem( new Item(                 93, "Fishing Bait",                     1, [ SHOP_GENERAL              ]                                                 ) );
    registerItem( new Item(                 94, "Fly Fishing Rod",                 15, [ SHOP_GENERAL              ]                                                 ) );
    registerItem( new Item(                 95, "Feather",                          1, [ SHOP_GENERAL              ]                                                 ) );
    registerItem( new Item(                 96, "Harpoon",                         45, [ SHOP_GENERAL              ]                                                 ) );
    // 97:     Redberries?
    // 98:     Raw Shrimp?
    // 99:     Raw Herring?
    //100:     Raw Sardine?
    //101:     Raw Anchovies?
    //102:     Raw Trout?
    //103:     Raw Pike?
    //104:     Tomato
    //105:     Cheese
    //106:     Raw Pizza w/ Tomato Sauce
    //107:     Raw Pizza w/ Tomato Sauce and Cheese
    //108:     Pizza Dough
    //109:     Raw Salmon?
    //110:     Raw Tuna?
    //111:     Raw Swordfish?
    registerItem( new Item(                112, "Potato",                           0, [ SHOP_GENERAL              ]                                                 ) );
    //113:     Needle
    //114:     Thread
    registerItem( new Item(                115, "Cow Hide",                         0, [ SHOP_GENERAL              ]                                                 ) );
    //116:     Leather?
    registerItem( new EquipmentItem(       117, "Leather Gloves",                   2, [ SHOP_GENERAL              ], [ EQ_GLOVES            ],  0,  1, true,  false ) );
    //118:     Leather Boots
    //119:     Leather Armor
    //120:     Bowl
    //121:     Unfinished soup?
    //122:     Unfinished soup?                                                     0 (NOTE: had a sell price defined despite it otherwise not being in the game)
    //123:     Bowl w/ Water
    registerItem( new RawFoodItem(         124, "Bread Dough",                      0, [ SHOP_GENERAL ], 2, 25,       [ CS_RANGE             ]                       ) );
    //125:     Some other kind of dough
    //126:     Shovel
    //127:     Some other kind of ore?
    //128:     No graphics
    //129-138: Runes
    //NOTE: Wasn't actually implemented in the original game.
    //      Graphics existed but they were only really used in the UI, not as actual items you could manipulate.
    registerItem( new Item(                129, "Fire Medallion",                   0, [ SHOP_GENERAL ]                                                              ) );
    registerItem( new Item(                130, "Water Medallion",                  0, [ SHOP_GENERAL ]                                                              ) );
    registerItem( new Item(                131, "Wind Medallion",                   0, [ SHOP_GENERAL ]                                                              ) );
    registerItem( new Item(                132, "Earth Medallion",                  0, [ SHOP_GENERAL ]                                                              ) );
    registerItem( new Item(                133, "Mind Medallion",                   0, [ SHOP_GENERAL ]                                                              ) );
    registerItem( new Item(                134, "Body Medallion",                   0, [ SHOP_GENERAL ]                                                              ) );
    registerItem( new Item(                135, "Chaos Medallion",                  0, [ SHOP_GENERAL ]                                                              ) );
    registerItem( new Item(                136, "Death Medallion",                  0, [ SHOP_GENERAL ]                                                              ) );
    registerItem( new Item(                137, "Law Medallion",                    0, [ SHOP_GENERAL ]                                                              ) );
    registerItem( new Item(                138, "Alchemist Medallion",              0, [ SHOP_GENERAL ]                                                              ) );
    //139:     No graphics
    //140:     Fire Staff
    //141:     Air Staff
    //142:     Water Staff
    //143:     Earth Staff
    //144:     Magic Staff
    //145:     Staff
    registerItem( new EquipmentItem(       146, "Wizard hat",                       0, [ SHOP_GENERAL ],             [ EQ_HELMET             ],  0,  1, true,  false ) ); //+1 magic
    //147: Blue Wizard's Robe
    registerItem( new EquipmentItem(       148, "Wizard hat",                       0, [ SHOP_GENERAL ],             [ EQ_HELMET             ],  0,  1, true,  false ) ); //+1 magic
    //149: Black Wizard's Robe
    registerItem( new EquipmentItem(       150, "Bronze Medium Helmet",           100, [ SHOP_GENERAL ],             [ EQ_HELMET             ],  0,  2, true,  false ) );
    registerItem( new EquipmentItem(       151, "Iron Medium Helmet",             200, [ SHOP_GENERAL ],             [ EQ_HELMET             ],  0,  4, true,  false ) );
    registerItem( new EquipmentItem(       152, "Steel Medium Helmet",            250, [ SHOP_GENERAL ],             [ EQ_HELMET             ],  0,  6, true,  false ) );
    registerItem( new EquipmentItem(       153, "Mitheral Medium Helmet",         300, [ SHOP_GENERAL ],             [ EQ_HELMET             ],  0,  8, true,  false ) );
    registerItem( new EquipmentItem(       154, "Adamantite Medium Helmet",       350, [ SHOP_GENERAL ],             [ EQ_HELMET             ],  0, 10, true,  false ) );
    registerItem( new Item(                155, "Sheep Shears",                     1, [ SHOP_GENERAL ]                                                              ) );
    //156-158: No graphics
    registerItem( new Item(                158, "Matches",                          1, [ SHOP_GENERAL ]                                                              ) );
    registerItem( new EmptyContainerItem(  159, "Bucket",                           2, [ SHOP_GENERAL ]                                                              ) );
    registerItem( new FilledContainerItem( 160, "Water",                            1, [ SHOP_GENERAL ]                                                              ) ); //Jug of Water
    registerItem( new FilledContainerItem( 161, "Water",                            2, [ SHOP_GENERAL ]                                                              ) ); //Bucket of Water
    //162-164: Molds?
    //165-169: No graphics
    registerItem( new EquipmentItem(       170, "Bronze Large Helmet",             28, [ SHOP_GENERAL ],             [ EQ_HELMET             ],  0,  6, true,  false ) );
    registerItem( new EquipmentItem(       171, "Iron Large Helmet",               57, [ SHOP_GENERAL ],             [ EQ_HELMET             ],  0, 12, true,  false ) );
    registerItem( new EquipmentItem(       172, "Steel Large Helmet",             170, [ SHOP_GENERAL ],             [ EQ_HELMET             ],  0, 21, true,  false ) );
    registerItem( new EquipmentItem(       173, "Mitheral Large Helmet",          280, [ SHOP_GENERAL ],             [ EQ_HELMET             ],  0, 24, true,  false ) );
    registerItem( new EquipmentItem(       174, "Adamantite Large Helmet",        299, [ SHOP_GENERAL ],             [ EQ_HELMET             ],  0, 30, true,  false ) );
    registerItem( new EquipmentItem(       175, "Bronze Chain Mail",               70, [ SHOP_GENERAL ],             [ EQ_CHEST              ],  0,  4, true,  false ) );
    registerItem( new EquipmentItem(       176, "Iron Chain Mail",                140, [ SHOP_GENERAL ],             [ EQ_CHEST              ],  0,  8, true,  false ) );
    registerItem( new EquipmentItem(       177, "Steel Chain Mail",               208, [ SHOP_GENERAL ],             [ EQ_CHEST              ],  0, 12, true,  false ) );
    registerItem( new EquipmentItem(       178, "Mitheral Chain Mail",            311, [ SHOP_GENERAL ],             [ EQ_CHEST              ],  0, 18, true,  false ) );
    registerItem( new EquipmentItem(       179, "Adamantite Chain Mail",          409, [ SHOP_GENERAL ],             [ EQ_CHEST              ],  0, 20, true,  false ) );
    registerItem( new EquipmentItem(       180, "Bronze Body Armor",              100, [ SHOP_GENERAL ],             [ EQ_CHEST              ],  0,  0, true,  false ) ); //NOTE: There is an equip option for all the plate mail (body armors), but you can't actually equip it due to me never writing the code to do so.
    registerItem( new EquipmentItem(       181, "Iron Body Armor",                212, [ SHOP_GENERAL ],             [ EQ_CHEST              ],  0,  0, true,  false ) ); //      This is why all the defense values for the plate armor are 0.
    registerItem( new EquipmentItem(       182, "Steel Body Armor",               312, [ SHOP_GENERAL ],             [ EQ_CHEST              ],  0,  0, true,  false ) );
    registerItem( new EquipmentItem(       183, "Mitheral Body Armor",            422, [ SHOP_GENERAL ],             [ EQ_CHEST              ],  0,  0, true,  false ) );
    registerItem( new EquipmentItem(       184, "Adamantite Body Armor",          562, [ SHOP_GENERAL ],             [ EQ_CHEST              ],  0,  0, true,  false ) );
    registerItem( new EquipmentItem(       185, "Bronze Leg Armor",                35, [ SHOP_GENERAL ],             [ EQ_LEGS               ],  0,  4, true,  true  ) );
    registerItem( new EquipmentItem(       186, "Iron Leg Armor",                  70, [ SHOP_GENERAL ],             [ EQ_LEGS               ],  0,  7, true,  true  ) );
    registerItem( new EquipmentItem(       187, "Steel Leg Armor",                150, [ SHOP_GENERAL ],             [ EQ_LEGS               ],  0, 11, true,  true  ) );
    registerItem( new EquipmentItem(       188, "Mitheral Leg Armor",             290, [ SHOP_GENERAL ],             [ EQ_LEGS               ],  0, 18, true,  true  ) );
    registerItem( new EquipmentItem(       189, "Adamantite Leg Armor",           450, [ SHOP_GENERAL ],             [ EQ_LEGS               ],  0, 20, true,  true  ) );
    registerItem( new EquipmentItem(       190, "Black Cape",                       5, [ SHOP_GENERAL ],             [ EQ_CAPE               ],  0,  1, true,  false ) );
    registerItem( new EquipmentItem(       191, "Blue Cape",                        5, [ SHOP_GENERAL ],             [ EQ_CAPE               ],  0,  1, false, false ) ); //NOTE: Unlike the black and red capes, I didn't get around to making the blue cape equipment graphics, though it would be easy to do so.
    registerItem( new EquipmentItem(       192, "Red Cape",                         5, [ SHOP_GENERAL ],             [ EQ_CAPE               ],  0,  1, true,  false ) );
    //193:     Red Skirt
    //194:     Pink Skirt
    //195:     Blue Skirt
    //196-200: No graphics      
    registerItem( new RawFoodItem(         201, "Raw Meat",                         0, [ SHOP_GENERAL ], 1, 5,       [ CS_CAMPFIRE, CS_RANGE ]                       ) );
    registerItem( new Item(                202, "Burnt Meat",                       0, [ SHOP_GENERAL ]                                                              ) );
    registerItem( new Item(                203, "Burnt Bread",                      0, [ SHOP_GENERAL ]                                                              ) );
    //204:     Burnt Sardines?
    //205:     Burnt Herring / Pike?
    //206:     Burnt Sardine / Pike / Salmon?
    //207:     Burnt Pie
    //208:     Ruined Soup?
    //209:     Bad wine?
    //210:     Burnt Tuna
    //221:     Uncooked Redberry Pie?
    //222:     Uncooked Meat Pie?
    //223:     Uncooked Apple Pie?
    //229:     Pastry Dough?
    //230-233: No graphics
    //230:     Bronze Gauntlets?
    registerItem( new EquipmentItem(       230, "Bronze Gauntlets",                52, [ SHOP_GENERAL ],             [ EQ_GLOVES             ],  1,  3, true,  false ) ); //NOTE: Not in original game. New.
    registerItem( new EquipmentItem(       231, "Iron Gauntlets",                 109, [ SHOP_GENERAL ],             [ EQ_GLOVES             ],  2,  7, true,  false ) ); //NOTE: Not in original game. New.
    registerItem( new EquipmentItem(       232, "Steel Gauntlets",                156, [ SHOP_GENERAL ],             [ EQ_GLOVES             ],  3, 10, true,  false ) ); //NOTE: Not in original game. New.
    registerItem( new EquipmentItem(       233, "Mitheral Gauntlets",             265, [ SHOP_GENERAL ],             [ EQ_GLOVES             ],  5, 14, true,  false ) ); //NOTE: Not in original game. New.
    registerItem( new EquipmentItem(       234, "Adamantite Gauntlets",           499, [ SHOP_GENERAL ],             [ EQ_GLOVES             ],  7, 20, true,  false ) );
    //NOTE: Doesn't have sell action or price set.
    registerItem( new Item(                235, "Deathslinger",                     0, []                                                                            ) );
    //NOTE: BUG: Sell action available at general store, but can't actually sell it.
    registerItem( new Item(                236, "Dungeon Key",                      0, [ SHOP_GENERAL ]                                                              ) );
    //237-239: I forgot what these are
    //240-243: No graphics
    //244:     Some kind of jewelery component?
    //...
    //400:     Flying arrow (pseudo-item)
    //401:     Stuck arrow (psuedo-item)
    //402:     Boat (psuedo-item)

    //Rune items
    setRunes( [
        getItemByID( 129 ),
        getItemByID( 130 ),
        getItemByID( 131 ),
        getItemByID( 132 ),
        getItemByID( 133 ),
        getItemByID( 134 ),
        getItemByID( 135 ),
        getItemByID( 136 ),
        getItemByID( 137 ),
        getItemByID( 138 )
    ] );

    //Additional setup for some items follow

    //Raw Meat
    let item, item2, item3;
    item                     = getItemByID( 201 );
    item.tryMessage          = "You try cooking the meat...";
    item.burntItem           = getItemByID( 202 );
    item.cookedItem          = getItemByID(  32 );

    //Bread Dough
    item                     = getItemByID( 124 );
    item.tryMessage          = "You try baking the bread..."
    item.wrongStationMessage = "Bread must be baked on a range.";
    item.burntItem           = getItemByID( 203 );
    item.cookedItem          = getItemByID(  33 );

    //Pot
    item  = getItemByID( 54 );
    item2 = getItemByID( 56 );
    item.addFluid( FLUID_FLOUR, item2 );
    item2.emptyItem = item;

    //Jug
    item = getItemByID( 55 );
    item2 = getItemByID( 160 );
    item.addFluid( FLUID_WATER, item2 );
    item2.fluid     = FLUID_WATER;
    item2.emptyItem = item;

    //Bucket
    item  = getItemByID( 159 );
    item2 = getItemByID( 161 );
    item3 = getItemByID(  59 );

    item.addFluid( FLUID_WATER, item2 );
    item.addFluid( FLUID_MILK,  item3 );
    item2.fluid     = FLUID_WATER;
    item2.emptyItem = item;
    item3.emptyItem = item;
}

export function registerScenery() {
    const DOOR          = new DoorType( "door",           "graphics/door/stone-wood/1-0.jpg", "graphics/door/stone-wood/1-1.gif" );
    const TUTORIAL_DOOR = new DoorType( "tutorial-door" , "graphics/door/stone-wood/1-0.jpg", "graphics/door/stone-wood/1-1.gif" );
    const DUNGEON_DOOR  = new DoorType( "dungeon-door" ,  "graphics/door/stone-wood/1-0.jpg", "graphics/door/stone-wood/1-1.gif" );
    const GATE          = new DoorType( "gate",           "graphics/door/gate/0-2-0.gif",     "graphics/door/gate/0-2-1.gif"     );

    registerSceneryType( new SceneryType(  0, false, null                       ) );  //Tree
    registerSceneryType( new SceneryType(  1, false, null                       ) );  //Tree Stump
    registerSceneryType( new SceneryType(  2, false, null                       ) );  //Wheat
    registerSceneryType( new SceneryType(  3, false, null                       ) );  //Potato
    registerSceneryType( new SceneryType(  4, true,  null                       ) );  //Range
    //                                     5, null                                    //Cauldron (unused)
    //                                     6, null                                    //Corn? (unused)
    registerSceneryType( new SceneryType(  7, false, null                       ) );  //Ladder
    registerSceneryType( new SceneryType(  8, false, null                       ) );  //Torch
    registerSceneryType( new SceneryType(  9, false, null                       ) );  //Candle
    registerSceneryType( new SceneryType( 10, true,  [ true, true, true, true ] ) );  //Table
    registerSceneryType( new SceneryType( 11, true,  [ true, true, true, true ] ) );  //Chair
    //                                    12, true,  null                       ) );  //Throne (unused)
    //                                    13, true,  null                              //Rocky outcropping (unused)
    registerSceneryType( new SceneryType( 14, false, null                       ) );  //Tree w/ red leaves
    //                                    15, true,  null                             //Furnace? (for smithing, unused)
    registerSceneryType( new SceneryType( 16, true,  null                       ) );  //Sink
    registerSceneryType( new SceneryType( 17, false, null                       ) );  //Fountain
    registerSceneryType( new SceneryType( 18, false, null                       ) );  //Well
    //                                    19, true,  null                             //Pottery Oven? (for crafting, unused)
    registerSceneryType( new SceneryType( 21, true,  null                       ) );  //Shop Counter
    //22-24: No graphics
    registerSceneryType( new SceneryType( 25, false, null                       ) );  //Hanging sign
    registerSceneryType( new SceneryType( 26, true,  null                       ) );  //Sign
    registerSceneryType( new SceneryType( 27, false, null                       ) );  //Flower
    registerSceneryType( new SceneryType( 28, false, null                       ) );  //Campfire
    //                                    29, true,  null                             //Anvil (unused)
    //30-31: No graphics
    //                                    32, false, null                             //Fishing spot?
    //                                    33, false, null                             //Fishing spot?
    registerSceneryType( new SceneryType( 36, true,  null                       ) );  //Lumber logs (stored logs; not to be confused with the freshly cut logs item)
    registerSceneryType( new SceneryType( 37, true,  null                       ) );  //"Cradle" (windmill hopper, don't ask me where I got "cradle" from)
    registerSceneryType( new SceneryType( 38, true,  null                       ) );  //Millstones
    registerSceneryType( new SceneryType( 39, true,  null                       ) );  //Chute (for windmill)
    //40-44: No graphics
    registerSceneryType( new SceneryType( 45, true,  null                       ) );  //Chute w/ Flour (for windmill)
    //                                    46, false, null                             //Grass?
    //47-53: No graphics
    registerSceneryType( new SceneryType( 54, true,  null                       ) );  //End table
    registerSceneryType( new SceneryType( 55, false, null                       ) );  //Treasure Chest on Plinth
    //56: Dark Glow (used, but not registered as scenery due to non-standard size and inability of current texture atlas layout algorithm to handle that)
    registerSceneryType( new SceneryType( 57, false, null                       ) );  //Fireball

    registerEntity( "scenery", () => {
        return new Scenery();
    } );

    registerEntity( "door", () => {
        return new Door( DOOR );
    } );

    registerEntity( "gate", () => {
        return new Door( GATE );
    } );

    registerEntity( "tutorial-door", () => {
        return new TutorialDoor( TUTORIAL_DOOR );
    } );

    registerEntity( "dungeon-door", () => {
        return new DungeonDoor( DUNGEON_DOOR );
    } );

    registerEntity( "portal", () => {
        return new Portal();
    } );

    registerEntity( "ladder", () => {
        return new Ladder();
    } );

    registerEntity( "tree", () => {
        return new Tree();
    } );

    registerEntity( "exploding-tree", () => {
        return new ExplodingTree();
    } );

    registerEntity( "wheat", () => {
        return new Wheat();
    } );

    registerEntity( "bugged-wheat", () => {
        return new BuggedWheat();
    } );

    registerEntity( "potato", () => {
        return new Potato();
    } );

    registerEntity( "campfire", () => {
        return new Campfire();
    } );

    registerEntity( "range", () => {
        return new CookingRange();
    } );

    registerEntity( "sink", () => {
        return new Sink();
    } );

    registerEntity( "fountain", () => {
        return new Fountain();
    } );

    registerEntity( "well", () => {
        return new Well();
    } );

    registerEntity( "chute", () => {
        return new WindmillChute( "flourInChute" );
    } );

    registerEntity( "cradle", () => {
        return new WindmillCradle( "flourInChute" );
    } );

    registerEntity( "sign", () => {
        return new Sign();
    } );

    registerEntity( "hanging-sign", () => {
        return new Sign( 25 );
    } );

    registerEntity( "dark-glow", () => {
        return new DarkGlow();
    } );

    registerEntity( "mist", () => {
        return new Mist();
    } );
}

export function registerEnemies() {
    //Reference: dunescape.html, combat.js
    registerEnemyType(
        new EnemyType(
            "man",
            "Man",
            "man",
            10,
            4,
            2,
            150,
            [
                [ 1, null                                  ],
                [ 1, new ItemStack( getItemByID(  1 ), 1 ) ],
                [ 1, new ItemStack( getItemByID( 29 ), 7 ) ]
            ],
            false,
            [ true, true, true, true ],
            3
        )
    );

    //Reference: combat.js, WK1.html, WKW/WKW19.html
    registerEnemyType(
        new EnemyType(
            "spider",
            "Spider",
            "spider",
            3,
            1,
            1,
            10,
            [
                [ 1, null                                  ],
                [ 1, new ItemStack( getItemByID( 29 ), 1 ) ]
            ],
            false,
            [ false, false, false, true ],
            3
        )
    );

    //Weak rats - found in White Knight World. Has the same stats as spiders.
    //Reference: combat.js, WKW/WKW1.html, WKW/WKW3.html, WKW/WKW6.html, WKW/WKW19.html
    registerEnemyType(
        new EnemyType(
            "rat",
            "Rat",
            "rat",
            3,
            1,
            1,
            10,
            [
                [ 1, null                                    ],
                [ 1, new ItemStack( getItemByID( 201 ),  1 ) ],
                [ 1, new ItemStack( getItemByID(  29 ),  4 ) ]
            ],
            false,
            [ true, false, false, false ],
            0
        )
    );

    //Moat rats - stronger variant of rat found in White Knight Castle moat area and White Knight World dungeon
    //Reference: combat.js, WKM1.html, WKM8.html, WKW/WKdun01.html
    registerEnemyType(
        new EnemyType(
            "moat-rat",
            "Rat",
            "rat",
            5,
            3,
            1,
            50,
            [
                [ 1, null                                    ],
                [ 1, new ItemStack( getItemByID( 201 ),  1 ) ],
                [ 1, new ItemStack( getItemByID(  29 ),  4 ) ]
            ],
            false,
            [ true, false, false, false ],
            0
        )
    );

    //Tutorial rat - similar stats to moat rat, but has 1 extra HP and no defense.
    //Reference: combat.js, WK3F2.html
    registerEnemyType(
        new EnemyType(
            "tutorial-rat",
            "Rat",
            "rat",
            6,
            3,
            0,
            50,
            [
                [ 1, null                                    ],
                [ 1, new ItemStack( getItemByID( 201 ),  1 ) ],
                [ 1, new ItemStack( getItemByID(  29 ),  4 ) ]
            ],
            false,
            [ true, false, false, false ],
            0
        )
    );

    //Reference: combat.js, WK1.html, WKM2.html
    registerEnemyType(
        new WhiteKnight(
            "white-knight",
            "White Knight",
            "white-knight",
            75,
            39,
            43,
            994,
            [
                [ 1, new ItemStack( getItemByID( 170 ),  1 ) ], //NOTE: BUG from the original game, the bronze large helmet is supposed to be an iron large helmet.
                [ 1, new ItemStack( getItemByID(  12 ),  1 ) ], //      You get a bronze helmet if killing them via melee, and an iron helmet if killing them with an arrow due to me not
                [ 1, new ItemStack( getItemByID( 181 ),  1 ) ], //      updating copy/pasted code - the arrow drops were corrected and the melee drops weren't. wtf???
                [ 1, new ItemStack( getItemByID(  29 ), 40 ) ],
                [ 1, new ItemStack( getItemByID( 186 ),  1 ) ]
            ],
            [
                [ 1, new ItemStack( getItemByID( 171 ),  1 ) ],
                [ 1, new ItemStack( getItemByID(  12 ),  1 ) ],
                [ 1, new ItemStack( getItemByID( 181 ),  1 ) ],
                [ 1, new ItemStack( getItemByID(  29 ), 40 ) ],
                [ 1, new ItemStack( getItemByID( 186 ),  1 ) ]
            ],
            false,
            [ false, false, false, true ],
            3
        )
    );

    //NOTE: Unused, no stats for me to go off of.
    registerEnemyType(
        new EnemyType(
            "black-knight",
            "Black Knight",
            "black-knight",
            0,
            0,
            0,
            0,
            [
                [ 1, null ]
            ],
            false,
            [ false, false, false, true ],
            3
        )
    );

    //TODO
    //Reference: combat.js, WKW/WKW2.html, WKW/WKW3.html, WKW/WKW7.html
    registerEnemyType(
        new EnemyType(
            "goblin",
            "Goblin Scout",
            "goblin",
            20,
            5,
            7,
            230,
            [
                [ 1, null ],
                [ 1, new ItemStack( getItemByID( 21 ),  1 ) ],
                [ 1, new ItemStack( getItemByID(  2 ),  1 ) ],
                [ 1, new ItemStack( getItemByID( 29 ), 18 ) ]
            ],
            false,
            [ false, false, false, true ],
            3
        )
    );

    //NOTE:
    //    Ironically, these guys do less damage than the scouts, but they have higher defense and HP.
    //Reference: combat.js, WKW/WKW8.html
    registerEnemyType(
        new EnemyType(
            "goblin-warrior",
            "Goblin Warrior",
            "goblin2",
            35,
            2,
            10,
            300,
            [
                [ 1, null                                    ],
                [ 1, new ItemStack( getItemByID(  29 ), 20 ) ],
                [ 1, new ItemStack( getItemByID( 150 ),  1 ) ]
            ],
            false,
            [ false, false, false, true ],
            3
        )
    );

    //NOTE:
    //    Stronger variant of the Goblin Warrior found in the dungeon with 10 more attack than the normal goblin warrior.
    //    Same EXP rewarded as the normal goblin warriors, though.
    //Reference: combat.js, WKW/WKdun01.html
    registerEnemyType(
        new EnemyType(
            "elite-goblin-warrior",
            "Elite Goblin Warrior",
            "goblin2",
            35,
            12,
            10,
            300,
            [
                [ 1, null ]
            ],
            false,
            [ false, false, false, true ],
            3
        )
    );

    //Reference: combat.js, WKW/WKdun01.html
    registerEnemyType(
        new EnemyType(
            "skeleton",
            "Skeleton",
            "skeleton",
            30,
            28,
            14,
            782,
            [],
            false,
            [ false, false, false, true ],
            3
        )
    );

    //Reference: combat.js, WKW/WKW9.html
    registerEnemyType(
        new Cow(
            "cow",
            "Cow",
            "cow",
            16,
            8,
            12,
            200,
            [
                [ 1, new ItemStack( getItemByID( 201 ), 1 ) ],
                [ 1, new ItemStack( getItemByID( 115 ), 1 ) ]
            ],
            false,
            [ false, false, false, true ],
            3
        )
    );

    //TODO
    //Farmer w/ Pitchfork
    //Reference: combat.js, WKW/WKW3.html, WKW/WKW6.html, WKW/WKW9.html
    registerEnemyType(
        new EnemyType(
            "farmer1",
            "Farmer",
            "farmer1",
            27,
            14,
            10,
            900,
            [
                [ 1, null                                    ],
                [ 1, new ItemStack( getItemByID(  57 ),  1 ) ],
                [ 1, new ItemStack( getItemByID(   7 ),  1 ) ],
                [ 1, new ItemStack( getItemByID(  29 ), 18 ) ],
                [ 1, new ItemStack( getItemByID( 160 ),  1 ) ]
            ],
            false,
            [ false, false, false, true ],
            3
        )
    );

    //TODO
    //Farmer w/ Sickle / Scythe
    //Reference: combat.js, WKW/WKW2.html
    registerEnemyType(
        new EnemyType(
            "farmer2",
            "Farmer",
            "farmer2",
            27,
            14,
            10,
            900,
            [
                [ 1, null                                    ],
                [ 1, new ItemStack( getItemByID(  57 ),  1 ) ],
                [ 1, new ItemStack( getItemByID(   7 ),  1 ) ],
                [ 1, new ItemStack( getItemByID(  29 ), 18 ) ],
                [ 1, new ItemStack( getItemByID( 160 ),  1 ) ]
            ],
            false,
            [ false, false, false, true ],
            3
        )
    );

    //Farmer (unarmed)
    //Reference: combat.js, WKW/WKW5.html
    registerEnemyType(
        new EnemyType(
            "farmer3",
            "Farmer",
            "farmer3",
            27,
            14,
            10,
            900,
            [
                [ 1, null                                    ],
                [ 1, new ItemStack( getItemByID(  57 ),  1 ) ],
                [ 1, new ItemStack( getItemByID(   7 ),  1 ) ],
                [ 1, new ItemStack( getItemByID(  29 ), 18 ) ],
                [ 1, new ItemStack( getItemByID( 160 ),  1 ) ]
            ],
            false,
            [ false, false, false, true ],
            3
        )
    );

    //NOTE: Unused, no stats for me to go off of.
    registerEnemyType(
        new EnemyType(
            "guard",
            "Guard",
            "guard",
            40,
            16,
            9,
            650,
            [
                [ 0.25, null ],
                [ 1,    new ItemStack( getItemByID(   17 ),  1 ) ],
                [ 0.5,  new ItemStack( getItemByID(  150 ),  1 ) ],
                [ 1,    new ItemStack( getItemByID(  176 ),  1 ) ],
                [ 1,    new ItemStack( getItemByID(  231 ),  1 ) ],
                [ 0.5,  new ItemStack( getItemByID(   29 ), 25 ) ],
            ],
            false,
            [ true, true, true, true ],
            3
        )
    );
}


export function registerNPCs() {
    registerNPCType(
        new NPCType(
            "ethan",
            "Ethan",
            "white-knight",
            [ false, false, false, true ],
            3,
            true
        )
    );

    registerNPCType(
        new NPCType(
            "cook",
            "Cook",
            "cook",
            [ false, false, false, true ],
            3,
            true
        )
    );

    registerNPCType(
        new NPCType(
            "guide",
            "Guide",
            "guide",
            [ true, false, true, false ],
            0,
            true
        )
    );

    //References: WKW/WKW2.html
    registerNPCType(
        new NPCType(
            "general-store-shopkeeper",
            "Shopkeeper",
            "general-store-shopkeeper",
            [ false, false, false, true ],
            3,
            false
        )
    );

    //References: WKW/WKW1.html
    registerNPCType(
        new NPCType(
            "shield-store-shopkeeper",
            "Shopkeeper",
            "shield-store-shopkeeper",
            [ false, false, false, true ],
            3,
            false
        )
    );

    //References: WKW/WKW1.html
    registerNPCType(
        new NPCType(
            "woodsman",
            "Lumberjack",
            "woodsman",
            [ false, false, false, true ],
            3,
            false
        )
    );

    //NOTE: We have graphics for this guy but he was never added to the original game due to bugs with the lake.
    registerNPCType(
        new NPCType(
            "fishing-supplies-shopkeeper",
            "Shopkeeper",
            "fishing-supplies-shopkeeper",
            [ false, false, false, true ],
            3,
            false
        )
    );

    //NOTE: We have graphics for this guy but he was never added to the original game due to bugs with the lake.
    registerNPCType(
        new NPCType(
            "boatman",
            "Boatman",
            "boatman",
            [ false, false, false, true ],
            3,
            false
        )
    );

    //NOTE: Wasn't in the original game. Added.
    registerNPCType(
        new NPCType(
            "quartermaster",
            "Quartermaster",
            "man",
            [ true, true, true, true ],
            3,
            false
        )
    );
}

export function loadMiscellaneous() {
    Player.loadResources();
    ArrowProjectile.loadResources();
}
