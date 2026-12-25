<p align="center"><a href="https://backymacky.github.io/horse-4d/"><img src="docs/hero.svg" alt="Horse 4D: a jumping horse drawn in white lines on blue, with the words: a jump has more than one side" width="880"></a></p>

<h1 align="center">Horse 4D</h1>

<p align="center">
<img src="docs/headset.svg" alt="Headset: Oculus Go">
<img src="docs/stage.svg" alt="Stage: preview">
<img src="docs/app.svg" alt="App: shown, not shared">
<img src="docs/code.svg" alt="Site code: MIT">
</p>

<p align="center"><b>A jump lasts a second. Here it waits for you, life-size, from every side.</b></p>

<p align="center">
<a href="https://backymacky.github.io/horse-4d/"><b>Website</b></a> ·
<a href="#how-it-goes">How it goes</a> ·
<a href="#in-the-headset">In the headset</a> ·
<a href="#tested-and-not-tested">Tested</a> ·
<a href="#where-is-the-app">Where is the app?</a>
</p>

You put on the headset and a real horse is there, in the middle of its jump. Stop it in mid-air. Turn it. Walk up to it.
One press shows the film of the same jump beside it.

## How it goes

<p align="center"><img src="docs/flow.svg" alt="Three steps: you film it, we build it, you walk around it" width="880"></p>

## In the headset

| Do this | And this happens |
|---|---|
| Swipe left or right | Next horse |
| Swipe up or down, or press + and − | Closer or further away |
| Hold the trigger and move your hand | Turn the horse |
| Pull the trigger | Stop and play |
| Press "Real video" | The film of that jump beside it |

## What is real, and what is not

The jump is real, and so is the coat wherever we have a picture of it. What no camera saw is our best estimate, so a mark
there can be different. It never replaces a visit to the horse.

## Tested, and not tested

| What | Result, 25 December 2026 |
|---|---|
| Every button on a real Oculus Go, pressed by a computer | 33 of 33 checks |
| All 31 horses on a real Oculus Go | 94 of 94 checks, 60 pictures a second |
| Half an hour without a break | **Not tested yet** |
| Someone who has never seen it | **Not tested yet** |
| Other headsets | **Not made for them** |

## Where is the app?

Not here, and not under Releases either. It holds real horses that belong to real people, so we only show it on our own
headset. It is a research preview: nobody pays for it, and it is not used to sell horses.

## What is in this repository

| Folder | What it is |
|---|---|
| [`site/`](site) | The website: plain HTML, CSS and JavaScript you can read, no build step |
| [`docs/`](docs) | The pictures on this page |
| [LICENSE.md](LICENSE.md) | Site code: MIT. The pictures, the logo, the words and the name: all rights reserved |

The line horse draws itself in [`horse.js`](site/horse.js). It is traced from a photo of a real jump.

Something wrong on the site, or a question? [Open an issue](https://github.com/backyMacky/horse-4d/issues).

<sub>Oculus Go and Meta are names of Meta. This project is not connected to Meta.</sub>
