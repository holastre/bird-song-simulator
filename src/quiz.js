/**
 * Interactive "Guess the Bird" bioacoustic quiz controller.
 * Manages round generation, progressive hints, scoring, and best-streak persistence.
 */

const BEST_STREAK_KEY = 'birdSimQuizBestStreak';

export class BirdQuizGame {
  constructor() {
    this.active = false;
    this.roundResolved = false;
    this.targetKey = null;
    this.lastTargetKey = null;
    this.options = [];
    this.hintsUsed = 0;
    this.score = 0;
    this.streak = 0;
    this.bestStreak = this._loadBestStreak();
  }

  _loadBestStreak() {
    try {
      const saved = Number(localStorage.getItem(BEST_STREAK_KEY));
      return Number.isFinite(saved) && saved > 0 ? saved : 0;
    } catch (_) {
      return 0;
    }
  }

  _saveBestStreak(val) {
    try {
      localStorage.setItem(BEST_STREAK_KEY, String(val));
    } catch (_) {
      // Ignore storage errors in restricted contexts
    }
  }

  startRound(speciesKeys) {
    const candidates = speciesKeys.filter((k) => k !== this.lastTargetKey);
    const pool = candidates.length > 0 ? candidates : speciesKeys;
    this.targetKey = pool[Math.floor(Math.random() * pool.length)];
    this.lastTargetKey = this.targetKey;

    const distractors = speciesKeys
      .filter((k) => k !== this.targetKey)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);

    this.options = [this.targetKey, ...distractors].sort(() => Math.random() - 0.5);
    this.roundResolved = false;
    this.hintsUsed = 0;

    return {
      targetKey: this.targetKey,
      options: this.options,
      hintsUsed: this.hintsUsed
    };
  }

  revealNextHint(educationMap) {
    if (this.roundResolved || this.hintsUsed >= 2) return null;
    const edu = educationMap[this.targetKey];
    if (!edu) return null;

    this.hintsUsed += 1;
    if (this.hintsUsed === 1) {
      return `Pista 1 · Región: ${edu.region} · Hábitat: ${edu.habitatLabel}`;
    }
    return `Pista 2 · Rango: ${edu.freqRange} · ${edu.bioClue || edu.bioacoustics}`;
  }

  submitAnswer(chosenKey) {
    if (this.roundResolved) return null;
    this.roundResolved = true;

    const correct = chosenKey === this.targetKey;
    let pointsEarned = 0;

    if (correct) {
      pointsEarned = this.hintsUsed === 0 ? 10 : this.hintsUsed === 1 ? 7 : 5;
      this.score += pointsEarned;
      this.streak += 1;
      if (this.streak > this.bestStreak) {
        this.bestStreak = this.streak;
        this._saveBestStreak(this.bestStreak);
      }
    } else {
      this.streak = 0;
    }

    return {
      correct,
      pointsEarned,
      targetKey: this.targetKey,
      score: this.score,
      streak: this.streak,
      bestStreak: this.bestStreak
    };
  }
}
