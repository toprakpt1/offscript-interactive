import type { ImageMetadata } from 'astro';

import tacoCover from '../assets/games/the-taco/cover.png';
import tacoStreet from '../assets/games/the-taco/01-street.png';
import tacoStand from '../assets/games/the-taco/02-stand-lit.png';
import tacoCustomer from '../assets/games/the-taco/03-customer.png';
import tacoCounter from '../assets/games/the-taco/04-counter.png';

import anomalyCover from '../assets/games/anomaly-shift/cover.png';
import anomalyHouse from '../assets/games/anomaly-shift/01-house-exterior.png';
import anomalyTv from '../assets/games/anomaly-shift/02-bedroom-tv.png';
import anomalyLight from '../assets/games/anomaly-shift/03-bedroom-light.png';
import anomalyFigure from '../assets/games/anomaly-shift/04-bathroom-figure.png';
import anomalyLiving from '../assets/games/anomaly-shift/05-living-room.png';

import mbCover from '../assets/games/1mb/cover.png';
import mbTitle from '../assets/games/1mb/01-title.png';
import mbCorridor from '../assets/games/1mb/02-corridor.png';
import mbBsod from '../assets/games/1mb/03-bsod.png';
import mbCamera from '../assets/games/1mb/04-camera-prompt.png';

import psxMotelCover from '../assets/games/psx-horror-props-vol1-abandoned-motel/cover.png';
import psxMotelShot1 from '../assets/games/psx-horror-props-vol1-abandoned-motel/01-screenshot.png';
import psxMotelShot2 from '../assets/games/psx-horror-props-vol1-abandoned-motel/02-screenshot.png';
import psxMotelShot3 from '../assets/games/psx-horror-props-vol1-abandoned-motel/03-screenshot.png';
import psxMotelShot4 from '../assets/games/psx-horror-props-vol1-abandoned-motel/04-screenshot.png';
import psxMotelShot5 from '../assets/games/psx-horror-props-vol1-abandoned-motel/05-screenshot.png';
import psxMotelShot6 from '../assets/games/psx-horror-props-vol1-abandoned-motel/06-screenshot.png';

export type Shot = { src: ImageMetadata; alt: string };
export type Feature = { title: string; body: string };

export type Game = {
  slug: string;
  index: string;
  name: string;
  edition?: string;
  kind?: 'game' | 'asset';
  titleTag: string;
  genre: string;
  status: 'Released' | 'In development';
  platforms: string[];
  price: string;
  engine: string;
  itchUrl: string;
  featured?: boolean;
  demos?: { label: string; href: string }[];
  tagline: string;
  summary: string;
  seoDescription: string;
  description: string[];
  cover: Shot;
  screenshots: Shot[];
  features: Feature[];
  controls: [string, string][];
  controlsLabel?: string;
  specs?: [string, string][];
  specsLabel?: string;
  notice?: { title: string; body: string };
  faq: { q: string; a: string }[];
  journal: { title: string; href: string }[];
};

export const GAMES: Game[] = [
  {
    slug: 'the-taco',
    index: '01',
    name: 'The Taco',
    edition: 'Remastered',
    titleTag: 'The Taco (Remastered) — PSX Horror Game | Offscript Interactive',
    genre: 'PSX-style psychological horror',
    status: 'Released',
    platforms: ['Windows', 'Linux', 'Android'],
    price: 'Name your own price',
    engine: 'Godot',
    itchUrl: 'https://toprakpt1.itch.io/the-taco',
    featured: true,
    tagline: 'One night shift. One lonely taco stand on Pine Street. Something is not right.',
    summary:
      'A short first-person horror game about covering a friend’s night shift at a taco stand. Five customers, two hidden notes, and someone standing across the street where the lights do not reach.',
    seoDescription:
      'A short PSX-style psychological horror game about one night shift at a lonely taco stand. Something across the street is watching. Free on itch.io.',
    description: [
      'You agreed to cover your friend’s night shift at the lonely taco stand on Pine Street. Just a few hours. Just tacos. What could happen?',
      'At first it feels normal: tired locals ordering in the quiet. But every customer is a little stranger than the last. An old man warns you not to look too long into the dark. A police officer tells you someone has been seen standing where the lights do not reach. And the last customer smiles exactly like the kid who worked here before you. Marco.',
      'Marco vanished one night. Grill still on. Door wide open. No one knows what happened to him. After your first customer leaves, someone takes a spot across the street. He does not order. He does not move. He just stands there and watches the stand.',
      'Serve each customer what they ask for to keep the night moving, but pay attention to what was left behind: a crumpled note in the trash, a folded paper under the phone booth. Once the lights go out, your shift ends and the chase begins.',
    ],
    cover: {
      src: tacoCover,
      alt: 'The Taco (Remastered) main menu: an empty taco stand lit under a dark sky, with green stools along the counter.',
    },
    screenshots: [
      {
        src: tacoStreet,
        alt: 'A nearly black street with one pool of flashlight on the ground and the taco stand glowing far ahead.',
      },
      {
        src: tacoStand,
        alt: 'The taco stand seen from the side, the counter lit from inside and a red drinks fridge glowing at the edge of the frame.',
      },
      {
        src: tacoCustomer,
        alt: 'A young woman standing at the stand window beside a rotating döner spit, with bottles lined up on the counter.',
      },
      {
        src: tacoCounter,
        alt: 'An older customer in a dark sweater waiting at the counter under a warm lamp, with a “Press E to Talk” prompt on screen.',
      },
    ],
    features: [
      {
        title: 'The Watcher',
        body: 'A silent figure arrives after your first order and stays until the third customer leaves. He never speaks. He never moves.',
      },
      {
        title: 'Creeping dread',
        body: 'Five customers, five steps deeper into paranoia. The street loses a little light with every order you finish.',
      },
      {
        title: 'Environmental storytelling',
        body: 'Two hidden notes, in the trash can and the phone booth, piece together what happened to Marco.',
      },
      {
        title: 'The counter encounter',
        body: 'He meets you at the counter: a cinematic vault, a tight chase, and a quiet HUD cue just before he arrives.',
      },
      {
        title: 'A relentless chase',
        body: 'Reach the escape area before he catches you. Run. Do not look back.',
      },
      {
        title: 'Two cinematic endings',
        body: 'The killer gets right in your face, his model inches from the camera, before everything drops to black. One ending leaves a sequel hook.',
      },
      {
        title: 'Dialogue at your pace',
        body: 'Press E, or tap USE on mobile, to advance lines when you are ready.',
      },
      {
        title: 'Built for any screen',
        body: 'Graphics presets with an Auto mode that tunes itself from your measured frame rate, plus full touch controls.',
      },
    ],
    controls: [
      ['WASD', 'Move'],
      ['Shift', 'Sprint'],
      ['Mouse', 'Look around'],
      ['E', 'Interact, pick up, read notes, advance dialogue'],
      ['F', 'Flashlight, once the lights go out'],
      ['Hold E, then release', 'Throw or drop a held object'],
      ['Esc / E', 'Close a note'],
      ['Mobile', 'Left joystick to move, drag to look, USE to interact, hold USE to throw'],
    ],
    faq: [
      {
        q: 'Is The Taco free?',
        a: 'Yes. It is listed as name your own price on itch.io, so you can download it for nothing or leave a tip.',
      },
      {
        q: 'How long does one playthrough take?',
        a: 'itch.io lists the average session as a few minutes. The structure is a single night shift with five customers, two notes and one chase, so it is built to be finished in one sitting.',
      },
      {
        q: 'What does PSX-style mean?',
        a: 'It borrows the visual language of late-1990s console horror: low-resolution textures, thick fog, limited lighting and visible noise. Here that look sits over a small scene that was built by hand.',
      },
      {
        q: 'Which platforms can I play it on?',
        a: 'Windows, Linux and Android builds are all on the itch.io page. On mobile the controls switch to a joystick and drag-to-look.',
      },
      {
        q: 'Does my PC need to be powerful?',
        a: 'There is a graphics quality setting with an Auto mode that measures your frame rate and adjusts itself, so older machines can run it.',
      },
    ],
    journal: [
      {
        title: 'What makes a good PSX-style horror game?',
        href: '/journal/psx-style-horror-games/',
      },
    ],
  },

  {
    slug: 'anomaly-shift',
    index: '02',
    name: 'Anomaly Shift',
    titleTag: 'Anomaly Shift — Anomaly Detection Game | Offscript Interactive',
    genre: 'Anomaly detection horror',
    status: 'In development',
    platforms: ['Windows', 'Linux', 'Android'],
    price: 'Name your own price',
    engine: 'Godot',
    itchUrl: 'https://toprakpt1.itch.io/anomaly-shift',
    featured: true,
    tagline: 'Something changes in this house every night. Can you notice every anomaly?',
    summary:
      'An anomaly detection game. Walk the same rooms every night, compare them against what you remember, and answer one question before you go back to bed: was there an anomaly?',
    seoDescription:
      'An anomaly detection game: walk the same house every night, report what changed, and survive 15 anomaly types, three endings and three difficulties.',
    description: [
      'A small house. Fifteen nights. One rule: if anything is wrong, say so.',
      'You are the night watcher. Every night you walk the same rooms, check the same objects, and compare them against what you remember. A chair that moved. A door that was closed. A light that changed colour while you were not looking. If something is different, report it. If nothing is, go back to bed.',
      'Get it wrong and the night starts over. Answer enough nights correctly and the house runs out of ways to lie to you, or you run out of patience for it.',
      'There is no combat here and nothing chases you. The only thing being tested is whether you trust your own memory of a room.',
    ],
    cover: {
      src: anomalyCover,
      alt: 'Anomaly Shift main menu: a low-poly bedroom with a bed, desk lamp and closed door, the game’s wordmark on the left.',
    },
    screenshots: [
      {
        src: anomalyHouse,
        alt: 'A house at night seen from the front lawn, porch lights on and the upper window dark, with a day counter and clock in the corners.',
      },
      {
        src: anomalyTv,
        alt: 'A dark bedroom with a television showing “Day 1 of 10” under a large DAY 1 title.',
      },
      {
        src: anomalyLight,
        alt: 'The same bedroom lit by a single bare bulb, the television reading Day 8 of 10.',
      },
      {
        src: anomalyFigure,
        alt: 'A dark bathroom with a black human silhouette standing behind the sink, lit from the doorway.',
      },
      {
        src: anomalyLiving,
        alt: 'A living room at night with a pale sofa in the foreground and a long dark corridor leading to the kitchen.',
      },
    ],
    features: [
      {
        title: 'One question every night',
        body: 'WAS THERE AN ANOMALY? Answer yes or no and go back to bed. That is the whole loop, and the house does the rest.',
      },
      {
        title: 'Fifteen anomaly types',
        body: 'Objects move, rotate, disappear or grow. Doors that were closed are open. Lights change colour or stop working. Something stands where nothing should stand.',
      },
      {
        title: 'Three endings',
        body: 'Which one you reach depends on what you chose to ignore across the run.',
      },
      {
        title: 'A hidden corruption system',
        body: 'A mistake costs you the night, not the run. Something carries over between nights.',
      },
      {
        title: 'Three difficulties',
        body: 'Ten, fifteen or twenty nights. The longer run gives you more chances to be wrong.',
      },
      {
        title: 'Observation instead of action',
        body: 'No combat, no chases. The only skill is looking carefully and remembering the room correctly.',
      },
      {
        title: 'A flashlight with a battery',
        body: 'The light does not last forever, so you spend it where it matters.',
      },
      {
        title: 'English and Turkish',
        body: 'The full game is localised in both languages.',
      },
    ],
    controls: [
      ['WASD', 'Move'],
      ['Mouse', 'Look'],
      ['E', 'Interact, check an object'],
      ['F', 'Flashlight'],
      ['Esc', 'Pause'],
    ],
    faq: [
      {
        q: 'What is an anomaly detection game?',
        a: 'A game where nothing chases you. You walk through a familiar place, compare it against your memory, and report whether something changed. The tension comes from not being sure whether you missed something.',
      },
      {
        q: 'Is Anomaly Shift a horror game?',
        a: 'It is an anomaly detection game with a horror atmosphere. There is no combat and no chase sequence, but the house is dark, the flashlight is limited, and failing a night carries over.',
      },
      {
        q: 'How many nights do I have to survive?',
        a: 'That depends on the difficulty: 10, 15 or 20 nights.',
      },
      {
        q: 'Does it support Turkish?',
        a: 'Yes. The full game is playable in English and in Turkish.',
      },
      {
        q: 'Is it finished?',
        a: 'Not yet. itch.io lists it as in development: the core loop, all 15 anomalies, three endings and both languages are in place, and the release build is still being worked on.',
      },
    ],
    journal: [
      { title: 'What are anomaly detection games?', href: '/journal/anomaly-detection-games/' },
      { title: 'How to spot anomalies in horror games', href: '/journal/how-to-spot-anomalies/' },
    ],
  },

  {
    slug: '1mb',
    index: '03',
    name: '1MB',
    titleTag: '1MB — Procedural PSX Horror Game | Offscript Interactive',
    genre: 'Procedural PSX horror',
    status: 'In development',
    platforms: ['Windows', 'Linux'],
    price: 'Name your own price',
    engine: 'Custom engine',
    itchUrl: 'https://toprakpt1.itch.io/1mb',
    tagline:
      'A self-aware 1 MB virus. A dead underground facility. A flashlight that buys you exactly one breath.',
    summary:
      'A procedural first-person horror game that fits in one megabyte. Everything is generated in code at launch, and the thing down there hears your footsteps through the walls.',
    seoDescription:
      'A 1 MB procedural FPS horror game set in a dead underground facility. Everything is generated in code. Your flashlight buys you one breath.',
    description: [
      'You were sent down to seal the doors of Blackwater Facility, sub-level 3. No power. No radio. The elevator never came back.',
      'Three keys open the south gate, but only if you read the note first, and the gate stays red until you turn both valves. Something else came down with you. It hears your footsteps through the walls. Your flashlight stops it for a breath, and a little less each time.',
      'The maze, the keys and the scares are seeded fresh each run, while the scare sequence follows a scripted order instead of random jumps. There are no image, model or audio files in the download: geometry, textures, lighting and sound are all produced by code when the game starts.',
    ],
    cover: {
      src: mbCover,
      alt: 'The 1MB start screen: a fake virus terminal reporting three threats found, quarantine denied and a download stuck at 107 percent.',
    },
    screenshots: [
      {
        src: mbTitle,
        alt: 'The 1MB title screen ringed with bleeding eyes, asking “Are you still watching?”',
      },
      {
        src: mbCorridor,
        alt: 'A dark textured corridor lit by a weak flashlight, with a HUD showing keys, notes, lamp battery and bottles.',
      },
      {
        src: mbBsod,
        alt: 'A fake blue screen crash inside the game, with the stop code 1MB_EYES_FOUND.',
      },
      {
        src: mbCamera,
        alt: 'A fake camera permission dialog reading “1MB wants to use your camera” over a nearly black room.',
      },
    ],
    features: [
      {
        title: '100% procedural',
        body: 'No external assets. Geometry, textures, lighting and audio are generated in code when the game launches.',
      },
      {
        title: 'PSX-era dread',
        body: 'Crushed blacks, low-resolution textures, thick fog, and a flashlight that dies in your hands.',
      },
      {
        title: 'A virus that watches back',
        body: 'The horror steps outside the window: fake crash screens, a title bar that changes to your name, a camera permission popup, and a note left on your desktop.',
      },
      {
        title: 'Under one megabyte',
        body: 'No engine, no installer, no bloat. A tiny binary and a lot of bad intentions.',
      },
      {
        title: 'It learns the room',
        body: 'The maze, the keys and the scares are seeded fresh each run, while the scare sequence follows a scripted order instead of random jumps.',
      },
    ],
    controls: [
      ['WASD', 'Move'],
      ['Shift', 'Run. It is loud, and it hears you'],
      ['F', 'Swap battery, fix the failing light'],
      ['E (hold)', 'Take a key, read a note, turn a valve'],
      ['Q / right click', 'Throw a bottle to lure it away'],
      ['Esc', 'Pause'],
      ['R', 'Restart with a new maze'],
    ],
    specs: [
      ['OS', 'Windows (1mb.exe) or Linux (1mb)'],
      ['Graphics', 'OpenGL 3.3'],
      ['Download', 'About 1 MB'],
      ['Installation', 'Not required'],
    ],
    notice: {
      title: 'Content warning',
      body: 'Flashing lights, sudden loud sounds and jumpscares, mild blood, and optional system pranks that may create or delete a file on your desktop, shake the window, or open a report in your browser. All of it can be disabled in Settings, under SYSTEM PRANKS: OFF, or by launching with MB_SAFE=1. Nothing is installed, nothing auto-starts, and no network access is used.',
    },
    faq: [
      {
        q: 'How can a whole game fit in 1 MB?',
        a: 'There are no image, model or audio files. Every texture, mesh, light and sound is generated by code at launch, so the download is just the binary.',
      },
      {
        q: 'What are the system pranks?',
        a: 'Optional fake events that step outside the game window: a simulated crash screen, a title bar with your name, a camera permission popup and a note on your desktop. They can be switched off in Settings, under SYSTEM PRANKS: OFF, or by launching with MB_SAFE=1.',
      },
      {
        q: 'Is it safe to run?',
        a: 'It is a self-contained executable with no installer, no autostart and no network access. The pranks can write to your desktop only while they are left enabled.',
      },
      {
        q: 'Which platforms are supported?',
        a: 'Windows and Linux. No engine runtime or installer is required.',
      },
      {
        q: 'Is it finished?',
        a: 'itch.io lists it as in development. The full run from the elevator to the south gate is playable, and the build is still being updated.',
      },
    ],
    journal: [
      { title: 'What makes a good PSX-style horror game?', href: '/journal/psx-style-horror-games/' },
    ],
  },

  {
    slug: 'psx-horror-props-vol1-abandoned-motel',
    index: '04',
    name: 'PSX Horror Props Vol.1',
    edition: 'Abandoned Motel',
    kind: 'asset',
    titleTag: 'PSX Horror Props Vol.1 Abandoned Motel | Offscript Interactive',
    genre: 'PSX horror asset pack',
    status: 'Released',
    platforms: ['Godot 4', 'Unity URP', 'Unreal Engine'],
    price: '$1.49 or more',
    engine: 'Engine-agnostic',
    itchUrl: 'https://toprakpt1.itch.io/psx-horror-props-vol1-abandoned-motel',
    demos: [
      { label: 'Play the motel room demo', href: 'https://psx-horror-props-demo.netlify.app' },
      { label: 'Play the 60-prop showroom', href: 'https://psx-horror-props-demo.netlify.app/showroom/' },
    ],
    tagline: '60 grimy, game-ready low-poly props for your PS1-style horror game.',
    summary:
      'A PSX horror prop pack with 60 abandoned motel assets across six sets, 128×128 textures, GLB/FBX/Blend files, and Godot and Unity shaders. Built for PS1-style horror games, game jams, and analog horror scenes.',
    seoDescription:
      'A PS1-style horror asset pack with 60 low-poly abandoned motel props, 128×128 textures, GLB/FBX/Blend files, and Godot 4 and Unity URP shaders.',
    description: [
      'PSX Horror Props Vol.1 – Abandoned Motel is a compact set of 60 low-poly props built for PS1-style horror: abandoned motels, roadside gas stations, backrooms, analog horror shorts, and game jams.',
      'Every asset is finished for the PSX look — chunky silhouettes, flat shading, 128×128 textures with a 15-bit palette, and nearest-neighbour filtering. No 4K PBR clutter. Just drop them in and they fit the scene.',
      'The pack includes GLB, FBX, and .blend files, a Godot 4 PSX shader, a Unity URP PSX shader, and two playable demo scenes: a dressed motel room and a 60-prop showroom. All props use real-world scale, bottom-centre origins, and one material per asset so they are ready for fast prototyping and production use. A free CC0 sample with four props is also available on the itch.io page.',
    ],
    cover: {
      src: psxMotelCover,
      alt: 'PSX Horror Props Vol.1 cover: 60 game-ready low-poly PS1 horror props for Godot, Unity and Unreal, spread across a dark showroom floor.',
    },
    screenshots: [
      {
        src: psxMotelShot1,
        alt: 'Room and furniture props from the pack — armchair, wardrobe, dresser and floor lamp — arranged on a dark showroom floor.',
      },
      {
        src: psxMotelShot2,
        alt: 'Exterior motel props in the showroom: glass phone booth, green street lamp, luggage cart, suitcase, traffic cone and tyre stack.',
      },
      {
        src: psxMotelShot3,
        alt: 'Room furniture from the pack — chair, armchair, wardrobe, dresser, floor lamp and bathtub — arranged on a dark showroom floor.',
      },
      {
        src: psxMotelShot4,
        alt: 'Tools and pickups from the pack, including a crowbar and hammer, beside bathroom furniture in the showroom.',
      },
      {
        src: psxMotelShot5,
        alt: 'The full 60-prop set laid out in the showroom: vending machine, dumpster, phone booth and street lamp among every prop.',
      },
      {
        src: psxMotelShot6,
        alt: 'A wide view of all 60 PSX horror props spread across the showroom floor, seen from above at an angle.',
      },
    ],
    features: [
      {
        title: '60 props, six sets',
        body: 'Room & furniture (16), bathroom (6), tools & pickups (12), clutter & storage (9), exterior & motel (9), and motel core (8) — from CRT TV and payphone to bathtub, crowbar and neon arrow sign.',
      },
      {
        title: 'PSX-ready look',
        body: 'Chunky silhouettes, flat shading, 128×128 albedo textures, 15-bit colour, and nearest-neighbour filtering for an authentic PS1 feel.',
      },
      {
        title: 'Three file formats',
        body: 'Includes GLB with embedded textures, FBX with a texture folder, and .blend source files.',
      },
      {
        title: 'Godot 4 PSX shader',
        body: 'Vertex snapping, UV stepping, Bayer dithering, and 5-bit colour controls for Godot 4 projects.',
      },
      {
        title: 'Unity URP shader',
        body: 'A matching PSX/Unlit shader setup for Unity URP projects.',
      },
      {
        title: 'Two playable demo scenes',
        body: 'A dressed motel room demo and a 60-prop showroom where you can walk around every prop. Both also run as live web demos — no download needed.',
      },
      {
        title: 'Free CC0 sample',
        body: 'CRT TV, vending machine, flashlight and motel key are free to download from the itch.io page. Use them in anything, no payment and no attribution.',
      },
      {
        title: 'Game-ready setup',
        body: 'Real-world scale, bottom-centre origins, one material per asset, and no heavy PBR texture sets.',
      },
      {
        title: 'Commercial use allowed',
        body: 'Use in personal and commercial games, including paid games. No attribution required. Do not resell or redistribute the asset files. The four free-sample props are CC0.',
      },
    ],
    controls: [
      ['GLB', 'Texture-embedded format for fast import into modern engines'],
      ['FBX', 'Includes texture folder for Unity, Unreal, and DCC workflows'],
      ['.blend', 'Source files for Blender editing and customization'],
      ['Godot 4', 'Drop in the GLB, assign shaders/psx.gdshader, plug the matching _albedo_128.png into albedo_tex, and set Nearest filtering. Run demo/main.tscn for the motel room or demo/showroom.tscn for all 60 props'],
      ['Unity URP', 'Import the FBX with its .fbm folder, set texture filtering to Point, and create a material with the PSX/Unlit shader'],
      ['Unreal', 'Import FBX and set texture filtering to nearest'],
    ],
    controlsLabel: 'Formats & import',
    specs: [
      ['Props', '60 low-poly assets across six sets'],
      ['Triangles', '700–2600 per asset'],
      ['Texture', '128×128 albedo, nearest filter'],
      ['Colour', '15-bit (5 bits per channel)'],
      ['Scale', '1 unit = 1 metre'],
      ['License', 'Commercial use allowed, no resale/redistribution'],
      ['Free sample', '4 CC0 props: CRT TV, vending machine, flashlight, motel key'],
    ],
    specsLabel: 'Pack details',
    faq: [
      {
        q: 'What is included in PSX Horror Props Vol.1 – Abandoned Motel?',
        a: 'The pack includes 60 low-poly PSX-style props across six sets (room & furniture, bathroom, tools & pickups, clutter & storage, exterior & motel, and motel core), GLB/FBX/.blend files, 128×128 textures, a Godot 4 PSX shader, a Unity URP shader, and two playable demo scenes: a dressed motel room and a 60-prop showroom.',
      },
      {
        q: 'Can I try the props before buying?',
        a: 'Yes. Both demo scenes run in the browser as live web demos, and a free CC0 sample with four props — CRT TV, vending machine, flashlight and motel key — is available to download from the itch.io page.',
      },
      {
        q: 'Which engines are supported?',
        a: 'The assets are engine-agnostic and can be used in Godot, Unity, Unreal Engine, Blender, and other 3D tools. The pack includes shader setup guidance for Godot 4, Unity URP, and Unreal.',
      },
      {
        q: 'Can I use these PSX horror props in commercial games?',
        a: 'Yes. You can use the assets in personal and commercial games, including paid games. Attribution is not required. You cannot resell or redistribute the asset files as an asset pack. The four free-sample props are CC0.',
      },
      {
        q: 'Are the textures PBR?',
        a: 'No. The pack is designed for the PS1 look: 128×128 albedo textures, flat shading, nearest-neighbour filtering, and a 15-bit colour style. There are no normal, metallic, or roughness maps.',
      },
      {
        q: 'What kinds of projects is this pack good for?',
        a: 'It is a good fit for PSX-style horror games, abandoned motel scenes, backrooms projects, liminal spaces, analog horror shorts, prototypes, first-person walking sims, and game jams.',
      },
    ],
    journal: [
      { title: 'What makes a good PSX-style horror game?', href: '/journal/psx-style-horror-games/' },
    ],
  },
];

export const gameBySlug = (slug: string) => GAMES.find((game) => game.slug === slug);

export const gamePath = (game: Pick<Game, 'slug'>) => `/games/${game.slug}/`;
