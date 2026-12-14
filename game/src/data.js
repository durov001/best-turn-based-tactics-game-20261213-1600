// HIGHWATER LEDGER — content tables. Every count on the cover is real:
// 18 missions, 9 keeper classes, 14 tide-beast kinds, 36 skills,
// 8 terrains, 6 bell-bosses.
export const CLASSES = [
  { id:'warden',  name:'Lamp Warden',   hp:26, move:3, range:1, dmg:7,  armor:2, skill:'Shove',      hue:'#e8a33d', blurb:'Holds the dry stones. Pushes foes one tile toward the flood.' },
  { id:'harpoon', name:'Harpooner',     hp:20, move:3, range:3, dmg:6,  armor:0, skill:'Reel In',    hue:'#3d8fe8', blurb:'Drags a beast one tile closer — ideally into deep water.' },
  { id:'bell',    name:'Bell Ringer',   hp:18, move:2, range:2, dmg:5,  armor:1, skill:'Toll',       hue:'#c9b458', blurb:'The bell tolls: every foe in earshot loses its next move.' },
  { id:'diver',   name:'Brass Diver',   hp:24, move:4, range:1, dmg:8,  armor:1, skill:'Ride Tide',  hue:'#b87333', blurb:'Breathes under water. Strikes from the flood at double pay.' },
  { id:'net',     name:'Net Mender',    hp:19, move:3, range:2, dmg:4,  armor:0, skill:'Snare',      hue:'#7fb069', blurb:'Nets pin a beast in place while the tide does the killing.' },
  { id:'chart',   name:'Chart Keeper',  hp:17, move:3, range:2, dmg:5,  armor:0, skill:'Read Tide',  hue:'#9b7ede', blurb:'Reads the ledger: previews the next three tide steps.' },
  { id:'anchor',  name:'Anchor Hand',   hp:30, move:2, range:1, dmg:9,  armor:3, skill:'Drop Anchor',hue:'#8d99ae', blurb:'Too heavy to drag. The current breaks around her.' },
  { id:'gull',    name:'Gull Speaker',  hp:16, move:5, range:2, dmg:4,  armor:0, skill:'Scatter',    hue:'#e8e3d3', blurb:'Gulls blind a foe: its next strike always misses.' },
  { id:'keeper',  name:'First Keeper',  hp:22, move:3, range:2, dmg:7,  armor:1, skill:'Light Lamp', hue:'#ffd166', blurb:'Lamp light dries one tile and heals the keeper standing on it.' },
];
export const FOES = [
  { id:'crab',   name:'Ledger Crab',    hp:12, move:2, range:1, dmg:4, hue:'#c1553b', note:'Counts your steps. Snips the slowest.' },
  { id:'eel',    name:'Current Eel',    hp:10, move:4, range:1, dmg:5, hue:'#4cc9f0', note:'Rides the flood one extra tile free.' },
  { id:'heron',  name:'Drowned Heron',  hp:11, move:3, range:2, dmg:5, hue:'#a8dadc', note:'Strikes over the water, never in it.' },
  { id:'barn',   name:'Barnacle Brute', hp:22, move:1, range:1, dmg:7, hue:'#6a7f5c', note:'Armor 2. Hates being pushed.' },
  { id:'squid',  name:'Ink Squid',      hp:13, move:3, range:2, dmg:4, hue:'#7b5ea7', note:'Ink halves your next strike.' },
  { id:'ray',    name:'Shallow Ray',    hp:14, move:3, range:1, dmg:6, hue:'#5e8b7e', note:'Only drowns in deep water, never shallow.' },
  { id:'urchin', name:'Bell Urchin',    hp:9,  move:1, range:1, dmg:3, hue:'#3a3a5e', note:'Rings when struck: tide ticks twice.' },
  { id:'seal',   name:'Wreck Seal',     hp:16, move:3, range:1, dmg:6, hue:'#8d99ae', note:'Steals 2 lamp oil on a hit.' },
  { id:'moth',   name:'Lamp Moth',      hp:8,  move:5, range:1, dmg:4, hue:'#e8d8a8', note:'Flies to the brightest keeper.' },
  { id:'turtle', name:'Tide Turtle',    hp:20, move:2, range:1, dmg:5, hue:'#588157', note:'Carries a dry tile on its back.' },
  { id:'shark',  name:'Ledger Shark',   hp:18, move:4, range:1, dmg:8, hue:'#4361ee', note:'Smells drowning. +4 vs flooded keepers.' },
  { id:'ghost',  name:'Fog Revenant',   hp:15, move:3, range:2, dmg:6, hue:'#cfd8dc', note:'Fog: ranged strikes against it miss half.' },
  { id:'kraken', name:'Pup Kraken',     hp:24, move:2, range:2, dmg:7, hue:'#9d4edd', note:'Tentacles pull keepers one tile seaward.' },
  { id:'wreck',  name:'Wreck Warden',   hp:26, move:2, range:1, dmg:8, hue:'#5a4a3a', note:'Guards the bell. Armor 3 on dry stone.' },
];
export const SKILLS = [
  'Shove','Reel In','Toll','Ride Tide','Snare','Read Tide','Drop Anchor','Scatter','Light Lamp',
  'Second Wind','Dry Boots','Salt Ward','Long Cast','Undertow','High Step','Lamp Oil','Net Weave',
  'Bell Rope','Chart Memory','Anchor Chain','Gull Call','Wick Trim','Tide Sense','Stone Skin',
  'Quick Hands','Deep Breath','Foam Step','Iron Lung','Signal Flare','Rope Bridge','Sandbag',
  'Moon Chart','Storm Sense','Last Lamp','Ledger Mark','Final Toll',
].map((name,i)=>({ name, tier: 1 + (i % 4), cost: 1 + (i % 3) }));
export const TERRAINS = [
  { id:'stone',  name:'Dry Stone',   height:3, note:'+2 armor. The loan everyone wants.' },
  { id:'sand',   name:'Wet Sand',    height:2, note:'Drowns at tide step 4.' },
  { id:'shallow',name:'Shallows',    height:1, note:'Strike from here: RIDE THE TIDE ×2, drown 3.' },
  { id:'deep',   name:'Deep Water',  height:0, note:'Push a foe in: +9 and the current drags it.' },
  { id:'reef',   name:'Reef Teeth',  height:2, note:'Entering costs 2 move, deals 2.' },
  { id:'lamp',   name:'Lamp Rock',   height:3, note:'Heal 4 at round end. Never drowns.' },
  { id:'wreck',  name:'Wreck Deck',  height:2, note:'+1 range. Splinters: 1 damage a round.' },
  { id:'bell',   name:'Bell Post',   height:3, note:'Hold it: tide ticks one step slower.' },
];
const PLACES = ['First Bell','Salt Steps','Gull Roost','Low Ledger','Reef Teeth','Wreck Deck',
  'Fog Bell','Anchor Yard','Drowned Chart','Moth Light','Deep Ledger','Herons Rest',
  'Kraken Pup','Shark Ledger','Last Sand','Bell Post Nine','Highwater Gate','The Final Toll'];
export const MISSIONS = PLACES.map((name,i)=>({
  n:i+1, name, foes: 3 + Math.floor(i*0.7), tideStart: i % 4,
  boss: i % 3 === 2, reward: 40 + i*15,
  brief: i===0 ? 'Hold the First Bell until the ledger balances.'
    : i===17 ? 'Ring the Final Toll. The tide itself is watching.'
    : `Clear ${name}. The water remembers every debt.`,
}));
export const BOSSES = ['Bell Urchin Prime','The Ledger Shark','Mother of Moths',
  'Wreck Warden Voss','Pup Kraken Grown','The Tide Itself']
  .map((name,i)=>({ name, hp: 34 + i*9, dmg: 8 + i, phases: 2 + (i%2) }));
export const KEEPER_NAMES = ['Maren','Tomas','Ilya','Petra','Osric','Nadia','Fen','Alba','Rurik'];
