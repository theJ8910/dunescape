"use strict";

//Constants
export const INVENTORY_SLOTS = 30;
export const EQUIPMENT_SLOTS = 8;

//Number of player skins
export const SKINS = 2;

//Enums for specific equipment slots
export const EQ_WEAPON = 0;
export const EQ_HELMET = 1;
export const EQ_GLOVES = 2;
export const EQ_CHEST  = 3;
export const EQ_LEGS   = 4;
export const EQ_NECK   = 5;
export const EQ_SHIELD = 6;
export const EQ_CAPE   = 7;

//Names for specific equipment slots
export const EQ_SLOTS = [
    "Weapon",
    "Helmet",
    "Gloves",
    "Vest",
    "Leg/Foot",
    "Neck",
    "Shield",
    "Cape"
];

//Enums for specific stats
export const STAT_ATTACK   = 0;
export const STAT_DEFENSE  = 1;
export const STAT_COOKING  = 2;
export const STAT_FISHING  = 3;
export const STAT_SMITHING = 4;
export const STAT_MINING   = 5;
export const STAT_CRAFTING = 6;
export const STAT_MAGIC    = 7;

//Level constants
export const MAP_WIDTH  = 15;
export const MAP_HEIGHT = 12;

//Crafting station enums
export const CS_CAMPFIRE = 0;
export const CS_RANGE    = 1;

//Fluids
export const FLUID_WATER = 0;
export const FLUID_MILK  = 1;
export const FLUID_FLOUR = 2;

//Shops
export const SHOP_GENERAL  = 0;
export const SHOP_SHIELD   = 1;
export const SHOP_SWORD    = 2;
export const SHOP_PLATE    = 3;
export const SHOP_VEST     = 4;
export const SHOP_CLOTHING = 5;
export const SHOP_GREAVES  = 6;

export const SHOP_CATEGORIES = new Map( [
    [ "general",  SHOP_GENERAL  ],
    [ "shield",   SHOP_SHIELD   ],
    [ "sword",    SHOP_SWORD    ],
    [ "plate",    SHOP_PLATE    ],
    [ "vest",     SHOP_VEST     ],
    [ "clothing", SHOP_CLOTHING ],
    [ "greaves",  SHOP_GREAVES  ]
] );

//For use by cancelable async functions
export const CANCELED = {};

//Used by addEventListener() for one-shot event handlers.
export const AEL_OPT_ONCE = { "once": true };
