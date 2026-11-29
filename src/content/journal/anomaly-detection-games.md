---
title: What Are Anomaly Detection Games?
description: "Anomaly detection games replace combat with attention. How the loop works, why memory is the real mechanic, and what separates a fair anomaly game from a frustrating one."
date: 2026-11-19
game: anomaly-shift
---

An anomaly detection game asks you to do something almost no other genre asks: nothing happens, and you have to decide whether that is true.

You walk through a place you have seen before. You look at the objects in it. Then you answer one question, usually yes or no, sometimes with an explanation. If you are right, you move on to the next night. If you are wrong, you start again.

There is no combat, no chase, and often no monster. The threat is that you might have missed something.

## The loop

The structure is remarkably consistent across the genre:

1. **A baseline.** The first night, or the first few seconds of every night, is a normal version of the space. This is the reference image you will be comparing against.
2. **A pass.** You move through the rooms, checking objects, doors, lights, and anything else the developer expects you to notice.
3. **A judgement.** You return to a fixed point, usually a bed or an exit, and answer whether the space changed.
4. **A reset or a step forward.** A correct answer advances the night. A wrong one resets it, sometimes with a penalty.

That is the entire game. Everything else — the flashlight, the clock, the story fragments, the endings — is scaffolding around a single act of attention.

## Where the format comes from

The genre borrows from hidden-object games and spot-the-difference puzzles, and it exists on a spectrum with observation horror. Two well-known reference points are *I'm on Observation Duty* (2018), where you watch security cameras and report intrusions, and *The Exit 8* (2023), where you walk a subway corridor and turn back whenever something repeats.

Both remove the usual verbs. You do not fight, you do not hide, you do not run. You look, and you decide.

## Why it works

**Memory is the antagonist.** In a chase-based horror game, the enemy is on the screen. Here the enemy is your own certainty. You remember a door being closed. Was it? You are not sure. That uncertainty is the scare, and it is generated entirely by your own head.

**There is no reflex ceiling.** Some people are bad at aiming. Everyone is bad at remembering a room they walked through forty seconds ago. That makes the difficulty feel fair even when it is hard.

**The space becomes a character.** Because you stare at the same rooms for an entire run, small details acquire meaning. A picture frame, a chair, the colour of a lamp. The game does not need to animate the house to make it threatening; it just needs you to care about it.

**Failure is internal.** When a chase kills you, the game killed you. When an anomaly game catches you out, you missed it. That is a much more uncomfortable feeling, and it is why the loop stays in your head after you close the game.

## The design problems unique to this genre

Anomaly games are simple to describe and difficult to make fair. Four problems come up every time.

**Establishing a baseline honestly.** The first night has to be normal, but it also has to be interesting, or players will stop paying attention before the game starts. The usual solution is to make the baseline pass about learning the space rather than checking for changes.

**Telegraphing without giving it away.** Players need to know what kinds of things can change. If the rules are too vague, every answer feels like a coin flip. If they are too specific, the game becomes a checklist. A good game teaches categories — objects, doors, lights, figures — without listing them.

**Ruling out guessing.** A yes/no question has a fifty percent hit rate by chance. Designers counter this with multiple nights, escalating penalties, and sometimes a hidden system that carries mistakes forward between nights. The answer has to cost something.

**Fatigue.** You are asking a player to look at the same room fifteen or twenty times. Variation in where and how the anomaly appears is the only thing keeping the twentieth pass from feeling like a chore.

## Variations worth knowing

Some anomaly games ask for a single answer per night; others let you report multiple anomalies and grade you on accuracy. Some give you a limited resource — a flashlight battery, a number of camera switches, a time limit — which converts attention into a budget. Some wrap the loop in a story that explains why you are walking the same house every night, and some leave it unexplained.

There are also games that use the loop as a trap: the anomaly is not in the room, it is in the rules, and the last night reveals that the question you have been answering was the wrong one. Those are the ones people talk about afterwards.

## The question is the design

Everything in a good anomaly game is built to make one sentence land: *was there an anomaly?*

If the house is too dark, the question is unfair. If the changes are too obvious, the question is boring. If the answer is random, the question is meaningless. Most of the craft in this genre is spent calibrating that single moment of uncertainty, over and over, for fifteen nights.

## How Anomaly Shift handles it

[Anomaly Shift](/games/anomaly-shift/) is my own take on the format. You are the night watcher in a small house, and each night you compare the rooms against what you remember before answering the question in the dark.

It has fifteen anomaly types that can appear anywhere in the house, three endings that depend on what you chose to ignore, a hidden corruption system that follows you between nights, and three difficulties: ten, fifteen, or twenty nights. The flashlight has a battery that does not last forever, which turns looking into a resource you have to spend carefully.

It is also fully playable in English and Turkish, and it is still in development on itch.io.

## Is it horror?

The genre is usually filed under horror, but the honest description is closer to psychological observation. Nothing chases you. The dread comes from the possibility that the room is wrong and you are the only one who could have noticed.

If you want to get better at that specific kind of attention, there is a separate piece on [how to spot anomalies in horror games](/journal/how-to-spot-anomalies/) with a method you can use in any game of this type.
