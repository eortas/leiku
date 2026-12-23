// Sintetizador Web Audio con efectos táctiles + banda sonora procedural en 4 estilos (0 KB de MP3)
window.LeikuAudio = (() => {
  let ctx = null;
  let sfxEnabled = true;
  let musicEnabled = false;
  let musicStyle = 0; // 0: Synthwave, 1: Piano, 2: Guitarra, 3: Rock
  let musicTimer = null;
  let stepIdx = 0;

  const STYLES = [
    // 0: Synthwave (bajo pulsante + arpegio neón en La menor)
    { bpm: 112, bass: [110, 110, 130.81, 130.81, 98, 98, 123.47, 110], lead: [440, 523.25, 659.25, 523.25, 392, 493.88, 587.33, 493.88], wave: "sawtooth", leadWave: "triangle" },
    // 1: Piano Noir (acordes suaves)
    { bpm: 78, bass: [130.81, 110, 146.83, 123.47], lead: [329.63, 392, 440, 349.23, 293.66, 349.23, 392, 329.63], wave: "sine", leadWave: "sine" },
    // 2: Guitarra acústica (arpegio cálido)
    { bpm: 92, bass: [146.83, 110, 130.81, 98], lead: [293.66, 349.23, 440, 587.33, 261.63, 329.63, 392, 523.25], wave: "triangle", leadWave: "triangle" },
    // 3: Rock detectivesco (pulso firme)
    { bpm: 126, bass: [82.41, 82.41, 98, 110, 82.41, 82.41, 123.47, 110], lead: [329.63, 329.63, 392, 440, 493.88, 440, 392, 329.63], wave: "sawtooth", leadWave: "square" }
  ];

  function ensureCtx() {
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

  function playNoteRaw(freq, dur, type, vol, delay = 0, endFreq = null) {
    const c = ensureCtx();
    if (!c) return;
    const now = c.currentTime + delay;
    const osc = c.createOscillator();
    const gain = c.createGain();
    const filter = c.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(type === "sawtooth" || type === "square" ? 1100 : 3200, now);

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== null) osc.frequency.exponentialRampToValueAtTime(endFreq, now + dur);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(vol, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(c.destination);
    osc.start(now);
    osc.stop(now + dur + 0.03);
  }

  function tone(freq, dur, type = "sine", vol = 0.12, delay = 0, endFreq = null) {
    if (!sfxEnabled) return;
    playNoteRaw(freq, dur, type, vol, delay, endFreq);
  }

  function stopMusic() {
    if (musicTimer) {
      clearInterval(musicTimer);
      musicTimer = null;
    }
  }

  function startMusic() {
    stopMusic();
    if (!musicEnabled) return;
    const st = STYLES[musicStyle % STYLES.length];
    const stepMs = Math.round((60000 / st.bpm) / 2);
    musicTimer = setInterval(() => {
      if (!musicEnabled || document.hidden) return;
      const bFreq = st.bass[stepIdx % st.bass.length];
      const lFreq = st.lead[stepIdx % st.lead.length];
      if (stepIdx % 2 === 0) {
        playNoteRaw(bFreq, (stepMs * 1.8) / 1000, st.wave, 0.045);
      }
      playNoteRaw(lFreq, (stepMs * 1.2) / 1000, st.leadWave, 0.032);
      stepIdx++;
    }, stepMs);
  }

  return {
    setEnabled(val) { sfxEnabled = Boolean(val); },
    isEnabled() { return sfxEnabled; },
    setMusicEnabled(val) {
      musicEnabled = Boolean(val);
      if (musicEnabled) startMusic();
      else stopMusic();
    },
    setMusicStyle(idx) {
      musicStyle = Number(idx) || 0;
      if (musicEnabled) startMusic();
    },
    unlock() {
      ensureCtx();
      if (musicEnabled && !musicTimer) startMusic();
    },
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
