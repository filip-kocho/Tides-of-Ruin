<div align="center">

<a href="https://filip-kocho.github.io/Tides-of-Ruin/"><img src=".github/assets/banner.png" alt="Tides of Ruin: Island worker placement against the rising sea" width="100%"></a>

<a href="https://filip-kocho.github.io/Tides-of-Ruin/"><img src="https://img.shields.io/badge/Play-in%20your%20browser-3fb6a8?style=flat-square&labelColor=1a1030" alt="Play in your browser"></a> <img src="https://img.shields.io/badge/Players-2%E2%80%934-4b3b73?style=flat-square&labelColor=1a1030" alt="Players: 2–4"> <img src="https://img.shields.io/badge/Built%20with-JavaScript-4b3b73?style=flat-square&labelColor=1a1030" alt="Built with: JavaScript"> <img src="https://img.shields.io/badge/Status-in%20playtesting-4b3b73?style=flat-square&labelColor=1a1030" alt="Status: in playtesting">

**[Play now](https://filip-kocho.github.io/Tides-of-Ruin/)** · [How to play](#how-to-play) · [Run it yourself](#run-it-yourself) · [Development](#development)

</div>

## About

> *Build boldly. The sea is patient.*

The old island has woken up cranky. Every season the ocean climbs a little higher up the shore, and every season the mountain sheds another rockslide onto the villages below. The elders say the island is tired of being lived on.

Build structures on Forest, Ocean, Mountain and Shore. Every building becomes a new worker-placement space — when rivals use yours, you earn an ownership bonus. At the end of each round floods and rockslides reshape the island, destroy buildings and open new land. Upgrade, complete contracts and earn the most Renown.

| Players | 2–4 |
| --- | --- |
| **Type** | Worker placement, Changing board |
| **Ways to play** | Shared screen<br>Computer players<br>Same network, in the desktop app |
| **Built with** | JavaScript, HTML, CSS, Electron |

## Screenshots

| The island board with Forest, Mountain, Shore and Ocean | Set up the island |
| --- | --- |
| <img src=".github/assets/screenshot-2.jpg" alt="The island board with Forest, Mountain, Shore and Ocean"> | <img src=".github/assets/screenshot-1.jpg" alt="Set up the island"> |

## Features

- An island that changes every round as floods and rockslides strike
- Every building becomes a new action space, and its owner profits when rivals use it
- Two-sided building cards with upgrades
- Disasters you can predict and prepare for
- Contracts and legendary buildings that span all four terrains

## How to play

1. **Place workers** on the island and on buildings, including your rivals'.
2. **Build** on Forest, Ocean, Mountain and Shore, paying with Sigils.
3. **Upgrade** with Relics to gain Renown and stronger effects.
4. **Survive.** At the end of each round floods move in from the ocean and rockslides roll down the mountain.
5. **Win** with the most Renown from upgrades, surviving buildings and contracts.

Full rules: [Tides of Ruin Rulebook](https://filip-kocho.github.io/Tides-of-Ruin/docs/Tides-of-Ruin-Rulebook.html).

## Run it yourself

The quickest way is to **[play online](https://filip-kocho.github.io/Tides-of-Ruin/)**. To run your own copy:

Download or clone the repository and open `index.html` in a browser. There is nothing to install, and it works without an internet connection. For the desktop app, which adds same-network play, you need [Node.js](https://nodejs.org):

```sh
git clone https://github.com/filip-kocho/Tides-of-Ruin.git
cd Tides-of-Ruin
npm install
npm start
```

## Development

```sh
npm start                # run the desktop app
npm run build:win        # Windows installer and portable app
npm run build:mac        # macOS package, on a Mac
npm run rulebook:pdf     # rulebook as a PDF
```

[BUILDING.md](BUILDING.md) has the full build instructions.

### Project structure

| Path | What it holds |
| --- | --- |
| `index.html` | The game |
| `js/` | Cards and tiles |
| `desktop/` | Desktop app and same-network play |
| `assets/` | Artwork and audio |
| `docs/` | Rulebook and design notes |

### Documentation

- [Design overview: resources, buildings, terrain and disasters](docs/DESIGN.md)
- [Desktop builds and same-network play](BUILDING.md)

## Status

Playable and in active development. Card balance, disaster timing and contract rewards are still being tuned.

Found a bug or have an idea? [Open an issue](https://github.com/filip-kocho/Tides-of-Ruin/issues).

## Tekton Games

Part of **[Tekton Games](https://filip-kocho.github.io/tekton-games/)**, a collection of original strategy board games playable in the browser: [Chronotechnia](https://github.com/filip-kocho/chronotechnia) · [Quantum Flux](https://github.com/filip-kocho/Quantum-Flux) · [Rogue Miners](https://github.com/filip-kocho/Rogue-Miners) · [The Mirrors](https://github.com/filip-kocho/The-Mirrors) · [Tides of Ruin](https://github.com/filip-kocho/Tides-of-Ruin) · [Hesperia](https://github.com/filip-kocho/Hesperia) · [Sephturica](https://github.com/filip-kocho/Sephturica) · [Cardice](https://github.com/filip-kocho/cardice).

## Credits and license

Music: "Spooky Island" by Eric Matyas ([Soundimage.org](https://soundimage.org)), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). All sound credits: [assets/audio/ATTRIBUTION.txt](assets/audio/ATTRIBUTION.txt).

Game design, rules and artwork © Filip Kochoski. All rights reserved. You are welcome to play; please ask before reusing or redistributing any part of it.
