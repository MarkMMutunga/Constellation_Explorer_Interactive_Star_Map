# Constellation Explorer — Interactive Star Map

An interactive, browser-based star map for exploring 24 constellations and 20+ deep sky objects. Built with plain HTML, CSS, and JavaScript — no build step, no dependencies. Runs entirely client-side.

## Features

- **24 constellations** with star positions, magnitudes, temperatures, mythology, facts, and Wikipedia links
- **Deep sky objects** — nebulae, galaxies, clusters, planetary nebulae
- **Interactive canvas** — click to explore, scroll to zoom, drag to pan, touch support
- **Info panel** with tabs: Facts, Mythology, Stars, Stats
- **Search & autocomplete**, sort by name/season/star count/area, hemisphere filter
- **Favorites** (persisted in localStorage), compare mode, guided tour
- **Constellation of the day** and rotating "Did you know?" facts
- **Settings**: coordinate grid, star names, DSO toggle, season colors, star density, animation speed, twinkle intensity
- **Minimap**, screenshot export (PNG), keyboard shortcuts
- **Detail view** with animated constellation lines

## Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `/` | Focus search |
| `R` | Random constellation |
| `F` | Toggle favorites filter |
| `T` | Toggle guided tour |
| `+` / `-` | Zoom in / out |
| `0` | Reset view |
| `→` / `←` | Next / previous |
| `G` | Toggle grid |
| `D` | Detail view |
| `C` | Compare mode |
| `S` | Screenshot |
| `Esc` | Close panel / modal |
| `?` | Show shortcuts |

## Getting Started

Just open `index.html` in a modern browser. No build or server required.

```bash
# optional: serve locally
python -m http.server 8000
```

## Tech Stack

- Vanilla HTML / CSS / JavaScript
- Canvas 2D API for rendering
- localStorage for favorites and settings

## Author

Mark Mikile Mutunga — markmutunga03@gmail.com

## License

Copyright (c) 2026 Mark Mikile Mutunga. All rights reserved.

This project is not open source. No license is granted to copy, modify, distribute, or use this software without prior written permission from the author. See `LICENSE`.