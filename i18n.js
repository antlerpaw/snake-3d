// PawI18n: real in-game PL | EN | SZ language toggle (no string dump page).
// Language: ?lang=pl|en|sz wins, else localStorage paw-lang, else en.
// Translation happens in place on DOM text nodes plus placeholder, title
// and aria-label attributes. Original English is kept per node, so EN
// restores exactly. A debounced MutationObserver retranslates dynamic
// menus, HUD, toasts and dialogs as the game rewrites them.
// Canvas-drawn text cannot be DOM-translated. The hybrid HUD canvas helper txt() in hybrid-overlay.js routes its strings through PawI18n.translate, so BREAK, combo footers and known titles translate there too; 3D sprite labels in hybrid-3d.js stay as authored.
// SZ cipher legend: c = the player subject, act symbols + start/play,
// ~ pause/hold, > resume/next/load, @ restart/retry, . end/save,
// ! win/important, x lose/close, ? help/search, - less/remove,
// : value/label, = is. Topic codes: S3 Snake 3D, PJ Puppygirl vs
// Jelenie, MD modes, RM rhythm, UI interface, MB mobile, LK link,
// GH GitHub, K key/thing. Icons and numbers carry the rest. SZ values
// contain no English or Polish words, only codes, symbols and icons.
// Mode names and descriptions are game content and stay as authored;
// every static UI string and the common dynamic strings are covered.
(function () {
  "use strict";

  var DICT = {
    "Snake 3D 🐍 Antler & Paw Labs": {
      "pl": "Snake 3D 🐍 Antler & Paw Labs",
      "sz": "🐍S3 🦌🐾"
    },
    "🐍 Snake 3D": {
      "pl": "🐍 Snake 3D",
      "sz": "🐍S3"
    },
    "Snake 3D": {
      "pl": "Snake 3D",
      "sz": "🐍S3"
    },
    "Antler & Paw Labs": {
      "pl": "Antler & Paw Labs",
      "sz": "🦌🐾"
    },
    "Antler & Paw Labs 🦌🐾 Eat apples, grow long, don't bite your tail.": {
      "pl": "Antler & Paw Labs 🦌🐾 Jedz jabłka, rośnij w długość, nie gryź własnego ogona.",
      "sz": "🦌🐾 🍎c+ 🐍c+ c-S3"
    },
    "Controls: WASD / arrows / swipe / buttons. P pause, tap R restart,": {
      "pl": "Sterowanie: WASD / strzałki / swipe / przyciski. P pauza, stuknij R, aby zacząć od nowa,",
      "sz": "⌨️WASD/⬆️⬇️⬅️➡️/👆 P=c~S3 R=c@S3"
    },
    "hold R to rewind time": {
      "pl": "przytrzymaj R, aby cofnąć czas",
      "sz": "R⏪c~"
    },
    ", T autopilot.": {
      "pl": ", T autopilot.",
      "sz": ", T=🤖c+"
    },
    "Handcrafted modes:": {
      "pl": "Tryby robione ręcznie:",
      "sz": "🖐️MD:"
    },
    "/ 100,000 target. Legacy generated modes remain playable by old links but do not count.": {
      "pl": "/ cel 100 000. Stare generowane tryby nadal działają ze starych linków, ale się nie liczą.",
      "sz": "/100000 🎯 c-MD LK c?"
    },
    "🎲 Random Handcrafted Mode": {
      "pl": "🎲 Losowy tryb robiony ręcznie",
      "sz": "🎲MD"
    },
    "Random mode": {
      "pl": "Losowy tryb",
      "sz": "🎲MD"
    },
    "👑 Mode of the Day": {
      "pl": "👑 Tryb dnia",
      "sz": "👑MD"
    },
    "Mode of the Day": {
      "pl": "Tryb dnia",
      "sz": "👑MD"
    },
    "▶ PLAY": {
      "pl": "▶ GRAJ",
      "sz": "c+S3"
    },
    "PLAY": {
      "pl": "GRAJ",
      "sz": "c+S3"
    },
    "↻ PLAY AGAIN": {
      "pl": "↻ GRAJ PONOWNIE",
      "sz": "c@S3"
    },
    "Classic": {
      "pl": "Klasyczny",
      "sz": "🌿MD"
    },
    "🌿 Classic": {
      "pl": "🌿 Klasyczny",
      "sz": "🌿MD"
    },
    "⚡ Speed": {
      "pl": "⚡ Szybkość",
      "sz": "⚡MD"
    },
    "🧱 Walls": {
      "pl": "🧱 Ściany",
      "sz": "🧱MD"
    },
    "🤖 vs AI Snake": {
      "pl": "🤖 kontra wąż AI",
      "sz": "🤖MD"
    },
    "🌲 Deer Forest": {
      "pl": "🌲 Las jeleni",
      "sz": "🌲🦌MD"
    },
    "🦌 Deer Opponent": {
      "pl": "🦌 Jeleni przeciwnik",
      "sz": "🦌MD"
    },
    "🌀 Portals": {
      "pl": "🌀 Portale",
      "sz": "🌀MD"
    },
    "🌳 Shrinking Forest": {
      "pl": "🌳 Kurczący się las",
      "sz": "🌳-MD"
    },
    "🦴 Golden Bone": {
      "pl": "🦴 Złota kość",
      "sz": "🦴MD"
    },
    "⏱️ Speedrun": {
      "pl": "⏱️ Speedrun",
      "sz": "⏱️MD"
    },
    "🦌 Antler Maze": {
      "pl": "🦌 Labirynt poroża",
      "sz": "🦌🌀MD"
    },
    "👑 Boss Deer": {
      "pl": "👑 Jeleń boss",
      "sz": "👑🦌MD"
    },
    "🌗 Day / Night": {
      "pl": "🌗 Dzień / noc",
      "sz": "🌗MD"
    },
    "⭐ Power-ups": {
      "pl": "⭐ Wzmocnienia",
      "sz": "⭐MD"
    },
    "🪞 Reversed Controls": {
      "pl": "🪞 Odwrócone sterowanie",
      "sz": "🪞MD"
    },
    "🦌 Antler Gates": {
      "pl": "🦌 Bramy poroża",
      "sz": "🦌🚪MD"
    },
    "🌫️ Foggy Forest": {
      "pl": "🌫️ Mglisty las",
      "sz": "🌫️🌲MD"
    },
    "🦴 Bone Trail": {
      "pl": "🦴 Ślad kości",
      "sz": "🦴〰️MD"
    },
    "🧑‍🎓 Intern Mode": {
      "pl": "🧑‍🎓 Tryb stażysty",
      "sz": "🧑‍🎓MD"
    },
    "🧬 Mutation Engine": {
      "pl": "🧬 Silnik mutacji",
      "sz": "🧬MD"
    },
    "🛸 A* Autopilot": {
      "pl": "🛸 Autopilot A*",
      "sz": "🛸MD"
    },
    "🦠 Evolution": {
      "pl": "🦠 Ewolucja",
      "sz": "🦠MD"
    },
    "🔥 Combo": {
      "pl": "🔥 Combo",
      "sz": "🔥MD"
    },
    "🏹 Hunter": {
      "pl": "🏹 Łowca",
      "sz": "🏹MD"
    },
    "🌑 debil's Eclipse": {
      "pl": "🌑 Zaćmienie debila",
      "sz": "🌑MD"
    },
    "🍎 Bone Gravity": {
      "pl": "🍎 Grawitacja kości",
      "sz": "🍎🦴MD"
    },
    "👥 2 Players (Split Controls)": {
      "pl": "👥 2 graczy (dzielone sterowanie)",
      "sz": "👥2MD"
    },
    "📚 Browse all modes": {
      "pl": "📚 Przeglądaj wszystkie tryby",
      "sz": "📚MD"
    },
    "✨ New era handcrafted (per-mode files)": {
      "pl": "✨ Nowa era, robione ręcznie (osobny plik na tryb)",
      "sz": "✨MD"
    },
    "✨ New era handcrafted": {
      "pl": "✨ Nowa era, robione ręcznie",
      "sz": "✨MD"
    },
    "New era handcrafted": {
      "pl": "Nowa era, robione ręcznie",
      "sz": "✨MD"
    },
    "⭐ Featured": {
      "pl": "⭐ Polecane",
      "sz": "⭐MD"
    },
    "🖐️ Handcrafted packs": {
      "pl": "🖐️ Paczki robione ręcznie",
      "sz": "🖐️📦MD"
    },
    "🦌 Special modes": {
      "pl": "🦌 Tryby specjalne",
      "sz": "🦌MD"
    },
    "◀ Prev": {
      "pl": "◀ Poprzednia",
      "sz": "◀c-"
    },
    "Next ▶": {
      "pl": "Następna ▶",
      "sz": "c>▶"
    },
    "Go": {
      "pl": "Idź",
      "sz": "c>"
    },
    "📅 Daily Challenge": {
      "pl": "📅 Wyzwanie dnia",
      "sz": "📅MD"
    },
    "📤 Share Score": {
      "pl": "📤 Udostępnij wynik",
      "sz": "📤c:"
    },
    "🏅 Achievements": {
      "pl": "🏅 Osiągnięcia",
      "sz": "🏅c!"
    },
    "👻 Watch Replay / Ghost": {
      "pl": "👻 Obejrzyj powtórkę / ducha",
      "sz": "👻c>"
    },
    "💾 Save Game": {
      "pl": "💾 Zapisz grę",
      "sz": "💾c."
    },
    "💾 Save game": {
      "pl": "💾 Zapisz grę",
      "sz": "💾c."
    },
    "📂 Load Game": {
      "pl": "📂 Wczytaj grę",
      "sz": "📂c>"
    },
    "📂 Load game": {
      "pl": "📂 Wczytaj grę",
      "sz": "📂c>"
    },
    "⬇️ Export Save JSON": {
      "pl": "⬇️ Eksportuj zapis JSON",
      "sz": "⬇️💾c."
    },
    "⬆️ Import Save JSON": {
      "pl": "⬆️ Importuj zapis JSON",
      "sz": "⬆️💾c>"
    },
    "🎯 Rhythm beatmaps: import from osu! (.osz / .osu / .osk)": {
      "pl": "🎯 Beatmapy rytmiczne: import z osu! (.osz / .osu / .osk)",
      "sz": "🎯RM 📂c>"
    },
    "Paste an osu.ppy.sh beatmapset link or ID to open the official page or download, then import the file you downloaded. Imported maps and skins play locally in your browser only, nothing is uploaded or redistributed. No login bypass, no bulk scraping.": {
      "pl": "Wklej link do beatmapsetu osu.ppy.sh albo jego ID, aby otworzyć oficjalną stronę lub pobrać plik, a potem zaimportuj pobrany plik. Zaimportowane mapy i skiny działają tylko lokalnie w Twojej przeglądarce, nic nie jest wysyłane ani redystrybuowane. Bez omijania logowania, bez masowego scrapowania.",
      "sz": "🔗RM c> 📂c> 💻c: c-LK"
    },
    "↗ Open on osu.ppy.sh": {
      "pl": "↗ Otwórz na osu.ppy.sh",
      "sz": "↗RM LK"
    },
    "⬇ Download from osu.ppy.sh": {
      "pl": "⬇ Pobierz z osu.ppy.sh",
      "sz": "⬇RM"
    },
    "📂 Import .osz / .osu / .osk": {
      "pl": "📂 Importuj .osz / .osu / .osk",
      "sz": "📂RM"
    },
    "Import .osz": {
      "pl": "Importuj .osz",
      "sz": "📂RM"
    },
    "🐍 Play built-in original map": {
      "pl": "🐍 Zagraj we wbudowaną oryginalną mapę",
      "sz": "🐍c+RM"
    },
    "🎯 Open song select": {
      "pl": "🎯 Otwórz wybór piosenki",
      "sz": "🎯c>RM"
    },
    "🎯 Open 1:1 web port": {
      "pl": "🎯 Otwórz port webowy 1:1",
      "sz": "🎯c>RM"
    },
    "Cursor: snake": {
      "pl": "Kursor: wąż",
      "sz": "🖱️🐍c:"
    },
    "Cursor: pure": {
      "pl": "Kursor: czysty",
      "sz": "🖱️c:"
    },
    "EZ Easy": {
      "pl": "EZ Łatwy",
      "sz": "EZ"
    },
    "NF No Fail": {
      "pl": "NF Bez porażki",
      "sz": "NF"
    },
    "HT Half Time": {
      "pl": "HT Połowa tempa",
      "sz": "HT"
    },
    "HR Hard Rock": {
      "pl": "HR Hard Rock",
      "sz": "HR"
    },
    "DT Double Time": {
      "pl": "DT Podwójne tempo",
      "sz": "DT"
    },
    "HD Hidden": {
      "pl": "HD Ukryte",
      "sz": "HD"
    },
    "Rhythm mods": {
      "pl": "Mody rytmiczne",
      "sz": "🎯RM"
    },
    "⚙️ Speed": {
      "pl": "⚙️ Szybkość",
      "sz": "⚙️c:"
    },
    "Chill 0.7×": {
      "pl": "Spokojnie 0,7×",
      "sz": "🐢0.7×"
    },
    "Normal 1×": {
      "pl": "Normalnie 1×",
      "sz": "1×"
    },
    "Fast 1.4×": {
      "pl": "Szybko 1,4×",
      "sz": "⚡1.4×"
    },
    "Turbo 2×": {
      "pl": "Turbo 2×",
      "sz": "🚀2×"
    },
    "Arena size": {
      "pl": "Rozmiar areny",
      "sz": "🏟️c:"
    },
    "Classic 21×21": {
      "pl": "Klasyczna 21×21",
      "sz": "🌿21×21"
    },
    "Large 25×25": {
      "pl": "Duża 25×25",
      "sz": "25×25"
    },
    "Huge 31×31": {
      "pl": "Ogromna 31×31",
      "sz": "31×31"
    },
    "Quality": {
      "pl": "Jakość",
      "sz": "✨c:"
    },
    "Low": {
      "pl": "Niska",
      "sz": "c-"
    },
    "Medium": {
      "pl": "Średnia",
      "sz": "c~"
    },
    "High": {
      "pl": "Wysoka",
      "sz": "c+"
    },
    "Ghost rival": {
      "pl": "Duch rywal",
      "sz": "👻c:"
    },
    "👻 Ghost: on": {
      "pl": "👻 Duch: włączony",
      "sz": "👻c+"
    },
    "👻 Ghost: off": {
      "pl": "👻 Duch: wyłączony",
      "sz": "👻c-"
    },
    "🐍 Snake skin": {
      "pl": "🐍 Skin węża",
      "sz": "🐍🎨c:"
    },
    "🎨 Arena theme": {
      "pl": "🎨 Motyw areny",
      "sz": "🎨c:"
    },
    "📱 Touch controls": {
      "pl": "📱 Sterowanie dotykowe",
      "sz": "📱MB c:"
    },
    "Swipe + D-pad (best)": {
      "pl": "Swipe + D-pad (najlepsze)",
      "sz": "👆+🎮MB"
    },
    "Swipe only": {
      "pl": "Tylko swipe",
      "sz": "👆MB"
    },
    "D-pad only": {
      "pl": "Tylko D-pad",
      "sz": "🎮MB"
    },
    "Floating joystick": {
      "pl": "Pływający joystick",
      "sz": "🕹️MB"
    },
    "Tap zones": {
      "pl": "Strefy stukania",
      "sz": "👆MB c:"
    },
    "Hide D-pad": {
      "pl": "Ukryj D-pad",
      "sz": "🙈🎮MB"
    },
    "🙈 Hide D-pad: off": {
      "pl": "🙈 Ukryj D-pad: wyłączone",
      "sz": "🙈🎮c-"
    },
    "🙈 Hide D-pad: on": {
      "pl": "🙈 Ukryj D-pad: włączone",
      "sz": "🙈🎮c+"
    },
    "Haptics": {
      "pl": "Wibracje",
      "sz": "📳c:"
    },
    "📳 Haptics: on": {
      "pl": "📳 Wibracje: włączone",
      "sz": "📳c+"
    },
    "📳 Haptics: off": {
      "pl": "📳 Wibracje: wyłączone",
      "sz": "📳c-"
    },
    "🎥 Orbit": {
      "pl": "🎥 Orbita",
      "sz": "🎥c:"
    },
    "🗺️ Top": {
      "pl": "🗺️ Z góry",
      "sz": "🗺️c:"
    },
    "🐍 Follow": {
      "pl": "🐍 Podążaj",
      "sz": "🐍c>"
    },
    "🎬 Cinematic": {
      "pl": "🎬 Filmowa",
      "sz": "🎬c:"
    },
    "🔊 Sound": {
      "pl": "🔊 Dźwięk",
      "sz": "🔊c:"
    },
    "🔇 Muted": {
      "pl": "🔇 Wyciszony",
      "sz": "🔇c-"
    },
    "⏪ Rewind": {
      "pl": "⏪ Cofnij",
      "sz": "⏪c~"
    },
    "⏸ Pause": {
      "pl": "⏸ Pauza",
      "sz": "c~S3"
    },
    "⏸ Paused": {
      "pl": "⏸ Zapauzowano",
      "sz": "c~S3"
    },
    "Paused": {
      "pl": "Zapauzowano",
      "sz": "c~S3"
    },
    "▶ Resume": {
      "pl": "▶ Wznów",
      "sz": "c>S3"
    },
    "↻ Restart": {
      "pl": "↻ Od nowa",
      "sz": "c@S3"
    },
    "🎥 Camera: Orbit": {
      "pl": "🎥 Kamera: orbita",
      "sz": "🎥c:"
    },
    "🎥 Camera: Top": {
      "pl": "🎥 Kamera: z góry",
      "sz": "🎥🗺️c:"
    },
    "🎥 Camera: Follow": {
      "pl": "🎥 Kamera: podążaj",
      "sz": "🎥🐍c>"
    },
    "🎥 Camera: Cinematic": {
      "pl": "🎥 Kamera: filmowa",
      "sz": "🎥🎬c:"
    },
    "🔊 Sound: on": {
      "pl": "🔊 Dźwięk: włączony",
      "sz": "🔊c+"
    },
    "🔊 Sound: off": {
      "pl": "🔊 Dźwięk: wyłączony",
      "sz": "🔊c-"
    },
    "🎯 Song select": {
      "pl": "🎯 Wybór piosenki",
      "sz": "🎯RM"
    },
    "Song select": {
      "pl": "Wybór piosenki",
      "sz": "🎯RM"
    },
    "🏠 Main menu": {
      "pl": "🏠 Menu główne",
      "sz": "🏠c:"
    },
    "Main menu": {
      "pl": "Menu główne",
      "sz": "🏠c:"
    },
    "Keys: C camera · M sound · P/Esc pause · tap R restart · hold R rewind time · Ctrl+S save · Ctrl+O load · T autopilot": {
      "pl": "Klawisze: C kamera · M dźwięk · P/Esc pauza · stuknij R, aby zacząć od nowa · przytrzymaj R, aby cofnąć czas · Ctrl+S zapis · Ctrl+O wczytanie · T autopilot",
      "sz": "⌨️C=🎥 M=🔊 P=c~S3 R=c@S3 R⏪ Ctrl+S=💾c. Ctrl+O=📂c> T=🤖"
    },
    "HEALTH": {
      "pl": "ZDROWIE",
      "sz": "❤️c:"
    },
    "‹ Back": {
      "pl": "‹ Wróć",
      "sz": "‹c-"
    },
    "Snake Rhythm Circles": {
      "pl": "Snake Rhythm Circles",
      "sz": "🐍🎯RM"
    },
    "Drag the 3D snake head over the beatmap. Tap circles, follow sliders with the body, coil the spinner. Apples grow the snake.": {
      "pl": "Przeciągaj głowę węża 3D po beatmapie. Stukaj kółka, podążaj ciałem za sliderami, zwijaj spinner. Jabłka wydłużają węża.",
      "sz": "🐍c>RM ⭕c+ 🍎🐍c+"
    },
    "Snake cursor: drag or move the mouse and the 3D snake head walks the beatmap, tap / click / Z / X on a circle, hold and follow sliders with the body, coil around the spinner. Apples grow the snake, biting your own tail ends the run.": {
      "pl": "Kursor węża: przeciągaj albo ruszaj myszą, a głowa węża 3D chodzi po beatmapie, stukaj / klikaj / Z / X na kółku, przytrzymuj i podążaj ciałem za sliderami, zwijaj się wokół spinnera. Jabłka wydłużają węża, ugryzienie własnego ogona kończy bieg.",
      "sz": "🖱️🐍c>RM Z/X=⭕c+ 🍎c+ c-S3"
    },
    "↻ Retry": {
      "pl": "↻ Spróbuj ponownie",
      "sz": "c@RM"
    },
    "↻ Retry beatmap": {
      "pl": "↻ Spróbuj beatmapę ponownie",
      "sz": "c@RM"
    },
    "Search handcrafted modes": {
      "pl": "Szukaj trybów robionych ręcznie",
      "sz": "🔎MD"
    },
    "Search title, artist, difficulty or mapper": {
      "pl": "Szukaj tytułu, artysty, trudności albo mappera",
      "sz": "🔎RM"
    },
    "Search beatmaps": {
      "pl": "Szukaj beatmap",
      "sz": "🔎RM"
    },
    "Beatmap difficulties": {
      "pl": "Trudności beatmapy",
      "sz": "🎯RM c:"
    },
    "Rhythm results": {
      "pl": "Wyniki rytmu",
      "sz": "🎯RM c:"
    },
    "Rhythm song select": {
      "pl": "Wybór piosenki rytmicznej",
      "sz": "🎯RM"
    },
    "Browse filter": {
      "pl": "Filtr przeglądania",
      "sz": "📚c:"
    },
    "Jump to page": {
      "pl": "Skocz do strony",
      "sz": "📄c>"
    },
    "https://osu.ppy.sh/beatmapsets/123456 or ID": {
      "pl": "https://osu.ppy.sh/beatmapsets/123456 albo ID",
      "sz": "🔗RM / ID"
    },
    "Camera (C)": {
      "pl": "Kamera (C)",
      "sz": "🎥C"
    },
    "Sound (M)": {
      "pl": "Dźwięk (M)",
      "sz": "🔊M"
    },
    "Hold to rewind time (hold R)": {
      "pl": "Przytrzymaj, aby cofnąć czas (przytrzymaj R)",
      "sz": "⏪R"
    },
    "Pause (P / Esc)": {
      "pl": "Pauza (P / Esc)",
      "sz": "c~S3 P"
    },
    "Turn up": {
      "pl": "Skręć w górę",
      "sz": "⬆️c>"
    },
    "Turn left": {
      "pl": "Skręć w lewo",
      "sz": "⬅️c>"
    },
    "Turn down": {
      "pl": "Skręć w dół",
      "sz": "⬇️c>"
    },
    "Turn right": {
      "pl": "Skręć w prawo",
      "sz": "➡️c>"
    },
    "Choose mascot skin": {
      "pl": "Wybierz skin maskotki",
      "sz": "🎨c:"
    },
    "Choose mascot": {
      "pl": "Wybierz maskotkę",
      "sz": "🐾c:"
    },
    "SKIN": {
      "pl": "SKIN",
      "sz": "🎨"
    },
    "Game could not start": {
      "pl": "Gra nie mogła się uruchomić",
      "sz": "c-S3"
    },
    "The 3D engine did not load on this device. This is a known mobile issue we are fixing, it is not your fault.": {
      "pl": "Silnik 3D nie wczytał się na tym urządzeniu. To znany problem mobilny, który naprawiamy, to nie Twoja wina.",
      "sz": "c-S3 📱 c?"
    },
    "Reload game": {
      "pl": "Wczytaj grę ponownie",
      "sz": "c@S3"
    },
    "Still blank after reload? Tap the ladybug button and send a report, it helps the DAO fix your exact phone.": {
      "pl": "Nadal pusto po ponownym wczytaniu? Stuknij przycisk biedronki i wyślij raport, pomoże to DAO naprawić dokładnie Twój telefon.",
      "sz": "🐞c> 📱c?"
    },
    "Report a bug (B), no account needed": {
      "pl": "Zgłoś błąd (B), konto nie jest potrzebne",
      "sz": "🐞B"
    },
    "Report a bug": {
      "pl": "Zgłoś błąd",
      "sz": "🐞c>"
    },
    "What happened? What did you expect instead?": {
      "pl": "Co się stało? Czego się spodziewałeś zamiast tego?",
      "sz": "🐞c?"
    },
    "Copy failed in this browser. Use Send or Share instead.": {
      "pl": "Kopiowanie nie udało się w tej przeglądarce. Użyj Wyślij albo Udostępnij.",
      "sz": "📋c- c>"
    },
    "Copying images is not allowed here. Use Download or Share instead.": {
      "pl": "Kopiowanie obrazów jest tu niedozwolone. Użyj Pobierz albo Udostępnij.",
      "sz": "🖼️c- c>"
    },
    "No share sheet here, so we copied the report and downloaded the screenshot. 📋📸": {
      "pl": "Brak arkusza udostępniania, więc skopiowaliśmy raport i pobraliśmy zrzut ekranu. 📋📸",
      "sz": "📋c. 📸c."
    },
    "Report copied. Paste it anywhere. 📋": {
      "pl": "Raport skopiowany. Wklej go gdziekolwiek. 📋",
      "sz": "📋c."
    },
    "Screenshot copied. Paste it into any chat or mail. 🖼": {
      "pl": "Zrzut ekranu skopiowany. Wklej go do dowolnego czatu albo maila. 🖼",
      "sz": "📸c."
    },
    "Sending report to the DAO… 🐍": {
      "pl": "Wysyłanie raportu do DAO… 🐍",
      "sz": "🐞c>…"
    },
    "Sent! The DAO has your report and screenshot. Thank you 🐾🐍": {
      "pl": "Wysłano! DAO ma Twój raport i zrzut ekranu. Dziękujemy 🐾🐍",
      "sz": "🐞c! 🐾"
    },
    "Sharing is not available in this browser.": {
      "pl": "Udostępnianie jest niedostępne w tej przeglądarce.",
      "sz": "📤c-"
    },
    "Score:": {
      "pl": "Wynik:",
      "sz": "c:"
    },
    "· length": {
      "pl": "· długość",
      "sz": "·🐍c:"
    },
    "· AI": {
      "pl": "· AI",
      "sz": "·🤖"
    },
    "· 🟣 P2": {
      "pl": "· 🟣 P2",
      "sz": "·🟣P2"
    },
    "🧬 Generation": {
      "pl": "🧬 Generacja",
      "sz": "🧬c:"
    },
    "· mutations": {
      "pl": "· mutacje",
      "sz": "·🧬c:"
    },
    "🏆 Local leaderboard:": {
      "pl": "🏆 Lokalna tabela wyników:",
      "sz": "🏆c:"
    },
    "· ⭐ NEW PERSONAL BEST!": {
      "pl": "· ⭐ NOWY REKORD OSOBISTY!",
      "sz": "·⭐c!"
    },
    "No scores yet on this board. Be the first! 🐍": {
      "pl": "Brak wyników na tej tablicy. Bądź pierwszy! 🐍",
      "sz": "🏆c- c!"
    },
    "· length ": {
      "pl": "· długość ",
      "sz": "·🐍c: "
    },
    "Game over.": {
      "pl": "Koniec gry.",
      "sz": "c.S3"
    },
    "Game over": {
      "pl": "Koniec gry",
      "sz": "c.S3"
    },
    "You win": {
      "pl": "Wygrywasz",
      "sz": "c!S3"
    },
    "BREAK": {
      "pl": "PRZERWA",
      "sz": "c~RM"
    },
    "Imported beatmap": {
      "pl": "Zaimportowana beatmapa",
      "sz": "📂RM"
    },
    "Mapped by": {
      "pl": "Mapował",
      "sz": "🎯RM c:"
    },
    "Normal": {
      "pl": "Normalna",
      "sz": "c:"
    },
    "👆 Swipe anywhere to turn. D-pad hidden in Settings": {
      "pl": "👆 Przesuwaj palcem gdziekolwiek, aby skręcać. D-pad ukryty w ustawieniach",
      "sz": "👆c> 🎮🙈"
    },
    "👆 Swipe anywhere to turn, or use the D-pad": {
      "pl": "👆 Przesuwaj palcem gdziekolwiek, aby skręcać, albo użyj D-pada",
      "sz": "👆c> 🎮MB"
    },
    "👆 Swipe anywhere to turn. One drag can chain turns!": {
      "pl": "👆 Przesuwaj palcem gdziekolwiek, aby skręcać. Jedno przeciągnięcie może łączyć skręty!",
      "sz": "👆c> c!"
    },
    "👆 D-pad hidden. Unhide it in Settings to turn": {
      "pl": "👆 D-pad ukryty. Odkryj go w ustawieniach, aby skręcać",
      "sz": "🎮🙈 ⚙️c>"
    },
    "👆 Tap the D-pad arrows to turn": {
      "pl": "👆 Stukaj strzałki D-pada, aby skręcać",
      "sz": "👆🎮c>"
    },
    "🕹️ Touch and lean the joystick to turn": {
      "pl": "🕹️ Dotknij i przechyl joystick, aby skręcać",
      "sz": "🕹️c>"
    },
    "👆 Tap a side of the screen to turn that way": {
      "pl": "👆 Stuknij stronę ekranu, aby skręcić w tę stronę",
      "sz": "👆c>"
    },
    "🙈 D-pad hidden": {
      "pl": "🙈 D-pad ukryty",
      "sz": "🙈🎮MB"
    },
    "🎮 D-pad shown in hybrid and D-pad modes": {
      "pl": "🎮 D-pad pokazywany w trybach hybrydowym i D-pada",
      "sz": "🎮MB c+"
    },
    "🌀 A portal pair opened!": {
      "pl": "🌀 Otworzyła się para portali!",
      "sz": "🌀c!"
    },
    "⭐ Power-up on the arena!": {
      "pl": "⭐ Wzmocnienie na arenie!",
      "sz": "⭐c!"
    },
    "🛡️ Your shield saved you!": {
      "pl": "🛡️ Tarcza Cię uratowała!",
      "sz": "🛡️c!"
    },
    "🛡️ Shield recharged!": {
      "pl": "🛡️ Tarcza naładowana!",
      "sz": "🛡️c+"
    },
    "🌧️ Rain gust turns you!": {
      "pl": "🌧️ Podmuch deszczu Cię skręca!",
      "sz": "🌧️c>"
    },
    "🧑‍🎓 The intern turns!": {
      "pl": "🧑‍🎓 Stażysta skręca!",
      "sz": "🧑‍🎓c>"
    },
    "🌀 Portal!": {
      "pl": "🌀 Portal!",
      "sz": "🌀c!"
    },
    "🌀 Teleport!": {
      "pl": "🌀 Teleport!",
      "sz": "🌀c>"
    },
    "🧱 Obstacles shift!": {
      "pl": "🧱 Przeszkody się przesuwają!",
      "sz": "🧱c>"
    },
    "🦌 The deer stole the bone!": {
      "pl": "🦌 Jeleń ukradł kość!",
      "sz": "🦌🦴c-"
    },
    "🍎 The apple fell off the arena!": {
      "pl": "🍎 Jabłko spadło z areny!",
      "sz": "🍎c-"
    },
    "🍎 The apple smashed on an obstacle!": {
      "pl": "🍎 Jabłko rozbiło się o przeszkodę!",
      "sz": "🍎🧱c-"
    },
    "🤖 AI snake down! You win 🏆": {
      "pl": "🤖 Wąż AI padł! Wygrywasz 🏆",
      "sz": "🤖c. c!S3"
    },
    "🏆 The AI snake crashed. You win!": {
      "pl": "🏆 Wąż AI się rozbił. Wygrywasz!",
      "sz": "🏆c!S3"
    },
    "📤 Shared!": {
      "pl": "📤 Udostępniono!",
      "sz": "📤c!"
    },
    "👑 Mode of the Day loaded, hit PLAY!": {
      "pl": "👑 Tryb dnia wczytany, stuknij GRAJ!",
      "sz": "👑MD c+S3"
    },
    "📅 Daily challenge loaded - hit PLAY!": {
      "pl": "📅 Wyzwanie dnia wczytane - stuknij GRAJ!",
      "sz": "📅MD c+S3"
    },
    "🍎 +1, snake grows!": {
      "pl": "🍎 +1, wąż rośnie!",
      "sz": "🍎+1 🐍c+"
    },
    "⏪ No time to rewind yet!": {
      "pl": "⏪ Nie ma jeszcze czasu do cofnięcia!",
      "sz": "⏪c-"
    },
    "⏪ Start of time reached!": {
      "pl": "⏪ Dotarłeś do początku czasu!",
      "sz": "⏪c."
    },
    "📂 That save file is not a valid Snake 3D save.": {
      "pl": "📂 Ten plik zapisu nie jest prawidłowym zapisem Snake 3D.",
      "sz": "📂c- S3"
    },
    "⬆️ That file is not a valid Snake 3D save.": {
      "pl": "⬆️ Ten plik nie jest prawidłowym zapisem Snake 3D.",
      "sz": "⬆️c- S3"
    },
    "🏆 Boss deer defeated! You are a legend of the forest.": {
      "pl": "🏆 Jeleń boss pokonany! Jesteś legendą lasu.",
      "sz": "🏆🦌c. c!S3"
    },
    "🏆 Speedrun complete!": {
      "pl": "🏆 Speedrun ukończony!",
      "sz": "🏆⏱️c!"
    },
    "⏱️ Time is up!": {
      "pl": "⏱️ Czas minął!",
      "sz": "⏱️c."
    },
    "🌀 You bit your own tail on the beatmap!": {
      "pl": "🌀 Ugryzłeś własny ogon na beatmapie!",
      "sz": "🌀c-S3"
    },
    "🤝 Head-on draw! Both snakes are legends.": {
      "pl": "🤝 Remis czołowy! Oba węże są legendami.",
      "sz": "🤝c~S3"
    },
    "🟢 Player 1 wins the head-on clash (longer snake)!": {
      "pl": "🟢 Gracz 1 wygrywa starcie czołowe (dłuższy wąż)!",
      "sz": "🟢P1 c!S3"
    },
    "🟣 Player 2 wins the head-on clash (longer snake)!": {
      "pl": "🟣 Gracz 2 wygrywa starcie czołowe (dłuższy wąż)!",
      "sz": "🟣P2 c!S3"
    },
    "🟣 Player 2 wins! Player 1 crashed.": {
      "pl": "🟣 Gracz 2 wygrywa! Gracz 1 się rozbił.",
      "sz": "🟣P2 c! 🟢P1 c."
    },
    "🟢 Player 1 wins! Player 2 crashed.": {
      "pl": "🟢 Gracz 1 wygrywa! Gracz 2 się rozbił.",
      "sz": "🟢P1 c! 🟣P2 c."
    },
    "👻 Replay finished. Your best run per mode also races you as a translucent ghost (toggle in settings).": {
      "pl": "👻 Powtórka zakończona. Twój najlepszy bieg w każdym trybie ściga się też z Tobą jako półprzezroczysty duch (przełącznik w ustawieniach).",
      "sz": "👻c. ⭐c>"
    },
    "⚙️ Quality: low": {
      "pl": "⚙️ Jakość: niska",
      "sz": "⚙️c-"
    },
    "⚙️ Quality: medium": {
      "pl": "⚙️ Jakość: średnia",
      "sz": "⚙️c~"
    },
    "⚙️ Quality: high": {
      "pl": "⚙️ Jakość: wysoka",
      "sz": "⚙️c+"
    },
    "on": {
      "pl": "włączone",
      "sz": "c+"
    },
    "off": {
      "pl": "wyłączone",
      "sz": "c-"
    }
  };
  var PATTERNS = [
    { re: /^🏆 best ([\d,]+)$/, pl: "🏆 rekord $1", sz: "⭐c: $1" },
    { re: /^Score: ([\d,]+)$/, pl: "Wynik: $1", sz: "c: $1" },
    { re: /^Page ([\d,]+) of ([\d,]+) · ([\d,]+) modes$/, pl: "Strona $1 z $2 · trybów: $3", sz: "📄$1/$2 · MD $3" },
    { re: /^([\d,]+) modes match your search\. Clear the search to browse all ([\d,]+)\.$/, pl: "Trybów pasujących do wyszukiwania: $1. Wyczyść wyszukiwanie, aby przeglądać wszystkie ($2).", sz: "🔎MD $1/$2" },
    { re: /^Browse all ([\d,]+) modes page by page, or search by name\. ✨ NEW ERA badge marks the ([\d,]+) per-mode file modes\.$/, pl: "Przeglądaj wszystkie tryby ($1) strona po stronie albo szukaj po nazwie. Znaczek ✨ NOWA ERA oznacza tryby z osobnym plikiem ($2).", sz: "📚MD $1 ✨MD $2" },
    { re: /^✨ New era handcrafted: ([\d,]+) modes with a long separate rules file each, almost a separate game\. Old pack modes stay under Browse all modes\.$/, pl: "✨ Nowa era, robione ręcznie: $1 trybów, każdy z długim osobnym plikiem zasad, prawie osobna gra. Stare tryby z paczek zostają w Przeglądaj wszystkie tryby.", sz: "✨MD $1 📚MD" },
    { re: /^✨ New era handcrafted: ([\d,]+) modes with a long separate rules file each, find them under the ✨ filter below\.$/, pl: "✨ Nowa era, robione ręcznie: $1 trybów, każdy z długim osobnym plikiem zasad, znajdziesz je pod filtrem ✨ poniżej.", sz: "✨MD $1 🔎c>" },
    { re: /^✨ New era handcrafted \(([\d,]+) per-mode files\)$/, pl: "✨ Nowa era, robione ręcznie ($1 osobnych plików)", sz: "✨MD ($1)" },
    { re: /^🏅 Achievements \(([\d,]+)\/([\d,]+)\)$/, pl: "🏅 Osiągnięcia ($1/$2)", sz: "🏅c! ($1/$2)" },
    { re: /^🏅 Achievement unlocked: (.+)!$/, pl: "🏅 Odblokowano osiągnięcie: $1!", sz: "🏅c! $1" },
    { re: /^📅 Daily (.+) leaderboard$/, pl: "📅 Tabela wyników dnia $1", sz: "📅🏆 $1" },
    { re: /^🏆 (.+) \u2014 local leaderboard$/, pl: "🏆 $1 - lokalna tabela wyników", sz: "🏆MD c:" },
    { re: /^🏆 Off the local top 5 \u2014 run it back!$/, pl: "🏆 Poza lokalną piątką - spróbuj jeszcze raz!", sz: "🏆c-5 c@S3" },
    { re: /^📅 Daily challenge (.+): (.+) \u2014 same seeded arena & apples for everyone today!$/, pl: "📅 Wyzwanie dnia $1: $2 - ta sama arena i jabłka dla wszystkich dzisiaj!", sz: "📅MD $1 🍎c:" },
    { re: /^🌲 Level ([\d,]+) \u2014 more trees!$/, pl: "🌲 Poziom $1 - więcej drzew!", sz: "🌲$1 c+" },
    { re: /^🏆 Target reached: (.+)!$/, pl: "🏆 Cel osiągnięty: $1!", sz: "🏆🎯c!" },
    { re: /^⚙️ Speed ([\d.]+)× \u2014 applies from the next run$/, pl: "⚙️ Szybkość $1× - działa od następnego biegu", sz: "⚙️$1× c>" },
    { re: /^⚙️ Arena ([\d,]+)×([\d,]+) \u2014 reloading…$/, pl: "⚙️ Arena $1×$2 - ponowne wczytywanie…", sz: "🏟️$1×$2 c@…" },
    { re: /^⚙️ Quality: (.+)$/, pl: "⚙️ Jakość: $1", sz: "⚙️c: $1" },
    { re: /^🐍 Skin: (.+)$/, pl: "🐍 Skin: $1", sz: "🐍🎨c: $1" },
    { re: /^🎨 Arena theme: (.+)$/, pl: "🎨 Motyw areny: $1", sz: "🎨c: $1" },
    { re: /^📱 Touch controls: (.+)$/, pl: "📱 Sterowanie dotykowe: $1", sz: "📱MB c:" },
    { re: /^📳 Haptics (on|off)$/, pl: "📳 Wibracje: $1", sz: "📳c:" },
    { re: /^👻 Ghost rival active: beat your best run \(🍎 ([\d,]+)\)!$/, pl: "👻 Duch rywal aktywny: pobij swój najlepszy bieg (🍎 $1)!", sz: "👻c+ ⭐$1" },
    { re: /^📂 Loaded (.+) · 🍎 ([\d,]+) · 🐍 ([\d,]+) · saved (.+)$/, pl: "📂 Wczytano $1 · 🍎 $2 · 🐍 $3 · zapisano $4", sz: "📂c> 🍎$2 🐍$3" },
    { re: /^🎥 Camera: (.+)$/, pl: "🎥 Kamera: $1", sz: "🎥c:" },
    { re: /^🔊 Sound: (on|off)$/, pl: "🔊 Dźwięk: $1", sz: "🔊c:" },
    { re: /^👻 Ghost: (on|off)$/, pl: "👻 Duch: $1", sz: "👻c:" },
    { re: /^🙈 Hide D-pad: (on|off)$/, pl: "🙈 Ukryj D-pad: $1", sz: "🙈🎮c:" },
    { re: /^📳 Haptics: (on|off)$/, pl: "📳 Wibracje: $1", sz: "📳c:" },
    { re: /^Cursor: (.+)$/, pl: "Kursor: $1", sz: "🖱️c:" },
    { re: /^⛈️ Lightning column incoming \u2014 clear the yellow line!$/, pl: "⛈️ Nadchodzi kolumna błyskawic - uciekaj z żółtej linii!", sz: "⛈️c! c>" },
    { re: /^🔴 Laser row \u2014 use the gap!$/, pl: "🔴 Rząd lasera - użyj przerwy!", sz: "🔴c! c>" },
    { re: /^💾 Nothing to save yet \u2014 start a run first!$/, pl: "💾 Nie ma jeszcze czego zapisać - najpierw zacznij bieg!", sz: "💾c- c+S3" },
    { re: /^📂 Game loaded \u2014 hit Resume!$/, pl: "📂 Gra wczytana - stuknij Wznów!", sz: "📂c> c>S3" },
    { re: /^📂 No save yet \u2014 play, then 💾 Save Game \(Ctrl\+S\)\.$/, pl: "📂 Brak zapisu - zagraj, potem 💾 Zapisz grę (Ctrl+S).", sz: "📂c- c+S3 💾c." },
    { re: /^⬇️ Nothing to export yet \u2014 start a run first!$/, pl: "⬇️ Nie ma jeszcze czego eksportować - najpierw zacznij bieg!", sz: "⬇️c- c+S3" },
    { re: /^⬇️ Save exported as JSON \u2014 import it on any device!$/, pl: "⬇️ Zapis wyeksportowany jako JSON - zaimportuj go na dowolnym urządzeniu!", sz: "⬇️💾c! 📂c>" },
    { re: /^📋 Score copied \u2014 paste it anywhere!$/, pl: "📋 Wynik skopiowany - wklej go gdziekolwiek!", sz: "📋c." },
    { re: /^👻 No replay yet \u2014 play a run first, it records automatically!$/, pl: "👻 Brak powtórki - najpierw zagraj bieg, nagrywa się automatycznie!", sz: "👻c- c+S3" },
    { re: /^💾 Save failed: (.+)$/, pl: "💾 Zapis nieudany: $1", sz: "💾c-" },
    { re: /^⬆️ Import failed: (.+)$/, pl: "⬆️ Import nieudany: $1", sz: "⬆️c-" },
    { re: /^📤 Share failed: (.+)$/, pl: "📤 Udostępnianie nieudane: $1", sz: "📤c-" },
    { re: /^Sending failed \((.+)$/, pl: "Wysyłanie nieudane ($1", sz: "🐞c-" },
    { re: /^Rhythm score: ([\d,]+)$/, pl: "Wynik rytmu: $1", sz: "🎯RM c: $1" },
    { re: /^· accuracy (.+)$/, pl: "· celność $1", sz: "·🎯$1" },
    { re: /^([\d,]+)x combo$/, pl: "$1x combo", sz: "🔥$1x" },
    { re: /^🍎 ([\d,]+) \/ ([\d,]+|-) +⏱ ([\d,]+)s +🔥 ([\d,]+) combo$/, pl: "🍎 $1 / $2   ⏱ $3s   🔥 $4 combo", sz: "🍎$1/$2 ⏱$3s 🔥$4x" },
    { re: /^🍎 ([\d,]+) \/ ([\d,]+|-) +🔥 ([\d,]+) combo$/, pl: "🍎 $1 / $2   🔥 $3 combo", sz: "🍎$1/$2 🔥$3x" },
    { re: /^🍎 ([\d,]+) \/ ([\d,]+|-) +⏱ ([\d,]+)s$/, pl: "🍎 $1 / $2   ⏱ $3s", sz: "🍎$1/$2 ⏱$3s" },
    { re: /^🍎 ([\d,]+) \/ ([\d,]+|-)$/, pl: "🍎 $1 / $2", sz: "🍎$1/$2" },
    { re: /^▶ (.+) · ([\d,]+) objects$/, pl: "▶ $1 · obiektów: $2", sz: "▶RM $2" },
    { re: /^Mapped by (.+) · (.+) · ([\d,]+) objects$/, pl: "Mapował $1 · $2 · obiektów: $3", sz: "🎯RM $3" },
    { re: /^Imported locally: (.+)$/, pl: "Zaimportowano lokalnie: $1", sz: "📂RM c." },
    { re: /^Skin imported locally: (.+)$/, pl: "Skin zaimportowany lokalnie: $1", sz: "🎨c." },
    { re: /^Import failed: (.+)$/, pl: "Import nieudany: $1", sz: "📂c-" },
    { re: /^Paste an osu\.ppy\.sh beatmapset link or numeric ID first\.$/, pl: "Najpierw wklej link do beatmapsetu osu.ppy.sh albo numeryczne ID.", sz: "🔗RM c?" },
    { re: /^Opening the official osu\.ppy\.sh download\. If it asks you to log in, that is osu! itself, we never bypass it\. Then import the \.osz here\.$/, pl: "Otwieranie oficjalnego pobrania osu.ppy.sh. Jeśli poprosi o logowanie, to samo osu!, nigdy tego nie omijamy. Potem zaimportuj tu .osz.", sz: "↗RM 📂c>" },
  ];
  var LANGS = ["pl", "en", "sz"];
  var lang = "en";
  var toggleEl = null;
  var observer = null;
  var applying = false;
  var debounceTimer = null;
  var nodeState = typeof WeakMap !== "undefined" ? new WeakMap() : null;
  var attrState = typeof WeakMap !== "undefined" ? new WeakMap() : null;
  var SKIP_TAGS = { SCRIPT: 1, STYLE: 1, CANVAS: 1, TEXTAREA: 1, NOSCRIPT: 1 };

  function translate(text, toLang) {
    var target = toLang || lang;
    if (target === "en" || typeof text !== "string") return text;
    var trimmed = text.trim();
    if (!trimmed) return text;
    var lead = text.slice(0, text.length - text.trimStart().length);
    var trail = text.slice(text.trimEnd().length);
    var hit = DICT[trimmed];
    if (hit && hit[target]) return lead + hit[target] + trail;
    for (var i = 0; i < PATTERNS.length; i++) {
      var p = PATTERNS[i];
      if (p.re.test(trimmed)) {
        return lead + trimmed.replace(p.re, p[target]) + trail;
      }
    }
    return text;
  }

  function inToggle(node) {
    return !!(toggleEl && node && toggleEl.contains(node.nodeType === 1 ? node : node.parentNode));
  }
  function skipped(node) {
    var el = node.nodeType === 1 ? node : node.parentNode;
    while (el && el !== document.body) {
      if (SKIP_TAGS[el.tagName]) return true;
      if (el.isContentEditable) return true;
      el = el.parentNode;
    }
    return false;
  }

  function applyTextNode(node) {
    if (inToggle(node) || skipped(node)) return;
    var current = node.nodeValue;
    if (!current || !current.trim()) return;
    var st = nodeState.get(node);
    var original;
    if (st && current === st.applied) original = st.original;
    else original = current;
    var next = lang === "en" ? original : translate(original, lang);
    nodeState.set(node, { original: original, applied: next });
    if (next !== current) node.nodeValue = next;
  }

  function applyAttr(el, attr) {
    if (inToggle(el) || skipped(el)) return;
    var current = el.getAttribute(attr);
    if (!current || !current.trim()) return;
    var all = attrState.get(el) || {};
    var st = all[attr];
    var original = st && current === st.applied ? st.original : current;
    var next = lang === "en" ? original : translate(original, lang);
    all[attr] = { original: original, applied: next };
    attrState.set(el, all);
    if (next !== current) el.setAttribute(attr, next);
  }

  function apply() {
    if (typeof document === "undefined" || !document.body || applying) return;
    applying = true;
    if (observer) observer.disconnect();
    try {
      var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      var nodes = [];
      var n;
      while ((n = walker.nextNode())) nodes.push(n);
      nodes.forEach(applyTextNode);
      var els = document.body.querySelectorAll("[placeholder],[title],[aria-label]");
      els.forEach(function (el) {
        ["placeholder", "title", "aria-label"].forEach(function (attr) {
          if (el.hasAttribute(attr)) applyAttr(el, attr);
        });
      });
      if (document.title) {
        var t = document.title;
        var tst = apply._title;
        var torig = tst && t === tst.applied ? tst.original : t;
        var tnext = lang === "en" ? torig : translate(torig, lang);
        apply._title = { original: torig, applied: tnext };
        if (tnext !== t) document.title = tnext;
      }
    } finally {
      applying = false;
      if (observer && document.body) {
        observer.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ["placeholder", "title", "aria-label"] });
      }
    }
  }

  function scheduleApply() {
    if (applying) return;
    if (debounceTimer) clearTimeout(debounceTimer);
    debounceTimer = setTimeout(function () { debounceTimer = null; apply(); }, 120);
  }

  function syncButtons() {
    if (!toggleEl) return;
    toggleEl.querySelectorAll("button[data-lang]").forEach(function (btn) {
      var active = btn.getAttribute("data-lang") === lang;
      btn.setAttribute("aria-pressed", active ? "true" : "false");
      btn.style.background = active ? "#ffd23f" : "rgba(17,17,17,.82)";
      btn.style.color = active ? "#111" : "#eee";
      btn.style.fontWeight = active ? "800" : "600";
    });
  }

  function setLang(next) {
    if (LANGS.indexOf(next) < 0) return lang;
    lang = next;
    try { localStorage.setItem("paw-lang", lang); } catch (e) {}
    if (typeof document !== "undefined") document.documentElement.lang = lang;
    syncButtons();
    apply();
    return lang;
  }

  function initialLang() {
    try {
      var q = new URLSearchParams(location.search).get("lang");
      if (LANGS.indexOf(q) >= 0) return q;
    } catch (e) {}
    try {
      var saved = localStorage.getItem("paw-lang");
      if (LANGS.indexOf(saved) >= 0) return saved;
    } catch (e) {}
    return "en";
  }

  function injectToggle() {
    if (toggleEl || !document.body) return;
    toggleEl = document.createElement("div");
    toggleEl.id = "paw-lang-toggle";
    toggleEl.setAttribute("role", "group");
    toggleEl.setAttribute("aria-label", "PL EN SZ");
    toggleEl.style.cssText = "position:fixed;top:calc(8px + env(safe-area-inset-top));right:calc(8px + env(safe-area-inset-right));z-index:999999;display:flex;gap:4px;pointer-events:none;font-family:system-ui,sans-serif";
    LANGS.forEach(function (code) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = code.toUpperCase();
      btn.setAttribute("data-lang", code);
      btn.setAttribute("aria-pressed", "false");
      btn.style.cssText = "pointer-events:auto;min-width:38px;min-height:32px;padding:4px 8px;border:1px solid rgba(255,255,255,.55);border-radius:999px;background:rgba(17,17,17,.82);color:#eee;font-size:13px;line-height:1;cursor:pointer;box-shadow:0 2px 10px rgba(0,0,0,.35)";
      btn.addEventListener("click", function () { setLang(code); });
      toggleEl.appendChild(btn);
    });
    document.body.appendChild(toggleEl);
    syncButtons();
  }

  function init() {
    lang = initialLang();
    document.documentElement.lang = lang;
    injectToggle();
    if (typeof MutationObserver !== "undefined") {
      observer = new MutationObserver(scheduleApply);
    }
    apply();
  }

  var api = {
    dict: DICT,
    patterns: PATTERNS,
    translate: translate,
    setLang: setLang,
    apply: apply,
    get lang() { return lang; }
  };
  var root = typeof window !== "undefined" ? window : globalThis;
  root.PawI18n = api;
  if (typeof document !== "undefined") {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
    else init();
  }
})();
