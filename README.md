# Sephiria Solver

An unofficial, community-made inventory optimiser for [Sephiria](https://store.steampowered.com/app/2436940/Sephiria/), based on the original [SephiriaSolver by ForestSquirrel](https://github.com/ForestSquirrel/SephiriaSolver).

The tool helps players find effective arrangements of Tablets and Artifacts within their inventory, taking into account tablet effects, available space, item level requirements and player-defined priorities.

I created this fork because I really enjoy playing Sephiria and wanted to expand an already useful tool into something that the wider community could use. The main focus of this fork is extending the item-aware optimisation system and making it easier to manage an inventory throughout a run.

## Play Online

**[Launch SephiriaSolver](https://seb-cocks.github.io/SephiriaSolver/)**

No installation or downloads required. Simply open the
website in your browser and start building!

## Getting started

- [Open the original solver](https://forestsquirrel.github.io/SephiriaSolver/)
- [View this fork on GitHub](https://github.com/seb-cocks/SephiriaSolver)
- [Read the original Steam guide](https://steamcommunity.com/sharedfiles/filedetails/?id=3741701046)

For instructions on running this version locally, see [Running locally](#running-locally).

## Features

### Tablet and inventory optimisation

- Select the Tablets you currently own, including merged Tablets.
- Expand the inventory grid to match your in-game inventory, or use the smaller starter grid.
- Manually place and rotate Tablets and preview their areas of effect.
- Mark double-value slots and specific level targets.
- Use the original Legacy or Rulesets optimisation modes.
- Configure the search duration to balance speed against the quality of the solutions found.

### Item management and optimisation

- Browse an expanded catalogue of Artifacts, with item sprites, reference cards and tag-based filtering.
- Add the items you currently hold and include them directly in the solver's layout search.
- Configure target item levels and, where supported, item-specific positioning requirements and existing self-levels.
- Use **Enforce** for required level targets or **Try** to aim for the highest useful level.
- Enable individual item priorities and drag items into your preferred priority order. Higher-ranked enabled items receive more weight during optimisation; priority is a preference, not a guarantee.
- Prevent duplicate copies of items marked as **[Unique]**, while still allowing their reference cards to be viewed.

### Automatic build saving

Your current build is automatically stored in your browser, including the inventory layout, Tablet collection, held items, rules and solver settings. Refreshing the page restores the saved build so you can continue updating it throughout your run.

The save is local to your browser and is not synchronised across devices. Clearing site data may remove it.

## How to use

1. Set the inventory grid to match your current in-game inventory.
2. Add the Tablets you own and merge any that have been combined in-game.
3. Mark any double-value slots or specific slot targets.
4. Open the rules and items management window and add your held Artifacts.
5. Configure item level targets, existing self-levels and any relevant item-specific rules.
6. Enable and reorder priorities for the items most important to your build, then apply the changes.
7. Choose a search duration and press **Solve**.
8. Review the resulting layouts and recreate your preferred arrangement in-game.

You can update the build as you acquire new items and Tablets, then run the solver again.

## Running locally

The application uses HTML, CSS, JavaScript and JSON. No application build step is required.

Clone the repository:

```bash
git clone https://github.com/seb-cocks/SephiriaSolver.git
cd SephiriaSolver
```

Start a local HTTP server using Python:

```bash
py -m http.server 8000
```

On systems without the `py` launcher, use `python3 -m http.server 8000` instead.

Open [http://localhost:8000](http://localhost:8000) in your browser. A local HTTP server is required so the application can load its JSON data correctly.

For development checks, install the optional Node.js development dependencies and run:

```bash
npm ci
npm run check
```

## Project structure

| Path                       | Description                                            |
| -------------------------- | ------------------------------------------------------ |
| `index.html`               | Main application interface                             |
| `styles.css`, `theme.css`  | Application styling                                    |
| `js/`                      | Solver, item handling, interface and build persistence |
| `tablets.json`             | Tablet definitions and effects                         |
| `items.json`               | Base item definitions and existing solver rules        |
| `items/index.json`         | Index of grouped item data folders                     |
| `items/`                   | Grouped item definitions, sprites and reference cards  |
| `sprites/`, `itemSprites/` | Existing Tablet and item imagery                       |
| `Guides/`                  | Existing guide content                                 |

## Limitations and contributions

This is a hobby project and is still being developed. Some item data or interactions may be missing or inaccurate, particularly following game updates. The solver searches for good layouts within a chosen time budget and does not guarantee a globally optimal arrangement. Always verify the suggested layout against the game.

Feedback, corrections and contributions are welcome, especially for missing items, incorrect level requirements, Tablet effects and game mechanics. Please include the relevant item or Tablet name and, where possible, a screenshot or example when reporting an issue.

## Credits and disclaimer

**This is an unofficial, fan-made project.**

The original SephiriaSolver was created by [ForestSquirrel](https://github.com/ForestSquirrel). This repository is a fork of their work, and a substantial portion of the underlying solver, interface and functionality comes from the original project. Full credit goes to ForestSquirrel and the original contributors for providing the foundation that made this extension possible. Their work is acknowledged in the application's Credits section.

Sephiria is developed and published by **TEAM HORAY**. The game's artwork, sprites, item cards, names, descriptions and other game-related assets remain the property of their respective rights holders. I do not claim ownership of these assets or of the original solver's work.

This fork is an independent, non-commercial fan project and is not affiliated with, sponsored by or endorsed by TEAM HORAY. It was made simply by someone who loves playing Sephiria, enjoys working on software, and wanted to give something back to the community.

If any rights holder has concerns regarding the material included in this project, please get in touch so those concerns can be addressed.

Please support the developers by checking out [Sephiria on Steam](https://store.steampowered.com/app/2436940/Sephiria/) and the original author by visiting [ForestSquirrel's repository](https://github.com/ForestSquirrel/SephiriaSolver).

Happy adventuring!
