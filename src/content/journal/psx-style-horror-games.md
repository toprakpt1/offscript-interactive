---
title: What Makes a Good PSX-Style Horror Game?
description: "The PSX look is easy to copy and hard to use. What the original hardware forced on developers, why those limits produced dread, and where modern PSX-style games go wrong."
date: 2026-11-05
game: the-taco
---

Open the horror section of any storefront and you will find a hundred games that look like they were made in 1997. Most of them are not PSX-style games. They are modern games with a filter on top: detailed models, modern lighting, a shader that adds dithering and a 4:3 border, and a CRT overlay with scanlines.

The difference matters, because the look is the least interesting thing the original PlayStation did to horror.

## What the hardware actually forced

The first PlayStation rendered most games at around 320×240. A character standing three metres away was a few dozen pixels tall. A face was a smudge. Texture memory was roughly one megabyte, shared with the framebuffer, which is why walls were built from repeating 64×64 tiles and why every environment looked dirtier than it needed to be.

Three of its limitations turned out to be gifts:

- **Affine texture mapping.** The console had no perspective-correct texture mapping, so textures visibly wobble and swim as you move. It was a technical compromise. It also made every surface feel slightly unstable, like a stage set you are not supposed to touch.
- **Dithering.** With 15-bit colour, the hardware blended gradients with visible crosshatch patterns. Darkness became grainy rather than smooth, which is much closer to how a dark room actually looks.
- **Short draw distance and fog.** Rather than loading more of the world, games hid the edge of it behind fog and darkness. Whatever came out of that fog came out of nowhere.

None of these were design decisions. They were the walls of the room. The horror games that still hold up were built inside those walls instead of pretending the walls were not there.

## Why constraints read as dread

A low-resolution image is an incomplete image. Your eye keeps filling in the gaps, and it does not always fill them in the same way twice. That is the first mechanism: the game gives you less than you need to be certain, and your imagination handles the rest.

The second is instability. Wobbling textures and dithering noise mean the world never looks entirely solid. Compare that to a clean modern corridor: everything is exactly where the engine says it is. Nothing is ambiguous. Nothing feels like it is about to be different when you look away.

The third is silence. Limited audio hardware meant sparse soundscapes, long quiet stretches, and a single looping ambience. In a well-made game that silence is not empty; it is a place for the player to put their own assumptions.

## What separates a PSX-style game from a costume

Four things, roughly in order of importance.

**The space is designed to be read at low resolution.** Big shapes, strong silhouettes, clear paths, few competing details. If the geometry only reads when you are standing still in a bright room, it is not a PSX-style level, it is a modern level with a filter on it.

**Light is the main character.** In these games, light placement is level design. One bulb over a counter. A streetlight that does not reach the pavement. A flashlight that makes a cone of certainty and a lot of nothing. A good PSX-style game can be mapped from its light sources alone.

**The resolution serves the scare.** A face at 320×240 cannot be fully resolved, so the game should lean on that: silhouettes in doorways, something at the edge of the draw distance that is only obviously wrong when it moves. Pushing detail into the model is working against the format.

**The scope matches the fidelity.** Small spaces, dressed heavily. One building, one street, one shift. A PSX-style game with a large open map usually ends up looking like a large open map with bad textures.

## Where it goes wrong

The most common failure is treating the aesthetic as post-processing. You can add dithering to anything, but if the level is built for a modern camera with modern lighting, the result reads as a game wearing a costume. The tell is usually the interaction between light and geometry: soft, physically plausible shadows underneath a 240p texture.

The second failure is detail. Low resolution is a budget question, and a scene with forty objects in it is a scene where nothing is legible. Restraint is not a style choice here, it is the format.

The third is the interface. A perfectly crisp 4K UI floating over a 320p world breaks the illusion instantly. But making the UI unreadable for the sake of authenticity is worse. The trick is to keep the interface simple and typographic rather than pixelated: one typeface, one size, no decoration.

And the last one is nostalgia. "Remember this?" is not a scare. The format is a vocabulary, not a punchline. It can be used to say something new, and the games worth playing do exactly that.

## Readability is the part nobody talks about

It is easy to make a dark game. It is hard to make a dark game where the player always knows three things: where they are, what they can interact with, and what just changed.

That means contrast on the things that matter. Interactable objects should catch light slightly differently from scenery. Objectives should be stated in plain text instead of inferred from atmosphere. A flashlight should create a readable pool rather than a grey wash. And the darkness should be broken by landmarks, so a player can navigate without memorising a map.

If a player gets lost in a way that has nothing to do with the horror, the horror stops working. They are no longer afraid of the room, they are annoyed at it.

## How The Taco uses the format

*The Taco (Remastered)* is built on these rules. The whole game is one taco stand on one street, and the lighting does the storytelling: a warm counter against a black road, a street that loses a little more light with every customer you serve.

The figure across the street is a silhouette at the edge of what the renderer can resolve, which is exactly why he works. The notes you find are printed large and plainly, because reading is not the challenge. The chase in the last act is short and loud, and the contrast with the quiet first half is the point.

The hardware is emulated. The design is not.
