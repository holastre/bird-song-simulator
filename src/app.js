import { BirdAudioEngine, SPECIES_PRESETS } from './audioEngine.js';
import { SPECIES_VISUALS } from './speciesVisuals.js';
import {
  SPECIES_EDUCATION,
  SPECTROGRAM_GUIDE,
  ANATOMY_EXPERIMENTS,
  ECOSYSTEM_SCENES
} from './speciesEducation.js';
import { BirdQuizGame } from './quiz.js';

const PART_METADATA = {
  syrinx: {
    name: 'Siringe (Órgano vocal dual)',
    desc: 'Dos membranas independientes (izquierda y derecha) que generan el tono fundamental y armónicos.',
    controls: [
      { key: 'dualVoice', label: 'Voz dual (2ª membrana)', min: 0, max: 1, step: 0.02, format: v => `${Math.round(v * 100)}%` },
      { key: 'harmonicRichness', label: 'Tensión / Armónicos', min: 0, max: 0.85, step: 0.02, format: v => `${Math.round(v * 100)}%` }
    ]
  },
  beak: {
    name: 'Pico (Radiación acústica)',
    desc: 'La apertura del pico filtra las frecuencias agudas y proyecta el brillo del canto.',
    controls: [
      { key: 'aperture', label: 'Apertura del pico', min: 0.1, max: 1, step: 0.02, format: v => `${Math.round(v * 100)}%` },
      { key: 'beakMod', label: 'Articulación dinámica', min: 0, max: 1, step: 0.02, format: v => `${Math.round(v * 100)}%` }
    ]
  },
  throat: {
    name: 'Garganta / Orofaringe',
    desc: 'Cavidad resonante que sigue al tono fundamental para lograr silbidos puros.',
    controls: [
      { key: 'filterTracking', label: 'Seguimiento de tono', min: 0, max: 1, step: 0.02, format: v => `${Math.round(v * 100)}%` },
      { key: 'openness', label: 'Amplitud de cavidad', min: 0.2, max: 1, step: 0.02, format: v => `${Math.round(v * 100)}%` }
    ]
  },
  trachea: {
    name: 'Tráquea (Tubo resonador)',
    desc: 'Longitud y resonancia del tubo traqueal que da cuerpo y timbre al canto.',
    controls: [
      { key: 'resonance', label: 'Resonancia traqueal', min: 0, max: 1, step: 0.02, format: v => `${Math.round(v * 100)}%` },
      { key: 'lengthFactor', label: 'Longitud efectiva', min: 0.6, max: 1.4, step: 0.02, format: v => `${v.toFixed(2)}x` }
    ]
  },
  airsacs: {
    name: 'Sacos Aéreos (Presión y Cadencia)',
    desc: 'Controlan la presión sub-siríngea, la intensidad de aire y la velocidad de las frases.',
    controls: [
      { key: 'pressure', label: 'Presión de aire', min: 0.3, max: 1.5, step: 0.05, format: v => `${Math.round(v * 100)}%` },
      { key: 'tempo', label: 'Cadencia / Velocidad', min: 0.5, max: 2.0, step: 0.05, format: v => `${v.toFixed(2)}x` }
    ]
  },
  head: {
    name: 'Cabeza y Postura (Vibrato)',
    desc: 'Modulación expresiva de frecuencia y rapidez del trémolo vocal.',
    controls: [
      { key: 'vibratoDepth', label: 'Profundidad de vibrato', min: 0, max: 1, step: 0.02, format: v => `${Math.round(v * 100)}%` },
      { key: 'vibratoRate', label: 'Frecuencia de vibrato', min: 4, max: 24, step: 0.5, format: v => `${v} Hz` }
    ]
  }
};

const engine = new BirdAudioEngine();
const selectedParts = new Set(['syrinx', 'beak']);

// DOM Elements
const playBtn = document.getElementById('playBtn');
const chirpBtn = document.getElementById('chirpBtn');
const speciesSelect = document.getElementById('speciesSelect');
const resetSpeciesBtn = document.getElementById('resetSpeciesBtn');
const ambienceBtn = document.getElementById('ambienceBtn');
const recordWavBtn = document.getElementById('recordWavBtn');
const selectAllBtn = document.getElementById('selectAllBtn');
const clearSelBtn = document.getElementById('clearSelBtn');

const masterPitchSlider = document.getElementById('masterPitchSlider');
const baseFreqSlider = document.getElementById('baseFreqSlider');
const reverbSlider = document.getElementById('reverbSlider');
const pitchReadout = document.getElementById('pitchReadout');

const selectedChips = document.getElementById('selectedChips');
const selectedCountBadge = document.getElementById('selectedCountBadge');
const partControlsList = document.getElementById('partControlsList');
const activePhraseLabel = document.getElementById('activePhraseLabel');

const specCanvas = document.getElementById('spectrogramCanvas');
const specCtx = specCanvas.getContext('2d');
const specScaleBtn = document.getElementById('specScaleBtn');
const slowMoBtn = document.getElementById('slowMoBtn');
const specAxis = document.getElementById('specAxis');
const waveCanvas = document.getElementById('waveformCanvas');
const waveCtx = waveCanvas.getContext('2d');

const speciesEduCard = document.getElementById('speciesEduCard');
const specGuideGrid = document.getElementById('specGuideGrid');
const experimentsGrid = document.getElementById('experimentsGrid');
const experimentFeedback = document.getElementById('experimentFeedback');
const resetExperimentBtn = document.getElementById('resetExperimentBtn');

const birdSvg = document.getElementById('birdSvg');
const quizModeBtn = document.getElementById('quizModeBtn');
const quizCard = document.getElementById('quizCard');
const quizScoreBadge = document.getElementById('quizScoreBadge');
const quizStreakBadge = document.getElementById('quizStreakBadge');
const quizBestBadge = document.getElementById('quizBestBadge');
const quizListenBtn = document.getElementById('quizListenBtn');
const quizHintBtn = document.getElementById('quizHintBtn');
const quizNextBtn = document.getElementById('quizNextBtn');
const quizExitBtn = document.getElementById('quizExitBtn');
const quizHintsBox = document.getElementById('quizHintsBox');
const quizOptions = document.getElementById('quizOptions');
const quizFeedback = document.getElementById('quizFeedback');

const ecosystemGrid = document.getElementById('ecosystemGrid');
const stopChorusBtn = document.getElementById('stopChorusBtn');
const urbanNoiseSlider = document.getElementById('urbanNoiseSlider');
const urbanNoiseReadout = document.getElementById('urbanNoiseReadout');
const ecosystemFeedback = document.getElementById('ecosystemFeedback');

const quiz = new BirdQuizGame();
const ALL_SPECIES_KEYS = Object.keys(SPECIES_PRESETS);

// SVG animated elements
const birdActorGroup = document.getElementById('birdActorGroup');
const birdTailGroup = document.getElementById('birdTailGroup');
const beakUpper = document.getElementById('beakUpper');
const beakLower = document.getElementById('beakLower');
const throatPulse = document.getElementById('throatPulse');
const airSacsGroup = document.getElementById('airSacsGroup');
const syrinxNode = document.getElementById('syrinxNode');
const soundWaves = document.getElementById('soundWaves');

// SVG species visual elements
const speciesSvgEls = {
  bodyStops: [
    document.getElementById('bodyStop0'),
    document.getElementById('bodyStop1'),
    document.getElementById('bodyStop2')
  ],
  bellyStops: [
    document.getElementById('bellyStop0'),
    document.getElementById('bellyStop1')
  ],
  wingStops: [
    document.getElementById('wingStop0'),
    document.getElementById('wingStop1')
  ],
  body: document.getElementById('birdBody'),
  belly: document.getElementById('birdBelly'),
  wing: document.getElementById('birdWing'),
  tail1: document.getElementById('birdTail1'),
  tail2: document.getElementById('birdTail2'),
  legs: document.getElementById('birdLegs'),
  beakUpperPath: document.getElementById('beakUpperPath'),
  beakLowerPath: document.getElementById('beakLowerPath'),
  tracheaTube: document.getElementById('tracheaTube'),
  eyeRing: document.getElementById('eyeRing'),
  eyeBrow: document.getElementById('eyeBrow'),
  eyeMask: document.getElementById('eyeMask'),
  earTufts: document.getElementById('earTufts'),
  throatBib: document.getElementById('throatBib'),
  wattleBeard: document.getElementById('wattleBeard'),
  eyeIris: document.getElementById('eyeIris'),
  wingBars: document.getElementById('wingBars'),
  tailTips: document.getElementById('tailTips'),
  tailTip1: document.getElementById('tailTip1'),
  tailTip2: document.getElementById('tailTip2'),
  headCap: document.getElementById('headCap'),
  neckCollar: document.getElementById('neckCollar'),
  badgeText: document.getElementById('speciesBadgeText')
};

const habitatSceneEls = {
  forest: document.getElementById('scene-forest'),
  water: document.getElementById('scene-water'),
  cave: document.getElementById('scene-cave'),
  flower: document.getElementById('scene-flower')
};

function applyHabitatScene(speciesKey) {
  const targetScene =
    quiz.active && !quiz.roundResolved
      ? 'forest'
      : SPECIES_VISUALS[speciesKey]?.scene || 'forest';

  Object.entries(habitatSceneEls).forEach(([name, el]) => {
    if (!el) return;
    el.setAttribute('opacity', name === targetScene ? '1' : '0');
  });
}

let DEFAULT_EYE_MASK_PATH = null;

function applySpeciesVisuals(speciesKey) {
  const v = SPECIES_VISUALS[speciesKey];
  if (!v) return;
  if (!DEFAULT_EYE_MASK_PATH) {
    DEFAULT_EYE_MASK_PATH = speciesSvgEls.eyeMask.getAttribute('d');
  }

  v.bodyGrad.forEach((c, i) => speciesSvgEls.bodyStops[i].setAttribute('stop-color', c));
  v.bellyGrad.forEach((c, i) => speciesSvgEls.bellyStops[i].setAttribute('stop-color', c));
  v.wingGrad.forEach((c, i) => speciesSvgEls.wingStops[i].setAttribute('stop-color', c));

  speciesSvgEls.body.setAttribute('d', v.bodyPath);
  speciesSvgEls.belly.setAttribute('d', v.bellyPath);
  speciesSvgEls.wing.setAttribute('d', v.wingPath);
  speciesSvgEls.tail1.setAttribute('d', v.tail1Path);
  speciesSvgEls.tail1.setAttribute('fill', v.tailColors[0]);
  speciesSvgEls.tail2.setAttribute('d', v.tail2Path);
  speciesSvgEls.tail2.setAttribute('fill', v.tailColors[1]);
  speciesSvgEls.legs.setAttribute('stroke', v.legsColor);

  speciesSvgEls.beakUpperPath.setAttribute('d', v.beak.upperPath);
  speciesSvgEls.beakUpperPath.setAttribute('fill', v.beak.upperFill);
  speciesSvgEls.beakUpperPath.setAttribute('stroke', v.beak.stroke);

  speciesSvgEls.beakLowerPath.setAttribute('d', v.beak.lowerPath);
  speciesSvgEls.beakLowerPath.setAttribute('fill', v.beak.lowerFill);
  speciesSvgEls.beakLowerPath.setAttribute('stroke', v.beak.stroke);

  speciesSvgEls.eyeRing.setAttribute('opacity', v.features.eyeRing ? '1' : '0');
  speciesSvgEls.eyeRing.setAttribute('stroke', v.features.eyeRingStroke || '#f59e0b');
  speciesSvgEls.eyeBrow.setAttribute('opacity', v.features.eyeBrow ? '0.96' : '0');
  speciesSvgEls.eyeBrow.setAttribute('stroke', v.features.eyeBrowStroke || '#e9d8c4');
  speciesSvgEls.eyeBrow.setAttribute('stroke-width', v.features.eyeBrowWidth || '3.2');
  speciesSvgEls.eyeMask.setAttribute('opacity', v.features.eyeMask ? '0.96' : '0');
  speciesSvgEls.eyeMask.setAttribute('fill', v.features.eyeMaskFill || '#171a1f');
  speciesSvgEls.eyeMask.setAttribute('d', v.features.eyeMaskPath || DEFAULT_EYE_MASK_PATH);
  speciesSvgEls.earTufts.setAttribute('opacity', v.features.earTufts ? '0.96' : '0');
  speciesSvgEls.eyeIris.setAttribute('fill', v.features.irisColor || '#11161b');
  speciesSvgEls.wingBars.setAttribute('opacity', v.features.wingBars ? '0.95' : '0');
  speciesSvgEls.wingBars.setAttribute('stroke', v.features.wingBarsStroke || '#f1f5f9');
  speciesSvgEls.tailTips.setAttribute('opacity', v.features.tailTips ? '0.95' : '0');
  speciesSvgEls.throatBib.setAttribute('opacity', v.features.throatBib ? '0.96' : '0');
  speciesSvgEls.throatBib.setAttribute('fill', v.features.throatBibFill || '#f8fafc');
  speciesSvgEls.wattleBeard.setAttribute('opacity', v.features.wattleBeard ? '0.96' : '0');
  speciesSvgEls.headCap.setAttribute('opacity', v.features.headCap ? '0.94' : '0');
  if (v.features.headCapFill) {
    speciesSvgEls.headCap.setAttribute('fill', v.features.headCapFill);
  }
  speciesSvgEls.neckCollar.setAttribute('opacity', v.features.neckCollar ? '0.95' : '0');
  if (v.tracheaPath) {
    speciesSvgEls.tracheaTube.setAttribute('d', v.tracheaPath);
  }
  speciesSvgEls.badgeText.textContent = v.label;
  applyHabitatScene(speciesKey);

  if (engine.ambienceEnabled) {
    engine.setAmbience(true, v.habitat || 'forest');
  }
  updateAmbienceBtnLabel(v.habitat || 'forest');
}

function updateAmbienceBtnLabel(habitat) {
  if (quiz.active && !quiz.roundResolved) {
    ambienceBtn.textContent = engine.ambienceEnabled ? '🎵 Ambiente: ON' : '🎵 Ambiente';
    return;
  }
  const icon = habitat === 'pond' ? '🌊 Laguna' : '🌿 Bosque';
  ambienceBtn.textContent = engine.ambienceEnabled ? `${icon}: ON` : icon;
}

function formatPhraseWithSpeed(label) {
  if (label === 'En espera') {
    return engine.playbackSpeed < 1 ? 'En espera (0.5×)' : 'En espera';
  }
  return engine.playbackSpeed < 1 ? `🐢 0.5× · ${label}` : label;
}

engine.onPhraseChange = (label) => {
  if (quiz.active && !quiz.roundResolved && label !== 'En espera') {
    activePhraseLabel.textContent = formatPhraseWithSpeed('Canto misterioso (escucha y observa)');
    return;
  }
  activePhraseLabel.textContent = formatPhraseWithSpeed(label);
};

function updatePitchUI() {
  if (quiz.active && !quiz.roundResolved) {
    pitchReadout.textContent = 'Modo Juego';
    return;
  }
  const effective = Math.round(engine.getEffectiveBaseFreq());
  const st = engine.params.pitchSemitones;
  const sign = st > 0 ? '+' : '';
  pitchReadout.textContent = `${effective} Hz (${sign}${st} st)`;
}

function syncMasterSlidersFromEngine() {
  masterPitchSlider.value = engine.params.pitchSemitones;
  baseFreqSlider.value = engine.params.baseFreq;
  updatePitchUI();
}

function renderSelectionUI() {
  // Update SVG classes
  document.querySelectorAll('.bird-part').forEach((el) => {
    const part = el.dataset.part;
    el.classList.toggle('selected', selectedParts.has(part));
  });

  // Update Chips
  selectedChips.innerHTML = '';
  if (selectedParts.size === 0) {
    selectedChips.innerHTML = '<span class="hint">Ninguna seleccionada</span>';
  } else {
    selectedParts.forEach((part) => {
      const chip = document.createElement('button');
      chip.className = 'chip';
      chip.textContent = `${PART_METADATA[part].name.split(' ')[0]} ✕`;
      chip.title = 'Clic para deseleccionar';
      chip.addEventListener('click', () => togglePart(part));
      selectedChips.appendChild(chip);
    });
  }

  selectedCountBadge.textContent = `${selectedParts.size} ${selectedParts.size === 1 ? 'activa' : 'activas'}`;

  // Render Parameter Sliders for Selected Parts
  partControlsList.innerHTML = '';
  if (selectedParts.size === 0) {
    partControlsList.innerHTML = '<div class="empty-parts">Selecciona una o más partes del ave en el diagrama para ajustar su comportamiento acústico.</div>';
    return;
  }

  selectedParts.forEach((partKey) => {
    const meta = PART_METADATA[partKey];
    const box = document.createElement('div');
    box.className = 'part-control-box';

    const title = document.createElement('div');
    title.className = 'part-control-title';
    title.innerHTML = `<span>${meta.name}</span>`;

    const desc = document.createElement('p');
    desc.className = 'part-control-desc';
    desc.textContent = meta.desc;

    box.appendChild(title);
    box.appendChild(desc);

    meta.controls.forEach((ctrl) => {
      const row = document.createElement('div');
      row.className = 'slider-line';

      const lbl = document.createElement('label');
      lbl.textContent = ctrl.label;

      const input = document.createElement('input');
      input.type = 'range';
      input.min = ctrl.min;
      input.max = ctrl.max;
      input.step = ctrl.step;
      input.value = engine.params[partKey][ctrl.key];

      const valSpan = document.createElement('span');
      valSpan.className = 'val';
      valSpan.textContent = ctrl.format(Number(input.value));

      input.addEventListener('input', () => {
        const num = Number(input.value);
        engine.params[partKey][ctrl.key] = num;
        valSpan.textContent = ctrl.format(num);
        engine.updateLiveParams();
      });

      row.appendChild(lbl);
      row.appendChild(input);
      row.appendChild(valSpan);
      box.appendChild(row);
    });

    partControlsList.appendChild(box);
  });
}

function togglePart(partKey) {
  if (selectedParts.has(partKey)) {
    selectedParts.delete(partKey);
  } else {
    selectedParts.add(partKey);
  }
  renderSelectionUI();
}

// SVG Part Click & Keyboard Handlers
document.querySelectorAll('.bird-part').forEach((el) => {
  el.addEventListener('click', () => togglePart(el.dataset.part));
  el.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      togglePart(el.dataset.part);
    }
  });
});

selectAllBtn.addEventListener('click', () => {
  Object.keys(PART_METADATA).forEach((k) => selectedParts.add(k));
  renderSelectionUI();
});

clearSelBtn.addEventListener('click', () => {
  selectedParts.clear();
  renderSelectionUI();
});

// Transport & Pitch Controls
playBtn.addEventListener('click', () => {
  if (engine.isPlaying) {
    engine.stopSinging();
    playBtn.classList.remove('playing');
    playBtn.innerHTML = '<span class="icon-play">▶</span> Cantar';
  } else {
    stopEcosystemUI();
    engine.startSinging();
    playBtn.classList.add('playing');
    playBtn.innerHTML = '■ Detener';
  }
});

chirpBtn.addEventListener('click', () => {
  engine.triggerSinglePhrase();
});

function selectSpecies(speciesKey) {
  if (!SPECIES_PRESETS[speciesKey]) return;
  speciesSelect.value = speciesKey;
  engine.stopAllNotes();
  clearPianoActiveClasses();
  engine.setSpecies(speciesKey);
  applySpeciesVisuals(speciesKey);
  renderSpeciesEducation(speciesKey);
  setDefaultOctaveForSpecies(speciesKey);
  syncMasterSlidersFromEngine();
  renderSelectionUI();
  resetExperimentsUI();
  ensureSpeciesVisibleInStrip(speciesKey);
  syncSpeciesStripUI(speciesKey, { scroll: true });
}

speciesSelect.addEventListener('change', (e) => {
  selectSpecies(e.target.value);
});

function restoreCurrentSpeciesPreset() {
  const speciesKey = speciesSelect.value;
  engine.setSpecies(speciesKey);
  setDefaultOctaveForSpecies(speciesKey);
  syncMasterSlidersFromEngine();
  renderSelectionUI();
  engine.updateLiveParams();
  resetExperimentsUI();
}

resetSpeciesBtn.addEventListener('click', restoreCurrentSpeciesPreset);
resetExperimentBtn.addEventListener('click', restoreCurrentSpeciesPreset);

ambienceBtn.addEventListener('click', () => {
  const next = !engine.ambienceEnabled;
  const habitat = SPECIES_VISUALS[speciesSelect.value]?.habitat || 'forest';
  engine.setAmbience(next, habitat);
  ambienceBtn.classList.toggle('active-toggle', next);
  updateAmbienceBtnLabel(habitat);
});

recordWavBtn.addEventListener('click', () => {
  if (!engine.isRecordingWav) {
    engine.startWavRecording();
    recordWavBtn.classList.add('recording');
    recordWavBtn.textContent = '■ Detener WAV';
  } else {
    const blob = engine.stopWavRecording();
    recordWavBtn.classList.remove('recording');
    recordWavBtn.textContent = '● Grabar WAV';
    if (blob) {
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `canto-${speciesSelect.value}.wav`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    }
  }
});

masterPitchSlider.addEventListener('input', (e) => {
  engine.params.pitchSemitones = Number(e.target.value);
  updatePitchUI();
  engine.updateLiveParams();
});

baseFreqSlider.addEventListener('input', (e) => {
  engine.params.baseFreq = Number(e.target.value);
  updatePitchUI();
});

reverbSlider.addEventListener('input', (e) => {
  engine.setReverb(Number(e.target.value));
});

// Spectrogram & Anatomical Animation Loop
let freqData = null;
let timeData = null;
let vocalTimeData = null;
let useLogSpectrogram = true;

function updateSpecAxisLabels() {
  const labels = useLogSpectrogram
    ? ['9 kHz', '3.5 kHz', '1.4 kHz', '550 Hz', '120 Hz']
    : ['9 kHz', '6.7 kHz', '4.5 kHz', '2.2 kHz', '0 Hz'];
  specAxis.innerHTML = labels.map((l) => `<span>${l}</span>`).join('');
  specScaleBtn.textContent = `Escala: ${useLogSpectrogram ? 'Log' : 'Lineal'}`;
}

specScaleBtn.addEventListener('click', () => {
  useLogSpectrogram = !useLogSpectrogram;
  updateSpecAxisLabels();
});

if (slowMoBtn) {
  slowMoBtn.addEventListener('click', () => {
    const nextSpeed = engine.playbackSpeed < 1 ? 1 : 0.5;
    engine.setPlaybackSpeed(nextSpeed);
    const isSlow = nextSpeed < 1;
    slowMoBtn.classList.toggle('active-slowmo', isSlow);
    slowMoBtn.setAttribute('aria-pressed', isSlow ? 'true' : 'false');
    slowMoBtn.textContent = isSlow ? '🐢 0.5×: ON' : '🐢 0.5×';

    if (
      !engine.isPlaying &&
      !engine.isChorusPlaying &&
      engine.activeNotes.size === 0 &&
      !(quiz.active && !quiz.roundResolved)
    ) {
      activePhraseLabel.textContent = formatPhraseWithSpeed('En espera');
    }
  });
}

function colorMap(val) {
  // Editorial Forest-Gold field scope palette
  if (val < 12) return 'rgb(8, 16, 12)';
  const t = val / 255;
  if (t < 0.42) {
    const k = t / 0.42;
    return `rgb(${Math.round(8 + k * 14)}, ${Math.round(28 + k * 135)}, ${Math.round(20 + k * 90)})`;
  } else if (t < 0.78) {
    const k = (t - 0.42) / 0.36;
    return `rgb(${Math.round(22 + k * 218)}, ${Math.round(163 + k * 42)}, ${Math.round(110 - k * 65)})`;
  }
  const k = (t - 0.78) / 0.22;
  return `rgb(${Math.round(240 + k * 15)}, ${Math.round(205 + k * 42)}, ${Math.round(45 + k * 175)})`;
}

function renderLoop() {
  requestAnimationFrame(renderLoop);

  let energy = 0;
  if (engine.vocalAnalyser) {
    if (!vocalTimeData) {
      vocalTimeData = new Uint8Array(engine.vocalAnalyser.fftSize);
    }
    engine.vocalAnalyser.getByteTimeDomainData(vocalTimeData);
    let vocalSumSq = 0;
    for (let i = 0; i < vocalTimeData.length; i++) {
      const v = (vocalTimeData[i] - 128) / 128;
      vocalSumSq += v * v;
    }
    energy = Math.min(1, Math.sqrt(vocalSumSq / vocalTimeData.length) * 4.2);
  }

  if (engine.analyser) {
    if (!freqData) {
      freqData = new Uint8Array(engine.analyser.frequencyBinCount);
      timeData = new Uint8Array(engine.analyser.fftSize);
    }

    engine.analyser.getByteFrequencyData(freqData);
    engine.analyser.getByteTimeDomainData(timeData);

    // 1. Shift Spectrogram 2px left and draw new column
    const w = specCanvas.width;
    const h = specCanvas.height;
    const img = specCtx.getImageData(2, 0, w - 2, h);
    specCtx.putImageData(img, 0, 0);

    const nyquist = engine.ctx.sampleRate / 2;
    const minHz = 80;
    const maxDisplayHz = 9000;

    for (let y = 0; y < h; y++) {
      const norm = 1 - y / h;
      const hz = useLogSpectrogram
        ? minHz * Math.pow(maxDisplayHz / minHz, norm)
        : norm * maxDisplayHz;
      const bin = Math.min(freqData.length - 1, Math.max(0, Math.floor((hz / nyquist) * freqData.length)));
      specCtx.fillStyle = colorMap(freqData[bin]);
      specCtx.fillRect(w - 2, y, 2, 1);
    }

    // 2. Draw Waveform
    const ww = waveCanvas.width;
    const wh = waveCanvas.height;
    waveCtx.fillStyle = '#08100c';
    waveCtx.fillRect(0, 0, ww, wh);
    waveCtx.lineWidth = 1.6;
    waveCtx.strokeStyle = '#34d399';
    waveCtx.beginPath();
    const slice = ww / timeData.length;
    for (let i = 0; i < timeData.length; i++) {
      const v = timeData[i] / 128.0;
      const y = (v * wh) / 2;
      if (i === 0) waveCtx.moveTo(0, y);
      else waveCtx.lineTo(i * slice, y);
    }
    waveCtx.stroke();
  }

  // 3. Animate SVG Bird Anatomy & subtle body/tail posture
  const beakAngle = energy * 14 * engine.params.beak.aperture;
  beakUpper.style.transform = `rotate(${beakAngle * 0.45}deg)`;
  beakLower.style.transform = `rotate(${-beakAngle}deg)`;

  const throatScale = 1 + energy * 0.22;
  throatPulse.style.transform = `scale(${throatScale})`;

  const sacScale = 1 + energy * 0.12 * engine.params.airsacs.pressure;
  airSacsGroup.style.transform = `scale(${sacScale})`;

  const syrinxScale = 1 + energy * 0.25;
  syrinxNode.style.transform = `scale(${syrinxScale})`;

  const bodyTilt = energy * 2.2;
  const bodyLift = -energy * 2.5;
  birdActorGroup.style.transform = `translateY(${bodyLift.toFixed(2)}px) rotate(${bodyTilt.toFixed(2)}deg)`;
  birdTailGroup.style.transform = `rotate(${(-energy * 4.5).toFixed(2)}deg)`;

  soundWaves.style.opacity = energy > 0.04 ? Math.min(1, energy * 1.8).toFixed(2) : '0';
}

// Musical Keyboard (Piano) with glissando, ES keyboard support, & melody recorder
const PIANO_LAYOUT = [
  { semi: 0, note: 'Do', kbd: ['a'], hint: 'A', black: false },
  { semi: 1, note: 'Do#', kbd: ['w'], hint: 'W', black: true, afterWhite: 1 },
  { semi: 2, note: 'Re', kbd: ['s'], hint: 'S', black: false },
  { semi: 3, note: 'Re#', kbd: ['e'], hint: 'E', black: true, afterWhite: 2 },
  { semi: 4, note: 'Mi', kbd: ['d'], hint: 'D', black: false },
  { semi: 5, note: 'Fa', kbd: ['f'], hint: 'F', black: false },
  { semi: 6, note: 'Fa#', kbd: ['t'], hint: 'T', black: true, afterWhite: 4 },
  { semi: 7, note: 'Sol', kbd: ['g'], hint: 'G', black: false },
  { semi: 8, note: 'Sol#', kbd: ['y'], hint: 'Y', black: true, afterWhite: 5 },
  { semi: 9, note: 'La', kbd: ['h'], hint: 'H', black: false },
  { semi: 10, note: 'La#', kbd: ['u'], hint: 'U', black: true, afterWhite: 6 },
  { semi: 11, note: 'Si', kbd: ['j'], hint: 'J', black: false },
  { semi: 12, note: 'Do', kbd: ['k'], hint: 'K', black: false, octShift: 1 },
  { semi: 13, note: 'Do#', kbd: ['o'], hint: 'O', black: true, afterWhite: 8, octShift: 1 },
  { semi: 14, note: 'Re', kbd: ['l'], hint: 'L', black: false, octShift: 1 },
  { semi: 15, note: 'Re#', kbd: ['p'], hint: 'P', black: true, afterWhite: 9, octShift: 1 },
  { semi: 16, note: 'Mi', kbd: [';', 'ñ'], hint: 'Ñ/;', black: false, octShift: 1 }
];

const SPECIES_DEFAULT_OCTAVE = {
  goose: 3,
  cuervo: 3,
  buho: 4,
  duck: 4,
  guacamaya: 5,
  cuco: 5,
  guacharo: 5,
  turpial: 6,
  blackbird: 6,
  thrush: 6,
  cristofue: 6,
  paraulata: 6,
  campanero: 6,
  gaviota: 6,
  nightingale: 6,
  cardenalito: 7,
  azulejo: 7,
  canary: 7,
  wren: 7,
  colibri: 8
};

let currentOctave = 6;
let isPointerGliding = false;
let activePointerSemi = null;

// Melody recorder state
let isRecordingMelody = false;
let melodyStartTs = 0;
let recordedMelody = [];
let melodyPlaybackTimers = [];
let isPlayingMelody = false;

const pianoKeysEl = document.getElementById('pianoKeys');
const octaveBadge = document.getElementById('octaveBadge');
const octaveDownBtn = document.getElementById('octaveDownBtn');
const octaveUpBtn = document.getElementById('octaveUpBtn');
const recMelodyBtn = document.getElementById('recMelodyBtn');
const playMelodyBtn = document.getElementById('playMelodyBtn');

const keyElementsByKbd = new Map();
const keyElementsBySemi = new Map();
const defBySemi = new Map();

function midiToFreq(midi) {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

function getNoteFreq(semiOffset) {
  // Base C of currentOctave (MIDI: C4 = 60 -> (octave + 1) * 12)
  const midi = (currentOctave + 1) * 12 + semiOffset;
  return midiToFreq(midi);
}

function updateOctaveUI() {
  octaveBadge.textContent = `Octava ${currentOctave}`;
}

function setDefaultOctaveForSpecies(speciesKey) {
  currentOctave = SPECIES_DEFAULT_OCTAVE[speciesKey] ?? 6;
  updateOctaveUI();
}

function clearPianoActiveClasses() {
  keyElementsBySemi.forEach((el) => el.classList.remove('active'));
}

function triggerPianoNote(def) {
  const el = keyElementsBySemi.get(def.semi);
  if (el) el.classList.add('active');
  const noteOctave = currentOctave + (def.octShift || 0);
  const freq = getNoteFreq(def.semi);
  engine.startNote(`piano-${def.semi}`, freq, `${def.note}${noteOctave}`);

  if (isRecordingMelody) {
    recordedMelody.push({ type: 'on', semi: def.semi, time: performance.now() - melodyStartTs });
  }
}

function releasePianoNote(def) {
  const el = keyElementsBySemi.get(def.semi);
  if (el) el.classList.remove('active');
  engine.stopNote(`piano-${def.semi}`);

  if (isRecordingMelody) {
    recordedMelody.push({ type: 'off', semi: def.semi, time: performance.now() - melodyStartTs });
  }
}

function buildPianoKeyboard() {
  pianoKeysEl.innerHTML = '';
  const totalWhites = PIANO_LAYOUT.filter((k) => !k.black).length;

  PIANO_LAYOUT.forEach((def) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `piano-key ${def.black ? 'black' : 'white'}`;
    btn.dataset.semi = def.semi;
    btn.setAttribute('aria-label', `${def.note} (${def.hint})`);

    if (def.black) {
      const leftPct = (def.afterWhite / totalWhites) * 100;
      btn.style.left = `${leftPct}%`;
    }

    btn.innerHTML = `<span class="note-name">${def.note}</span><span class="kbd-hint">${def.hint}</span>`;

    btn.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      isPointerGliding = true;
      activePointerSemi = def.semi;
      triggerPianoNote(def);
    });

    pianoKeysEl.appendChild(btn);
    def.kbd.forEach((k) => keyElementsByKbd.set(k, def));
    keyElementsBySemi.set(def.semi, btn);
    defBySemi.set(def.semi, def);
  });
}

// Unified pointermove glissando (works for both mouse drag and mobile touch slide)
window.addEventListener('pointermove', (e) => {
  if (!isPointerGliding) return;
  const hit = document.elementFromPoint(e.clientX, e.clientY)?.closest('.piano-key');
  if (!hit) return;
  const nextSemi = Number(hit.dataset.semi);
  if (Number.isNaN(nextSemi) || nextSemi === activePointerSemi) return;

  if (activePointerSemi !== null && defBySemi.has(activePointerSemi)) {
    releasePianoNote(defBySemi.get(activePointerSemi));
  }
  activePointerSemi = nextSemi;
  if (defBySemi.has(nextSemi)) {
    triggerPianoNote(defBySemi.get(nextSemi));
  }
});

const endPointerGlide = () => {
  if (!isPointerGliding) return;
  isPointerGliding = false;
  if (activePointerSemi !== null && defBySemi.has(activePointerSemi)) {
    releasePianoNote(defBySemi.get(activePointerSemi));
  }
  activePointerSemi = null;
};

window.addEventListener('pointerup', endPointerGlide);
window.addEventListener('pointercancel', endPointerGlide);

// Unlock Web Audio early on mobile browsers upon first user gesture
const unlockAudioOnce = () => {
  engine.ensureContext();
};
window.addEventListener('touchstart', unlockAudioOnce, { once: true, passive: true });
window.addEventListener('pointerdown', unlockAudioOnce, { once: true, passive: true });

function stopMelodyPlayback() {
  melodyPlaybackTimers.forEach((id) => clearTimeout(id));
  melodyPlaybackTimers = [];
  isPlayingMelody = false;
  playMelodyBtn.textContent = '▶ Reproducir';
  playMelodyBtn.classList.remove('active-toggle');
  engine.stopAllNotes();
  clearPianoActiveClasses();
}

recMelodyBtn.addEventListener('click', () => {
  if (!isRecordingMelody) {
    stopMelodyPlayback();
    recordedMelody = [];
    melodyStartTs = performance.now();
    isRecordingMelody = true;
    recMelodyBtn.classList.add('recording');
    recMelodyBtn.textContent = '■ Parar rec';
    playMelodyBtn.disabled = true;
  } else {
    isRecordingMelody = false;
    recMelodyBtn.classList.remove('recording');
    recMelodyBtn.textContent = '● Grabar melodía';
    playMelodyBtn.disabled = recordedMelody.length === 0;
  }
});

playMelodyBtn.addEventListener('click', () => {
  if (isPlayingMelody) {
    stopMelodyPlayback();
    return;
  }
  if (recordedMelody.length === 0) return;

  isPlayingMelody = true;
  playMelodyBtn.textContent = '■ Detener';
  playMelodyBtn.classList.add('active-toggle');

  let maxTime = 0;
  const speed = engine.playbackSpeed || 1;
  recordedMelody.forEach((evt) => {
    maxTime = Math.max(maxTime, evt.time);
    const id = setTimeout(() => {
      const def = defBySemi.get(evt.semi);
      if (!def) return;
      if (evt.type === 'on') triggerPianoNote(def);
      else releasePianoNote(def);
    }, evt.time / speed);
    melodyPlaybackTimers.push(id);
  });

  melodyPlaybackTimers.push(
    setTimeout(() => {
      stopMelodyPlayback();
    }, maxTime / speed + 150)
  );
});

octaveDownBtn.addEventListener('click', () => {
  currentOctave = Math.max(2, currentOctave - 1);
  updateOctaveUI();
});

octaveUpBtn.addEventListener('click', () => {
  currentOctave = Math.min(8, currentOctave + 1);
  updateOctaveUI();
});

window.addEventListener('keydown', (e) => {
  if (e.repeat || e.metaKey || e.ctrlKey || e.altKey) return;
  const tag = e.target?.tagName;
  if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return;

  const key = e.key.toLowerCase();
  if (key === 'z') {
    currentOctave = Math.max(2, currentOctave - 1);
    updateOctaveUI();
    return;
  }
  if (key === 'x') {
    currentOctave = Math.min(8, currentOctave + 1);
    updateOctaveUI();
    return;
  }

  const def = keyElementsByKbd.get(key);
  if (def) {
    e.preventDefault();
    triggerPianoNote(def);
  }
});

window.addEventListener('keyup', (e) => {
  const def = keyElementsByKbd.get(e.key.toLowerCase());
  if (def) {
    releasePianoNote(def);
  }
});

window.addEventListener('blur', () => {
  isPointerGliding = false;
  activePointerSemi = null;
  engine.stopAllNotes();
  clearPianoActiveClasses();
});

// Educational Panels: Species Bioacoustic Card, Spectrogram Guide & Guided Experiments
const experimentPhase = new Map();
const expButtonById = new Map();

function renderSpeciesEducation(speciesKey) {
  const edu = SPECIES_EDUCATION[speciesKey];
  if (!edu) {
    speciesEduCard.innerHTML = '';
    return;
  }
  const consClass = edu.conservationAlert ? 'edu-tag danger' : 'edu-tag muted';
  speciesEduCard.innerHTML = `
    <div class="edu-card-top">
      <h3>${edu.commonName}</h3>
      <span class="edu-sci">${edu.scientificName}</span>
    </div>
    <div class="edu-meta-tags">
      <span class="edu-tag">${edu.region}</span>
      <span class="edu-tag">${edu.freqRange}</span>
      <span class="edu-tag muted">${edu.habitatLabel}</span>
      <span class="${consClass}">${edu.conservation}</span>
    </div>
    <p class="edu-bio-text"><strong>Bioacústica:</strong> ${edu.bioacoustics} <em>(${edu.songRole}).</em></p>
    <p class="edu-funfact">💡 ${edu.funFact}</p>
  `;
}

function renderSpectrogramGuide() {
  specGuideGrid.innerHTML = SPECTROGRAM_GUIDE.map(
    (item) => `
      <div class="spec-guide-item">
        <div class="spec-swatch ${item.swatchClass}" aria-hidden="true"></div>
        <div class="spec-guide-text">
          <strong>${item.title}</strong>
          <span>${item.desc}</span>
        </div>
      </div>
    `
  ).join('');
}

function resetExperimentsUI() {
  experimentPhase.clear();
  ANATOMY_EXPERIMENTS.forEach((exp) => {
    const btn = expButtonById.get(exp.id);
    if (!btn) return;
    btn.classList.remove('active-exp');
    btn.querySelector('.exp-btn-phase').textContent = 'Probar A vs. B';
  });
  experimentFeedback.innerHTML =
    'Elige un experimento para comparar paso <strong>A vs. B</strong> directamente sobre la anatomía del ave activa.';
}

function runAnatomyExperiment(exp) {
  const prevPhase = experimentPhase.get(exp.id);
  const nextPhase = prevPhase === 'A' ? 'B' : 'A';
  experimentPhase.set(exp.id, nextPhase);

  const step = nextPhase === 'A' ? exp.phaseA : exp.phaseB;

  // Select the anatomical parts targeted by this experiment
  selectedParts.clear();
  exp.parts.forEach((p) => selectedParts.add(p));

  // Apply phase parameter overrides onto current engine params
  Object.entries(step.params).forEach(([partKey, values]) => {
    Object.assign(engine.params[partKey], values);
  });

  syncMasterSlidersFromEngine();
  renderSelectionUI();
  engine.updateLiveParams();

  // Update experiment button states
  expButtonById.forEach((btn, id) => {
    btn.classList.toggle('active-exp', id === exp.id);
  });
  const activeBtn = expButtonById.get(exp.id);
  if (activeBtn) {
    activeBtn.querySelector('.exp-btn-phase').textContent = step.label;
  }

  experimentFeedback.innerHTML = `<strong>${exp.title} — ${step.label}:</strong> ${step.explanation}`;

  // Trigger audio demonstration (raspy/non-passerine calls keep their natural call)
  const isWaterfowl = ['duck', 'goose', 'guacamaya', 'guacharo', 'cuervo', 'gaviota'].includes(
    engine.speciesKey
  );
  if (exp.motif && !isWaterfowl) {
    engine.triggerMotif(exp.motif);
  } else {
    engine.triggerSinglePhrase();
  }
}

function buildExperimentsLab() {
  experimentsGrid.innerHTML = '';
  expButtonById.clear();

  ANATOMY_EXPERIMENTS.forEach((exp) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'exp-btn';
    btn.dataset.expId = exp.id;
    btn.innerHTML = `
      <span class="exp-btn-title">${exp.title}</span>
      <span class="exp-btn-phase">Probar A vs. B</span>
    `;
    btn.addEventListener('click', () => runAnatomyExperiment(exp));
    experimentsGrid.appendChild(btn);
    expButtonById.set(exp.id, btn);
  });
}

// Guess the Bird Quiz Mode
function updateQuizStatsUI() {
  quizScoreBadge.textContent = `${quiz.score} pts`;
  quizStreakBadge.textContent = `Racha: ${quiz.streak}`;
  quizBestBadge.textContent = `Mejor: ${quiz.bestStreak}`;
}

function startNewQuizRound() {
  if (engine.isPlaying) {
    engine.stopSinging();
    playBtn.classList.remove('playing');
    playBtn.innerHTML = '<span class="icon-play">▶</span> Cantar';
  }
  engine.stopAllNotes();
  clearPianoActiveClasses();

  const round = quiz.startRound(ALL_SPECIES_KEYS);
  engine.setSpecies(round.targetKey);
  applySpeciesVisuals(round.targetKey);
  birdSvg.classList.add('quiz-hidden');

  speciesEduCard.hidden = true;
  quizCard.hidden = false;
  quizHintsBox.hidden = true;
  quizHintsBox.innerHTML = '';
  quizHintBtn.textContent = '💡 Pista (0/2)';
  quizHintBtn.disabled = false;
  quizNextBtn.hidden = true;

  quizFeedback.className = 'quiz-feedback';
  quizFeedback.textContent = 'Escucha el canto y observa el espectrograma para elegir el ave correcta.';

  quizOptions.innerHTML = '';
  round.options.forEach((key) => {
    const edu = SPECIES_EDUCATION[key];
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'quiz-opt';
    btn.dataset.species = key;
    btn.textContent = edu ? edu.commonName : SPECIES_PRESETS[key].name;
    btn.addEventListener('click', () => handleQuizAnswer(key));
    quizOptions.appendChild(btn);
  });

  updatePitchUI();
  updateQuizStatsUI();
  engine.triggerSinglePhrase();
}

function handleQuizAnswer(chosenKey) {
  const res = quiz.submitAnswer(chosenKey);
  if (!res) return;

  quizOptions.querySelectorAll('.quiz-opt').forEach((btn) => {
    btn.disabled = true;
    const key = btn.dataset.species;
    if (key === res.targetKey) {
      btn.classList.add('correct');
    } else if (key === chosenKey && !res.correct) {
      btn.classList.add('wrong');
    }
  });

  // Reveal the hidden bird & its educational card
  birdSvg.classList.remove('quiz-hidden');
  speciesSelect.value = res.targetKey;
  applyHabitatScene(res.targetKey);
  updateAmbienceBtnLabel(SPECIES_VISUALS[res.targetKey]?.habitat || 'forest');
  ensureSpeciesVisibleInStrip(res.targetKey);
  syncSpeciesStripUI(res.targetKey, { scroll: true });
  setDefaultOctaveForSpecies(res.targetKey);
  syncMasterSlidersFromEngine();
  renderSelectionUI();
  renderSpeciesEducation(res.targetKey);
  speciesEduCard.hidden = false;

  const targetName = SPECIES_EDUCATION[res.targetKey]?.commonName || SPECIES_PRESETS[res.targetKey]?.name;
  if (res.correct) {
    quizFeedback.className = 'quiz-feedback ok';
    quizFeedback.textContent = `¡Correcto! Es ${targetName} (+${res.pointsEarned} pts).`;
  } else {
    quizFeedback.className = 'quiz-feedback err';
    quizFeedback.textContent = `Casi: el canto correspondía a ${targetName}.`;
  }

  quizHintBtn.disabled = true;
  quizNextBtn.hidden = false;
  updateQuizStatsUI();
}

function enterQuizMode() {
  stopEcosystemUI();
  urbanNoiseSlider.value = 0;
  urbanNoiseReadout.textContent = '0%';
  engine.setUrbanNoise(0);

  quiz.active = true;
  quizModeBtn.classList.add('active-toggle');
  setActiveTabUI('quiz');
  speciesSelect.disabled = true;
  syncSpeciesStripDisabled(true);
  resetExperimentsUI();
  startNewQuizRound();
}

function exitQuizMode() {
  quiz.active = false;
  quiz.roundResolved = true;
  quizModeBtn.classList.remove('active-toggle');
  birdSvg.classList.remove('quiz-hidden');
  quizCard.hidden = true;
  speciesEduCard.hidden = false;
  speciesSelect.disabled = false;
  syncSpeciesStripDisabled(false);

  const currentKey = speciesSelect.value;
  engine.setSpecies(currentKey);
  applySpeciesVisuals(currentKey);
  renderSpeciesEducation(currentKey);
  setDefaultOctaveForSpecies(currentKey);
  syncMasterSlidersFromEngine();
  renderSelectionUI();
  syncSpeciesStripUI(currentKey, { scroll: false });
  setActiveTabUI('anatomy');
  if (!engine.isPlaying && engine.activeNotes.size === 0) {
    activePhraseLabel.textContent = formatPhraseWithSpeed('En espera');
  }
}

quizModeBtn.addEventListener('click', () => {
  if (quiz.active) exitQuizMode();
  else enterQuizMode();
});

quizListenBtn.addEventListener('click', () => {
  engine.triggerSinglePhrase();
});

quizHintBtn.addEventListener('click', () => {
  const hintText = quiz.revealNextHint(SPECIES_EDUCATION);
  if (!hintText) return;
  quizHintsBox.hidden = false;
  const line = document.createElement('div');
  line.textContent = hintText;
  quizHintsBox.appendChild(line);
  quizHintBtn.textContent = `💡 Pista (${quiz.hintsUsed}/2)`;
  if (quiz.hintsUsed >= 2) {
    quizHintBtn.disabled = true;
  }
});

quizNextBtn.addEventListener('click', () => {
  startNewQuizRound();
});

quizExitBtn.addEventListener('click', () => {
  exitQuizMode();
});

// Acoustic Niche Ecosystem Chorus & Urban Noise
const ecoBtnById = new Map();
const ecoChipsByKey = new Map();
const ecoChipTimers = new Map();

function stopEcosystemUI() {
  engine.stopChorus();
  stopChorusBtn.disabled = true;
  ecoBtnById.forEach((btn) => btn.classList.remove('active-eco'));
  ecoChipsByKey.forEach((chips) => chips.forEach((c) => c.classList.remove('singing-now')));
  if (!engine.isPlaying && engine.activeNotes.size === 0 && !quiz.active) {
    activePhraseLabel.textContent = formatPhraseWithSpeed('En espera');
  }
}

function startEcosystemScene(scene) {
  if (quiz.active) exitQuizMode();
  if (engine.isPlaying) {
    engine.stopSinging();
    playBtn.classList.remove('playing');
    playBtn.innerHTML = '<span class="icon-play">▶</span> Cantar';
  }
  engine.stopAllNotes();
  clearPianoActiveClasses();

  ecoBtnById.forEach((btn, id) => btn.classList.toggle('active-eco', id === scene.id));
  stopChorusBtn.disabled = false;
  ecosystemFeedback.innerHTML = `<strong>${scene.title}:</strong> ${scene.desc}`;

  engine.startChorus(scene.species);
}

engine.onChorusTrigger = (spKey, phraseLabel) => {
  const name = SPECIES_EDUCATION[spKey]?.commonName || SPECIES_PRESETS[spKey]?.name || spKey;
  activePhraseLabel.textContent = formatPhraseWithSpeed(`Coro · ${name}`);

  const chips = ecoChipsByKey.get(spKey) || [];
  chips.forEach((chip) => chip.classList.add('singing-now'));
  if (ecoChipTimers.has(spKey)) clearTimeout(ecoChipTimers.get(spKey));
  ecoChipTimers.set(
    spKey,
    setTimeout(() => {
      chips.forEach((chip) => chip.classList.remove('singing-now'));
    }, 900)
  );
};

function buildEcosystemPanel() {
  ecosystemGrid.innerHTML = '';
  ecoBtnById.clear();
  ecoChipsByKey.clear();

  ECOSYSTEM_SCENES.forEach((scene) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'eco-btn';
    btn.dataset.sceneId = scene.id;

    const title = document.createElement('span');
    title.className = 'eco-btn-title';
    title.textContent = scene.title;

    const chipsWrap = document.createElement('div');
    chipsWrap.className = 'eco-chips';

    scene.species.forEach((spKey) => {
      const chip = document.createElement('span');
      chip.className = 'eco-chip';
      chip.textContent = SPECIES_PRESETS[spKey]?.name || spKey;
      chipsWrap.appendChild(chip);
      if (!ecoChipsByKey.has(spKey)) ecoChipsByKey.set(spKey, []);
      ecoChipsByKey.get(spKey).push(chip);
    });

    btn.appendChild(title);
    btn.appendChild(chipsWrap);
    btn.addEventListener('click', () => startEcosystemScene(scene));

    ecosystemGrid.appendChild(btn);
    ecoBtnById.set(scene.id, btn);
  });
}

stopChorusBtn.addEventListener('click', () => {
  stopEcosystemUI();
  ecosystemFeedback.innerHTML =
    'Selecciona una escena para activar el coro simultáneo, o sube el ruido urbano para ver cómo el tráfico tapa las frecuencias graves.';
});

urbanNoiseSlider.addEventListener('input', (e) => {
  const val = Number(e.target.value);
  urbanNoiseReadout.textContent = `${Math.round(val * 100)}%`;
  engine.setUrbanNoise(val);
});

// Editorial Notebook UI: Tabs, Day/Night Theme Toggle & Visual Species Strip
const THEME_META = document.querySelector('meta[name="theme-color"]');
const themeToggleBtn = document.getElementById('themeToggleBtn');
const speciesStripEl = document.getElementById('speciesStrip');
const regionFilterBtns = document.querySelectorAll('#regionFilters .filter-pill');
const tabButtons = document.querySelectorAll('.notebook-tabs .tab-btn');
const tabPanels = document.querySelectorAll('[data-tab-panel]');
const speciesPillByKey = new Map();

const SPECIES_REGION_GROUPS = {
  ve: new Set(['turpial', 'cardenalito', 'cristofue', 'paraulata', 'azulejo', 'campanero', 'guacamaya', 'guacharo', 'thrush']),
  world: new Set(['nightingale', 'blackbird', 'canary', 'wren', 'cuco', 'cuervo']),
  water: new Set(['duck', 'goose', 'gaviota']),
  extreme: new Set(['buho', 'colibri'])
};

let activeRegionFilter = 'all';

function setActiveTabUI(tabName) {
  tabButtons.forEach((btn) => {
    const isMatch = btn.dataset.tab === tabName;
    btn.classList.toggle('active', isMatch);
    btn.setAttribute('aria-selected', isMatch ? 'true' : 'false');
  });
  tabPanels.forEach((panel) => {
    panel.hidden = panel.dataset.tabPanel !== tabName;
  });
}

tabButtons.forEach((btn) => {
  if (btn.id === 'quizModeBtn') return;
  btn.addEventListener('click', () => {
    if (quiz.active) {
      exitQuizMode();
    }
    setActiveTabUI(btn.dataset.tab);
  });
});

if (themeToggleBtn) {
  themeToggleBtn.addEventListener('click', () => {
    const isNight = document.documentElement.dataset.theme === 'night';
    if (isNight) {
      delete document.documentElement.dataset.theme;
      themeToggleBtn.textContent = '🌙 Modo Nocturno';
      if (THEME_META) THEME_META.setAttribute('content', '#f6f2e9');
    } else {
      document.documentElement.dataset.theme = 'night';
      themeToggleBtn.textContent = '☀️ Modo Día';
      if (THEME_META) THEME_META.setAttribute('content', '#111613');
    }
  });
}

function renderSpeciesStrip() {
  if (!speciesStripEl) return;
  speciesStripEl.innerHTML = '';
  speciesPillByKey.clear();

  ALL_SPECIES_KEYS.forEach((key) => {
    if (activeRegionFilter !== 'all' && !SPECIES_REGION_GROUPS[activeRegionFilter]?.has(key)) {
      return;
    }
    const preset = SPECIES_PRESETS[key];
    const vis = SPECIES_VISUALS[key];
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'species-pill';
    btn.dataset.species = key;
    btn.disabled = quiz.active;
    const c1 = vis?.bodyGrad?.[0] || '#94a3b8';
    const c2 = vis?.wingGrad?.[0] || '#475569';
    btn.innerHTML = `
      <span class="species-swatch" style="background: linear-gradient(135deg, ${c1} 50%, ${c2} 50%);"></span>
      <span>${preset?.name || key}</span>
      <span class="species-pill-hz">${preset?.baseFreq || ''} Hz</span>
    `;
    btn.addEventListener('click', () => selectSpecies(key));
    speciesStripEl.appendChild(btn);
    speciesPillByKey.set(key, btn);
  });

  syncSpeciesStripUI(speciesSelect.value, { scroll: false });
}

function ensureSpeciesVisibleInStrip(speciesKey) {
  if (
    activeRegionFilter !== 'all' &&
    !SPECIES_REGION_GROUPS[activeRegionFilter]?.has(speciesKey)
  ) {
    activeRegionFilter = 'all';
    regionFilterBtns.forEach((b) => {
      b.classList.toggle('active', b.dataset.region === 'all');
    });
    renderSpeciesStrip();
  }
}

function syncSpeciesStripUI(activeKey, { scroll = true } = {}) {
  speciesPillByKey.forEach((btn, key) => {
    btn.classList.toggle('active', key === activeKey);
  });
  if (scroll && speciesStripEl) {
    const activeBtn = speciesPillByKey.get(activeKey);
    if (activeBtn) {
      const targetLeft =
        activeBtn.offsetLeft - (speciesStripEl.clientWidth - activeBtn.clientWidth) / 2;
      speciesStripEl.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
    }
  }
}

function syncSpeciesStripDisabled(disabled) {
  speciesPillByKey.forEach((btn) => {
    btn.disabled = disabled;
  });
  regionFilterBtns.forEach((b) => {
    b.disabled = disabled;
  });
}

regionFilterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    activeRegionFilter = btn.dataset.region || 'all';
    regionFilterBtns.forEach((b) => b.classList.toggle('active', b === btn));
    renderSpeciesStrip();
  });
});

// Initialize UI
renderSpeciesStrip();
setActiveTabUI('anatomy');
engine.setSpecies(speciesSelect.value);
applySpeciesVisuals(speciesSelect.value);
renderSpeciesEducation(speciesSelect.value);
renderSpectrogramGuide();
buildExperimentsLab();
buildEcosystemPanel();
setDefaultOctaveForSpecies(speciesSelect.value);
updateSpecAxisLabels();
buildPianoKeyboard();
syncMasterSlidersFromEngine();
renderSelectionUI();
renderLoop();
