/* Beyond Wilderness: every number in the plan. The page draws its tables from this file. */
const MAT = ['Wood', 'Stone', 'Fibre', 'Food', 'Bone', 'Iron', 'Ember oil', 'Herbs'];
const MOB = ['Thornling', 'Gloomoth', 'Podmaw', 'Drowned One', 'Bone Hound', 'Barrow Knight', 'Snuffer', 'Vine Priest'];
const RAR = ['Common', 'Uncommon', 'Rare', 'Epic', 'Legendary'];

/* paths = stretches to explore, camps = fixed campfire spots, pages = wizard pages, pt = page tier % */
const LV = [
  { n: 'The Threshold',        ch: 0, neu: 'Your light and the vines', twist: 'The last campfire spot is flooded', paths: 3, camps: 2, fun: 0, min: 2, en: 1, diff: 1,   count: 7,  mob: [100, 0, 0, 0, 0, 0, 0, 0],        mat: [32,22,20,14,0,0,0,12],    pick: 18, pages: 1, pt: [100,0,0,0], ch_n: 1, rar: [80, 18, 2, 0, 0],    mimic: 0 },
  { n: 'Whispering Path',      ch: 0, neu: 'Gloomoth, steals flame',   twist: 'A swarm in a dark stretch',    paths: 3, camps: 2, fun: 1, min: 2.5,   en: 1, diff: 2,   count: 10,  mob: [70, 30, 0, 0, 0, 0, 0, 0],        mat: [27,20,19,14,9,0,0,11],   pick: 22, pages: 1, pt: [95,5,0,0], ch_n: 1, rar: [72, 23, 5, 0, 0],    mimic: 0 },
  { n: 'The Stag’s Clearing',  ch: 0, neu: 'First boss',               twist: 'It charges through your light', paths: 4, camps: 3, fun: 1, min: 4,   en: 1, diff: 4,   count: 13, mob: [60, 40, 0, 0, 0, 0, 0, 0],        mat: [23,20,17,12,18,0,0,10],   pick: 28, pages: 2, pt: [85,15,0,0], ch_n: 2, rar: [60, 30, 10, 0, 0],   mimic: 0, boss: 'The Hollow Stag' },
  { n: 'Sinking Road',         ch: 1, neu: 'Podmaw, spits from afar',  twist: 'The path floods behind you',   paths: 4, camps: 3, fun: 1, min: 3.5,   en: 1, diff: 3,   count: 13, mob: [50, 20, 30, 0, 0, 0, 0, 0],       mat: [22,16,18,14,9,8,0,13],   pick: 30, pages: 1, pt: [70,30,0,0], ch_n: 2, rar: [62, 28, 9, 1, 0],    mimic: 5 },
  { n: 'Lantern Marsh',        ch: 1, neu: 'Drowned One, hides in water', twist: 'False lights lure you off the path', paths: 5, camps: 3, fun: 1, min: 4.5, en: 2, diff: 4.5, count: 17, mob: [35, 20, 20, 25, 0, 0, 0, 0], mat: [19,14,17,14,9,10,5,12], pick: 38, pages: 2, pt: [55,43,2,0], ch_n: 2, rar: [55, 31, 12, 2, 0], mimic: 5 },
  { n: 'The Drowned Choir',    ch: 1, neu: 'Second boss',              twist: 'Its bell puts out your torch', paths: 6, camps: 4, fun: 1, min: 6, en: 2, diff: 6,   count: 20, mob: [25, 20, 25, 30, 0, 0, 0, 0],      mat: [18,14,15,12,11,13,7,10],  pick: 44, pages: 2, pt: [40,50,10,0], ch_n: 3, rar: [42, 34, 19, 5, 0],   mimic: 8, boss: 'The Bell Toad' },
  { n: 'Bone Field',           ch: 2, neu: 'Bone Hound, hunts in packs', twist: 'Wide open, no walls to hide behind', paths: 6, camps: 4, fun: 2, min: 5.5, en: 2, diff: 5, count: 21, mob: [30, 15, 10, 5, 40, 0, 0, 0], mat: [13,18,10,9,26,10,6,8],  pick: 46, pages: 2, pt: [30,52,18,0], ch_n: 3, rar: [48, 33, 15, 4, 0],   mimic: 10 },
  { n: 'Barrow Halls',         ch: 2, neu: 'Barrow Knight, blocks from the front', twist: 'The dead rise when you open a chest', paths: 7, camps: 5, fun: 2, min: 7, en: 2, diff: 6.5, count: 25, mob: [20, 15, 5, 0, 30, 30, 0, 0], mat: [9,16,9,9,26,17,7,7], pick: 54, pages: 2, pt: [20,50,30,0], ch_n: 3, rar: [42, 34, 18, 6, 0], mimic: 10 },
  { n: 'The Crown Room',       ch: 2, neu: 'Third boss',               twist: 'He copies your last attack',   paths: 8, camps: 5, fun: 2, min: 8,   en: 3, diff: 8,   count: 28, mob: [10, 15, 5, 0, 35, 35, 0, 0],      mat: [7,16,7,7,26,22,8,7],     pick: 60, pages: 3, pt: [12,43,43,2], ch_n: 4, rar: [28, 35, 25, 10, 2],  mimic: 12, boss: 'The Faceless King' },
  { n: 'Strangled City',       ch: 3, neu: 'Snuffer, blows out campfires', twist: 'Streets close behind you', paths: 8, camps: 5, fun: 2, min: 7.5, en: 3, diff: 7,  count: 28, mob: [20, 10, 15, 10, 10, 10, 25, 0],   mat: [16,11,17,9,11,17,9,10], pick: 64, pages: 2, pt: [10,35,48,7], ch_n: 4, rar: [34, 34, 22, 9, 1],   mimic: 15 },
  { n: 'The Root Stairs',      ch: 3, neu: 'Vine Priest, calls vines', twist: 'You climb while the dark climbs too', paths: 9, camps: 6, fun: 2, min: 9, en: 3, diff: 8.5, count: 33, mob: [15, 10, 15, 5, 10, 15, 15, 15], mat: [13,11,15,9,11,20,11,10], pick: 74, pages: 3, pt: [6,28,52,14], ch_n: 4, rar: [28, 33, 26, 11, 2], mimic: 18 },
  { n: 'Rootmother’s Court',   ch: 3, neu: 'Final boss',               twist: 'Keep three campfires burning to hurt her', paths: 10, camps: 7, fun: 3, min: 12, en: 3, diff: 10, count: 40, mob: [10, 10, 10, 5, 10, 20, 15, 20], mat: [9,9,14,7,13,25,15,8], pick: 90, pages: 3, pt: [2,18,50,30], ch_n: 5, rar: [10, 28, 34, 22, 6], mimic: 20, boss: 'The Rootmother' },
];
const CHAPTERS = ['Edge of the Green', 'The Drowned Fen', 'The Barrow of Teeth', 'Heart of the Green'];

/* xp per kill, in MOB order; a boss gives 60 x its chapter; clearing gives 12 x energy x chapter */
const MOBINFO = [
  { hp: 5,  dmg: '½', xp: 3, mana: 2,  weak: 'Anything',             does: 'Hops at you. Dies fast.' },
  { hp: 4,  dmg: 'flame −12%', xp: 4, mana: 3,  weak: 'Hit it before it lands', does: 'Ignores you and eats your light.' },
  { hp: 11, dmg: '½', xp: 6, mana: 4,  weak: 'Dodge in close',       does: 'Rooted flower that spits seeds.' },
  { hp: 14, dmg: '1', xp: 8, mana: 5,  weak: 'Light dries it out',   does: 'Pulls you towards deep water.' },
  { hp: 12, dmg: '1', xp: 9, mana: 4,  weak: 'Fight near a campfire', does: 'Packs of three. They circle first.' },
  { hp: 24, dmg: '1', xp: 13, mana: 7,  weak: 'Hit it from behind',   does: 'Shield up, slow heavy swing.' },
  { hp: 16, dmg: 'puts out fire', xp: 14, mana: 8,  weak: 'Kill it first', does: 'Runs to your campfires and blows them out.' },
  { hp: 20, dmg: '1½', xp: 18, mana: 12,  weak: 'Interrupt the chant', does: 'Calls three vines that ignore light for 4 seconds.' },
];

/* C(wood, stone, fibre, food, bone, iron, ember oil, heartwood, herbs) */
const C = (w = 0, s = 0, f = 0, fo = 0, b = 0, i = 0, e = 0, h = 0, hb = 0) => [w, s, f, fo, b, i, e, hb, h];
const BASE = [
  { n: 'Hearth', room: 0, fx: ['1 night of fire, campfires shine 10% wider', '2 nights, heals 1½, campfires 20% wider', '3 nights, heals 2½, campfires 30% wider', '4 nights, heals 3½, campfires 40% wider'], cost: [C(4), C(10, 12, 0, 0, 6), C(12, 22, 0, 0, 16, 10), C(15, 30, 0, 0, 24, 34, 14, 1)] , base: 'Cold ashes: no fire, vines come in' },
  { n: 'Bed', room: 0, fx: ['3 energy a day', '4 energy', '5 energy', '6 energy, always wake rested'], cost: [C(5, 0, 5), C(13, 0, 16, 0, 4), C(18, 0, 24, 0, 12, 6), C(26, 0, 40, 0, 16, 22, 6, 1)], base: 'Cold floor: 2 energy a day' },
  { n: 'Workbench', room: 0, fx: ['Forge tier 1 gear', 'Forge tier 2 gear', 'Forge tier 3 gear', 'Forge tier 4 gear'], cost: [C(8, 5), C(14, 14, 0, 0, 6), C(14, 21, 0, 0, 18, 12), C(18, 27, 0, 0, 26, 40, 10, 1)], base: 'Bare rock: no forging' },
  { n: 'Door', room: 0, fx: ['Blocks ½ heart of night damage', 'Blocks 1', 'Blocks 1½', 'Blocks all 2, vines stay outside'], cost: [C(8), C(17, 8, 0, 0, 6), C(22, 9, 0, 0, 18, 8), C(30, 15, 0, 0, 20, 30, 8, 1)], base: 'Open hole: 2 hearts lost on a night without fire' },
  { n: 'Stash', room: 1, fx: ['Keep 55%', 'Keep 70%', 'Keep 85%', 'Keep 100%'], cost: [C(10, 0, 8), C(17, 6, 13, 0, 4), C(20, 8, 0, 0, 20, 10), C(23, 0, 0, 0, 24, 36, 8, 1)], base: 'Empty corner: keep 40% of loot when you fall' },
  { n: 'Cooking pot', room: 1, fx: ['Meal heals 1 heart', 'Heals 1½, unlocks stews', 'Heals 2, stews last 2 trips', 'Heals 3, feast for the whole day'], cost: [C(0, 12, 0, 2), C(7, 20, 0, 8, 4), C(7, 23, 0, 14, 14, 10), C(12, 30, 0, 24, 18, 32, 10, 1)], base: 'Raw food heals ½ heart' },
  { n: 'Alchemy bench', room: 1, fx: ['Health and mana potions, belt of 2', 'Shield and spell-power potions, belt of 3', 'Moonmilk, all brews 25% stronger, belt of 4', 'Phoenix draught, brews 50% stronger, belt of 5'], cost: [C(10, 8, 4, 0, 0, 0, 0, 0, 6), C(12, 16, 0, 0, 6, 0, 0, 0, 14), C(12, 20, 0, 0, 14, 10, 4, 0, 22), C(14, 26, 0, 0, 20, 28, 12, 1, 34)], base: 'Dusty corner: no potions, belt of 1' },
  { n: 'Spell desk', room: 2, fx: ['3rd spell slot, spells up to rank 2', 'Spells up to rank 3', '4th spell slot, up to rank 4', '5th spell slot, rank 5, mix two spells'], cost: [C(14, 0, 16, 0, 6, 0, 0, 0, 8), C(18, 0, 26, 0, 10, 0, 0, 0, 14), C(18, 0, 32, 0, 16, 12, 4, 0, 20), C(16, 0, 44, 0, 20, 28, 14, 1, 28)], base: '2 spell slots, spells stay at rank 1' },
  { n: 'Wardrobe', room: 2, fx: ['2nd charm slot', 'Dye clothes, +5% speed', '3rd charm slot', 'Sets: bonus for full matching gear'], cost: [C(16, 0, 18, 0, 6), C(17, 0, 27, 0, 10), C(16, 0, 31, 0, 18, 12), C(15, 0, 45, 0, 20, 30, 10, 1)], base: '1 charm slot' },
  { n: 'Training post', room: 2, fx: ['+5% XP', '+10% XP, dummies show your damage', '+15% XP', '+25% XP'], cost: [C(20, 0, 10, 0, 6), C(24, 8, 14, 0, 10), C(26, 10, 14, 0, 18, 12), C(33, 15, 19, 0, 24, 32, 6, 1)], base: 'No bonus' },
  { n: 'Garden', room: 3, fx: ['1 food, 1 fibre a night', '2 food, 2 fibre', '3 food, 3 fibre', '4 food, 4 fibre, 1 ember oil'], cost: [C(14, 14, 16), C(14, 20, 24, 6), C(14, 22, 31, 12, 12, 8), C(20, 30, 48, 20, 14, 24, 12, 1)], base: 'Damp soil' },
  { n: 'Well', room: 3, fx: ['See the next level’s monsters', 'See its chests', 'Reroll one level layout a day', 'Choose the level’s twist'], cost: [C(10, 24), C(10, 30, 0, 0, 8), C(10, 35, 0, 0, 16, 10), C(15, 48, 0, 0, 20, 28, 12, 1)], base: 'Dry' },
  { n: 'Dice altar', room: 4, fx: ['+1 on every d20', '+2', '+3, one reroll a day', '+4, two rerolls a day'], cost: [C(0, 34, 0, 0, 16), C(0, 35, 0, 0, 26, 8), C(0, 36, 0, 0, 34, 18), C(0, 45, 0, 0, 40, 36, 14, 1)], base: 'Cracked slab' },
  { n: 'Companion nest', room: 4, fx: ['Moth-cat: collects loot', 'It warns you of ambushes', 'It holds a small light', 'It revives you once a day'], cost: [C(20, 0, 30, 10), C(17, 0, 32, 18, 12), C(17, 0, 35, 26, 18, 10), C(23, 0, 48, 34, 20, 24, 14, 1)], base: 'Empty' },
];
const GEAR = [
  { n: 'Blades', w: 1, t: ['Broken branch · 2 damage', 'Bone club · 3 damage', 'Stone hatchet · 5 damage', 'Thornbane sword · 8 damage', 'Dawnblade · 12 damage'], cost: [C(8, 0, 5), C(10, 17, 0, 0, 8), C(6, 13, 0, 0, 24, 18), C(0, 18, 0, 0, 30, 50, 12, 1)] },
  { n: 'Staffs', w: 1, t: ['Crooked stick · 2 damage', 'Willow staff · 3 damage, +5 mana', 'Bone staff · 4 damage, +10 mana', 'Rune staff · 6 damage, +20 mana', 'Dawnstaff · 9 damage, +35 mana'], cost: [C(10, 0, 4), C(18, 8, 0, 0, 10, 0, 0, 0, 6), C(16, 12, 0, 0, 22, 16, 0, 0, 10), C(16, 14, 0, 0, 26, 40, 20, 1, 16)] },
  { n: 'Bows', w: 1, t: ['Bent bow · 2 damage', 'Hunter’s bow · 3 damage', 'Horn bow · 5 damage', 'Iron longbow · 7 damage', 'Moonbow · 11 damage'], cost: [C(8, 0, 8), C(14, 0, 18, 0, 10), C(12, 0, 24, 0, 20, 18), C(16, 0, 36, 0, 24, 46, 12, 1)] },
  { n: 'Clothes', t: ['Rags · +0 hearts', 'Woven cloak · +1', 'Hide and bone · +2', 'Iron mail · +3', 'Heartwood mantle · +4'], cost: [C(0, 0, 14), C(0, 0, 26, 0, 12), C(0, 0, 21, 0, 22, 20), C(0, 0, 40, 0, 24, 44, 8, 1)] },
  { n: 'Light', t: ['Torch · 55 s', 'Pitch torch · 72 s', 'Horn lantern · 92 s', 'Iron lantern · 115 s', 'Everflame · 150 s'], cost: [C(10, 0, 6), C(8, 11, 11, 0, 8), C(0, 10, 10, 0, 14, 20, 4), C(0, 15, 0, 0, 20, 40, 20, 1)] },
];
const ROOMS = [
  { n: 'The Hole',          need: 'You start here',                         cost: null,                       en: 0, holds: 'Hearth, Bed, Workbench, Door' },
  { n: 'The Side Chamber',  need: 'Clear level 1',                          cost: C(12, 14),                  en: 1, holds: 'Stash, Cooking pot, Alchemy bench' },
  { n: 'The Long Hall',     need: 'Beat the Hollow Stag',                   cost: C(22, 26, 0, 0, 10),        en: 2, holds: 'Spell desk, Wardrobe, Training post, trophy wall' },
  { n: 'The Wet Grotto',    need: 'Clear level 5 and Hearth tier 2',        cost: C(24, 34, 0, 0, 14, 8),     en: 2, holds: 'Garden, Well' },
  { n: 'The Shrine',        need: 'Beat the Bell Toad and Workbench tier 2', cost: C(20, 44, 0, 0, 26, 16),   en: 3, holds: 'Dice altar, Companion nest' },
  { n: 'The Beacon',        need: 'Beat the Faceless King, Hearth tier 3',  cost: C(30, 60, 0, 0, 36, 45, 16, 2), en: 4, holds: 'A great light. Endless levels start here' },
];
/* ---- magic ---- */
const PT = ['Beginner', 'Adept', 'Master', 'Ancient'];
const SPELLS = [
  [['Spark', 4, 'A quick bolt of fire.'], ['Bone Splinter', 5, 'Goes through two enemies.'], ['Frost Nip', 5, 'Slows an enemy for 3 seconds.'], ['Zap', 5, 'Jumps to two more enemies.'], ['Gust', 6, 'Blows enemies and vines back.'], ['Stone Skin', 8, 'Stops the next hit.'], ['Mend', 9, 'Heals ½ heart.'], ['Ember Kiss', 6, 'Lights a campfire from far away.']],
  [['Fireball', 14, 'Explodes on impact.'], ['Frost Ring', 12, 'Freezes everything around you.'], ['Chain Lightning', 15, 'Jumps between 4 enemies.'], ['Raise Skull', 16, 'A skull fights for you for 15 seconds.'], ['Turn Vine', 14, 'One vine fights on your side.'], ['Blink', 10, 'Jump through a wall of thorns.']],
  [['Wall of Fire', 24, 'Nothing gets past it.'], ['Blizzard', 26, 'Slows and hurts a whole clearing.'], ['Soul Lantern', 20, 'A floating light for 30 seconds.'], ['Time Slip', 28, 'Everything but you slows down.'], ['Bone Giant', 34, 'Big, dumb, on your side.']],
  [['Small Sun', 50, 'Full daylight for 12 seconds.'], ['Green Silence', 45, 'All vines fall asleep.'], ['Storm Crown', 45, 'Lightning circles your head.'], ['The Last Word', 60, 'Every small monster in your light falls.']],
];
const POTIONS = [['Health potion', 1, '2 herbs, 1 food', 'Heals 1½ hearts.'], ['Mana potion', 1, '2 herbs, 1 fibre', 'Gives 15 mana.'], ['Shield potion', 2, '2 herbs, 2 stone', 'Takes 2 hearts of damage for you, 20 seconds.'], ['Spell-power potion', 2, '3 herbs, 1 bone', 'Spells do 40% more for 30 seconds.'], ['Moonmilk', 3, '4 herbs, 1 ember oil', 'Vines ignore you for 10 seconds.'], ['Phoenix draught', 4, '8 herbs, 2 ember oil, 2 iron', 'Stand up again after you fall.']];
/* ---- classes: passive perks unlock by themselves at 5, 10, 15, 20; choices come at 3, 6, 9, 12, 15, 18 ---- */
const CLASSES = [
  { id: 'ember', n: 'Emberwright', w: 'Staff', start: '+2 Wits, Spark', tag: 'Fire and light. Keeps the dark away.', br: ['Burn', 'Lantern', 'Smoke'],
    pass: ['Fire spells cost 15% less mana', 'Lighting a campfire costs no wood', 'Your light slowly burns monsters', 'Little sun: 15 s of daylight, once a trip'],
    tree: [[['Slow burn', 'Fire keeps hurting for 3 s'], ['Long wick', 'Your torch lasts 15% longer'], ['Ash cloud', 'Dodging leaves blinding smoke']], [['Split spark', 'Spark hits two enemies'], ['Hearthkeeper', 'Campfires burn 30% longer'], ['Warm feet', '+10% speed near any fire']], [['Fuse', 'Burning enemies explode'], ['Flare', 'Flash your torch, vines jump back'], ['Heat haze', '15% of attacks miss you']], [['Twin fireball', 'Throw two at once'], ['Fire seed', 'Plant a campfire anywhere, once a trip'], ['Cinder step', 'Dodging through fire heals ½ heart']], [['Wildfire', 'Fire jumps between enemies'], ['Beacon', 'Lit campfires reveal the map'], ['Smoke double', 'A decoy draws attention']], [['Dragon breath', 'Hold to breathe a cone of fire'], ['Never dark', 'At 0% flame you glow for 20 s'], ['Phoenix', 'Fall near a fire, rise once']]] },
  { id: 'bone', n: 'Bonecaller', w: 'Staff or scythe', start: '+1 Wits, +1 Grit, Bone Splinter', tag: 'Never fights alone. The dead help.', br: ['Army', 'Marrow', 'Grave'],
    pass: ['A small skull always follows you', 'Every 10th kill heals ½ heart', 'Kills by your skulls give double mana', 'Lich: your first fall each trip does not count'],
    tree: [[['Second skull', 'Two skulls at once'], ['Marrow drink', 'Potions heal ½ heart more'], ['Grave dust', 'Your hits slow enemies']], [['Skull archer', 'One skull shoots'], ['Bone armour', '+½ heart per skull'], ['Open grave', 'Fallen enemies trap others']], [['Dig up', '15% of kills join you'], ['Blood price', 'Out of mana? Cast with health'], ['Cold hands', 'Slowed enemies take 25% more']], [['Bone hound', 'A fast skeleton dog'], ['Thick skull', 'The first hit of a fight does nothing'], ['Whisper', 'You hear mimics and ambushes']], [['Bone bomb', 'Skulls explode when they fall'], ['Soul jar', '+1 potion on your belt'], ['Dread', 'Small monsters run from you']], [['Old friend', 'A bone giant walks with you'], ['Half dead', 'Fall, then fight on for 20 s'], ['Mass grave', 'Hands grab everyone in your light']]] },
  { id: 'storm', n: 'Stormblade', w: 'Blade', start: '+2 Might, Zap', tag: 'Up close and fast. Magic in the steel.', br: ['Blade', 'Storm', 'Step'],
    pass: ['Every hit gives 1 mana', 'A spell makes your next hit 50% stronger', 'Critical hits from 18 on the d20', 'Every 10th hit calls down lightning'],
    tree: [[['Wide swing', '+20% reach'], ['Static', 'Every 5th hit zaps'], ['Quick feet', 'Two dodges in a row']], [['Counter', 'Block late for triple damage'], ['Conductor', 'Lightning jumps to 2 more'], ['Dash cut', 'Dodging hurts enemies']], [['Heavy hand', 'Hold to charge a hit'], ['Overload', 'Criticals give 3 mana'], ['Tailwind', 'Kills make you faster, up to 25%']], [['Return', 'Hit seeds and spells back'], ['Lit blade', 'Your weapon gives light'], ['Air step', 'Dodge over water and gaps']], [['Executioner', 'Under 20% health, they fall'], ['Thunderclap', 'Charged hits stun a ring'], ['Afterimage', 'Your shadow hits too']], [['Hundred cuts', 'A critical doubles attack speed for 3 s'], ['Eye of the storm', 'Lightning circles you'], ['Lightning step', 'Every dodge is a Blink']]] },
  { id: 'moon', n: 'Moonwarden', w: 'Bow', start: '+2 Agility, Frost Nip', tag: 'Frost and moonlight from far away.', br: ['Arrow', 'Frost', 'Moon'],
    pass: ['Arrows cut through vines', '+1 potion on your belt', 'Below 25% flame, light shrinks half as fast', 'Every arrow leaves a small light'],
    tree: [[['Steady aim', 'Stand still for +50% damage'], ['Frost tip', 'Arrows slow'], ['Moon eyes', 'See 20% further in the dark']], [['Split arrow', 'Two arrows per shot'], ['Brittle', 'Frozen enemies take double'], ['Glow arrow', 'Arrows light up where they land']], [['Pin', 'Nail an enemy to a tree'], ['Ice path', 'Freeze water and walk on it'], ['Owl', 'She marks chests and pages']], [['Arrow rain', 'Hits a whole circle'], ['Cold snap', 'Dodging freezes enemies near you'], ['Moon pool', 'Campfires heal twice as fast']], [['Heartseeker', 'Hits in the back are critical'], ['Deep frost', 'Hit vines freeze for 3 s'], ['Night step', 'Sneak past monsters in the dark']], [['Long shot', 'More distance, more damage'], ['Winter', 'Everything near you is slow'], ['Full moon', 'Moonlight fills the clearing, once a trip']]] },
];
const FOUND = [
  ['Blades', [['Twin fangs', 'Uncommon', 'Two fast hits'], ['Grave scythe', 'Rare', 'Hits all around you'], ['Candle hammer', 'Rare', 'Smash a campfire spot to light it'], ['Mirror blade', 'Epic', 'Sends shots back'], ['King’s regret', 'Legendary', '+1 damage per kill this trip']]],
  ['Staffs', [['Moth rod', 'Uncommon', 'Bolts find their target'], ['Frostroot', 'Rare', 'Every third bolt freezes'], ['Skull choir', 'Rare', '10% of kills raise a skull'], ['Vinebreaker', 'Epic', 'Cut vines stay cut'], ['Staff of the small sun', 'Legendary', 'Its bolts are light']]],
  ['Bows', [['Twig splitter', 'Uncommon', 'Two weaker arrows'], ['Echo bow', 'Rare', 'Arrows bounce once'], ['Rope bow', 'Rare', 'Pulls you across gaps'], ['Ember string', 'Epic', 'Arrows leave small fires'], ['Last star', 'Legendary', 'A charged shot goes through everything']]],
];
const CHARMS = [
  [['Oil flask', 'start with 15% more flame'], ['Herb pouch', 'campfires heal faster'], ['Rabbit foot', '+5% speed'], ['Dry matches', 'embers stay hot 20 s longer'], ['Ink pot', '+5 mana']],
  [['Moth-wing pin', 'moths steal half as much'], ['Iron needle', '+1 damage to plants'], ['Deep pockets', '+10% materials'], ['Cracked cup', 'potions work twice as long'], ['Dog tooth', 'packs circle you longer before attacking']],
  [['Wolf-tooth ring', '+10% critical chance'], ['Drowned bell', 'rings before an ambush'], ['Bone dice', '+2 on chest rolls'], ['Page mark', '+15% chance of an extra wizard page'], ['Coal heart', 'campfires burn 25% longer']],
  [['Bottled dawn', 'relights your torch once a trip'], ['Knight’s oath', '+3 hearts, but no dodging'], ['Second shadow', 'spells have 15% chance to cast twice'], ['Green thumb', 'chopped vines drop herbs'], ['Glass crown', '+50% spell damage, −2 hearts']],
  [['The loaded die', 'turn one roll into a 20, once a trip'], ['Heart of the wild', 'vines ignore you for the first minute'], ['Wizard’s bookmark', 'a 6th spell slot'], ['Ever-ember', 'one campfire per trip never goes out'], ['Name of the king', 'the first boss hit does ten times damage']],
];
const NPCS = [
  ['Old Marrow, gravedigger', 'Level 2', 'Small', 'Find his lost shovel on a side path.', 'You may keep it: dig up buried loot'],
  ['Pim, the lamp boy', 'Level 3', 'Medium', 'Walk him home through the Lamp Cellar without letting his candle die.', 'Moves into your cave, every campfire starts with 2 wood in it'],
  ['Sister Nettle, herb witch', 'Level 4', 'Small', 'Bring 12 herbs, picked while no fire is near.', 'Potion recipe, and a herb patch in your garden'],
  ['The Toad Broker', 'Level 5', 'Medium', 'Win his hat back at the Floating Market.', 'Opens a shop, new stock every 3 days'],
  ['Hanne of the choir', 'Level 6', 'Large', 'Find three lost singers in the Sunken Chapel. One of them is lying.', 'Epic charm, and music in your cave'],
  ['Sir Half', 'Level 8', 'Large', 'His other half guards the Duel Yard. Beat it or talk it round.', 'A found weapon of your choice, Rare or Epic'],
  ['The Librarian without Eyes', 'Level 10', 'Medium', 'Save 5 pages from the Burnt Library before the fire takes them.', 'Pick 1 of 3 Master spells'],
  ['The Green Child', 'Level 11', 'Large', 'Enter the Garden Below. Help it, or end it.', 'Your choice changes the ending and unlocks a secret fifth class'],
];
const FUN = [['Night market', 18, 'Trade loot with creatures who do not ask questions.'], ['Dice den', 16, 'Bet materials against a skeleton. It cheats. So can you.'], ['Ghost fishing', 16, 'Fish by lantern light. Not everything you catch is a fish.'], ['Vault run', 12, 'A room full of loot, one minute of light.'], ['Root slide', 12, 'A fast ride down, grab what you can.'], ['Mushroom drums', 12, 'Repeat the rhythm, wake the glowcaps.'], ['Wizard’s riddle room', 8, 'Light the braziers in the right order for a page.'], ['Giant’s kitchen', 6, 'You are very small. Steal dinner.']];
/* third value: true = chosen by the player, now part of the plan */
const IDEAS = [
  ['Spells that mix', 'Fire burns oil, frost turns puddles into ice, lightning loves water.', true],
  ['A named monster in every level', 'It has a name from the start. Path boards and people tell you what it is and what it fears.', true],
  ['The dare dial', 'Before a level you add curses, such as shorter light or faster vines. Every curse means better loot.'],
  ['The green learns', 'Use one spell too often and vines grow resistant to it. You keep trying new builds.'],
  ['Campfire stories', 'Small scenes at the fire with a choice and a d20 roll. They also tell the story of the level.', true],
  ['Blood moon', 'Every 7th game day the night is longer, monsters are stronger and drops are doubled. Sleep through it or dare it.'],
  ['The last ember', 'At 0% flame time slows down. One perfect dodge brings a spark back.', true],
  ['People move in', 'Everyone you help gets a spot in your cave, chats, argues and gives small jobs. The bare cave becomes a home.'],
  ['Pets from seeds', 'Bosses and shops give seeds. Some grow into pets, some into skins.', true],
  ['Group raids', 'A shared dungeon every week that you beat together with friends.', true],
];
const REGROW = [['0 to 25%', 'Calm', 'No monsters. Walk, gather, fish, visit people.', '30%'], ['25 to 60%', 'Creeping', 'Vines are back, a few small monsters.', '60%'], ['60 to 99%', 'Wild', 'Like the first time, without the boss.', '100%'], ['100%', 'Overgrown', 'A Vine Champion has moved into the empty boss place.', '150%, and 1 Heartwood']];
const TIERGATE = ['No boss needed', 'Beat the Hollow Stag', 'Beat the Bell Toad', 'Beat the Faceless King, plus 1 Heartwood each'];
const xpNeed = l => Math.round(20 * Math.pow(l, 1.6) / 5) * 5; /* from level l to l+1 */
if (typeof module !== 'undefined') module.exports = { MAT, MOB, RAR, LV, CHAPTERS, MOBINFO, BASE, GEAR, ROOMS, TIERGATE, xpNeed, FUN, CLASSES, SPELLS, CHARMS };
/* spells that mix: what, how, effect */
const MIXES = [['Burning oil', 'Fire on an oil puddle', 'Burns 7 seconds and hurts everyone who stands in it, you too. Vines hate it.'], ['Ice floor', 'Frost on a water puddle', 'Freezes who stands in it. The next hit shatters for double damage.'], ['Storm puddle', 'Lightning on a water puddle', 'Hits and stuns everyone in or near the water.'], ['Steam cloud', 'Fire on an ice floor', 'Monsters cannot see you for 3 seconds.']];
/* seeds: kind, where from, grows into */
const SEEDS = [['Pet seeds', 'Always from a boss. Some at the Night market.', 'Moth-cat, ember toad, bone puppy, little owl-thing'], ['Skin seeds', 'Always from a named monster. More in the store.', 'Lantern Coat, Ferryman Cloak, Petal Hood'], ['Raid seeds', 'Only from group raids.', 'Rare pets and skins that show you were there']];
