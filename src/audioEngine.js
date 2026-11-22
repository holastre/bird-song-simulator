/**
 * Bioacoustic Bird Song Synthesizer (Web Audio API)
 * Models a dual-source avian syrinx, air sacs (breath pressure & noise),
 * trachea resonance, oropharynx tracking filter, beak radiation filter,
 * and outdoor forest impulse-response reverb.
 */

export const SPECIES_PRESETS = {
  nightingale: {
    name: 'Ruiseñor común',
    baseFreq: 2550,
    pitchSemitones: 0,
    syrinx: { dualVoice: 0.45, harmonicRichness: 0.25 },
    airsacs: { pressure: 1.05, tempo: 1.05 },
    trachea: { resonance: 0.55, lengthFactor: 1.0 },
    throat: { filterTracking: 0.85, openness: 0.65 },
    beak: { aperture: 0.78, beakMod: 0.7 },
    head: { vibratoDepth: 0.35, vibratoRate: 12 },
    motifWeights: ['nightingaleCrescendo', 'whistle', 'duet', 'warble']
  },
  blackbird: {
    name: 'Mirlo común',
    baseFreq: 1850,
    pitchSemitones: -2,
    syrinx: { dualVoice: 0.22, harmonicRichness: 0.14 },
    airsacs: { pressure: 0.95, tempo: 0.78 },
    trachea: { resonance: 0.72, lengthFactor: 1.18 },
    throat: { filterTracking: 0.92, openness: 0.55 },
    beak: { aperture: 0.65, beakMod: 0.5 },
    head: { vibratoDepth: 0.25, vibratoRate: 7.5 },
    motifWeights: ['blackbirdFlute', 'whistle', 'blackbirdFlute', 'chirp']
  },
  canary: {
    name: 'Canario doméstico',
    baseFreq: 3450,
    pitchSemitones: 3,
    syrinx: { dualVoice: 0.55, harmonicRichness: 0.32 },
    airsacs: { pressure: 1.15, tempo: 1.45 },
    trachea: { resonance: 0.42, lengthFactor: 0.82 },
    throat: { filterTracking: 0.8, openness: 0.75 },
    beak: { aperture: 0.88, beakMod: 0.85 },
    head: { vibratoDepth: 0.55, vibratoRate: 18 },
    motifWeights: ['canaryTour', 'crescendoTrill', 'trill', 'duet']
  },
  thrush: {
    name: 'Zorzal patagónico',
    baseFreq: 2150,
    pitchSemitones: -1,
    syrinx: { dualVoice: 0.35, harmonicRichness: 0.28 },
    airsacs: { pressure: 1.0, tempo: 0.9 },
    trachea: { resonance: 0.64, lengthFactor: 1.1 },
    throat: { filterTracking: 0.82, openness: 0.62 },
    beak: { aperture: 0.72, beakMod: 0.6 },
    head: { vibratoDepth: 0.3, vibratoRate: 9 },
    motifWeights: ['thrushPhrase', 'warble', 'whistle', 'thrushPhrase']
  },
  wren: {
    name: 'Chochín / Ratona',
    baseFreq: 3900,
    pitchSemitones: 5,
    syrinx: { dualVoice: 0.4, harmonicRichness: 0.42 },
    airsacs: { pressure: 1.25, tempo: 1.65 },
    trachea: { resonance: 0.35, lengthFactor: 0.72 },
    throat: { filterTracking: 0.7, openness: 0.8 },
    beak: { aperture: 0.92, beakMod: 0.9 },
    head: { vibratoDepth: 0.45, vibratoRate: 20 },
    motifWeights: ['wrenCascade', 'trill', 'chirp', 'warble']
  },
  duck: {
    name: 'Ánade real (Pato)',
    baseFreq: 340,
    pitchSemitones: 0,
    syrinx: { dualVoice: 0.25, harmonicRichness: 0.72 },
    airsacs: { pressure: 1.2, tempo: 1.0 },
    trachea: { resonance: 0.82, lengthFactor: 1.28 },
    throat: { filterTracking: 0.65, openness: 0.5 },
    beak: { aperture: 0.75, beakMod: 0.8 },
    head: { vibratoDepth: 0.12, vibratoRate: 14 },
    motifWeights: ['quack', 'quack', 'quack']
  },
  goose: {
    name: 'Ganso común',
    baseFreq: 210,
    pitchSemitones: 0,
    syrinx: { dualVoice: 0.35, harmonicRichness: 0.78 },
    airsacs: { pressure: 1.35, tempo: 0.78 },
    trachea: { resonance: 0.9, lengthFactor: 1.4 },
    throat: { filterTracking: 0.6, openness: 0.45 },
    beak: { aperture: 0.8, beakMod: 0.65 },
    head: { vibratoDepth: 0.1, vibratoRate: 10 },
    motifWeights: ['honk', 'honk', 'quack']
  },
  cristofue: {
    name: 'Cristofué',
    baseFreq: 2150,
    pitchSemitones: 0,
    syrinx: { dualVoice: 0.38, harmonicRichness: 0.48 },
    airsacs: { pressure: 1.18, tempo: 1.05 },
    trachea: { resonance: 0.62, lengthFactor: 0.96 },
    throat: { filterTracking: 0.78, openness: 0.65 },
    beak: { aperture: 0.85, beakMod: 0.82 },
    head: { vibratoDepth: 0.32, vibratoRate: 16 },
    motifWeights: ['cristofueCall', 'cristofueCall', 'cristofueAlert', 'chirp']
  },
  paraulata: {
    name: 'Paraulata llanera',
    baseFreq: 2400,
    pitchSemitones: 0,
    syrinx: { dualVoice: 0.5, harmonicRichness: 0.34 },
    airsacs: { pressure: 1.1, tempo: 1.15 },
    trachea: { resonance: 0.55, lengthFactor: 0.95 },
    throat: { filterTracking: 0.84, openness: 0.7 },
    beak: { aperture: 0.82, beakMod: 0.78 },
    head: { vibratoDepth: 0.3, vibratoRate: 14 },
    motifWeights: ['mimidRepertoire', 'mimidRepertoire', 'mimidMimicry']
  },
  turpial: {
    name: 'Turpial venezolano',
    baseFreq: 1950,
    pitchSemitones: 0,
    syrinx: { dualVoice: 0.28, harmonicRichness: 0.2 },
    airsacs: { pressure: 1.12, tempo: 0.95 },
    trachea: { resonance: 0.72, lengthFactor: 1.08 },
    throat: { filterTracking: 0.9, openness: 0.65 },
    beak: { aperture: 0.8, beakMod: 0.7 },
    head: { vibratoDepth: 0.22, vibratoRate: 9 },
    motifWeights: ['turpialSong', 'turpialSong', 'whistle']
  },
  cardenalito: {
    name: 'Cardenalito',
    baseFreq: 3550,
    pitchSemitones: 2,
    syrinx: { dualVoice: 0.48, harmonicRichness: 0.3 },
    airsacs: { pressure: 1.12, tempo: 1.5 },
    trachea: { resonance: 0.44, lengthFactor: 0.8 },
    throat: { filterTracking: 0.82, openness: 0.76 },
    beak: { aperture: 0.86, beakMod: 0.84 },
    head: { vibratoDepth: 0.48, vibratoRate: 17 },
    motifWeights: ['cardenalitoTrill', 'cardenalitoTrill', 'warble', 'trill']
  },
  guacamaya: {
    name: 'Guacamaya azul-amarilla',
    baseFreq: 680,
    pitchSemitones: 0,
    syrinx: { dualVoice: 0.42, harmonicRichness: 0.82 },
    airsacs: { pressure: 1.4, tempo: 0.9 },
    trachea: { resonance: 0.86, lengthFactor: 1.15 },
    throat: { filterTracking: 0.55, openness: 0.72 },
    beak: { aperture: 0.92, beakMod: 0.85 },
    head: { vibratoDepth: 0.2, vibratoRate: 22 },
    motifWeights: ['macawSquawk', 'macawSquawk', 'macawCall']
  },
  buho: {
    name: 'Búho cornudo',
    baseFreq: 330,
    pitchSemitones: 0,
    syrinx: { dualVoice: 0.08, harmonicRichness: 0.08 },
    airsacs: { pressure: 1.05, tempo: 0.65 },
    trachea: { resonance: 0.85, lengthFactor: 1.38 },
    throat: { filterTracking: 0.95, openness: 0.85 },
    beak: { aperture: 0.5, beakMod: 0.3 },
    head: { vibratoDepth: 0.14, vibratoRate: 5.5 },
    motifWeights: ['owlHoot', 'owlHoot']
  },
  colibri: {
    name: 'Colibrí esmeralda',
    baseFreq: 6200,
    pitchSemitones: 0,
    syrinx: { dualVoice: 0.35, harmonicRichness: 0.25 },
    airsacs: { pressure: 0.95, tempo: 1.85 },
    trachea: { resonance: 0.3, lengthFactor: 0.62 },
    throat: { filterTracking: 0.85, openness: 0.7 },
    beak: { aperture: 0.9, beakMod: 0.75 },
    head: { vibratoDepth: 0.3, vibratoRate: 22 },
    motifWeights: ['hummingbirdChatter', 'hummingbirdChatter', 'chirp']
  },
  azulejo: {
    name: 'Azulejo de jardín',
    baseFreq: 5200,
    pitchSemitones: 0,
    syrinx: { dualVoice: 0.42, harmonicRichness: 0.24 },
    airsacs: { pressure: 1.05, tempo: 1.38 },
    trachea: { resonance: 0.36, lengthFactor: 0.74 },
    throat: { filterTracking: 0.76, openness: 0.78 },
    beak: { aperture: 0.88, beakMod: 0.86 },
    head: { vibratoDepth: 0.28, vibratoRate: 18 },
    motifWeights: ['azulejoChatter', 'azulejoChatter', 'chirp', 'warble']
  },
  campanero: {
    name: 'Pájaro campanero',
    baseFreq: 1720,
    pitchSemitones: 0,
    syrinx: { dualVoice: 0.68, harmonicRichness: 0.58 },
    airsacs: { pressure: 1.45, tempo: 0.92 },
    trachea: { resonance: 0.85, lengthFactor: 1.06 },
    throat: { filterTracking: 0.92, openness: 0.88 },
    beak: { aperture: 0.98, beakMod: 0.95 },
    head: { vibratoDepth: 0.08, vibratoRate: 8 },
    motifWeights: ['bellbirdClang', 'bellbirdClang', 'bellbirdClang']
  },
  guacharo: {
    name: 'Guácharo',
    baseFreq: 980,
    pitchSemitones: 0,
    syrinx: { dualVoice: 0.52, harmonicRichness: 0.82 },
    airsacs: { pressure: 1.25, tempo: 1.15 },
    trachea: { resonance: 0.62, lengthFactor: 1.12 },
    throat: { filterTracking: 0.55, openness: 0.72 },
    beak: { aperture: 0.9, beakMod: 0.85 },
    head: { vibratoDepth: 0.14, vibratoRate: 11 },
    motifWeights: ['guacharoClicks', 'guacharoClicks', 'guacharoSquawk']
  },
  cuco: {
    name: 'Cuco europeo',
    baseFreq: 690,
    pitchSemitones: 0,
    syrinx: { dualVoice: 0.1, harmonicRichness: 0.14 },
    airsacs: { pressure: 0.95, tempo: 0.92 },
    trachea: { resonance: 0.78, lengthFactor: 1.18 },
    throat: { filterTracking: 0.9, openness: 0.66 },
    beak: { aperture: 0.62, beakMod: 0.45 },
    head: { vibratoDepth: 0.15, vibratoRate: 6 },
    motifWeights: ['cuckooCall', 'cuckooCall', 'whistle']
  },
  cuervo: {
    name: 'Cuervo común',
    baseFreq: 175,
    pitchSemitones: 0,
    syrinx: { dualVoice: 0.42, harmonicRichness: 0.84 },
    airsacs: { pressure: 1.32, tempo: 0.78 },
    trachea: { resonance: 0.86, lengthFactor: 1.36 },
    throat: { filterTracking: 0.58, openness: 0.52 },
    beak: { aperture: 0.82, beakMod: 0.7 },
    head: { vibratoDepth: 0.12, vibratoRate: 9 },
    motifWeights: ['ravenCroak', 'ravenCroak', 'honk']
  },
  gaviota: {
    name: 'Gaviota argéntea',
    baseFreq: 1320,
    pitchSemitones: 0,
    syrinx: { dualVoice: 0.48, harmonicRichness: 0.68 },
    airsacs: { pressure: 1.28, tempo: 0.96 },
    trachea: { resonance: 0.76, lengthFactor: 1.15 },
    throat: { filterTracking: 0.72, openness: 0.78 },
    beak: { aperture: 0.9, beakMod: 0.82 },
    head: { vibratoDepth: 0.22, vibratoRate: 13 },
    motifWeights: ['seagullLaugh', 'seagullCry', 'seagullLaugh']
  }
};

export class BirdAudioEngine {
  constructor() {
    this.ctx = null;
    this.vocalAnalyser = null;
    this.analyser = null;
    this.masterGain = null;
    this.compressor = null;
    this.dryGain = null;
    this.wetGain = null;
    this.convolver = null;
    this.noiseBuffer = null;
    this.softClipCurve = null;
    this.currentPan = 0;
    this.playbackSpeed = 1;

    this.isPlaying = false;
    this.loopTimer = null;
    this.speciesKey = 'nightingale';
    this.activeNotes = new Map();

    // Ecosystem chorus & urban noise state
    this.isChorusPlaying = false;
    this.chorusTimers = [];
    this.onChorusTrigger = null;
    this.urbanNoiseLevel = 0;
    this.urbanNoiseGain = null;
    this.urbanNoiseSource = null;

    // Ambient soundscape state
    this.ambienceEnabled = false;
    this.ambienceHabitat = 'forest';
    this.ambienceGain = null;
    this.ambienceFilter = null;
    this.ambienceSource = null;
    this.ambienceLfo = null;

    // WAV recorder state
    this.isRecordingWav = false;
    this.recordedChunks = [];
    this.recorderNode = null;
    this.recorderSilentGain = null;

    // Deep copy of current parameters
    this.params = JSON.parse(JSON.stringify(SPECIES_PRESETS.nightingale));
    this.reverbMix = 0.35;

    // Telemetry for SVG animation
    this.telemetry = {
      amplitude: 0,
      beakOpen: 0,
      pitchHz: 2400,
      phraseLabel: 'En espera'
    };

    this.onPhraseChange = null;
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.78;

      this.compressor = this.ctx.createDynamicsCompressor();
      this.compressor.threshold.value = -14;
      this.compressor.knee.value = 18;
      this.compressor.ratio.value = 3.5;
      this.compressor.attack.value = 0.004;
      this.compressor.release.value = 0.12;

      this.vocalAnalyser = this.ctx.createAnalyser();
      this.vocalAnalyser.fftSize = 1024;
      this.vocalAnalyser.smoothingTimeConstant = 0.72;

      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 2048;
      this.analyser.smoothingTimeConstant = 0.72;

      this.dryGain = this.ctx.createGain();
      this.wetGain = this.ctx.createGain();
      this.convolver = this.ctx.createConvolver();
      this.convolver.buffer = this._createForestImpulse(1.6, 2.8);
      this.noiseBuffer = this._createNoiseBuffer(2.0);
      this.softClipCurve = this._createSoftClipCurve(256);

      this.dryGain.gain.value = 1 - this.reverbMix * 0.4;
      this.wetGain.gain.value = this.reverbMix * 0.55;

      this.masterGain.connect(this.compressor);
      this.compressor.connect(this.dryGain);
      this.compressor.connect(this.convolver);
      this.convolver.connect(this.wetGain);

      this.dryGain.connect(this.vocalAnalyser);
      this.wetGain.connect(this.vocalAnalyser);
      this.vocalAnalyser.connect(this.analyser);
      this.analyser.connect(this.ctx.destination);
    }

    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  _createSoftClipCurve(samples = 256) {
    const curve = new Float32Array(samples);
    for (let i = 0; i < samples; i++) {
      const x = (i * 2) / (samples - 1) - 1;
      curve[i] = Math.tanh(x * 1.5);
    }
    return curve;
  }

  _createForestImpulse(duration, decay) {
    const rate = this.ctx.sampleRate;
    const length = Math.floor(rate * duration);
    const impulse = this.ctx.createBuffer(2, length, rate);

    // Discrete asymmetrical early tree-trunk reflections (seconds)
    const earlyTaps = [
      [0.015, 0.022],
      [0.031, 0.044],
      [0.057, 0.072],
      [0.084, 0.095]
    ];

    for (let ch = 0; ch < 2; ch++) {
      const data = impulse.getChannelData(ch);
      let lp = 0;
      for (let i = 0; i < length; i++) {
        const t = i / length;
        const env = Math.pow(1 - t, decay) * (i < rate * 0.03 ? 0.35 : 1.0);
        const white = Math.random() * 2 - 1;
        // Progressive lowpass absorption by foliage as tail decays
        const alpha = Math.max(0.08, 0.72 * (1 - t * 0.88));
        lp += alpha * (white - lp);
        data[i] = lp * env;
      }
      earlyTaps.forEach((pair, idx) => {
        const tapSample = Math.floor(pair[ch] * rate);
        if (tapSample < length) {
          data[tapSample] += (idx % 2 === 0 ? 1 : -1) * (0.28 / (idx + 1));
        }
      });
    }
    return impulse;
  }

  _createNoiseBuffer(duration) {
    const rate = this.ctx.sampleRate;
    const length = Math.floor(rate * duration);
    const buffer = this.ctx.createBuffer(1, length, rate);
    const data = buffer.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99765 * b0 + white * 0.0990460;
      b1 = 0.96300 * b1 + white * 0.2965164;
      b2 = 0.57000 * b2 + white * 1.0526913;
      data[i] = (b0 + b1 + b2 + white * 0.1848) * 0.12;
    }
    return buffer;
  }

  setSpecies(key) {
    if (!SPECIES_PRESETS[key]) return;
    this.speciesKey = key;
    this.params = JSON.parse(JSON.stringify(SPECIES_PRESETS[key]));
  }

  setReverb(val) {
    this.reverbMix = val;
    if (this.ctx) {
      this.dryGain.gain.setTargetAtTime(1 - val * 0.4, this.ctx.currentTime, 0.05);
      this.wetGain.gain.setTargetAtTime(val * 0.55, this.ctx.currentTime, 0.05);
    }
  }

  setPlaybackSpeed(speed) {
    this.playbackSpeed = Math.max(0.25, Math.min(1, Number(speed) || 1));
  }

  getEffectiveBaseFreq() {
    const semitoneRatio = Math.pow(2, this.params.pitchSemitones / 12);
    return Math.max(120, Math.min(8500, this.params.baseFreq * semitoneRatio));
  }

  getTransposedNoteFreq(baseNoteHz) {
    const semitoneRatio = Math.pow(2, this.params.pitchSemitones / 12);
    return Math.max(80, Math.min(9500, baseNoteHz * semitoneRatio));
  }

  startSinging() {
    this.ensureContext();
    if (this.isPlaying) return;
    this.isPlaying = true;
    this._scheduleNextPhrase();
  }

  stopSinging() {
    this.isPlaying = false;
    if (this.loopTimer) {
      clearTimeout(this.loopTimer);
      this.loopTimer = null;
    }
    this._updatePhraseLabel('En espera');
  }

  triggerSinglePhrase() {
    this.ensureContext();
    const dur = this._playRandomPhrase();
    return dur;
  }

  triggerMotif(type) {
    this.ensureContext();
    return this._playPhraseByType(type);
  }

  _updatePhraseLabel(label) {
    this.telemetry.phraseLabel = label;
    if (this.onPhraseChange) this.onPhraseChange(label);
  }

  _scheduleNextPhrase() {
    if (!this.isPlaying) return;
    const phraseDuration = this._playRandomPhrase();
    const tempo = this.params.airsacs.tempo * this.playbackSpeed;
    const pauseSec = (0.35 + Math.random() * 0.85) / Math.sqrt(tempo);
    this.loopTimer = setTimeout(() => {
      this._scheduleNextPhrase();
    }, (phraseDuration + pauseSec) * 1000);
  }

  _playRandomPhrase() {
    const weights = this.params.motifWeights || ['whistle', 'trill', 'warble', 'duet'];
    const type = weights[Math.floor(Math.random() * weights.length)];
    return this._playPhraseByType(type);
  }

  _playPhraseByType(type) {
    const now = this.ctx.currentTime + 0.03;
    const tempo = this.params.airsacs.tempo * this.playbackSpeed;

    const handlers = {
      whistle: ['Silbido melódico', () => this._synthWhistlePhrase(now, tempo)],
      trill: ['Trino rápido (FM)', () => this._synthTrillPhrase(now, tempo, false)],
      crescendoTrill: ['Trino en crescendo', () => this._synthTrillPhrase(now, tempo, true)],
      warble: ['Gorjeo articulado', () => this._synthWarblePhrase(now, tempo)],
      duet: ['Dúo de siringe dual', () => this._synthDualSyrinxPhrase(now, tempo)],
      quack: ['Graznido nasal (Cuac)', () => this._synthQuackPhrase(now, tempo)],
      honk: ['Trompeteo nasal (Honk)', () => this._synthHonkPhrase(now, tempo)],
      nightingaleCrescendo: ['Crescendo de ruiseñor', () => this._synthNightingalePhrase(now, tempo)],
      blackbirdFlute: ['Estrofa flautada de mirlo', () => this._synthBlackbirdPhrase(now, tempo)],
      canaryTour: ['Giro brillante de canario', () => this._synthCanaryTour(now, tempo)],
      thrushPhrase: ['Motivo rítmico de zorzal', () => this._synthThrushPhrase(now, tempo)],
      wrenCascade: ['Cascada veloz de ratona', () => this._synthWrenCascade(now, tempo)],
      cristofueCall: ['Llamado «¡Cris-to-fué!»', () => this._synthCristofueCall(now, tempo)],
      cristofueAlert: ['Llamado de alerta «¡Fué!»', () => this._synthCristofueAlert(now, tempo)],
      mimidRepertoire: ['Repertorio variado (frases repetidas)', () => this._synthMimidRepertoire(now, tempo)],
      turpialSong: ['Silbido aflautado de turpial', () => this._synthTurpialSong(now, tempo)],
      cardenalitoTrill: ['Gorjeo cristalino de cardenalito', () => this._synthCardenalitoTrill(now, tempo)],
      macawSquawk: ['Grito armónico de guacamaya', () => this._synthMacawSquawk(now, tempo)],
      macawCall: ['Llamado en vuelo «¡Raa-kraa!»', () => this._synthMacawCall(now, tempo)],
      owlHoot: ['Ululato nocturno grave', () => this._synthOwlHoot(now, tempo)],
      hummingbirdChatter: ['Chisporroteo ultra-agudo', () => this._synthHummingbirdChatter(now, tempo)],
      azulejoChatter: ['Charla sibilante aguda «tsi-tsui-tsi»', () => this._synthAzulejoChatter(now, tempo)],
      bellbirdClang: ['Campanada metálica «¡Klang!»', () => this._synthBellbirdClang(now, tempo)],
      guacharoClicks: ['Clicks de ecolocalización cavernícola', () => this._synthGuacharoClicks(now, tempo)],
      guacharoSquawk: ['Graznido cavernícola resonante', () => this._synthGuacharoSquawk(now, tempo)],
      cuckooCall: ['Intervalo puro «¡Cu-cú!»', () => this._synthCuckooCall(now, tempo)],
      ravenCroak: ['Graznido gutural grave «¡Kraaa!»', () => this._synthRavenCroak(now, tempo)],
      seagullCry: ['Llamado marino «¡Kiii-ooo!»', () => this._synthSeagullCry(now, tempo)],
      seagullLaugh: ['Risa costera «¡Kyo-kyo-kyaa!»', () => this._synthSeagullLaugh(now, tempo)]
    };

    if (type === 'mimidMimicry') {
      return this._synthMimidMimicry(now, tempo);
    }

    const entry = handlers[type];
    if (entry) {
      this._updatePhraseLabel(entry[0]);
      return entry[1]();
    }
    this._updatePhraseLabel('Llamado staccato');
    return this._synthChirpPhrase(now, tempo);
  }

  _clampFreq(hz) {
    const maxHz = Math.min(13500, this.ctx.sampleRate * 0.44);
    return Math.max(80, Math.min(maxHz, hz));
  }

  _buildPitchCurve(startFreq, endFreq, options = {}) {
    const steps = 32;
    const curve = new Float32Array(steps);
    const shape = options.shape || 'sCurve';
    const arcDepth = options.arcDepth ?? 0.08;
    const jitter = options.exactPitch ? 1 : 1 + (Math.random() - 0.5) * 0.024;
    const fStart = startFreq * jitter;
    const fEnd = endFreq * jitter;

    for (let i = 0; i < steps; i++) {
      const t = i / (steps - 1);
      let hz;
      if (shape === 'hook') {
        if (t < 0.16) {
          const k = t / 0.16;
          hz = fStart * (0.91 + 0.09 * k);
        } else {
          const k = (t - 0.16) / 0.84;
          const s = k * k * (3 - 2 * k);
          hz = fStart + (fEnd - fStart) * s;
        }
      } else if (shape === 'drop') {
        const k = Math.pow(t, 0.65);
        hz = fStart + (fEnd - fStart) * k;
      } else {
        const s = t * t * (3 - 2 * t);
        hz = fStart + (fEnd - fStart) * s;
        if (shape === 'arc') {
          hz += Math.sin(Math.PI * t) * arcDepth * fStart;
        }
      }
      curve[i] = this._clampFreq(hz);
    }
    return curve;
  }

  _scaleCurve(curve, factor) {
    const out = new Float32Array(curve.length);
    for (let i = 0; i < curve.length; i++) {
      out[i] = this._clampFreq(curve[i] * factor);
    }
    return out;
  }

  _buildEnvelopeCurve(peakAmp) {
    const steps = 32;
    const curve = new Float32Array(steps);
    const shimmerPhase = Math.random() * Math.PI * 2;
    for (let i = 0; i < steps; i++) {
      const t = i / (steps - 1);
      let amp;
      if (t < 0.14) {
        amp = Math.sin((t / 0.14) * (Math.PI / 2)) * peakAmp;
      } else if (t < 0.72) {
        const bodyT = (t - 0.14) / 0.58;
        const shimmer = 1 + Math.sin(bodyT * Math.PI * 2.5 + shimmerPhase) * 0.065;
        amp = peakAmp * (0.96 - bodyT * 0.1) * shimmer;
      } else {
        const tailT = (t - 0.72) / 0.28;
        amp = peakAmp * 0.86 * Math.pow(1 - tailT, 1.9);
      }
      curve[i] = Math.max(0.0001, amp);
    }
    curve[steps - 1] = 0.0001;
    return curve;
  }

  /**
   * Builds the vocal tract filter chain for a syllable:
   * Syrinx -> (Soft Shaper) -> Trachea Formant -> Oropharynx Tracking Filter -> Beak Radiation Lowpass -> Env -> Panner -> Master
   */
  _createVocalTract(startTime, duration, targetFreq, options = {}) {
    const { syrinx, trachea, throat, beak, airsacs } = this.params;
    const safeDur = Math.max(0.015, duration);

    // 1. Trachea resonance (peaking filter)
    const tracheaFilter = this.ctx.createBiquadFilter();
    tracheaFilter.type = 'peaking';
    const tracheaFreq = this._clampFreq(Math.max(250, Math.min(6000, 1900 / trachea.lengthFactor)));
    tracheaFilter.frequency.setValueAtTime(tracheaFreq, startTime);
    tracheaFilter.Q.setValueAtTime(1.5 + trachea.resonance * 6, startTime);
    tracheaFilter.gain.setValueAtTime(trachea.resonance * 8, startTime);

    // 2. Oropharynx / Throat tracking filter (follows pitch curve to keep whistles organic)
    const throatFilter = this.ctx.createBiquadFilter();
    throatFilter.type = 'bandpass';
    const trackScale = 0.85 + 0.3 * throat.filterTracking;
    if (options.freqCurve) {
      throatFilter.frequency.setValueCurveAtTime(
        this._scaleCurve(options.freqCurve, trackScale),
        startTime,
        safeDur
      );
    } else {
      throatFilter.frequency.setValueAtTime(this._clampFreq(targetFreq * trackScale), startTime);
    }
    throatFilter.Q.setValueAtTime(0.6 + (1 - throat.openness) * 3.5, startTime);

    // 3. Beak radiation filter (aperture controls high-frequency brightness)
    const beakFilter = this.ctx.createBiquadFilter();
    beakFilter.type = 'lowpass';
    const baseCutoff = 1600 + beak.aperture * 9500;
    const modPeak = baseCutoff + beak.beakMod * 2500;
    beakFilter.frequency.setValueAtTime(this._clampFreq(baseCutoff * 0.75), startTime);
    beakFilter.frequency.linearRampToValueAtTime(this._clampFreq(modPeak), startTime + safeDur * 0.35);
    beakFilter.frequency.linearRampToValueAtTime(this._clampFreq(baseCutoff * 0.85), startTime + safeDur);
    beakFilter.Q.setValueAtTime(0.9, startTime);

    // 4. Organic breath pressure envelope curve
    const envGain = this.ctx.createGain();
    const peakAmp = Math.min(0.45, 0.22 * airsacs.pressure);
    envGain.gain.setValueCurveAtTime(this._buildEnvelopeCurve(peakAmp), startTime, safeDur);

    // Breath turbulence noise from Air Sacs
    const noiseSrc = this.ctx.createBufferSource();
    noiseSrc.buffer = this.noiseBuffer;
    const noiseFilter = this.ctx.createBiquadFilter();
    noiseFilter.type = 'bandpass';
    noiseFilter.frequency.setValueAtTime(this._clampFreq(targetFreq * 1.15), startTime);
    noiseFilter.Q.setValueAtTime(2.5, startTime);
    const noiseGain = this.ctx.createGain();
    const breathLevel = 0.012 * airsacs.pressure * (0.4 + syrinx.harmonicRichness);
    noiseGain.gain.setValueAtTime(0.0001, startTime);
    noiseGain.gain.linearRampToValueAtTime(breathLevel, startTime + Math.min(0.015, safeDur * 0.3));
    noiseGain.gain.exponentialRampToValueAtTime(0.0001, startTime + safeDur);

    noiseSrc.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(beakFilter);

    // Optional soft syrinx membrane saturation
    let entryNode = tracheaFilter;
    if (syrinx.harmonicRichness > 0.22 && this.softClipCurve) {
      const preDrive = this.ctx.createGain();
      preDrive.gain.setValueAtTime(0.8 + syrinx.harmonicRichness * 1.1, startTime);
      const shaper = this.ctx.createWaveShaper();
      shaper.curve = this.softClipCurve;
      shaper.oversample = '2x';
      preDrive.connect(shaper);
      shaper.connect(tracheaFilter);
      entryNode = preDrive;
    }

    tracheaFilter.connect(throatFilter);
    throatFilter.connect(beakFilter);
    beakFilter.connect(envGain);

    if (typeof this.ctx.createStereoPanner === 'function') {
      const panner = this.ctx.createStereoPanner();
      const rawPan = options.pan ?? (this.currentPan + (Math.random() - 0.5) * 0.14);
      panner.pan.setValueAtTime(Math.max(-0.85, Math.min(0.85, rawPan)), startTime);
      envGain.connect(panner);
      panner.connect(this.masterGain);
    } else {
      envGain.connect(this.masterGain);
    }

    noiseSrc.start(startTime);
    noiseSrc.stop(startTime + safeDur + 0.025);

    return { input: entryNode, throatFilter, envGain };
  }

  /**
   * Core syrinx syllable generator with organic pitch curve, tracking FM, and head vibrato fade-in
   */
  _synthSyllable(startTime, duration, startFreq, endFreq, options = {}) {
    const { syrinx, head } = this.params;
    const safeDur = Math.max(0.015, duration);
    const freqCurve = this._buildPitchCurve(startFreq, endFreq, options);
    const tract = this._createVocalTract(startTime, safeDur, (startFreq + endFreq) * 0.5, {
      freqCurve,
      pan: options.pan
    });

    // Left Syrinx Labium (Primary)
    const oscL = this.ctx.createOscillator();
    oscL.type = syrinx.harmonicRichness > 0.45 ? 'triangle' : 'sine';
    oscL.frequency.setValueCurveAtTime(freqCurve, startTime, safeDur);

    // Tracking FM modulator with sub-syringeal pressure envelope
    const fmOsc = this.ctx.createOscillator();
    const fmGain = this.ctx.createGain();
    fmOsc.type = 'sine';
    const fmRatio = options.fmRatio || 2.0;
    fmOsc.frequency.setValueCurveAtTime(this._scaleCurve(freqCurve, fmRatio), startTime, safeDur);
    const fmPeak = startFreq * syrinx.harmonicRichness * (options.fmScale || 0.35);
    fmGain.gain.setValueAtTime(Math.max(0.0001, fmPeak * 0.25), startTime);
    fmGain.gain.linearRampToValueAtTime(Math.max(0.0001, fmPeak), startTime + safeDur * 0.32);
    fmGain.gain.linearRampToValueAtTime(Math.max(0.0001, fmPeak * 0.35), startTime + safeDur);
    fmOsc.connect(fmGain);
    fmGain.connect(oscL.frequency);

    // Head / Posture Vibrato LFO with smooth fade-in after attack
    if (head.vibratoDepth > 0.02) {
      const vibOsc = this.ctx.createOscillator();
      const vibGain = this.ctx.createGain();
      vibOsc.frequency.setValueAtTime(head.vibratoRate * this.playbackSpeed, startTime);
      const vibTarget = startFreq * 0.042 * head.vibratoDepth;
      vibGain.gain.setValueAtTime(0.0001, startTime);
      vibGain.gain.linearRampToValueAtTime(vibTarget, startTime + Math.min(0.06, safeDur * 0.35));
      vibOsc.connect(vibGain);
      vibGain.connect(oscL.frequency);
      vibOsc.start(startTime);
      vibOsc.stop(startTime + safeDur + 0.025);
    }

    // Right Syrinx Labium (Dual voice tracking pitch curve)
    if (syrinx.dualVoice > 0.05) {
      const oscR = this.ctx.createOscillator();
      const gainR = this.ctx.createGain();
      oscR.type = 'sine';
      const intervalRatio = options.dualRatio || 1.25;
      oscR.frequency.setValueCurveAtTime(this._scaleCurve(freqCurve, intervalRatio), startTime, safeDur);
      const rAmp = syrinx.dualVoice * 0.55;
      gainR.gain.setValueAtTime(rAmp * 0.4, startTime);
      gainR.gain.linearRampToValueAtTime(rAmp, startTime + safeDur * 0.2);
      gainR.gain.linearRampToValueAtTime(rAmp * 0.5, startTime + safeDur);
      oscR.connect(gainR);
      gainR.connect(tract.input);
      oscR.start(startTime);
      oscR.stop(startTime + safeDur + 0.025);
    }

    oscL.connect(tract.input);
    oscL.start(startTime);
    oscL.stop(startTime + safeDur + 0.025);

    fmOsc.start(startTime);
    fmOsc.stop(startTime + safeDur + 0.025);

    this.telemetry.pitchHz = endFreq;
  }

  _synthWhistlePhrase(now, tempo) {
    const base = this.getEffectiveBaseFreq();
    const notes = 2 + Math.floor(Math.random() * 2);
    let t = now;
    for (let i = 0; i < notes; i++) {
      const dur = (0.26 + Math.random() * 0.22) / tempo;
      const f1 = base * (0.82 + Math.random() * 0.35);
      const f2 = f1 * (Math.random() > 0.5 ? 1.18 : 0.86);
      this._synthSyllable(t, dur, f1, f2, { fmScale: 0.15 });
      t += dur + 0.08 / tempo;
    }
    return t - now;
  }

  _synthTrillPhrase(now, tempo, crescendo) {
    const base = this.getEffectiveBaseFreq();
    const count = 7 + Math.floor(Math.random() * 7);
    const stepDur = 0.048 / tempo;
    const gap = 0.018 / tempo;
    let t = now;
    const fStart = base * (0.9 + Math.random() * 0.25);
    for (let i = 0; i < count; i++) {
      const progress = i / count;
      const f1 = fStart * (crescendo ? 0.92 + progress * 0.22 : 1.0);
      const f2 = f1 * (i % 2 === 0 ? 1.22 : 0.84);
      this._synthSyllable(t, stepDur, f1, f2, { fmScale: 0.28 });
      t += stepDur + gap;
    }
    return t - now;
  }

  _synthWarblePhrase(now, tempo) {
    const base = this.getEffectiveBaseFreq();
    const syllables = 4 + Math.floor(Math.random() * 3);
    let t = now;
    const scale = [0.85, 1.0, 1.12, 1.25, 1.33, 1.5];
    for (let i = 0; i < syllables; i++) {
      const dur = (0.11 + Math.random() * 0.09) / tempo;
      const r1 = scale[Math.floor(Math.random() * scale.length)];
      const r2 = scale[Math.floor(Math.random() * scale.length)];
      this._synthSyllable(t, dur, base * r1, base * r2, { fmScale: 0.25 });
      t += dur + 0.035 / tempo;
    }
    return t - now;
  }

  _synthDualSyrinxPhrase(now, tempo) {
    const base = this.getEffectiveBaseFreq();
    const dur = 0.42 / tempo;
    this._synthSyllable(now, dur, base * 0.95, base * 1.15, { dualRatio: 1.33, fmScale: 0.3 });
    this._synthSyllable(now + dur + 0.06 / tempo, dur * 0.8, base * 1.2, base * 0.9, { dualRatio: 1.5, fmScale: 0.25 });
    return dur * 1.8 + 0.06 / tempo;
  }

  _synthChirpPhrase(now, tempo) {
    const base = this.getEffectiveBaseFreq();
    const count = 3 + Math.floor(Math.random() * 3);
    let t = now;
    for (let i = 0; i < count; i++) {
      const dur = 0.065 / tempo;
      const f1 = base * (1.2 + Math.random() * 0.25);
      const f2 = f1 * 0.68;
      this._synthSyllable(t, dur, f1, f2, { fmScale: 0.45, shape: 'drop' });
      t += dur + (0.09 * (0.94 + Math.random() * 0.12)) / tempo;
    }
    return t - now;
  }

  /**
   * Shared waterfowl / macaw nasal call synthesizer:
   * organic pitch curve + rough glottal envelope + dual parallel formants (F1 + F2) + attack breath burst.
   */
  _synthNasalCall(startTime, duration, startFreq, peakFreq, endFreq, formantHz, roughHz) {
    const { syrinx, throat, beak, airsacs, trachea } = this.params;
    const safeDur = Math.max(0.025, duration);
    // Scale nasal formant above fundamental so extreme pitch settings remain audible
    const effectiveFormant = Math.min(11500, Math.max(formantHz, peakFreq * 1.25));
    const tract = this._createVocalTract(startTime, safeDur, effectiveFormant);

    // Organic 3-segment nasal pitch curve (attack -> peak -> release)
    const steps = 32;
    const pitchCurve = new Float32Array(steps);
    for (let i = 0; i < steps; i++) {
      const t = i / (steps - 1);
      let hz;
      if (t < 0.25) {
        const k = t / 0.25;
        hz = startFreq + (peakFreq - startFreq) * Math.sin(k * (Math.PI / 2));
      } else {
        const k = (t - 0.25) / 0.75;
        const s = k * k * (3 - 2 * k);
        hz = peakFreq + (endFreq - peakFreq) * s;
      }
      pitchCurve[i] = this._clampFreq(hz);
    }

    const osc = this.ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.setValueCurveAtTime(pitchCurve, startTime, safeDur);

    // Glottal roughness / pulsing with dynamic envelope
    const roughOsc = this.ctx.createOscillator();
    const roughGain = this.ctx.createGain();
    roughOsc.type = 'sine';
    roughOsc.frequency.setValueAtTime(roughHz * this.playbackSpeed, startTime);
    const roughPeak = startFreq * 0.15 * (0.4 + syrinx.harmonicRichness);
    roughGain.gain.setValueAtTime(Math.max(0.0001, roughPeak * 0.9), startTime);
    roughGain.gain.linearRampToValueAtTime(Math.max(0.0001, roughPeak * 0.45), startTime + safeDur);
    roughOsc.connect(roughGain);
    roughGain.connect(osc.frequency);

    // Dual parallel vocal formants (F1 primary + F2 nasal brightness)
    const trackedF1 = Math.min(
      11500,
      effectiveFormant * (0.75 + 0.5 * throat.openness) / Math.sqrt(trachea.lengthFactor)
    );
    const formant1 = this.ctx.createBiquadFilter();
    formant1.type = 'bandpass';
    formant1.frequency.setValueAtTime(this._clampFreq(trackedF1 * 1.12), startTime);
    formant1.frequency.exponentialRampToValueAtTime(this._clampFreq(Math.max(300, trackedF1 * 0.78)), startTime + safeDur);
    formant1.Q.setValueAtTime(2.6 + (1 - beak.aperture) * 2.2, startTime);

    const formant2 = this.ctx.createBiquadFilter();
    formant2.type = 'bandpass';
    formant2.frequency.setValueAtTime(this._clampFreq(trackedF1 * 2.1), startTime);
    formant2.Q.setValueAtTime(3.8, startTime);

    const f2Gain = this.ctx.createGain();
    f2Gain.gain.setValueAtTime(0.55, startTime);

    // Dual labium sub-harmonic / detuned voice
    if (syrinx.dualVoice > 0.05) {
      const osc2 = this.ctx.createOscillator();
      const gain2 = this.ctx.createGain();
      osc2.type = 'sawtooth';
      osc2.frequency.setValueCurveAtTime(this._scaleCurve(pitchCurve, 1.015), startTime, safeDur);
      gain2.gain.setValueAtTime(syrinx.dualVoice * 0.48, startTime);
      osc2.connect(gain2);
      gain2.connect(formant1);
      gain2.connect(formant2);
      osc2.start(startTime);
      osc2.stop(startTime + safeDur + 0.025);
    }

    // Brief air burst at syllable onset (~25 ms)
    const burstSrc = this.ctx.createBufferSource();
    burstSrc.buffer = this.noiseBuffer;
    const burstFilter = this.ctx.createBiquadFilter();
    burstFilter.type = 'bandpass';
    burstFilter.frequency.setValueAtTime(this._clampFreq(trackedF1 * 1.4), startTime);
    burstFilter.Q.setValueAtTime(1.8, startTime);
    const burstGain = this.ctx.createGain();
    const burstDur = Math.min(0.028, safeDur * 0.25);
    burstGain.gain.setValueAtTime(0.0001, startTime);
    burstGain.gain.linearRampToValueAtTime(0.08 * airsacs.pressure, startTime + burstDur * 0.35);
    burstGain.gain.exponentialRampToValueAtTime(0.0001, startTime + burstDur);
    burstSrc.connect(burstFilter);
    burstFilter.connect(burstGain);
    burstGain.connect(tract.input);
    burstSrc.start(startTime);
    burstSrc.stop(startTime + burstDur + 0.01);

    const callGain = this.ctx.createGain();
    callGain.gain.setValueAtTime(0.85 * airsacs.pressure, startTime);

    osc.connect(formant1);
    osc.connect(formant2);
    formant1.connect(callGain);
    formant2.connect(f2Gain);
    f2Gain.connect(callGain);
    callGain.connect(tract.input);

    osc.start(startTime);
    osc.stop(startTime + safeDur + 0.025);
    roughOsc.start(startTime);
    roughOsc.stop(startTime + safeDur + 0.025);

    this.telemetry.pitchHz = endFreq;
  }

  _synthQuackPhrase(now, tempo) {
    const base = this.getEffectiveBaseFreq();
    const count = 3 + Math.floor(Math.random() * 3);
    let t = now;
    for (let i = 0; i < count; i++) {
      // Natural mallard cadence: brisk initial quacks, slightly longer descending ending
      const isTail = i >= count - 2;
      const dur = ((isTail ? 0.21 : 0.14) + Math.random() * 0.04) / tempo;
      const fStart = base * (1.06 - i * 0.045);
      this._synthNasalCall(t, dur, fStart, fStart * 1.07, fStart * 0.72, 1250, 58);
      t += dur + (isTail ? 0.12 : 0.075) / tempo;
    }
    return t - now;
  }

  _synthHonkPhrase(now, tempo) {
    const base = this.getEffectiveBaseFreq();
    const calls = 1 + Math.floor(Math.random() * 2);
    let t = now;
    for (let i = 0; i < calls; i++) {
      // Two-part "ka-honk" goose call
      const prepDur = 0.11 / tempo;
      this._synthNasalCall(t, prepDur, base * 0.88, base * 1.04, base * 0.96, 880, 46);
      t += prepDur + 0.035 / tempo;

      const mainDur = (0.34 + Math.random() * 0.12) / tempo;
      this._synthNasalCall(t, mainDur, base * 0.98, base * 1.24, base * 0.84, 980, 40);
      t += mainDur + 0.18 / tempo;
    }
    return t - now;
  }

  _synthNightingalePhrase(now, tempo) {
    const base = this.getEffectiveBaseFreq();
    let t = now;
    // Repeated slow crescendo whistles followed by a rapid cascade
    const reps = 4 + Math.floor(Math.random() * 3);
    const noteHz = base * (0.85 + Math.random() * 0.2);
    for (let i = 0; i < reps; i++) {
      const dur = 0.19 / tempo;
      this._synthSyllable(t, dur, noteHz, noteHz * (1.02 + i * 0.015), { fmScale: 0.1 + i * 0.04 });
      t += dur + 0.09 / tempo;
    }
    for (let j = 0; j < 5; j++) {
      const dur = 0.065 / tempo;
      this._synthSyllable(t, dur, base * (1.35 - j * 0.08), base * (1.15 - j * 0.07), { fmScale: 0.3, dualRatio: 1.33 });
      t += dur + 0.02 / tempo;
    }
    return t - now;
  }

  _synthBlackbirdPhrase(now, tempo) {
    const base = this.getEffectiveBaseFreq();
    let t = now;
    // Mellow, flute-like unhurried phrase ending with a light ornamental flourish
    const contour = [0.85, 1.0, 1.18, 0.94];
    for (let i = 0; i < contour.length; i++) {
      const dur = (0.24 + (i === 2 ? 0.12 : 0)) / tempo;
      const f1 = base * contour[i];
      const f2 = f1 * (i === contour.length - 1 ? 1.22 : 0.95);
      this._synthSyllable(t, dur, f1, f2, { fmScale: 0.1, shape: 'arc', arcDepth: 0.09 });
      t += dur + (0.07 * (0.94 + Math.random() * 0.12)) / tempo;
    }
    return t - now;
  }

  _synthCanaryTour(now, tempo) {
    const base = this.getEffectiveBaseFreq();
    let t = now;
    // Rapid rolling tour rising and falling in pitch
    const steps = 10;
    for (let i = 0; i < steps; i++) {
      const arc = Math.sin((i / (steps - 1)) * Math.PI);
      const dur = 0.055 / tempo;
      const f1 = base * (0.88 + arc * 0.42);
      this._synthSyllable(t, dur, f1, f1 * 1.14, { fmScale: 0.28, dualRatio: 1.25 });
      t += dur + 0.016 / tempo;
    }
    return t - now;
  }

  _synthThrushPhrase(now, tempo) {
    const base = this.getEffectiveBaseFreq();
    let t = now;
    // Repeated rhythmic 3-note motif typical of Turdus species
    const motif = [0.92, 1.16, 1.02];
    const repeats = 2;
    for (let r = 0; r < repeats; r++) {
      for (const ratio of motif) {
        const dur = 0.13 / tempo;
        this._synthSyllable(t, dur, base * ratio, base * ratio * 0.92, { fmScale: 0.2 });
        t += dur + 0.045 / tempo;
      }
      t += 0.14 / tempo;
    }
    return t - now;
  }

  _synthWrenCascade(now, tempo) {
    const base = this.getEffectiveBaseFreq();
    let t = now;
    // High-energy rapid descending & trilled cascade
    for (let i = 0; i < 9; i++) {
      const dur = 0.048 / tempo;
      const f1 = base * (1.28 - i * 0.045);
      this._synthSyllable(t, dur, f1, f1 * 0.78, { fmScale: 0.4, shape: 'drop' });
      t += dur + (0.018 * (0.94 + Math.random() * 0.12)) / tempo;
    }
    return t - now;
  }

  _synthCristofueCall(now, tempo) {
    const base = this.getEffectiveBaseFreq();
    let t = now;
    // Iconic 3-syllable call: "Cris - to - fué!"
    const crisDur = 0.095 / tempo;
    this._synthSyllable(t, crisDur, base * 1.05, base * 1.16, {
      fmScale: 0.45,
      dualRatio: 1.25,
      shape: 'hook'
    });
    t += crisDur + (0.04 * (0.94 + Math.random() * 0.12)) / tempo;

    const toDur = 0.075 / tempo;
    this._synthSyllable(t, toDur, base * 0.86, base * 0.82, {
      fmScale: 0.35,
      dualRatio: 1.2,
      shape: 'hook'
    });
    t += toDur + (0.04 * (0.94 + Math.random() * 0.12)) / tempo;

    const fueDur = 0.26 / tempo;
    this._synthSyllable(t, fueDur, base * 0.98, base * 1.36, {
      fmScale: 0.55,
      dualRatio: 1.33,
      shape: 'arc',
      arcDepth: 0.1
    });
    t += fueDur;
    return t - now;
  }

  _synthCristofueAlert(now, tempo) {
    const base = this.getEffectiveBaseFreq();
    let t = now;
    // Two-syllable alert call: "Kri - fué!"
    const d1 = 0.065 / tempo;
    this._synthSyllable(t, d1, base * 0.9, base * 1.08, { fmScale: 0.5, shape: 'hook' });
    t += d1 + (0.035 * (0.94 + Math.random() * 0.12)) / tempo;

    const d2 = 0.21 / tempo;
    this._synthSyllable(t, d2, base * 1.04, base * 1.38, {
      fmScale: 0.52,
      dualRatio: 1.33,
      shape: 'arc',
      arcDepth: 0.1
    });
    t += d2;
    return t - now;
  }

  /**
   * Mockingbird (Mimidae) syllable repertoire. Each entry renders one syllable
   * starting at time t and returns its duration.
   */
  _mimidSyllable(kind, t, tempo, base) {
    switch (kind) {
      case 'upWhistle': {
        const d = 0.12 / tempo;
        this._synthSyllable(t, d, base * 0.85, base * 1.3, { fmScale: 0.12 });
        return d;
      }
      case 'downWhistle': {
        const d = 0.13 / tempo;
        this._synthSyllable(t, d, base * 1.35, base * 0.88, { fmScale: 0.14 });
        return d;
      }
      case 'trill': {
        let dt = 0;
        for (let i = 0; i < 4; i++) {
          const d = 0.035 / tempo;
          this._synthSyllable(t + dt, d, base * 1.15, base * 0.95, { fmScale: 0.3 });
          dt += d + 0.012 / tempo;
        }
        return dt;
      }
      case 'harsh': {
        const d = 0.1 / tempo;
        this._synthSyllable(t, d, base * 0.78, base * 0.72, { fmScale: 0.75, fmRatio: 1.5 });
        return d;
      }
      case 'doubleChip': {
        const d = 0.04 / tempo;
        this._synthSyllable(t, d, base * 1.45, base * 1.1, { fmScale: 0.35 });
        this._synthSyllable(t + d + 0.03 / tempo, d, base * 1.45, base * 1.1, { fmScale: 0.35 });
        return d * 2 + 0.03 / tempo;
      }
      default: {
        // 'slur': rising-then-falling two-part note
        const d = 0.08 / tempo;
        this._synthSyllable(t, d, base * 0.95, base * 1.2, { fmScale: 0.18, dualRatio: 1.5 });
        this._synthSyllable(t + d, d, base * 1.2, base * 1.0, { fmScale: 0.18, dualRatio: 1.5 });
        return d * 2;
      }
    }
  }

  _synthMimidRepertoire(now, tempo) {
    const base = this.getEffectiveBaseFreq();
    const pool = ['upWhistle', 'downWhistle', 'trill', 'harsh', 'doubleChip', 'slur'];
    // Shuffle and take 3-4 distinct syllable types
    const shuffled = pool.sort(() => Math.random() - 0.5);
    const count = 3 + Math.floor(Math.random() * 2);
    let t = now;
    for (let p = 0; p < count; p++) {
      const kind = shuffled[p];
      const reps = 2 + Math.floor(Math.random() * 2); // repeated 2-3 times
      const pitchShift = 0.9 + Math.random() * 0.25;
      for (let r = 0; r < reps; r++) {
        t += this._mimidSyllable(kind, t, tempo, base * pitchShift);
        t += 0.06 / tempo;
      }
      t += 0.14 / tempo; // pause between phrase types
    }
    return t - now;
  }

  _synthMimidMimicry(now, tempo) {
    const imitations = [
      ['Cristofué', (t) => this._synthCristofueCall(t, tempo)],
      ['canario', (t) => this._synthCanaryTour(t, tempo)],
      ['zorzal', (t) => this._synthThrushPhrase(t, tempo)],
      ['ruiseñor', (t) => this._synthNightingalePhrase(t, tempo)]
    ];
    const [name, render] = imitations[Math.floor(Math.random() * imitations.length)];
    this._updatePhraseLabel(`Imitación: ${name}`);

    let t = now;
    t += render(t);
    t += 0.2 / tempo;

    // Close with a short own repeated phrase
    const base = this.getEffectiveBaseFreq();
    for (let r = 0; r < 2; r++) {
      t += this._mimidSyllable('slur', t, tempo, base);
      t += 0.06 / tempo;
    }
    return t - now;
  }

  _synthTurpialSong(now, tempo) {
    const base = this.getEffectiveBaseFreq();
    let t = now;
    // Clear flute-like rhythmic Venezuelan Troupial motif
    const d1 = 0.14 / tempo;
    this._synthSyllable(t, d1, base * 0.82, base * 0.9, { fmScale: 0.12, shape: 'arc', arcDepth: 0.09 });
    t += d1 + (0.06 * (0.94 + Math.random() * 0.12)) / tempo;

    const d2 = 0.24 / tempo;
    this._synthSyllable(t, d2, base * 1.18, base * 1.24, {
      fmScale: 0.1,
      dualRatio: 1.25,
      shape: 'arc',
      arcDepth: 0.09
    });
    t += d2 + (0.06 * (0.94 + Math.random() * 0.12)) / tempo;

    const d3 = 0.28 / tempo;
    this._synthSyllable(t, d3, base * 1.04, base * 0.94, {
      fmScale: 0.12,
      dualRatio: 1.2,
      shape: 'arc',
      arcDepth: 0.09
    });
    t += d3;
    return t - now;
  }

  _synthCardenalitoTrill(now, tempo) {
    const base = this.getEffectiveBaseFreq();
    let t = now;
    // Brisk crystalline Red Siskin sequence with rising turns + short trill ending
    const steps = [0.92, 1.08, 1.0, 1.18, 1.28, 1.12];
    for (let i = 0; i < steps.length; i++) {
      const dur = (0.065 + (i % 2) * 0.025) / tempo;
      const f1 = base * steps[i];
      this._synthSyllable(t, dur, f1, f1 * 1.12, { fmScale: 0.22, dualRatio: 1.25 });
      t += dur + 0.022 / tempo;
    }
    for (let j = 0; j < 4; j++) {
      const dur = 0.036 / tempo;
      this._synthSyllable(t, dur, base * 1.22, base * 1.04, { fmScale: 0.26 });
      t += dur + 0.015 / tempo;
    }
    return t - now;
  }

  _synthMacawSquawk(now, tempo) {
    const base = this.getEffectiveBaseFreq();
    const count = 1 + Math.floor(Math.random() * 2);
    let t = now;
    for (let i = 0; i < count; i++) {
      const dur = (0.34 + Math.random() * 0.08) / tempo;
      this._synthNasalCall(t, dur, base * 1.08, base * 1.28, base * 0.78, 1650, 72);
      t += dur + 0.16 / tempo;
    }
    return t - now;
  }

  _synthMacawCall(now, tempo) {
    const base = this.getEffectiveBaseFreq();
    let t = now;
    const d1 = 0.16 / tempo;
    this._synthNasalCall(t, d1, base * 0.96, base * 1.32, base * 1.05, 1750, 76);
    t += d1 + 0.05 / tempo;

    const d2 = 0.28 / tempo;
    this._synthNasalCall(t, d2, base * 1.12, base * 1.26, base * 0.74, 1600, 70);
    t += d2;
    return t - now;
  }

  _synthOwlHoot(now, tempo) {
    const base = this.getEffectiveBaseFreq();
    let t = now;
    // Classic 4-note nocturnal hoot: huu — hu-hu — huuuu
    const pattern = [
      { dur: 0.34, gap: 0.22, f1: base * 1.02, f2: base * 0.96 },
      { dur: 0.14, gap: 0.09, f1: base * 1.0, f2: base * 0.98 },
      { dur: 0.16, gap: 0.18, f1: base * 1.04, f2: base * 0.96 },
      { dur: 0.48, gap: 0, f1: base * 1.0, f2: base * 0.88 }
    ];
    for (const note of pattern) {
      const d = note.dur / tempo;
      this._synthSyllable(t, d, note.f1, note.f2, { fmScale: 0.04, shape: 'arc', arcDepth: 0.04 });
      t += d + (note.gap * (0.94 + Math.random() * 0.12)) / tempo;
    }
    return t - now;
  }

  _synthHummingbirdChatter(now, tempo) {
    const base = this.getEffectiveBaseFreq();
    const count = 7 + Math.floor(Math.random() * 3);
    let t = now;
    for (let i = 0; i < count; i++) {
      const dur = (0.032 + Math.random() * 0.016) / tempo;
      const f1 = base * (0.95 + Math.random() * 0.3);
      this._synthSyllable(t, dur, f1, f1 * 0.78, { fmScale: 0.18, dualRatio: 1.18, shape: 'drop' });
      t += dur + (0.022 * (0.94 + Math.random() * 0.12)) / tempo;
    }
    return t - now;
  }

  _synthAzulejoChatter(now, tempo) {
    const base = this.getEffectiveBaseFreq();
    let t = now;
    const count = 4 + Math.floor(Math.random() * 3);
    for (let i = 0; i < count; i++) {
      const dur = (0.048 + Math.random() * 0.032) / tempo;
      const startF = base * (0.9 + Math.random() * 0.28);
      const isRise = i % 2 === 0;
      const endF = isRise ? startF * (1.14 + Math.random() * 0.1) : startF * (0.82 + Math.random() * 0.08);
      this._synthSyllable(t, dur, startF, endF, {
        fmScale: 0.18,
        dualRatio: 1.04 + Math.random() * 0.04,
        shape: isRise ? 'arc' : 'drop',
        arcDepth: 0.08
      });
      t += dur + (0.028 + Math.random() * 0.024) / tempo;
    }
    return t - now;
  }

  _synthBellbirdClang(now, tempo) {
    const base = this.getEffectiveBaseFreq();
    let t = now;
    // Optional wooden pre-knock ("¡Bok!") before the anvil-like bell strike
    if (Math.random() > 0.35) {
      const preDur = 0.055 / tempo;
      this._synthSyllable(t, preDur, base * 0.56, base * 0.44, {
        fmScale: 0.45,
        fmRatio: 1.414,
        dualRatio: 1.38,
        shape: 'drop'
      });
      t += preDur + 0.085 / tempo;
    }

    const hits = Math.random() > 0.55 ? 2 : 1;
    for (let i = 0; i < hits; i++) {
      const dur = (i === 0 ? 0.44 : 0.32) / tempo;
      const f = base * (1 + (Math.random() - 0.5) * 0.02);
      // Sharp percussive transient + inharmonic bell synthesis
      this._synthSyllable(t, 0.024 / this.playbackSpeed, f * 1.45, f, {
        fmScale: 0.72,
        fmRatio: 1.414,
        dualRatio: 1.98,
        shape: 'drop',
        exactPitch: true
      });
      this._synthSyllable(t, dur, f * 1.01, f * 0.99, {
        fmScale: 0.54,
        fmRatio: 1.414,
        dualRatio: 2.01,
        shape: 'flat',
        exactPitch: true
      });
      t += dur + 0.14 / tempo;
    }
    return t - now;
  }

  _synthGuacharoClicks(now, tempo) {
    const base = this.getEffectiveBaseFreq();
    const clickCount = 8 + Math.floor(Math.random() * 6);
    const pressure = this.params.airsacs.pressure;
    let t = now;

    for (let i = 0; i < clickCount; i++) {
      const clickDur = 0.018 / this.playbackSpeed;
      // Accelerate slightly in middle of echolocation burst
      const progress = i / Math.max(1, clickCount - 1);
      const gap = (0.085 - 0.042 * Math.sin(progress * Math.PI) + (Math.random() - 0.5) * 0.018) / tempo;

      const panner = this.ctx.createStereoPanner();
      panner.pan.setValueAtTime(
        Math.max(-0.9, Math.min(0.9, this.currentPan + (Math.random() - 0.5) * 0.12)),
        t
      );

      const clickGain = this.ctx.createGain();
      const peakGain = Math.min(0.65, 0.34 * pressure * (0.85 + Math.random() * 0.3));
      clickGain.gain.setValueAtTime(0.0001, t);
      clickGain.gain.linearRampToValueAtTime(peakGain, t + 0.002);
      clickGain.gain.exponentialRampToValueAtTime(0.0001, t + clickDur);

      // Broadband cave echolocation noise burst (1.5 - 8+ kHz)
      const noiseSrc = this.ctx.createBufferSource();
      noiseSrc.buffer = this.noiseBuffer;
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(this._clampFreq(2400 + Math.random() * 2400), t);
      bp.Q.setValueAtTime(0.85, t);
      noiseSrc.connect(bp);
      bp.connect(clickGain);

      // Micro-oscillator sonar transient pulse
      const osc = this.ctx.createOscillator();
      osc.type = 'triangle';
      const fStart = this._clampFreq(base * (1.8 + Math.random() * 0.8));
      const fEnd = this._clampFreq(base * 0.72);
      osc.frequency.setValueAtTime(fStart, t);
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, fEnd), t + 0.014 / this.playbackSpeed);
      const oscGain = this.ctx.createGain();
      oscGain.gain.setValueAtTime(0.55, t);
      osc.connect(oscGain);
      oscGain.connect(clickGain);

      clickGain.connect(panner);
      panner.connect(this.masterGain);

      const noiseOffset = Math.random() * Math.max(0.1, this.noiseBuffer.duration - 0.05);
      noiseSrc.start(t, noiseOffset, clickDur + 0.008);
      osc.start(t);
      osc.stop(t + clickDur + 0.008);

      this.telemetry.pitchHz = fStart;
      t += Math.max(0.028 / this.playbackSpeed, gap);
    }
    return t - now;
  }

  _synthGuacharoSquawk(now, tempo) {
    const base = this.getEffectiveBaseFreq();
    let t = now;
    const dur = 0.28 / tempo;
    this._synthNasalCall(t, dur, base * 0.76, base * 0.88, base * 0.56, 1450, 82);
    t += dur + 0.08 / tempo;
    // Follow guttural cave screech with 3 sonar clicks
    for (let i = 0; i < 3; i++) {
      this._synthSyllable(t, 0.016 / this.playbackSpeed, base * 2.1, base * 0.9, {
        fmScale: 0.4,
        dualRatio: 1.5,
        shape: 'drop'
      });
      t += 0.058 / tempo;
    }
    return t - now;
  }

  _synthCuckooCall(now, tempo) {
    const base = this.getEffectiveBaseFreq();
    let t = now;
    const pairs = Math.random() > 0.6 ? 2 : 1;
    const intervalRatio = Math.random() > 0.45 ? 0.7937 : 0.8409; // Minor or major 3rd down
    for (let i = 0; i < pairs; i++) {
      const f1 = base * (0.99 + Math.random() * 0.02);
      const f2 = f1 * intervalRatio;
      const d1 = 0.14 / tempo;
      const d2 = 0.24 / tempo;
      this._synthSyllable(t, d1, f1 * 0.98, f1, {
        fmScale: 0.06,
        dualRatio: 1.002,
        shape: 'arc',
        arcDepth: 0.03,
        exactPitch: true
      });
      t += d1 + 0.15 / tempo;
      this._synthSyllable(t, d2, f2, f2 * 0.96, {
        fmScale: 0.07,
        dualRatio: 1.002,
        shape: 'drop',
        exactPitch: true
      });
      t += d2 + (i < pairs - 1 ? 0.4 / tempo : 0.12);
    }
    return t - now;
  }

  _synthRavenCroak(now, tempo) {
    const base = this.getEffectiveBaseFreq();
    let t = now;
    const count = 1 + Math.floor(Math.random() * 2);
    for (let i = 0; i < count; i++) {
      const dur = (0.34 + Math.random() * 0.12) / tempo;
      const f = base * (0.95 + Math.random() * 0.12);
      this._synthNasalCall(t, dur, f * 1.04, f * 1.1, f * 0.86, 780 + Math.random() * 140, 34);
      t += dur + (0.22 + Math.random() * 0.08) / tempo;
    }
    return t - now;
  }

  _synthSeagullCry(now, tempo) {
    const base = this.getEffectiveBaseFreq();
    let t = now;
    const dur = 0.46 / tempo;
    const f0 = base * (0.95 + Math.random() * 0.1);
    this._synthNasalCall(t, dur, f0 * 0.96, f0 * 1.26, f0 * 0.74, 2250, 64);
    t += dur + 0.14 / tempo;
    return t - now;
  }

  _synthSeagullLaugh(now, tempo) {
    const base = this.getEffectiveBaseFreq();
    let t = now;
    const notes = [
      { mult: 0.86, dur: 0.11 },
      { mult: 1.12, dur: 0.14 },
      { mult: 1.18, dur: 0.15 },
      { mult: 1.05, dur: 0.13 },
      { mult: 0.92, dur: 0.11 },
      { mult: 0.78, dur: 0.14 }
    ];
    for (const n of notes) {
      const d = n.dur / tempo;
      const f = base * n.mult * (0.97 + Math.random() * 0.06);
      this._synthNasalCall(t, d, f * 0.9, f * 1.08, f * 0.82, 2350, 64);
      t += d + 0.055 / tempo;
    }
    return t - now;
  }

  /**
   * Starts a sustained bird vocalization at an exact musical frequency (piano key),
   * supporting real-time modulation via updateLiveParams().
   */
  startNote(noteId, baseNoteHz, label = '') {
    this.ensureContext();
    if (this.activeNotes.has(noteId)) {
      this.stopNote(noteId);
    }

    const now = this.ctx.currentTime;
    const freqHz = this.getTransposedNoteFreq(baseNoteHz);
    const { syrinx, trachea, throat, beak, airsacs, head } = this.params;
    const isWaterfowl =
      this.speciesKey === 'duck' ||
      this.speciesKey === 'goose' ||
      this.speciesKey === 'guacamaya' ||
      this.speciesKey === 'guacharo' ||
      this.speciesKey === 'cuervo' ||
      this.speciesKey === 'gaviota';
    const targetFilterFreq = isWaterfowl ? Math.min(12000, Math.max(950, freqHz * 1.35)) : freqHz;

    const tracheaFilter = this.ctx.createBiquadFilter();
    tracheaFilter.type = 'peaking';
    tracheaFilter.frequency.setValueAtTime(
      Math.max(250, Math.min(6000, 1900 / trachea.lengthFactor)),
      now
    );
    tracheaFilter.Q.setValueAtTime(1.5 + trachea.resonance * 6, now);
    tracheaFilter.gain.setValueAtTime(trachea.resonance * 8, now);

    const throatFilter = this.ctx.createBiquadFilter();
    throatFilter.type = 'bandpass';
    throatFilter.frequency.setValueAtTime(
      Math.min(12000, targetFilterFreq * (0.85 + 0.3 * throat.filterTracking)),
      now
    );
    throatFilter.Q.setValueAtTime(0.6 + (1 - throat.openness) * 3.2, now);

    const beakFilter = this.ctx.createBiquadFilter();
    beakFilter.type = 'lowpass';
    const cutoff = Math.min(14000, Math.max(targetFilterFreq * 1.6, 1600 + beak.aperture * 9500));
    beakFilter.frequency.setValueAtTime(cutoff, now);
    beakFilter.Q.setValueAtTime(0.9, now);

    const envGain = this.ctx.createGain();
    const peakAmp = Math.min(0.42, 0.22 * airsacs.pressure);
    envGain.gain.setValueAtTime(0.0001, now);
    envGain.gain.exponentialRampToValueAtTime(peakAmp, now + 0.025);

    tracheaFilter.connect(throatFilter);
    throatFilter.connect(beakFilter);
    beakFilter.connect(envGain);
    envGain.connect(this.masterGain);

    const nodesToStop = [];
    const voiceRefs = {
      baseNoteHz,
      label,
      isWaterfowl,
      tracheaFilter,
      throatFilter,
      beakFilter,
      envGain,
      nodesToStop
    };

    if (isWaterfowl) {
      const osc = this.ctx.createOscillator();
      osc.type = 'sawtooth';
      // Organic attack pitch glide
      osc.frequency.setValueAtTime(freqHz * 0.92, now);
      osc.frequency.exponentialRampToValueAtTime(freqHz, now + 0.032);

      const roughOsc = this.ctx.createOscillator();
      const roughGain = this.ctx.createGain();
      const roughMap = {
        cuervo: 34,
        goose: 42,
        duck: 58,
        gaviota: 64,
        guacamaya: 72,
        guacharo: 82
      };
      const roughHz = roughMap[this.speciesKey] ?? 58;
      roughOsc.frequency.setValueAtTime(roughHz, now);
      roughGain.gain.setValueAtTime(freqHz * 0.11 * (0.4 + syrinx.harmonicRichness), now);
      roughOsc.connect(roughGain);
      roughGain.connect(osc.frequency);

      const nasalFilter = this.ctx.createBiquadFilter();
      nasalFilter.type = 'bandpass';
      const nasalHz = Math.min(11500, targetFilterFreq * (0.75 + 0.5 * throat.openness) / Math.sqrt(trachea.lengthFactor));
      nasalFilter.frequency.setValueAtTime(nasalHz, now);
      nasalFilter.Q.setValueAtTime(2.4 + (1 - beak.aperture) * 2.2, now);

      const nasalFilter2 = this.ctx.createBiquadFilter();
      nasalFilter2.type = 'bandpass';
      nasalFilter2.frequency.setValueAtTime(Math.min(12500, nasalHz * 2.1), now);
      nasalFilter2.Q.setValueAtTime(3.8, now);

      const nasal2Gain = this.ctx.createGain();
      nasal2Gain.gain.setValueAtTime(0.55, now);

      osc.connect(nasalFilter);
      osc.connect(nasalFilter2);
      nasalFilter.connect(tracheaFilter);
      nasalFilter2.connect(nasal2Gain);
      nasal2Gain.connect(tracheaFilter);
      osc.start(now);
      roughOsc.start(now);
      nodesToStop.push(osc, roughOsc);

      voiceRefs.oscL = osc;
      voiceRefs.roughGain = roughGain;
      voiceRefs.nasalFilter = nasalFilter;
      voiceRefs.nasalFilter2 = nasalFilter2;
    } else {
      const oscL = this.ctx.createOscillator();
      oscL.type = syrinx.harmonicRichness > 0.45 ? 'triangle' : 'sine';
      // Organic bird-like attack chirp glide
      oscL.frequency.setValueAtTime(freqHz * 0.93, now);
      oscL.frequency.exponentialRampToValueAtTime(freqHz, now + 0.024);

      const fmOsc = this.ctx.createOscillator();
      const fmGain = this.ctx.createGain();
      fmOsc.frequency.setValueAtTime(freqHz * 2.0, now);
      fmGain.gain.setValueAtTime(freqHz * syrinx.harmonicRichness * 0.25, now);
      fmOsc.connect(fmGain);
      fmGain.connect(oscL.frequency);

      const vibOsc = this.ctx.createOscillator();
      const vibGain = this.ctx.createGain();
      vibOsc.frequency.setValueAtTime(head.vibratoRate, now);
      vibGain.gain.setValueAtTime(0.0001, now);
      vibGain.gain.linearRampToValueAtTime(freqHz * 0.038 * head.vibratoDepth, now + 0.08);
      vibOsc.connect(vibGain);
      vibGain.connect(oscL.frequency);
      vibOsc.start(now);
      nodesToStop.push(vibOsc);

      const oscR = this.ctx.createOscillator();
      const gainR = this.ctx.createGain();
      oscR.type = 'sine';
      oscR.frequency.setValueAtTime(freqHz * 1.25, now);
      gainR.gain.setValueAtTime(syrinx.dualVoice > 0.05 ? syrinx.dualVoice * 0.48 : 0, now);
      oscR.connect(gainR);
      gainR.connect(tracheaFilter);
      oscR.start(now);
      nodesToStop.push(oscR);

      oscL.connect(tracheaFilter);
      oscL.start(now);
      fmOsc.start(now);
      nodesToStop.push(oscL, fmOsc);

      voiceRefs.oscL = oscL;
      voiceRefs.oscR = oscR;
      voiceRefs.gainR = gainR;
      voiceRefs.fmOsc = fmOsc;
      voiceRefs.fmGain = fmGain;
      voiceRefs.vibOsc = vibOsc;
      voiceRefs.vibGain = vibGain;
    }

    const noiseSrc = this.ctx.createBufferSource();
    noiseSrc.buffer = this.noiseBuffer;
    noiseSrc.loop = true;
    const noiseFilter = this.ctx.createBiquadFilter();
    noiseFilter.type = 'bandpass';
    noiseFilter.frequency.setValueAtTime(Math.min(8000, targetFilterFreq * 1.1), now);
    noiseFilter.Q.setValueAtTime(2.5, now);
    const noiseGain = this.ctx.createGain();
    noiseGain.gain.setValueAtTime(0.01 * airsacs.pressure * (0.4 + syrinx.harmonicRichness), now);
    noiseSrc.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(beakFilter);
    noiseSrc.start(now);
    nodesToStop.push(noiseSrc);

    voiceRefs.noiseFilter = noiseFilter;
    voiceRefs.noiseGain = noiseGain;

    this.activeNotes.set(noteId, voiceRefs);
    this.telemetry.pitchHz = freqHz;
    if (label) {
      this._updatePhraseLabel(`Nota: ${label} (${Math.round(freqHz)} Hz)`);
    }
  }

  /**
   * Updates all sustained notes in real time when sliders change.
   */
  updateLiveParams() {
    if (!this.ctx || this.activeNotes.size === 0) return;
    const now = this.ctx.currentTime;
    const { syrinx, trachea, throat, beak, airsacs, head } = this.params;

    for (const v of this.activeNotes.values()) {
      const freqHz = this.getTransposedNoteFreq(v.baseNoteHz);
      const targetFilterFreq = v.isWaterfowl ? Math.min(12000, Math.max(950, freqHz * 1.35)) : freqHz;

      v.tracheaFilter.frequency.setTargetAtTime(
        Math.max(250, Math.min(6000, 1900 / trachea.lengthFactor)),
        now,
        0.03
      );
      v.tracheaFilter.Q.setTargetAtTime(1.5 + trachea.resonance * 6, now, 0.03);
      v.tracheaFilter.gain.setTargetAtTime(trachea.resonance * 8, now, 0.03);

      v.throatFilter.frequency.setTargetAtTime(
        Math.min(12000, targetFilterFreq * (0.85 + 0.3 * throat.filterTracking)),
        now,
        0.03
      );
      v.throatFilter.Q.setTargetAtTime(0.6 + (1 - throat.openness) * 3.2, now, 0.03);

      const cutoff = Math.min(14000, Math.max(targetFilterFreq * 1.6, 1600 + beak.aperture * 9500));
      v.beakFilter.frequency.setTargetAtTime(cutoff, now, 0.03);

      const peakAmp = Math.min(0.42, 0.22 * airsacs.pressure);
      v.envGain.gain.setTargetAtTime(peakAmp, now, 0.03);
      v.noiseGain.gain.setTargetAtTime(0.01 * airsacs.pressure * (0.4 + syrinx.harmonicRichness), now, 0.03);
      v.noiseFilter.frequency.setTargetAtTime(Math.min(8000, targetFilterFreq * 1.1), now, 0.03);

      if (v.isWaterfowl) {
        v.oscL.frequency.setTargetAtTime(freqHz, now, 0.025);
        v.roughGain.gain.setTargetAtTime(freqHz * 0.11 * (0.4 + syrinx.harmonicRichness), now, 0.03);
        const nasalHz = Math.min(11500, targetFilterFreq * (0.75 + 0.5 * throat.openness) / Math.sqrt(trachea.lengthFactor));
        v.nasalFilter.frequency.setTargetAtTime(nasalHz, now, 0.03);
        v.nasalFilter.Q.setTargetAtTime(2.4 + (1 - beak.aperture) * 2.2, now, 0.03);
        if (v.nasalFilter2) {
          v.nasalFilter2.frequency.setTargetAtTime(Math.min(12500, nasalHz * 2.1), now, 0.03);
        }
      } else {
        v.oscL.frequency.setTargetAtTime(freqHz, now, 0.025);
        v.oscR.frequency.setTargetAtTime(freqHz * 1.25, now, 0.025);
        v.gainR.gain.setTargetAtTime(syrinx.dualVoice > 0.05 ? syrinx.dualVoice * 0.48 : 0, now, 0.03);
        v.fmOsc.frequency.setTargetAtTime(freqHz * 2.0, now, 0.025);
        v.fmGain.gain.setTargetAtTime(freqHz * syrinx.harmonicRichness * 0.25, now, 0.03);
        v.vibOsc.frequency.setTargetAtTime(head.vibratoRate, now, 0.03);
        v.vibGain.gain.setTargetAtTime(freqHz * 0.038 * head.vibratoDepth, now, 0.03);
      }

      if (v.label) {
        this._updatePhraseLabel(`Nota: ${v.label} (${Math.round(freqHz)} Hz)`);
      }
    }
  }

  stopNote(noteId) {
    const voice = this.activeNotes.get(noteId);
    if (!voice || !this.ctx) return;

    const now = this.ctx.currentTime;
    const { envGain, nodesToStop } = voice;
    envGain.gain.cancelScheduledValues(now);
    envGain.gain.setValueAtTime(Math.max(0.0001, envGain.gain.value), now);
    envGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.08);

    nodesToStop.forEach((node) => {
      try {
        node.stop(now + 0.09);
      } catch (_) {
        // Node may already be stopped
      }
    });

    this.activeNotes.delete(noteId);
    if (this.activeNotes.size === 0 && !this.isPlaying) {
      this._updatePhraseLabel('En espera');
    }
  }

  stopAllNotes() {
    for (const id of [...this.activeNotes.keys()]) {
      this.stopNote(id);
    }
  }

  /**
   * Soft ambient nature soundscape (forest wind or pond water) routed directly
   * to destination so it does not clutter the bioacoustic spectrogram.
   */
  setAmbience(enabled, habitat = this.ambienceHabitat) {
    this.ambienceEnabled = enabled;
    this.ambienceHabitat = habitat;
    if (!enabled && !this.ctx) return;

    this.ensureContext();
    const now = this.ctx.currentTime;

    if (enabled && !this.ambienceSource) {
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      src.loop = true;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.Q.value = 1.2;

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.0001, now);

      const lfo = this.ctx.createOscillator();
      const lfoGain = this.ctx.createGain();
      lfo.frequency.value = 0.16;
      lfoGain.gain.value = 180;
      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);

      src.start(now);
      lfo.start(now);

      this.ambienceSource = src;
      this.ambienceFilter = filter;
      this.ambienceGain = gain;
      this.ambienceLfo = lfo;
    }

    if (this.ambienceFilter && this.ambienceGain) {
      const centerHz = habitat === 'pond' ? 360 : 1050;
      this.ambienceFilter.frequency.setTargetAtTime(centerHz, now, 0.25);
      this.ambienceGain.gain.setTargetAtTime(enabled ? 0.065 : 0.0001, now, 0.25);
    }
  }

  /**
   * Records real-time PCM audio from the analyser node and exports a WAV Blob.
   */
  startWavRecording() {
    this.ensureContext();
    if (this.isRecordingWav) return;

    this.recordedChunks = [];
    this.isRecordingWav = true;

    const proc = this.ctx.createScriptProcessor(4096, 1, 1);
    const silent = this.ctx.createGain();
    silent.gain.value = 0;

    proc.onaudioprocess = (e) => {
      if (!this.isRecordingWav) return;
      const input = e.inputBuffer.getChannelData(0);
      this.recordedChunks.push(new Float32Array(input));
    };

    this.analyser.connect(proc);
    proc.connect(silent);
    silent.connect(this.ctx.destination);

    this.recorderNode = proc;
    this.recorderSilentGain = silent;
  }

  stopWavRecording() {
    if (!this.isRecordingWav) return null;
    this.isRecordingWav = false;

    if (this.recorderNode) {
      this.analyser.disconnect(this.recorderNode);
      this.recorderNode.disconnect();
      this.recorderNode = null;
    }
    if (this.recorderSilentGain) {
      this.recorderSilentGain.disconnect();
      this.recorderSilentGain = null;
    }

    return this._encodeWavBlob(this.recordedChunks, this.ctx.sampleRate);
  }

  _encodeWavBlob(chunks, sampleRate) {
    const totalLength = chunks.reduce((sum, c) => sum + c.length, 0);
    const buffer = new ArrayBuffer(44 + totalLength * 2);
    const view = new DataView(buffer);

    const writeStr = (offset, str) => {
      for (let i = 0; i < str.length; i++) {
        view.setUint8(offset + i, str.charCodeAt(i));
      }
    };

    writeStr(0, 'RIFF');
    view.setUint32(4, 36 + totalLength * 2, true);
    writeStr(8, 'WAVE');
    writeStr(12, 'fmt ');
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true); // PCM
    view.setUint16(22, 1, true); // Mono
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    writeStr(36, 'data');
    view.setUint32(40, totalLength * 2, true);

    let offset = 44;
    for (const chunk of chunks) {
      for (let i = 0; i < chunk.length; i++) {
        const s = Math.max(-1, Math.min(1, chunk[i]));
        view.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7fff, true);
        offset += 2;
      }
    }

    return new Blob([buffer], { type: 'audio/wav' });
  }

  /**
   * Simulates low-frequency urban traffic noise (80–600 Hz) routed directly to the
   * spectrogram analyser so masking is visible without falsely animating the bird's beak.
   */
  setUrbanNoise(level) {
    this.urbanNoiseLevel = level;
    if (level <= 0.01 && !this.urbanNoiseSource) return;

    this.ensureContext();
    const now = this.ctx.currentTime;

    if (level > 0.01 && !this.urbanNoiseSource) {
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      src.loop = true;

      const lowpass = this.ctx.createBiquadFilter();
      lowpass.type = 'lowpass';
      lowpass.frequency.value = 560;
      lowpass.Q.value = 1.1;

      const rumble = this.ctx.createBiquadFilter();
      rumble.type = 'peaking';
      rumble.frequency.value = 180;
      rumble.Q.value = 1.0;
      rumble.gain.value = 6;

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.0001, now);

      src.connect(lowpass);
      lowpass.connect(rumble);
      rumble.connect(gain);
      gain.connect(this.analyser);
      src.start(now);

      this.urbanNoiseSource = src;
      this.urbanNoiseGain = gain;
    }

    if (this.urbanNoiseGain) {
      const targetGain = level > 0.01 ? level * 0.42 : 0.0001;
      this.urbanNoiseGain.gain.setTargetAtTime(targetGain, now, 0.12);
    }
  }

  /**
   * Plays an ecosystem chorus with multiple bird species interleaved in real time
   * to demonstrate Acoustic Niche partitioning on the spectrogram.
   */
  startChorus(speciesKeys) {
    this.ensureContext();
    this.stopChorus();
    if (!Array.isArray(speciesKeys) || speciesKeys.length === 0) return;

    this.isChorusPlaying = true;
    const panPositions = [-0.65, 0, 0.65];

    const scheduleBird = (spKey, delayMs, birdIdx) => {
      const timerId = setTimeout(() => {
        if (!this.isChorusPlaying) return;
        const preset = SPECIES_PRESETS[spKey];
        if (!preset) return;

        const savedSpecies = this.speciesKey;
        const savedParams = this.params;
        const savedPan = this.currentPan;
        const prevPhraseHandler = this.onPhraseChange;
        let dur = 0.8;

        try {
          this.speciesKey = spKey;
          this.params = JSON.parse(JSON.stringify(preset));
          this.currentPan = panPositions[birdIdx % panPositions.length];
          this.onPhraseChange = null;
          dur = this._playRandomPhrase();
        } finally {
          this.speciesKey = savedSpecies;
          this.params = savedParams;
          this.currentPan = savedPan;
          this.onPhraseChange = prevPhraseHandler;
        }

        if (this.onChorusTrigger) {
          this.onChorusTrigger(spKey, this.telemetry.phraseLabel);
        }

        const nextDelayMs = (dur + (0.9 + Math.random() * 1.6) / this.playbackSpeed) * 1000;
        scheduleBird(spKey, nextDelayMs, birdIdx);
      }, delayMs);

      this.chorusTimers.push(timerId);
    };

    speciesKeys.forEach((spKey, idx) => {
      scheduleBird(spKey, idx * 650, idx);
    });
  }

  stopChorus() {
    this.isChorusPlaying = false;
    this.chorusTimers.forEach((id) => clearTimeout(id));
    this.chorusTimers = [];
  }
}
