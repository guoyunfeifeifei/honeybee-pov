// Procedural ambience: hive hum, wind, birds, soft pads. No audio files.
export function createAudio() {
  let ctx = null, master = null, windGain = null, windFilter = null, padGain = null, padOscs = [], humGain = null, humOscs = [], buzzGain = null, buzzOscs = [];
  let timer = null, enabled = false, mode = 'meadow';
  const modes = {
    hive: { wind: 0.06, windF: 300, pad: 0.05, padF: [110, 164.8, 220, 329.6], hum: 0.065, humF: [146.8, 220, 293.7], birds: 0.0, buzz: 0.015, buzzF: 196, cricket: 0.0 },
    meadow: { wind: 0.20, windF: 560, pad: 0.038, padF: [130.8, 196, 261.6, 392], hum: 0.012, humF: [146.8, 220, 293.7], birds: 0.8, buzz: 0.020, buzzF: 214, cricket: 0.12 },
    sunflower: { wind: 0.14, windF: 480, pad: 0.042, padF: [123.5, 185, 261.6, 370], hum: 0.010, humF: [146.8, 220, 293.7], birds: 0.55, buzz: 0.030, buzzF: 228, cricket: 0.10 },
    honey: { wind: 0.05, windF: 280, pad: 0.050, padF: [110, 164.8, 246.9, 329.6], hum: 0.060, humF: [146.8, 220, 293.7], birds: 0.0, buzz: 0.012, buzzF: 205, cricket: 0.0 },
  };
  function noiseBuffer(sec = 4) {
    const len = Math.floor(ctx.sampleRate * sec), buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < len; i++) {
      const w = Math.random() * 2 - 1;
      b0 = 0.997 * b0 + w * 0.1; b1 = 0.963 * b1 + w * 0.28; b2 = 0.57 * b2 + w * 0.9;
      d[i] = (b0 + b1 + b2 + w * 0.18) * 0.16;
    }
    const fade = Math.floor(ctx.sampleRate * 0.08);
    for (let i = 0; i < fade; i++) { const a = i / fade; d[i] = d[i] * a + d[len - fade + i] * (1 - a); }
    return buf;
  }
  function init() {
    if (ctx) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    ctx = new AC(); master = ctx.createGain(); master.gain.value = 0; master.connect(ctx.destination);
    // wind
    const src = ctx.createBufferSource(); src.buffer = noiseBuffer(5); src.loop = true;
    windFilter = ctx.createBiquadFilter(); windFilter.type = 'lowpass'; windFilter.frequency.value = 500; windFilter.Q.value = 0.55;
    windGain = ctx.createGain(); windGain.gain.value = 0.15; src.connect(windFilter); windFilter.connect(windGain); windGain.connect(master); src.start();
    const lfo = ctx.createOscillator(); lfo.frequency.value = 0.08; const lg = ctx.createGain(); lg.gain.value = 190; lfo.connect(lg); lg.connect(windFilter.frequency); lfo.start();
    const lfo2 = ctx.createOscillator(); lfo2.frequency.value = 0.11; const lg2 = ctx.createGain(); lg2.gain.value = 0.06; lfo2.connect(lg2); lg2.connect(windGain.gain); lfo2.start();
    // warm pad
    padGain = ctx.createGain(); padGain.gain.value = 0.04; padGain.connect(master);
    [130.8, 196, 261.6, 392].forEach((f, i) => {
      const o = ctx.createOscillator(); o.type = i === 1 ? 'triangle' : 'sine'; o.frequency.value = f;
      const g = ctx.createGain(); g.gain.value = i === 2 ? 0.30 : 0.42;
      const det = ctx.createOscillator(); det.frequency.value = 0.07 + i * 0.045; const dg = ctx.createGain(); dg.gain.value = f * 0.003; det.connect(dg); dg.connect(o.frequency); det.start();
      o.connect(g); g.connect(padGain); o.start(); padOscs.push(o); padOscs.push({ g });
    });
    // hive hum: detuned saw/triangle chord through lowpass
    humGain = ctx.createGain(); humGain.gain.value = 0.01;
    const humFilter = ctx.createBiquadFilter(); humFilter.type = 'lowpass'; humFilter.frequency.value = 620; humFilter.Q.value = 0.7;
    humGain.connect(humFilter); humFilter.connect(master);
    [146.8, 220, 293.7].forEach((f, i) => {
      const o = ctx.createOscillator(); o.type = i === 0 ? 'sawtooth' : 'triangle'; o.frequency.value = f;
      const g = ctx.createGain(); g.gain.value = i === 0 ? 0.26 : 0.22;
      // slow wobble like many wings
      const trem = ctx.createOscillator(); trem.frequency.value = 3.1 + i * 1.37; const tg = ctx.createGain(); tg.gain.value = 2.2 + i; trem.connect(tg); tg.connect(o.frequency); trem.start();
      o.connect(g); g.connect(humGain); o.start(); humOscs.push(o);
    });
    // single nearby bee buzz: AM modulated bandpassed saw
    buzzGain = ctx.createGain(); buzzGain.gain.value = 0.0;
    const buzzFilter = ctx.createBiquadFilter(); buzzFilter.type = 'bandpass'; buzzFilter.frequency.value = 430; buzzFilter.Q.value = 2.6;
    buzzGain.connect(buzzFilter); buzzFilter.connect(master);
    [1, 2.006, 3.01].forEach((mult, i) => {
      const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = 214 * mult;
      const g = ctx.createGain(); g.gain.value = i === 0 ? 0.5 : i === 1 ? 0.22 : 0.1;
      const fm = ctx.createOscillator(); fm.type = 'sawtooth'; fm.frequency.value = 27 + i; const fmg = ctx.createGain(); fmg.gain.value = 1.6; fm.connect(fmg); fmg.connect(o.frequency); fm.start();
      o.connect(g); g.connect(buzzGain); o.start(); buzzOscs.push(o);
    });
    timer = setInterval(tick, 900);
  }
  function tone({ f0, f1, dur, type = 'sine', gain = 0.03, when = 0 }) {
    const t = ctx.currentTime + when; const o = ctx.createOscillator(); o.type = type; const g = ctx.createGain();
    o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(30, f1), t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(gain, t + Math.min(0.03, dur * 0.3)); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + 0.04);
  }
  function chirp() {
    const M = modes[mode];
    if (Math.random() < 0.6 && M.birds > 0.05) {
      // small songbird phrase
      const base = 2300 + Math.random() * 1900; const notes = 2 + Math.floor(Math.random() * 4);
      for (let i = 0; i < notes; i++) { const f0 = base * (0.86 + Math.random() * 0.4), f1 = f0 * (0.72 + Math.random() * 0.75); tone({ f0, f1, dur: 0.06 + Math.random() * 0.1, type: 'sine', gain: (0.015 + Math.random() * 0.014) * M.birds, when: i * (0.09 + Math.random() * 0.05) }); }
    } else if (M.cricket > 0.05) {
      const reps = 2 + Math.floor(Math.random() * 3);
      for (let r = 0; r < reps; r++) for (let i = 0; i < 4; i++) tone({ f0: 4200 + Math.random() * 260, f1: 3950, dur: 0.018, type: 'triangle', gain: 0.008 * M.cricket, when: r * 0.38 + i * 0.034 });
    }
  }
  function tick() { if (!enabled || !ctx) return; const M = modes[mode]; if (Math.random() < 0.7) chirp(); }
  function apply(M, t = 1.2) {
    const now = ctx.currentTime;
    windGain.gain.cancelScheduledValues(now); windGain.gain.linearRampToValueAtTime(M.wind, now + t);
    windFilter.frequency.cancelScheduledValues(now); windFilter.frequency.linearRampToValueAtTime(M.windF, now + t);
    padGain.gain.cancelScheduledValues(now); padGain.gain.linearRampToValueAtTime(M.pad, now + t);
    humGain.gain.cancelScheduledValues(now); humGain.gain.linearRampToValueAtTime(M.hum, now + t);
    buzzGain.gain.cancelScheduledValues(now); buzzGain.gain.linearRampToValueAtTime(M.buzz, now + t);
    const padF = padOscs.filter((o) => o.frequency !== undefined); padF.forEach((o, i) => { if (M.padF[i]) o.frequency.linearRampToValueAtTime(M.padF[i], now + t * 1.2); });
    buzzOscs.forEach((o, i) => { o.frequency.linearRampToValueAtTime(M.buzzF * [1, 2.006, 3.01][i], now + t); });
  }
  return {
    get enabled() { return enabled; },
    async setEnabled(v) {
      if (v) { init(); if (ctx.state === 'suspended') await ctx.resume(); enabled = true; apply(modes[mode], 1.4); master.gain.cancelScheduledValues(ctx.currentTime); master.gain.linearRampToValueAtTime(0.9, ctx.currentTime + 1.3); }
      else if (ctx) { enabled = false; master.gain.cancelScheduledValues(ctx.currentTime); master.gain.linearRampToValueAtTime(0.0001, ctx.currentTime + 0.4); }
    },
    setMode(m) { mode = modes[m] ? m : 'meadow'; if (ctx && enabled) apply(modes[mode], 1.0); },
    dispose() { if (timer) clearInterval(timer); if (ctx) { try { ctx.close(); } catch (e) {} } ctx = null; },
  };
}
