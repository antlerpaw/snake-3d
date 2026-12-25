# Snake 3D 🐍

Webowy Snake 3D (three.js, jeden `index.html`) od Antler & Paw Labs 🦌🐾

**Graj:** https://antlerpaw.github.io/snake-3d/

## Nowości 2026-12-25 🎄
- 🐝 **SWARM batch A: +30 trybów (razem 318)** — księżyc, Mars, ocean, pustynia, dżungla, Arktyka, neon, retro, zamek poroża, ogród puppygirl, kosmos, laboratorium, stadion, jaskinia, cyrk stażysty, kopalnia kości i finał antlerpaw; parametryczne kombinacje hazardów/prędkości/mgły/portali/jelenia/bossa/AI, katalog `modes-batch-a.js`, wybór np. `?mode=ba-ksiezyc` / `?mode=ba-final` — https://antlerpaw.github.io/snake-3d/?mode=ba-final
- 2026-12-25: SWARM batch B +30 trybów tematycznych (neon, pustynia, dżungla, arktyka, kosmos, zamek, cyrk, laboratorium, Mars, piekło, zen, piraci, jednorożec i inne) — razem 288 trybów, `modes-batch-b.js`.

- 🦌 **Tryby debila, runda 3 (razem 258 trybów)** — 🔥 Combo (kości w krótkich odstępach budują mnożnik x2/x3, przerwa zeruje), 🏹 Łowca (jeleń co tick celuje BFS-em w głowę, nie w kość), 🌑 Zaćmienie debila (co 30 ticków ciemność na 10 ticków, widać tylko głowę i jabłko; `?mode=solar-eclipse`, bo swarm zajął `eclipse`), 🍎 Grawitacja kości (jabłko spada co 4 ticki, łap zanim spadnie z areny; `?mode=falling-bone`). Wybór w menu/wyszukiwarce albo `?mode=combo` / `?mode=hunter` — https://antlerpaw.github.io/snake-3d/?mode=hunter
- 🐝 **SWARM IT x500: +200 trybów (razem 254 — PRZEGONILIŚMY 174 ai-bullshit! 🏆)** — 10 workerów x 20 trybów: pogoda, przeszkody, speedrun, jelenie, chaos/stażysta, noc/mgła, portale/lustra, kości/złoto, święta/puppygirl, hardcore/esport. Parametryczny silnik (prędkość, przeszkody, wrap, mgła, lustro, duch, mnożnik, wzrost, kurczenie, jeleń, złota kość, tarcza, stażysta), katalog `modes-swarm.js`, wyszukiwarka trybów 🔎, wybór np. `?mode=wx-burza` / `?mode=pro-...`. Chaos is a mechanic.
- 🚀 **SWARM batch: +32 tryby (razem 54/174)** — pogoda jak w ai-bullshit: ❄️ zamieć, ⛈️ burza, 🌍 trzęsienie, 🌋 wulkan, 🌪️ tornado, ☄️ asteroidy, 🌧️ ulewa, 🔥 upał, 🌊 powódź, 🌑 zaćmienie; arena: 🏆 turniej, 🎨 turf war, 👑 król wzgórza, 💥 battle royale, 🏁 wyścig, 🦴 zdobądź kość, ⚔️ pojedynek, ☠️ przetrwanie, 🦌 horda jeleni, 🌟 mistrzostwa; chaos: grawitacja, lodowisko, pole minowe, lasery, czarna dziura, gigant, maleństwo, tęcza, hardcore, zen, pijany wąż, teleporty. Generyczny silnik hazardów 3D, wyszukiwarka trybów w menu 🔎, wybór `?mode=blizzard` / `?mode=tournament` / `?mode=turf-war` itd. — https://antlerpaw.github.io/snake-3d/?mode=volcano
- 🛸 **Autopilot BFS** — wąż sam jedzie do jabłka (BFS + flood-fill bezpieczeństwa, kara za ślepe zaułki), na arenie z przeszkodami; `?mode=autopilot`. Klawisz **T** włącza/wyłącza autopilota też w innych trybach — https://antlerpaw.github.io/snake-3d/?mode=autopilot
- 🦠 **Ewolucja** — autopilot, który ewoluuje: po śmierci rodzi się kolejne pokolenie z zmutowanymi wagami decyzji (jabłko / wolna przestrzeń / ogon), selekcja zachowuje wagi najlepszego pokolenia, słabe pokolenie wraca do wag mistrza i mutuje mocniej. Licznik pokoleń i best w HUD, log pokoleń na ekranie; `?mode=evolve` — https://antlerpaw.github.io/snake-3d/?mode=evolve
- 🎯 Cel: Snake 3D z Antler & Paw ma być lepszy niż terminalowy [jelni/ai-bullshit](https://github.com/jelni/ai-bullshit) (174 tryby) — dokładamy tryby cały czas, nowości lądują tutaj.

- 🧬 **AI Bullshit** — Snake w stylu [jelni/ai-bullshit](https://github.com/jelni/ai-bullshit): LLM „poprawia” zasady gry co generację (4 jabłka; oryginał co 30 min), bez nadzoru człowieka. Mutować może wszystko: prędkość ticka, przeszkody, rozmiar areny, portale, odwrócone sterowanie, duch, wartość jabłka, wzrost, power-upy, stażysta, mgła, długość ogona, kolor nieba, złota kość i tarcza. Licznik generacji w HUD, log commitów mutacji na ekranie, co 3. generacja podwójna mutacja. Wybór w menu albo `?mode=ai-bullshit` — https://antlerpaw.github.io/snake-3d/?mode=ai-bullshit
- 🦌 **Tryby debila, runda 2** — bramy poroża (otwierają się i zamykają co 6 ticków), mgła nad lasem (widać promień 4, jabłko świeci), szlak kości (kości w kolejności, bonus za serię) i tryb stażysty (co 9 ticków frankenstein-jr losowo skręca wężem); wybór `?mode=antler-gates` / `?mode=fog` / `?mode=bone-trail` / `?mode=intern-snake`

- 👑 **Boss jeleń** — wielki jeleń goni twoją głowę; każde 5 jabłek łamie mu poroże, 3 trafienia = wygrana, przy 1 HP przyspiesza
- 🌗 **Dzień / noc** — cykl 40 s, nocą ciemno, głowa świeci, jabłka dają +2
- ⭐ **Power-upy** — tarcza (dodatkowe życie), spowolnienie czasu, skrócenie ogona, +3 punkty
- 🪞 **Odwrócone sterowanie** — obie osie na odwrót
- Tryby debila: las jeleni, jeleń przeciwnik, portale, kurczący się las, złota kość, speedrun, labirynt poroża
- Wybór trybu w menu startowym albo `?mode=boss` / `?mode=day-night` / `?mode=powerups` / `?mode=mirror`

Tryby:
- 🌿 Klasyczny
- ⚡ Speed — przyspiesza z każdym jabłkiem
- 🧱 Ściany — przeszkody na arenie
- 🤖 vs AI wąż — fioletowy rywal z flood-fill AI walczy o jabłka

Sterowanie: WASD / strzałki / swipe / przyciski dotykowe. P pauza, R restart.

Nowe tryby dokładamy cały czas — pomysły mile widziane w issues.

Tryby debila (`snake-modes.js`, wybór w menu albo `?mode=`):
- 🌲 Las jeleni — drzewa-przeszkody co poziom
- 🦌 Jeleń przeciwnik — AI jelenia kradnie kości
- 🌀 Portale — ściany przenoszą na drugą stronę
- 🌳 Kurczący się las — plansza kurczy się co 5 kości
- 🦴 Złota kość — bonus +5 na czas
- ⏱️ Speedrun — 10 kości w 60 sekund
- 🦌 Labirynt poroża — stały labirynt
- 🦌 Bramy poroża — bramy otwierają się i zamykają co 6 ticków, timing albo śmierć
- 🌫️ Mgła nad lasem — widać tylko promień 4 od głowy, jabłko świeci w mgle
- 🦴 Szlak kości — zbieraj kości w kolejności, bonus za serię bez błędu
- 🧑‍🎓 Tryb stażysty — co 9 ticków frankenstein-jr losowo zmienia kierunek węża
- 🧬 AI Bullshit — gra sama mutuje zasady co generację (4 jabłka), log commitów mutacji na ekranie
- 🛸 Autopilot BFS — wąż sam jedzie do jabłka, T przełącza autopilota w każdym trybie
- 🦠 Ewolucja — pokolenia autopilota, mutacja wag + selekcja najlepszego
- 🔥 Combo — mnożnik za szybkie kości, przerwa zeruje serię
- 🏹 Łowca — jeleń co tick celuje w głowę
- 🌑 Zaćmienie debila — ciemność co 30 ticków na 10 ticków
- 🍎 Grawitacja kości — jabłko spada co 4 ticki
