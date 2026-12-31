/* Beyond Wilderness: every number in the plan. The page draws its tables from this file. */
const MAT = ['Wood', 'Stone', 'Fibre', 'Food', 'Bone', 'Iron', 'Ember oil'];
const MOB = ['Thornling', 'Gloomoth', 'Podmaw', 'Drowned One', 'Bone Hound', 'Barrow Knight', 'Snuffer', 'Vine Priest'];
const RAR = ['Common', 'Uncommon', 'Rare', 'Epic', 'Legendary'];

/* [name, place, new thing, twist, clearings, minutes, energy, difficulty 1-10, enemies, boss] */
const LV = [
  { n: 'The Threshold',        ch: 0, neu: 'Your light and the vines', twist: 'The last fire bowl is broken', size: 4,  min: 1.5, en: 1, diff: 1,   count: 6,  mob: [100, 0, 0, 0, 0, 0, 0, 0],        mat: [35, 25, 25, 15, 0, 0, 0],    pick: 16, ch_n: 1, rar: [80, 18, 2, 0, 0],    mimic: 0 },
  { n: 'Whispering Path',      ch: 0, neu: 'Gloomoth, steals flame',   twist: 'A swarm in a dark stretch',    size: 6,  min: 2,   en: 1, diff: 2,   count: 9,  mob: [70, 30, 0, 0, 0, 0, 0, 0],        mat: [30, 22, 23, 15, 10, 0, 0],   pick: 20, ch_n: 1, rar: [72, 23, 5, 0, 0],    mimic: 0 },
  { n: 'The Stag’s Clearing',  ch: 0, neu: 'First boss',               twist: 'It charges through your light', size: 6, min: 3,   en: 1, diff: 4,   count: 10, mob: [60, 40, 0, 0, 0, 0, 0, 0],        mat: [25, 22, 20, 13, 20, 0, 0],   pick: 24, ch_n: 2, rar: [60, 30, 10, 0, 0],   mimic: 0, boss: 'The Hollow Stag' },
  { n: 'Sinking Road',         ch: 1, neu: 'Podmaw, spits from afar',  twist: 'The path floods behind you',   size: 7,  min: 3,   en: 1, diff: 3,   count: 11, mob: [50, 20, 30, 0, 0, 0, 0, 0],       mat: [25, 18, 22, 17, 10, 8, 0],   pick: 28, ch_n: 2, rar: [62, 28, 9, 1, 0],    mimic: 5 },
  { n: 'Lantern Marsh',        ch: 1, neu: 'Drowned One, hides in water', twist: 'False lights lure you off the path', size: 8, min: 3.5, en: 2, diff: 4.5, count: 14, mob: [35, 20, 20, 25, 0, 0, 0, 0], mat: [22, 16, 20, 17, 10, 10, 5], pick: 34, ch_n: 2, rar: [55, 31, 12, 2, 0], mimic: 5 },
  { n: 'The Drowned Choir',    ch: 1, neu: 'Second boss',              twist: 'Its bell puts out your torch', size: 8,  min: 4.5, en: 2, diff: 6,   count: 14, mob: [25, 20, 25, 30, 0, 0, 0, 0],      mat: [20, 16, 18, 14, 12, 13, 7],  pick: 38, ch_n: 3, rar: [42, 34, 19, 5, 0],   mimic: 8, boss: 'The Bell Toad' },
  { n: 'Bone Field',           ch: 2, neu: 'Bone Hound, hunts in packs', twist: 'Wide open, no walls to hide behind', size: 9, min: 4, en: 2, diff: 5, count: 16, mob: [30, 15, 10, 5, 40, 0, 0, 0], mat: [14, 20, 12, 10, 28, 10, 6],  pick: 42, ch_n: 3, rar: [48, 33, 15, 4, 0],   mimic: 10 },
  { n: 'Barrow Halls',         ch: 2, neu: 'Barrow Knight, blocks from the front', twist: 'The dead rise when you open a chest', size: 10, min: 5, en: 2, diff: 6.5, count: 18, mob: [20, 15, 5, 0, 30, 30, 0, 0], mat: [10, 18, 10, 10, 28, 17, 7], pick: 48, ch_n: 3, rar: [42, 34, 18, 6, 0], mimic: 10 },
  { n: 'The Crown Room',       ch: 2, neu: 'Third boss',               twist: 'He copies your last attack',   size: 10, min: 6,   en: 3, diff: 8,   count: 18, mob: [10, 15, 5, 0, 35, 35, 0, 0],      mat: [8, 18, 8, 8, 28, 22, 8],     pick: 52, ch_n: 4, rar: [28, 35, 25, 10, 2],  mimic: 12, boss: 'The Faceless King' },
  { n: 'Strangled City',       ch: 3, neu: 'Snuffer, blows out fire bowls', twist: 'Streets close behind you', size: 11, min: 5.5, en: 3, diff: 7,  count: 20, mob: [20, 10, 15, 10, 10, 10, 25, 0],   mat: [18, 12, 20, 10, 12, 18, 10], pick: 58, ch_n: 4, rar: [34, 34, 22, 9, 1],   mimic: 15 },
  { n: 'The Root Stairs',      ch: 3, neu: 'Vine Priest, calls vines', twist: 'You climb while the dark climbs too', size: 12, min: 6.5, en: 3, diff: 8.5, count: 24, mob: [15, 10, 15, 5, 10, 15, 15, 15], mat: [14, 12, 18, 10, 12, 22, 12], pick: 66, ch_n: 4, rar: [28, 33, 26, 11, 2], mimic: 18 },
  { n: 'Rootmother’s Court',   ch: 3, neu: 'Final boss',               twist: 'Keep three fire bowls lit to hurt her', size: 12, min: 8, en: 3, diff: 10, count: 24, mob: [10, 10, 10, 5, 10, 20, 15, 20], mat: [10, 10, 16, 8, 14, 26, 16], pick: 72, ch_n: 5, rar: [10, 28, 34, 22, 6], mimic: 20, boss: 'The Rootmother' },
];
const CHAPTERS = ['Edge of the Green', 'The Drowned Fen', 'The Barrow of Teeth', 'Heart of the Green'];

/* xp per kill, in MOB order; a boss gives 60 x its chapter; clearing gives 12 x energy x chapter */
const MOBINFO = [
  { hp: 5,  dmg: '½', xp: 3,  weak: 'Anything',             does: 'Hops at you. Dies fast.' },
  { hp: 4,  dmg: 'flame −12%', xp: 4,  weak: 'Hit it before it lands', does: 'Ignores you and eats your light.' },
  { hp: 11, dmg: '½', xp: 6,  weak: 'Dodge in close',       does: 'Rooted flower that spits seeds.' },
  { hp: 14, dmg: '1', xp: 8,  weak: 'Light dries it out',   does: 'Pulls you towards deep water.' },
  { hp: 12, dmg: '1', xp: 9,  weak: 'Fight near a fire bowl', does: 'Packs of three. They circle first.' },
  { hp: 24, dmg: '1', xp: 13, weak: 'Hit it from behind',   does: 'Shield up, slow heavy swing.' },
  { hp: 16, dmg: 'puts out fire', xp: 14, weak: 'Kill it first', does: 'Runs to your fire bowls and blows.' },
  { hp: 20, dmg: '1½', xp: 18, weak: 'Interrupt the chant', does: 'Calls three vines that ignore light for 4 seconds.' },
];

/* cost order: Wood, Stone, Fibre, Food, Bone, Iron, Ember oil, Heartwood */
const C = (w = 0, s = 0, f = 0, fo = 0, b = 0, i = 0, e = 0, h = 0) => [w, s, f, fo, b, i, e, h];
const BASE = [
  { n: 'Hearth', room: 0, fx: ['1 night of fire', '2 nights, heals 1½', '3 nights, heals 2½', '4 nights, heals 3½', '5 nights, heals to full'], cost: [C(4), C(10, 12, 0, 0, 6), C(12, 22, 0, 0, 16, 10), C(15, 30, 0, 0, 24, 34, 14, 1)] , base: 'Cold ashes: no fire, vines come in' },
  { n: 'Bed', room: 0, fx: ['3 energy a day', '4 energy', '5 energy', '6 energy, always wake rested'], cost: [C(5, 0, 5), C(13, 0, 16, 0, 4), C(18, 0, 24, 0, 12, 6), C(26, 0, 40, 0, 16, 22, 6, 1)], base: 'Cold floor: 2 energy a day' },
  { n: 'Workbench', room: 0, fx: ['Forge tier 1 gear', 'Forge tier 2 gear', 'Forge tier 3 gear', 'Forge tier 4 gear'], cost: [C(8, 5), C(14, 14, 0, 0, 6), C(14, 21, 0, 0, 18, 12), C(18, 27, 0, 0, 26, 40, 10, 1)], base: 'Bare rock: no forging' },
  { n: 'Door', room: 0, fx: ['Blocks ½ heart of night damage', 'Blocks 1', 'Blocks 1½', 'Blocks all 2, vines stay outside'], cost: [C(8), C(17, 8, 0, 0, 6), C(22, 9, 0, 0, 18, 8), C(30, 15, 0, 0, 20, 30, 8, 1)], base: 'Open hole: 2 hearts lost on a night without fire' },
  { n: 'Stash', room: 1, fx: ['Keep 55%', 'Keep 70%', 'Keep 85%', 'Keep 100%'], cost: [C(10, 0, 8), C(17, 6, 13, 0, 4), C(20, 8, 0, 0, 20, 10), C(23, 0, 0, 0, 24, 36, 8, 1)], base: 'Empty corner: keep 40% of loot when you fall' },
  { n: 'Cooking pot', room: 1, fx: ['Meal heals 1 heart', 'Heals 1½, unlocks stews', 'Heals 2, stews last 2 trips', 'Heals 3, feast for the whole day'], cost: [C(0, 12, 0, 2), C(7, 20, 0, 8, 4), C(7, 23, 0, 14, 14, 10), C(12, 30, 0, 24, 18, 32, 10, 1)], base: 'Raw food heals ½ heart' },
  { n: 'Wardrobe', room: 2, fx: ['2nd charm slot', 'Dye clothes, +5% speed', '3rd charm slot', 'Sets: bonus for full matching gear'], cost: [C(16, 0, 18, 0, 6), C(17, 0, 27, 0, 10), C(16, 0, 31, 0, 18, 12), C(15, 0, 45, 0, 20, 30, 10, 1)], base: '1 charm slot' },
  { n: 'Training post', room: 2, fx: ['+5% XP', '+10% XP, change a perk', '+15% XP', '+25% XP'], cost: [C(20, 0, 10, 0, 6), C(24, 8, 14, 0, 10), C(26, 10, 14, 0, 18, 12), C(33, 15, 19, 0, 24, 32, 6, 1)], base: 'No bonus' },
  { n: 'Garden', room: 3, fx: ['1 food, 1 fibre a night', '2 food, 2 fibre', '3 food, 3 fibre', '4 food, 4 fibre, 1 ember oil'], cost: [C(14, 14, 16), C(14, 20, 24, 6), C(14, 22, 31, 12, 12, 8), C(20, 30, 48, 20, 14, 24, 12, 1)], base: 'Damp soil' },
  { n: 'Well', room: 3, fx: ['See the next level’s monsters', 'See its chests', 'Reroll one level layout a day', 'Choose the level’s twist'], cost: [C(10, 24), C(10, 30, 0, 0, 8), C(10, 35, 0, 0, 16, 10), C(15, 48, 0, 0, 20, 28, 12, 1)], base: 'Dry' },
  { n: 'Dice altar', room: 4, fx: ['+1 on every d20', '+2', '+3, one reroll a day', '+4, two rerolls a day'], cost: [C(0, 34, 0, 0, 16), C(0, 35, 0, 0, 26, 8), C(0, 36, 0, 0, 34, 18), C(0, 45, 0, 0, 40, 36, 14, 1)], base: 'Cracked slab' },
  { n: 'Companion nest', room: 4, fx: ['Moth-cat: collects loot', 'It warns you of ambushes', 'It holds a small light', 'It revives you once a day'], cost: [C(20, 0, 30, 10), C(17, 0, 32, 18, 12), C(17, 0, 35, 26, 18, 10), C(23, 0, 48, 34, 20, 24, 14, 1)], base: 'Empty' },
];
const GEAR = [
  { n: 'Weapon', t: ['Broken branch · 2 dmg', 'Bone club · 3', 'Stone hatchet · 5', 'Thornbane sword · 8', 'Dawnblade · 12'], cost: [C(8, 0, 5), C(10, 17, 0, 0, 8), C(6, 13, 0, 0, 24, 18), C(0, 18, 0, 0, 30, 50, 12, 1)] },
  { n: 'Clothes', t: ['Rags · +0 hearts', 'Woven cloak · +1', 'Hide and bone · +2', 'Iron mail · +3', 'Heartwood mantle · +4'], cost: [C(0, 0, 14), C(0, 0, 26, 0, 12), C(0, 0, 21, 0, 22, 20), C(0, 0, 40, 0, 24, 44, 8, 1)] },
  { n: 'Light', t: ['Torch · 55 s', 'Pitch torch · 72 s', 'Horn lantern · 92 s', 'Iron lantern · 115 s', 'Everflame · 150 s'], cost: [C(10, 0, 6), C(8, 11, 11, 0, 8), C(0, 10, 10, 0, 14, 20, 4), C(0, 15, 0, 0, 20, 40, 20, 1)] },
];
const ROOMS = [
  { n: 'The Hole',          need: 'You start here',                         cost: null,                       en: 0, holds: 'Hearth, Bed, Workbench, Door' },
  { n: 'The Side Chamber',  need: 'Clear level 1',                          cost: C(12, 14),                  en: 1, holds: 'Stash, Cooking pot' },
  { n: 'The Long Hall',     need: 'Beat the Hollow Stag',                   cost: C(22, 26, 0, 0, 10),        en: 2, holds: 'Wardrobe, Training post, trophy wall' },
  { n: 'The Wet Grotto',    need: 'Clear level 5 and Hearth tier 2',        cost: C(24, 34, 0, 0, 14, 8),     en: 2, holds: 'Garden, Well' },
  { n: 'The Shrine',        need: 'Beat the Bell Toad and Workbench tier 2', cost: C(20, 44, 0, 0, 26, 16),   en: 3, holds: 'Dice altar, Companion nest' },
  { n: 'The Beacon',        need: 'Beat the Faceless King, Hearth tier 3',  cost: C(30, 60, 0, 0, 36, 45, 16, 2), en: 4, holds: 'A great light. Endless levels start here' },
];
const TIERGATE = ['No boss needed', 'Beat the Hollow Stag', 'Beat the Bell Toad', 'Beat the Faceless King, plus 1 Heartwood each'];
const xpNeed = l => Math.round(20 * Math.pow(l, 1.45) / 5) * 5; /* from level l to l+1 */
if (typeof module !== 'undefined') module.exports = { MAT, MOB, RAR, LV, CHAPTERS, MOBINFO, BASE, GEAR, ROOMS, TIERGATE, xpNeed };
