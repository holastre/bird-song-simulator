# Bird Song Bioacoustic Simulator

[![Web Audio API](https://img.shields.io/badge/Audio-Web%20Audio%20API-2f5d46?style=flat-square)](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API)
[![Zero Dependencies](https://img.shields.io/badge/Dependencies-Zero%20(Vanilla%20ES%20Modules)-b4653a?style=flat-square)](#architecture)
[![PWA Ready](https://img.shields.io/badge/PWA-Installable-3b6e8c?style=flat-square)](#running-locally)
[![Species](https://img.shields.io/badge/Species-20%20Synthesized-5a7247?style=flat-square)](#species-catalog)

An interactive web-based bioacoustic bird song synthesizer and educational field notebook built with the **Web Audio API**, **dynamic anatomical SVG illustrations**, and a **real-time logarithmic/linear spectrogram**.

Explore how avian vocal anatomy—from the dual-membrane syrinx and air sacs to the trachea and beak—shapes the pitch, harmonics, formants, and timbre of 20 distinct bird species in real time, with zero external dependencies or pre-recorded audio samples.

> **Note:** The application interface is currently in Spanish (*Simulador Bioacústico de Canto Aviar*).

![Bird Song Bioacoustic Simulator — Naturalist Field Notebook View](assets/screenshots/field-notebook-main.png)

---

## Screenshots

| Night Mode · Nocturnal Cavern Habitat & Acoustic Niche | 0.5× Bioacoustic Slow-Motion & 17-Key Vocal Keyboard |
| :---: | :---: |
| ![Night Mode with Oilbird echolocation clicks and Acoustic Niche module](assets/screenshots/night-mode-acoustic-niche.png) | ![Emerald Hummingbird with 0.5x slow-motion spectrogram and Vocal Keyboard](assets/screenshots/vocal-keyboard-hummingbird.png) |
| *Oilbird (`Steatornis caripensis`) in the nocturnal cavern SVG scene with live broadband echolocation clicks and the Ecosystem Chorus / Urban Noise Masking panel.* | *Emerald Hummingbird (`Saucerottia tobaci`) in the flower-in-flight scene with `0.5×` slow-motion analysis (>6 kHz) and the interactive 17-key Vocal Keyboard.* |

---

## Key Features

### Naturalist Field Notebook Interface
- **Editorial Aesthetics & Night Mode:** Warm archival parchment theme inspired by natural history field plates, with a one-click **Night Mode** toggle for low-light viewing.
- **4 Dynamic SVG Habitat Scenes:** Automatically adapts the illustration backdrop to each species' biome (*forest canopy*, *lagoon & coast*, *nocturnal cavern*, and *flower in flight*).
- **Visual Species Ribbon:** Plumage-coded species selector with regional filters and automatic scroll-centering.
- **Mobile-First PWA:** Responsive layout with touch glissando support and installable Web App Manifest (`manifest.webmanifest`).

### Bioacoustic Synthesis Engine v2
- **100% Procedural Web Audio Synthesis:** Every call, trill, metallic bell strike, and echolocation click is synthesized live—no audio samples required.
- **Organic Vocal Tract Modeling:** Multi-point organic pitch envelopes (`arc`, `hook`, `drop`, `sCurve`), real-time FM and oropharyngeal filter tracking, soft syrinx membrane saturation, and dual vocal formants (`F1` + `F2`).
- **Spatial & Environmental Acoustics:** Forest impulse reverberation with foliage high-frequency absorption, dynamic range compression, and stereo positioning.
- **Interactive Multi-Organ Selection:** Click directly on the SVG anatomy—**Beak**, **Head (Vibrato)**, **Throat**, **Trachea**, **Dual Syrinx**, and **Air Sacs**—to inspect and modulate vocal parameters in real time.

### Analysis, Recording & Educational Modules
- **Real-Time Spectrogram & Oscilloscope:** Switch between **Logarithmic** and **Linear** frequency scales with an integrated visual guide for reading harmonics, formants, and broadband clicks.
- **0.5× Bioacoustic Slow-Motion:** Slows syllables, rapid trills, vibrato, Oilbird echolocation clicks, and ecosystem choruses to 50% speed to reveal fine spectral microstructures.
- **`.wav` Audio Export:** Record synthesized songs or custom melodies directly from the Web Audio graph and download them as `.wav` files.
- **Guided Bioacoustics Lab:** 4 one-click A/B experiments demonstrating the acoustic impact of the syrinx, beak opening, tracheal length, and air-sac pressure/vibrato.
- **Acoustic Niche (Ecosystem Chorus & Urban Noise):** Multi-species soundscapes singing simultaneously across partitioned frequency bands, paired with an **80–600 Hz urban traffic noise simulator** to visualize acoustic masking.
- **17-Key Vocal Keyboard & Melody Recorder:** Play any bird's vocal tract like an instrument using mouse, mobile touch glissando, or physical keyboard (`A–L / Ñ`, sharps `W E T Y U O P`, octave `Z / X`), with built-in melody recording and playback.
- **"Guess the Bird" Interactive Quiz:** Identify hidden species by ear and live spectrogram using progressive clues, scoring, and persistent streak tracking.

---

## Species Catalog

All 20 species include custom bioacoustic synthesis profiles, anatomical SVG plumage/beak geometry, and ornithological field notes:

| Region / Group | Species |
| :--- | :--- |
| **Venezuela & South America** | Venezuelan Troupial (*Icterus icterus*), Red Siskin (*Spinus cucullatus*), Great Kiskadee (*Pitangus sulphuratus*), Tropical Mockingbird (*Mimus gilvus*), Blue-gray Tanager (*Thraupis episcopus*), Bearded Bellbird (*Procnias averano* — metallic anvil call), Blue-and-yellow Macaw (*Ara ararauna*), Oilbird (*Steatornis caripensis* — audible echolocation clicks), Austral Thrush (*Turdus falcklandii*) |
| **World Classics & Songbirds** | Common Nightingale (*Luscinia megarhynchos*), Common Blackbird (*Turdus merula*), Domestic Canary (*Serinus canaria*), House Wren (*Troglodytes aedon*), Common Cuckoo (*Cuculus canorus*), Common Raven (*Corvus corax*) |
| **Waterfowl & Coastal** | Mallard (*Anas platyrhynchos*), Greylag Goose (*Anser anser*), European Herring Gull (*Larus argentatus*) |
| **Spectrum Extremes** | Great Horned Owl (*Bubo virginianus*, `~330 Hz`), Emerald Hummingbird (*Saucerottia tobaci*, `>6 kHz`) |

---

## Architecture

The project is built with vanilla HTML, CSS, and native ES Modules—no build step, bundler, or third-party runtime libraries required.

```text
bird-song-simulator/
├── index.html                 # Application layout, anatomical SVG scaffold & module tabs
├── styles.css                 # Naturalist Field Notebook theme, Night Mode & responsive styles
├── manifest.webmanifest       # Progressive Web App manifest
├── icon.svg                   # Vector app icon
├── src/
│   ├── app.js                 # UI controller, spectrogram/oscilloscope renderer & state management
│   ├── audioEngine.js         # Bioacoustic Synthesis Engine v2, chorus mixer & WAV recorder
│   ├── speciesVisuals.js      # Procedural SVG plumage, beak geometry & 4 habitat scenes
│   ├── speciesEducation.js    # Ornithological field notes & Guided Lab A/B experiments
│   └── quiz.js                # "Guess the Bird" game logic, hints & score persistence
└── assets/
    └── screenshots/           # Application screenshots for documentation
```

---

## Running Locally

Because the app uses native ES Modules (`<script type="module">`), serve the repository over a local HTTP server rather than opening `index.html` directly via `file://`.

```bash
# Clone the repository
git clone https://github.com/holastre/bird-song-simulator.git
cd bird-song-simulator

# Option 1: Python 3
python3 -m http.server 8765

# Option 2: Node.js (npx)
npx serve . -l 8765
```

Then open [http://localhost:8765/](http://localhost:8765/) in any modern desktop or mobile browser (Chrome, Firefox, Safari, or Edge).

---

## Keyboard Shortcuts (Vocal Keyboard)

| Keys | Action |
| :--- | :--- |
| `A S D F G H J K L Ñ` | Play natural notes (`C` to `E`) |
| `W E T Y U O P` | Play sharps / black keys |
| `Z` / `X` | Shift octave down / up |
