---
title: Go Heroes
slug: go-heroes
description: A tiny online turn-based battle game, built with a Unity (C#) client and a Go game server to explore concurrency and multiplayer architecture.
kind: experiment
category: Game · Turn-based PvP
status: completed
hasDetailPage: true
technologies:
  - Unity
  - C#
  - Go
  - TCP networking
repositories:
  - label: Client repository
    url: https://github.com/marcelobruzetti/go-heroes
  - label: Server repository
    url: https://github.com/marcelobruzetti/go-heroes-server
liveUrl: https://goheroes.stacktone.com
liveUrlLabel: Play in browser
gallery:
  - src: ../../assets/projects/go-heroes/01.png
    alt: "Go Heroes title screen with pixel-art heroes on both sides"
  - src: ../../assets/projects/go-heroes/02.png
    alt: "A knight attacks: the enemy loses 10 HP"
  - src: ../../assets/projects/go-heroes/03.png
    alt: "The player's defense blocks the enemy's attack"
  - src: ../../assets/projects/go-heroes/04.png
    alt: "The enemy heals 15 HP on its turn"
  - src: ../../assets/projects/go-heroes/05.png
    alt: "Victory screen with the option to play again"
startDate: 2026-11-01
order: 1
---

## The game

Go Heroes is a small online battle game for two players. Both heroes share a single arena and take turns. On each turn you choose one of three actions: **attack**, **defend** or **heal**. The first player to bring the other's HP to zero wins.

The rules are kept small on purpose. Most of the work went into the online side: two players, one shared match, and turns that stay in sync.

It runs in the browser (HTML5), so you can [play it here](https://goheroes.stacktone.com) or open its [itch.io page](https://stacktone.itch.io/go-heroes).

## Under the hood

The game is split into two parts:

- **Unity client, written in C#** ([repository](https://github.com/marcelobruzetti/go-heroes)). Handles rendering, input and animation. It sends the player's chosen action to the server and shows the results it gets back.
- **Go game server** ([repository](https://github.com/marcelobruzetti/go-heroes-server)). Owns the game state. It handles matchmaking, turn order and combat over TCP, so the client never decides the outcome of a turn.

Keeping the server in charge of the rules means both players always see the same match.

## Why I built it

I built Go Heroes to practice Go and to explore concurrency and multiplayer architecture end to end.

Released in November 2026 under [Stacktone](https://stacktone.com/games).
