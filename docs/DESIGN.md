# Tides of Ruin: design overview

**Tides of Ruin** is a fantasy worker-placement board game set on a fragile circular island slowly consumed by floods and rockslides. Players build structures, gather resources, upgrade buildings, claim contracts, and try to preserve their legacy before the island collapses into ruin.

## Game Overview

In **Tides of Ruin**, players compete to earn the most **Renown** by constructing buildings across four major terrain types:

* **Forest** — source of Amber
* **Ocean** — source of Pearl
* **Mountain** — source of Crystal
* **Shore** — source of Shell

Buildings act as **worker-placement action spaces**. When players build a structure, it becomes a new action space on the board. Other players may use that building, but doing so rewards the owner with an ownership bonus.

The island is unstable. At the end of each round, disasters strike. Floods rise from the ocean, while rockslides fall from the mountain, changing the terrain, destroying buildings, and reshaping the available actions.

## Core Mechanics

* Worker placement
* Modular changing board
* Building construction
* Building upgrades
* Ownership bonuses
* Resource management
* Disaster prediction and survival
* Contract objectives
* Endgame Renown scoring

## Resources

The game uses several thematic resources:

| Resource    | Theme          | Main Use                           |
| ----------- | -------------- | ---------------------------------- |
| **Amber**   | Forest         | Growth, economy, construction      |
| **Pearl**   | Ocean          | Trade, contracts, flexibility      |
| **Crystal** | Mountain       | Relics, upgrades, disaster control |
| **Shell**   | Shore          | Protection, rebuilding, survival   |
| **Sigils**  | Currency       | Used to construct buildings        |
| **Relics**  | Ancient tools  | Used to upgrade buildings          |
| **Renown**  | Victory points | Determines the winner              |

## Buildings

Each building card has two sides:

1. **Basic Building**
2. **Upgraded Building**

Buildings include:

* action effect
* upgraded action effect
* ownership bonus
* upgraded ownership bonus
* build cost
* upgrade cost
* survival Renown value

When a building is upgraded, its owner immediately gains Renown. If the building survives until the end of the game, it scores additional Renown.

## Terrain Types

Buildings can belong to one or more terrain types:

* Forest
* Ocean
* Mountain
* Shore
* Forest/Ocean
* Mountain/Forest
* Shore/Ocean
* Mountain/Shore
* Three-terrain buildings
* Legendary four-terrain buildings

Rarer buildings usually offer stronger, more flexible, or more strategic effects.

## Disasters

Disasters are the heart of the game.

Each disaster has:

* a type: **Flood** or **Rockslide**
* a direction: **North**, **East**, **South**, or **West**

Floods move inward from the ocean.
Rockslides move outward from the mountain.

When a disaster hits a plot:

* the terrain changes
* buildings may be destroyed
* workers may be lost
* owners receive salvage
* new building opportunities appear

This creates a constantly evolving board where players must adapt their strategy.

## Victory

Players gain **Renown** from:

* upgrading buildings
* surviving buildings
* completed contracts
* accumulated Renown effects
* legendary buildings
* leftover resources and Relics

The player with the most Renown at the end of the game wins.

## Project Goal

This repository is a prototype space for developing and testing **Tides of Ruin**. It may include:

* rules drafts
* card data
* board layouts
* icon assets
* HTML/JavaScript prototype
* balancing tables
* printable components

## Current Status

The game is currently in prototype development.

Main design areas:

* building card balance
* disaster timing
* terrain transformation
* contract rewards
* upgrade costs
* action clarity
* visual card and board design

## Design Philosophy

**Tides of Ruin** is built around one central idea:

> The board is not static. The world changes, and players must build a legacy before everything is lost.

The game should feel strategic, dramatic, and thematic. Every building is useful, but no building is completely safe. Every disaster destroys something, but also creates new possibilities.

## Tagline

**Build your legacy on a doomed island. Survive the tides. Endure the ruin.**
