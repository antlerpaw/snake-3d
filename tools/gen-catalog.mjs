import {SWARM_MODES} from '../modes-swarm.js';
import {BATCH_A_MODES} from '../modes-batch-a.js';
import {BATCH_B_MODES} from '../modes-batch-b.js';
import {BATCH_C_MODES} from '../modes-batch-c.js';
import {BATCH_D_MODES} from '../modes-batch-d.js';
import {BATCH_E_MODES} from '../modes-batch-e.js';
import {WEATHER_MODES} from '../modes-weather.js';
import {ARENA_MODES} from '../modes-arena.js';
import {CHAOS_MODES} from '../modes-chaos.js';
import {MODES_ROUND_FOUR,MODES_ROUND_FIVE,MODES_SWARM} from '../snake-modes.js';
import {HANDCRAFTED_MODES} from '../modes-handcrafted.js';
import {rulesSummary} from '../mode-dna.js';
import fs from 'fs';
const core={classic:['🌿 Classic','Classic Snake 3D: eat apples, grow, do not hit a wall or your own tail.'],speed:['⚡ Speed','Faster tick, reflexes decide.'],walls:['🧱 Walls','Arena with wall obstacles.'],ai:['🤖 vs AI snake','A second AI snake (flood-fill) competes for apples.'],forest:['🌲 Deer forest','Deer in the forest, obstacles and bones.'],'deer-chase':['🦌 Deer opponent','The deer chases you with BFS; getting caught ends the game.'],portal:['🌀 Portals','Walls wrap and dynamic portal pairs spawn across the arena: step in one ring, exit its twin; pairs relocate.'],shrinking:['🌳 Shrinking forest','The arena shrinks over time.'],'golden-bone':['🦴 Golden bone','Golden bones are worth more points.'],speedrun:['⏱️ Speedrun','Reach the goal before time runs out.'],maze:['🦌 Antler labyrinth','A labyrinth of antlers, narrow passages.'],boss:['👑 Boss deer','A huge deer chases your head; every 5 apples break its antlers, 3 hits = win.'],'day-night':['🌗 Day / night','40 s cycle; at night apples give +2 and visibility drops.'],powerups:['⭐ Power-ups','Stars: shield, slowdown, shortening, +3 points.'],mirror:['🪞 Reversed controls','Controls reversed on both axes.'],'antler-gates':['🦌 Antler gates','Antler gates open and close the passages.'],fog:['🌫️ Fog over the forest','Fog limits visibility around your head.'],'bone-trail':['🦴 Bone trail','A trail of bones behind the snake changes the collecting rules.'],'intern-snake':['🧑‍🎓 Intern mode','Every so often the intern turns the snake by himself. Chaos.'],'mutation-engine':['🧬 Mutation Engine','Every 4 apples a generation mutates the rules (speed, obstacles, arena, portals, mirror, ghost, power-ups...), commit log on screen.'],autopilot:['🛸 A* Autopilot','A* pathfinding with safety verification: the eat is simulated and the head must still reach the tail, otherwise it stalls safely. T toggles the autopilot.'],evolve:['🦠 Evolution','The autopilot evolves over generations: weight mutation, selection of the best.'],combo:['🔥 Combo','Apples eaten in quick succession build a x2/x3 multiplier, a break resets it.'],hunter:['🏹 Hunter','Every tick the deer BFS-targets the snake head.'],'solar-eclipse':['🌑 debil\'s Eclipse','Darkness for 10 ticks every 30 ticks, only the area around your head is visible.'],'falling-bone':['🍎 Bone Gravity','The apple falls every 4 ticks; catch it before it drops off the arena.'],versus:['👥 2 Players (Split Controls)','Local 2-player duel on one keyboard: Player 1 (green) WASD vs Player 2 (purple) arrow keys. Eat apples, grow, make the other snake crash; head-on goes to the longer snake.']};
const extra={...WEATHER_MODES,...ARENA_MODES,...CHAOS_MODES,...SWARM_MODES,...BATCH_B_MODES,...BATCH_A_MODES,...BATCH_C_MODES,...BATCH_E_MODES,...BATCH_D_MODES,...HANDCRAFTED_MODES};
function params(c){let p=[];if(c.tick)p.push(`tick ${c.tick} ms`);if(c.obstacles)p.push(`${c.obstacles} obstacles`);if(c.wrap)p.push('walls wrap (portals)');if(c.fog)p.push('fog');if(c.mirror)p.push('reversed controls');if(c.ghost)p.push('ghost (passes through tail)');if(c.appleValue&&c.appleValue!==1)p.push(`apple +${c.appleValue}`);if(c.growth)p.push(`growth +${c.growth}`);if(c.shrink)p.push('shrinking arena');if(c.deer)p.push('deer opponent');if(c.golden)p.push('golden bones');if(c.shield)p.push('shield');if(c.intern)p.push('intern turns');if(c.hazard)p.push(`hazard: ${c.hazard}`);if(c.timer)p.push(`time ${c.timer} s`);if(c.target)p.push(`goal ${c.target}`);if(c.ai)p.push(`${c.ai} AI rivals`);return p.length?p.join(', '):'standard rules';}
let rows=[];let n=0;
for(const[id,[label,desc]]of Object.entries(core)){n++;rows.push(`| ${n} | [${label}](https://antlerpaw.github.io/snake-3d/?mode=${id}) | \`${id}\` | ${desc} |`)}
for(const[id,c]of Object.entries(extra)){n++;rows.push(`| ${n} | [${c.label}](https://antlerpaw.github.io/snake-3d/?mode=${id}) | \`${id}\` | ${c.desc} _(${params(c)}; ${rulesSummary(id,c)})_ |`)}
for(const d of [...MODES_ROUND_FOUR,...MODES_ROUND_FIVE,...MODES_SWARM]){n++;rows.push(`| ${n} | [🦌 ${d.name}](https://antlerpaw.github.io/snake-3d/?mode=${d.id}) | \`${d.id}\` | ${d.desc} _(debil round/swarm${d.tickMod?`, tick modifier ${d.tickMod}, intensity ${d.intensity}`:''})_ |`)}
const section=`
## 📖 Mode catalog (${n} handcrafted — all explained)

Every handcrafted mode below is an explicit entry in the data files (core, batches, debil rounds, or \`packs/handcrafted-*.js\`), with a name, a description of how it works, and its parameters. Click a name to play, or use the 🔎 search in the game menu. Progress: **${n} / 100,000 handcrafted modes**.

### ♾️ Legacy generated modes (do not count)

Old \`inf-…\` links from the former Infinite Engine remain playable for compatibility, but generated/virtual modes **do not count** toward the 100,000 handcrafted target and are not listed as handcrafted modes.

### 🖐️ Handcrafted modes (${n})

| # | Mode | ID | How it works |
|---|---|---|---|
${rows.join('\n')}
`;
let readme=fs.readFileSync('README.md','utf8');
if(/\n## 📖 Mode catalog/.test(readme)){readme=readme.replace(/\n## 📖 Mode catalog[\s\S]*?(?=\n## |$)/,section.trimEnd())}else{readme=readme.trimEnd()+'\n'+section}
fs.writeFileSync('README.md',readme.trimEnd()+'\n');
console.log('modes',n);
