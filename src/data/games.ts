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

export type Shot = { src: ImageMetadata; alt: string };
export type Feature = { title: string; body: string };

export type Game = {
  slug: string;
  index: string;
  name: string;
  edition?: string;
  titleTag: string;
  genre: string;
  status: 'Released' | 'In development';
  platforms: string[];
  price: string;
  engine: string;
  itchUrl: string;
  featured?: boolean;
  tagline: string;
  summary: string;
  seoDescription: string;
  description: string[];
  cover: Shot;
  screenshots: Shot[];
  features: Feature[];
  controls: [string, string][];
  specs?: [string, string][];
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
];

export const gameBySlug = (slug: string) => GAMES.find((game) => game.slug === slug);

export const gamePath = (game: Pick<Game, 'slug'>) => `/games/${game.slug}/`;
