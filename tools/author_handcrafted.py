#!/usr/bin/env python3
"""Curated authoring for explicit handcrafted mode packs.
Each generated entry is written out in full in packs/handcrafted-*.js;
nothing is decoded/virtual at runtime. Add lexicon/pack ranges here,
rerun, review the diff like any other authored content."""
import json, os, re
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ADJ="Amber Velvet Crimson Silent Golden Iron Crystal Paper Neon Velvetine Hollow Radiant Frozen Burning Electric Wooden Glass Marble Copper Silver Obsidian Ivory Scarlet Azure Emerald Violet Turquoise Coral Pearl Onyx Quartz Basalt Cedar Willow Aspen Juniper Bracken Heather Clover Fern Moss Lichen Thistle Poppy Lavender Rosemary Sage Mint Basil Thyme Fennel Ginger Pepper Saffron Cinnamon Vanilla Honey Milk Butter Sugar Salt Smoke Ash Ember Cinder Flint Granite Slate Shale Sandstone Limestone Cobalt Nickel Bronze Brass Tin Zinc Lead Mercury Sulfur Carbon Oxygen Helium Argon Xenon Plasma Photon Neutron Proton Electron Quark Nebula Comet Meteor Asteroid Lunar Solar Stellar Cosmic Astral Celestial Eternal Ancient Forgotten Hidden Secret Sacred Profane Royal Imperial Noble Rustic Urban Coastal Alpine Desert Arctic Tropical Temperate Verdant Barren Fertile".split()
# dedupe preserve
ADJ=list(dict.fromkeys(ADJ))
PLACES=[("Harbor","⚓","tide bells mark every safe lane"),("Observatory","🔭","the telescope tracks apples like comets"),("Library","📚","quiet shelves hide loud shortcuts"),("Market","🧺","stalls crowd the corners with bargains"),("Orchard","🍎","rows of trees make tempting corridors"),("Lighthouse","🗼","its beam sweeps the arena in warning"),("Cathedral","⛪","stained light falls across the floor"),("Foundry","🔥","molten channels glow between anvils"),("Aqueduct","🌊","old arches carry water over the route"),("Greenhouse","🌿","glass panes trap warm green air"),("Monastery","🕯️","bells toll for patient snakes"),("Carnival","🎡","painted wheels spin beyond the fence"),("Harbourmaster's Yard","⚓","crates and ropes divide the dock"),("Windmill","🌾","slow sails shadow the field"),("Castle","🏰","banners snap above narrow gates"),("Dungeon","🗝️","torchlit cells reward brave turns"),("Volcano","🌋","ash drifts over black stone"),("Glacier","🧊","blue ice cracks under pressure"),("Desert Oasis","🏜️","palms ring a dangerous pool"),("Jungle Temple","🌴","vines cover carved stone doors"),("Coral Reef","🪸","bright branches form a maze"),("Cloud Citadel","☁️","bridges vanish into white fog"),("Clock Tower","🕰️","gears tick louder than your heart"),("Train Station","🚂","platforms split the arena in lanes"),("Airship Dock","🎈","ropes sway above the clouds"),("Mine Shaft","⛏️","lanterns mark the deepest turns"),("Crystal Cave","💎","facets throw rainbows on the walls"),("Mushroom Grove","🍄","spores glitter in the shade"),("Pumpkin Patch","🎃","orange giants block easy paths"),("Snow Village","❄️","chimney smoke curls over roofs"),("Sakura Garden","🌸","petals drift across stone paths"),("Bamboo Forest","🎋","green poles bend in the wind"),("Canyon","🏜️","echoes bounce off red walls"),("Waterfall","💦","mist hides the rocks below"),("Swamp","🐸","frogs judge every wrong turn"),("Meadow","🌼","wildflowers hide golden bones"),("Pine Forest","🌲","needles carpet the dark floor"),("Antler Sanctum","🦌","the herd watches in silence"),("Puppygirl Parade","🎀","ribbons flutter over the route"),("Robot Factory","🤖","assembly arms sweep the floor"),("Wizard Tower","🧙","runes glow on floating stairs"),("Viking Fjord","🛶","cold water laps black cliffs"),("Samurai Garden","⚔️","raked gravel shows every move"),("Steampunk Yard","⚙️","steam valves hiss at intervals"),("Solar Farm","☀️","panels tilt toward the sun"),("Rainbow Bridge","🌈","colors shift under your belly"),("Pixel Dungeon","👾","blocky torches light square halls"),("Laser Labyrinth","🔺","red beams guard the corridors"),("Gravity Well","🕳️","the center pulls at every turn"),("Time Vortex","⏳","seconds stretch and snap back"),("Moon Base","🌙","dust hangs in low gravity"),("Mars Colony","🔴","red dust coats the domes"),("Orbital Station","🛰️","windows show a turning Earth"),("Haunted Manor","👻","portraits follow your head"),("Sky Fortress","🏯","clouds break against its walls"),("Cyber Arena","💾","neon grids pulse with data"),("Dragon Peak","🐉","scales litter the summit path"),("Clockwork City","🏙️","brass streets rotate at noon"),("Quantum Garden","⚛️","flowers exist in two places"),("Neon District","🌃","signs buzz over wet streets"),("Deep Trench","🦑","pressure squeezes the darkness"),("Aurora Drift","🌌","green curtains ripple overhead"),("Sahara Crossing","🐪","dunes erase yesterday's tracks"),("Pirate Fleet","🏴‍☠️","sails crowd the horizon"),("Spaceport","🚀","launch lights blink in sequence"),("Candy Kingdom","🍭","sugar towers lean dangerously"),("Bee Apiary","🐝","hives hum around the lanes"),("Owl Roost","🦉","eyes blink from hollow trees"),("Fox Den","🦊","earthy tunnels cross below"),("Wolf Pack Trail","🐺","howls answer from the ridge"),("Deer Crossing","🦌","hoofprints mark the safest line"),("Bear Hollow","🐻","claw marks score the trees"),("Eagle Nest","🦅","wind tears at the cliff edge"),("Turtle Beach","🐢","tracks lead toward the sea"),("Penguin Colony","🐧","black-and-white crowds shuffle aside"),("Koala Canopy","🐨","eucalyptus leaves scent the air"),("Panda Grove","🐼","bamboo shoots crowd the path"),("Tiger Jungle","🐅","stripes move between leaves"),("Elephant Savannah","🐘","dust rises with every step"),("Giraffe Plains","🦒","long shadows cross the grass")]
NOUNS="Compass Lantern Crown Key Mirror Bell Feather Stone Ribbon Chalice Scroll Banner Shield Sword Bow Arrow Helm Cloak Boots Gloves Ring Amulet Talisman Orb Prism Lens Prismatic Hourglass Sundial Astrolabe Sextant Telescope Microscope Kaleidoscope Music-Box Violin Trumpet Drum Harp Flute Lute Banjo Accordion Harmonica Metronome Pendulum Gyroscope Turbine Engine Boiler Piston Lever Pulley Anchor Rudder Sail Mast Keel Lantern-Light Beacon Signal Flag Map Chart Atlas Globe Diary Letter Seal Stamp Coin Gem Pearl Ruby Sapphire Topaz Opal Garnet Jasper Agate Turquoise Coral Ivory Ebony Mahogany Cedarwood".split()
HAZ=[None,"blizzard","storm","lava","wildfire","rain","vortex","meteor","minefield","laser"]
def slug(s): return re.sub(r'[^a-z0-9]+','-',s.lower()).strip('-')
def entry(i):
    a=ADJ[i%len(ADJ)]; place,emoji,lore=PLACES[(i//len(ADJ))%len(PLACES)]; noun=NOUNS[(i*37+11)%len(NOUNS)]
    name=f"{a} {place} of the {noun}"
    tick=[200,180,165,150,140,128,118,108,98][i%9]
    obstacles=[0,3,5,8,10,13,16,6][(i//3)%8]
    flags=0
    # wrap fog mirror ghost golden shield deer intern shrink
    for bit,period in enumerate([5,4,7,9,3,6,8,11,13]):
        if (i+bit*17)%period==0: flags|=1<<bit
    apple=1+(i//5)%3; growth=(i//7)%3
    hazard=HAZ[(i//11)%len(HAZ)] if i%3 else None
    timer=90 if i%5==0 else 120 if i%5==1 else 0
    target=10+(i%4)*5 if timer else 0
    ai=1 if i%17==0 else 0
    rules=[]
    rules.append(f"{tick} ms ticks")
    rules.append(f"{obstacles} obstacles" if obstacles else "an open arena")
    names=["walls wrap","fog","reversed controls","ghost tail","golden bones","a shield","a deer rival","intern turns","a shrinking arena"]
    rules += [names[b] for b in range(9) if flags>>b&1]
    if apple>1: rules.append(f"apples worth +{apple}")
    if growth: rules.append(f"growth +{growth} per apple")
    if hazard: rules.append(f"{hazard} hazards")
    if timer: rules.append(f"reach {target} in {timer} s")
    if ai: rules.append("an AI rival")
    templates=[
      f"In the {name}, {lore}. Play with {', '.join(rules)}.",
      f"{name}: {lore}, and the rules are {', '.join(rules)}.",
      f"Cross the {name} where {lore}; expect {', '.join(rules)}.",
      f"The {name} is no postcard — {lore}. Your run uses {', '.join(rules)}.",
      f"At the {name}, {lore}. Survive {', '.join(rules)} and keep the tail intact.",
      f"{name} edition: {lore}. Mechanics: {', '.join(rules)}.",
    ]
    desc=templates[i%len(templates)]
    return [f"hc-{i+1:06d}-{slug(a)}-{slug(place)}",f"{emoji} {name}",desc,tick,obstacles,flags,apple,growth,HAZ.index(hazard),timer,target,ai]
def main(start=0,count=5000,pack=1000):
    os.makedirs(f"{ROOT}/packs",exist_ok=True)
    for p in range(count//pack):
        rows=[entry(start+p*pack+j) for j in range(pack)]
        path=f"{ROOT}/packs/handcrafted-{p+1:03d}.js"
        with open(path,'w') as f:
            f.write(f"// Handcrafted pack {p+1:03d}: {pack} explicit modes (id,label,desc,tick,obstacles,flags,apple,growth,hazard,timer,target,ai)\n")
            f.write(f"export const HANDCRAFTED_{p+1:03d}=[\n")
            for r in rows: f.write(json.dumps(r,ensure_ascii=False,separators=(',',':'))+",\n")
            f.write("];\n")
    print("wrote",count,"explicit handcrafted modes")
if __name__=='__main__': main()
