// A quiet, eight-bar loop. The first click creates the entire audio graph.
(() => {
  const button = document.querySelector('#sound');
  const Audio = window.AudioContext || window.webkitAudioContext;
  if (!button) return;
  if (!Audio) {
    button.hidden = true;
    return;
  }

  const beat = 60 / 76;
  // Bass note, electric piano voicing, and a short upper melody in MIDI notes.
  const score = [
    [41, [57, 60, 64, 67], [72, 76, 74]],
    [40, [55, 59, 62, 67], [71, 67]],
    [38, [53, 57, 60, 64], [69, 72, 76]],
    [43, [53, 59, 64, 69], [74]],
    [36, [52, 55, 59, 62], [67, 71, 74]],
    [45, [55, 60, 64, 71], [72, 76]],
    [38, [53, 57, 60, 64], [77, 76, 72]],
    [43, [53, 57, 59, 64], [71, 69]],
  ];
  let ctx, volume, keys, brush, timer, sleep;
  let next = 0,
    bar = 0,
    enabled = false;

  function setup() {
    ctx = new Audio();
    volume = ctx.createGain();
    volume.gain.value = 0;
    volume.connect(ctx.destination);
    keys = ctx.createPeriodicWave(new Float32Array(5), new Float32Array([0, 1, 0.24, 0.11, 0.04]));
    // A short, filtered noise burst for the brushed snare and hi-hat.
    brush = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.16), ctx.sampleRate);
    const data = brush.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    ctx.onstatechange = () => {
      if (ctx.state === 'running') schedule();
    };
  }

  function play(source, time, peak, length, attack, cutoff) {
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0, time);
    gain.gain.linearRampToValueAtTime(peak, time + attack);
    gain.gain.exponentialRampToValueAtTime(0.00001, time + length);
    if (cutoff) {
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = cutoff;
      source.connect(filter).connect(gain);
    } else source.connect(gain);
    gain.connect(volume);
    source.start(time);
    source.stop(time + length);
  }

  function note(pitch, time, peak, length) {
    const voice = ctx.createOscillator();
    voice.setPeriodicWave(keys);
    voice.frequency.value = 440 * 2 ** ((pitch - 69) / 12);
    play(voice, time, peak, length, 0.018);
  }

  function measure(time) {
    const [root, chord, melody] = score[bar];
    const at = (n) => time + n * beat;
    chord.forEach((pitch, i) => {
      note(pitch, time + i * 0.024, 0.081, 5.6);
      note(pitch, at(2.57) + i * 0.014, 0.037, 2.3);
    });
    melody.forEach((pitch, i) => {
      const start = at([0.56, 1.56, 2][i]);
      note(pitch, start, 0.069, 2.9);
      note(pitch, start + 0.75 * beat, 0.014, 2);
    });
    note(root, time, 0.15, 3.8);
    note(root + 7, at(2.04), 0.094, 2.1);
    for (const offset of [0, 2.56]) {
      const kick = ctx.createOscillator();
      kick.frequency.setValueAtTime(124, at(offset));
      kick.frequency.exponentialRampToValueAtTime(49, at(offset) + 0.086);
      play(kick, at(offset), 0.22, 0.48, 0.006);
    }
    for (const offset of [0.56, 1.04, 1.56, 2.56, 3.04, 3.56]) {
      const hit = ctx.createBufferSource();
      hit.buffer = brush;
      const snare = offset % 1 < 0.1;
      play(hit, at(offset), snare ? 0.064 : 0.018, snare ? 0.16 : 0.091, 0.004, snare ? 1180 : 5200);
    }
    bar = (bar + 1) % score.length;
  }

  function schedule() {
    if (!enabled || document.hidden || ctx.state !== 'running') return;
    if (next <= ctx.currentTime + 0.32) {
      next = Math.max(next, ctx.currentTime + 0.045);
      measure(next);
      next += 4 * beat;
    }
  }

  function sync() {
    clearInterval(timer);
    clearTimeout(sleep);
    if (!ctx) return;
    if (enabled && !document.hidden) {
      ctx.resume().catch(disable);
      volume.gain.setTargetAtTime(0.38, ctx.currentTime, 0.12);
      schedule();
      timer = setInterval(schedule, 125);
    } else {
      volume.gain.setTargetAtTime(0, ctx.currentTime, 0.025);
      sleep = setTimeout(() => ctx.suspend().catch(() => {}), 170);
    }
  }

  function disable() {
    enabled = false;
    clearInterval(timer);
    button.hidden = true;
  }

  button.addEventListener('click', () => {
    try {
      if (!ctx) setup();
      enabled = !enabled;
      button.setAttribute('aria-pressed', String(enabled));
      button.querySelector('.sound-label').textContent = enabled ? 'Sound on' : 'Sound off';
      sync();
    } catch {
      disable();
    }
  });
  document.addEventListener('visibilitychange', sync);
})();
