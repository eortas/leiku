// Sintetizador Web Audio ligero para efectos táctiles neon-noir (0 KB de audio externo)
window.LeikuAudio = (() => {
  let ctx = null;
  let enabled = true;

  function ensureCtx() {
    if (!enabled) return null;
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function tone(freq, dur, type = "sine", vol = 0.12, delay = 0, endFreq = null) {
    const c = ensureCtx();
    if (!c) return;
    const now = c.currentTime + delay;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== null) {
      osc.frequency.exponentialRampToValueAtTime(endFreq, now + dur);
    }
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(vol, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  }

  return {
    setEnabled(val) { enabled = Boolean(val); },
    isEnabled() { return enabled; },
    unlock() { ensureCtx(); },
    playSelect() { tone(520, 0.07, "triangle", 0.08, 0, 680); },
    playPlace() {
      tone(330, 0.09, "triangle", 0.12, 0, 520);
      tone(660, 0.11, "sine", 0.08, 0.04);
    },
    playMarkX() { tone(240, 0.08, "sawtooth", 0.06, 0, 170); },
    playNote() { tone(780, 0.06, "sine", 0.07, 0, 920); },
    playError() {
      tone(160, 0.14, "sawtooth", 0.12, 0, 110);
      tone(130, 0.16, "sawtooth", 0.1, 0.09, 95);
    },
    playHint() {
      tone(587, 0.12, "sine", 0.1, 0);
      tone(880, 0.18, "triangle", 0.1, 0.08);
    },
    playVictory() {
      const notes = [440, 554.37, 659.25, 880];
      notes.forEach((f, i) => tone(f, 0.28, "triangle", 0.12, i * 0.085));
      tone(1108.73, 0.45, "sine", 0.09, 0.36);
    }
  };
})();
