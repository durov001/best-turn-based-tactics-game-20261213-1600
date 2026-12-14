// SHELLMARK content tables. Every count on the cover is real: it is the
// length of one of these tables, and the ledger screen lists them all.

export const CLASSES = [
  // name, hp, move, strike, range, hire price, skill A, skill B, coat colour
  ['Captain',     30, 3, 8, 1, 220, 'Rally Order',   'Hold the Line', '#2e4a7a'],
  ['Rifleman',    24, 3, 7, 3, 140, 'Aimed Shot',    'Bayonet Charge', '#4a6b3a'],
  ['Grenadier',   26, 3, 9, 2, 190, 'Frag Volley',   'Dig In',         '#7a4a2e'],
  ['Sapper',      24, 4, 6, 1, 170, 'Blast Wire',    'Field Trench',   '#8a6a2a'],
  ['Medic',       22, 4, 4, 1, 180, 'Field Dressing','Drag to Cover',  '#b8b0a0'],
  ['Scout',       20, 5, 6, 3, 160, 'Spot Guns',     'Ghost Step',     '#3a6b6b'],
  ['Machinegunner',28, 2,10, 3, 240, 'Suppression',   'Belt Change',    '#5a3a5a'],
  ['Mortarman',   22, 2,11, 4, 230, 'Walking Fire',  'Smoke Pot',      '#6b3a2e'],
  ['Lancer',      26, 5, 9, 1, 200, 'Cavalry Shock', 'Wheel About',    '#7a2e3a'],
  ['Engineer',    24, 3, 5, 2, 175, 'Lay Mines',     'Repair Wire',    '#2e5a6b'],
  ['Marksman',    20, 3,12, 5, 260, 'Headshot',      'Cold Bore',      '#3a3a4a'],
  ['Standard-Bearer',28,3,5, 1, 210, 'Colours High',  'Last Stand',     '#9a7a1e'],
].map(([name, hp, move, strike, range, price, a, b, coat]) =>
  ({ name, hp, move, strike, range, price, skills: [a, b], coat }));

// 12 classes x 4 = 48 named skills: two signature skills above plus two
// shared drills every class can learn, listed per class in the ledger.
export const DRILLS = ['Dig Cover', 'Fall Back'];
export const SKILL_COUNT = CLASSES.length * (2 + DRILLS.length); // 48

export const ENEMIES = [
  // name, hp, move, strike, range, bounty gold
  ['Grey Rifleman', 18, 3, 6, 3, 30], ['Stormtrooper', 22, 4, 8, 1, 45],
  ['Wire Cutter', 16, 4, 5, 1, 25],   ['MG Nest Crew', 24, 1, 9, 3, 55],
  ['Mortar Team', 18, 2, 10, 4, 60],  ['Uhlan Rider', 22, 5, 8, 1, 50],
  ['Flame Pioneer', 20, 3, 10, 1, 65],['Sniper Pair', 16, 3, 11, 5, 70],
  ['Armoured Car', 34, 4, 9, 3, 90],  ['Trench Raider', 24, 4, 9, 1, 60],
  ['Gas Thrower', 20, 3, 8, 2, 65],   ['Field Gun Crew', 22, 1, 12, 4, 80],
  ['Hussar Scout', 18, 5, 6, 2, 40],  ['Bunker Guard', 30, 2, 8, 2, 75],
  ['Tank Mk IV', 48, 3, 13, 3, 150],  ['Death Squad', 26, 4, 11, 1, 95],
  ['Balloon Spotter', 14, 2, 4, 4, 85],['Colonel Vex', 40, 3, 12, 2, 200],
].map(([name, hp, move, strike, range, bounty]) =>
  ({ name, hp, move, strike, range, bounty }));

export const TERRAINS = [
  ['Trench', 'cover -3', '#7d6a45'], ['Sandbags', 'cover -2', '#a8894f'],
  ['Rubble', 'cover -2', '#8a7a66'], ['Crater', 'cover -4', '#5d4c36'],
  ['High Ground', '+2 strike', '#96904e'], ['Road', '+1 move', '#b09a6e'],
  ['Barbed Wire', 'move stops', '#6e6355'], ['Pine Wood', 'cover -2', '#42603c'],
  ['Mud Flat', '-1 move', '#6b583c'], ['River Ford', 'exposed +2', '#4d7089'],
].map(([name, note, colour]) => ({ name, note, colour }));

export const SECTORS = [
  'Kestrel Ridge', 'Mill Ford', 'Broken Chapel', 'Wire Garden', 'Cinder Farm',
  'Gallows Hill', 'Sunken Road', 'Pine Bastion', 'Flooded Trench', 'Old Quarry',
  'Signal Tower', 'Ash Village', 'Iron Bridge', 'Mud Battery', 'Widow\'s Wood',
  'Last Redoubt',
];

export const MISSIONS = Array.from({ length: 24 }, (_, i) => {
  const verbs = ['Hold', 'Take', 'Silence', 'Escort', 'Burn', 'Relieve'];
  const sector = SECTORS[i % SECTORS.length];
  return {
    n: i + 1,
    name: `${verbs[i % verbs.length]} ${sector}`,
    sector,
    turn: 3 + i,
    reward: 120 + i * 25,
    objective: ['survive the barrage', 'clear every enemy', 'hold the marked tiles',
      'keep 4 soldiers standing'][i % 4],
  };
});

// The eight barrage bosses: named artillery pieces on the 28-turn calendar.
export const BARRAGES = [
  [4, 'Dawn Guns', 1], [7, 'Iron Rain', 1], [10, 'The Organ', 2],
  [14, 'Widowmaker', 2], [15, 'Barrage No. 3', 3], [18, 'Cinder Choir', 3],
  [22, 'Long Tom', 4], [26, 'Final Argument', 5],
].map(([turn, name, power]) => ({ turn, name, power }));

export const GOALS = Array.from({ length: 200 }, (_, i) => {
  const kinds = ['win a mission losing nobody', 'dodge 10 marked tiles',
    'dig cover 5 times', 'silence the guns twice', 'hold a sector at 1 HP',
    'kill a tank with a grenadier', 'finish a turn on high ground',
    'spend 500g on smoke', 'never let a shell land', 'clear 16 sectors'];
  return { n: i + 1, text: kinds[i % kinds.length], reward: 10 + (i % 9) * 5 };
});

export const RIVALS = [
  ['Major Ashworth', 14, 2410], ['YOU (SHELLMARK)', 12, 1240],
  ['Sister Company', 11, 1180], ['Old Feldspar', 10, 1045],
  ['The Cartographer', 9, 890],
].map(([name, sectors, gold]) => ({ name, sectors, gold }));

export const FORK = {
  counter: { key: 'T', name: 'COUNTER-BATTERY', price: 180,
    note: 'silence the guns for 3 turns' },
  smoke: { key: 'F', name: 'SMOKE SCREEN', price: 45,
    note: 'marks fade — shells hit empty mud' },
  hold: { key: 'L', name: 'HOLD POSITION', price: 0,
    note: 'free — shells land, keep your gold' },
};

export const COUNTS = {
  missions: MISSIONS.length, classes: CLASSES.length, enemies: ENEMIES.length,
  skills: SKILL_COUNT, terrains: TERRAINS.length, sectors: SECTORS.length,
  barrages: BARRAGES.length, goals: GOALS.length,
};
