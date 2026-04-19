/* ===== SID-style Chiptune Soundtrack (Web Audio API) =====
   Original composition — upbeat action-game vibe, C minor, 160 BPM,
   16-step drum grid, SID-ish pulse leads + triangle sub-bass. */

function Chiptune({ compact = false, bpm = 160 }) {
  const [playing, setPlaying] = React.useState(false);
  const ctxRef = React.useRef(null);
  const nodesRef = React.useRef({ stopFns: [] });
  const bpmRef = React.useRef(bpm);
  React.useEffect(() => { bpmRef.current = bpm; }, [bpm]);

  const freq = (semis) => 440 * Math.pow(2, semis / 12);
  // C minor. A4 = -9 from C5; we use semitones relative to A4.
  const N = {
    C3:-21, D3:-19, Eb3:-18, F3:-16, G3:-14, Ab3:-13, Bb3:-11,
    C4:-9,  D4:-7,  Eb4:-6,  F4:-4,  G4:-2,  Ab4:-1,  Bb4:1,
    C5:3,   D5:5,   Eb5:6,   F5:8,   G5:10,  Ab5:11,  Bb5:13, C6:15, D6:17, Eb6:18, G6:22,
    R:null,
  };

  // ---- Lead: driving action-game hook in C minor, 16th notes ----
  // Steps = 16th notes. Total 64 steps = 4 bars. Loops twice for 8-bar section.
  const L = (n, d=1) => [n, d];
  const lead = [
    // Bar 1 — ascending hook
    L('C5'),L('Eb5'),L('G5'),L('C6'), L('Bb5'),L('G5'),L('Eb5'),L('G5'),
    L('F5'),L('G5'),L('Bb5'),L('C6'), L('G5',2),L('Eb5',2),
    // Bar 2 — answer
    L('Ab5'),L('G5'),L('F5'),L('Eb5'), L('D5'),L('Eb5'),L('F5'),L('G5'),
    L('Eb5'),L('D5'),L('C5'),L('D5'), L('Eb5',2),L('G5',2),
    // Bar 3 — push higher
    L('C6'),L('D6'),L('Eb6'),L('D6'), L('C6'),L('Bb5'),L('G5'),L('Bb5'),
    L('C6'),L('Bb5'),L('Ab5'),L('G5'), L('F5',2),L('Eb5',2),
    // Bar 4 — cadence
    L('D5'),L('Eb5'),L('F5'),L('G5'), L('Ab5'),L('G5'),L('F5'),L('Eb5'),
    L('D5'),L('G4'),L('Bb4'),L('D5'), L('C5',4),
  ];

  // ---- Bass: classic SID pulsing 8ths following chord roots ----
  // Chord progression Cm / Abmaj / Fm / Gmaj (i - VI - iv - V)
  const bass = [
    // Bar 1 Cm
    L('C3'),L('C3'),L('C4'),L('C3'), L('G3'),L('C3'),L('Eb3'),L('C3'),
    L('C3'),L('C3'),L('C4'),L('C3'), L('G3'),L('Eb3'),L('C3'),L('C3'),
    // Bar 2 Ab
    L('Ab3'),L('Ab3'),L('Ab3'),L('Ab3'), L('Eb3'),L('Ab3'),L('C4'),L('Ab3'),
    L('Ab3'),L('Ab3'),L('Eb3'),L('Ab3'), L('C4'),L('Ab3'),L('Eb3'),L('Ab3'),
    // Bar 3 Fm
    L('F3'),L('F3'),L('F3'),L('F3'), L('C3'),L('F3'),L('Ab3'),L('F3'),
    L('F3'),L('F3'),L('C3'),L('F3'), L('Ab3'),L('F3'),L('C3'),L('F3'),
    // Bar 4 G
    L('G3'),L('G3'),L('G3'),L('G3'), L('D3'),L('G3'),L('Bb3'),L('G3'),
    L('G3'),L('D3'),L('G3'),L('Bb3'), L('D3'),L('G3'),L('D3'),L('G3'),
  ];

  // ---- Arp: chord arp on channel 2 (pulse), 16ths ----
  const arp = [
    // Cm: C Eb G C
    'C4','Eb4','G4','C5', 'C4','Eb4','G4','C5', 'C4','Eb4','G4','C5', 'C4','Eb4','G4','C5',
    // Ab: Ab C Eb Ab
    'Ab3','C4','Eb4','Ab4', 'Ab3','C4','Eb4','Ab4', 'Ab3','C4','Eb4','Ab4', 'Ab3','C4','Eb4','Ab4',
    // Fm: F Ab C F
    'F3','Ab3','C4','F4', 'F3','Ab3','C4','F4', 'F3','Ab3','C4','F4', 'F3','Ab3','C4','F4',
    // G: G B D G (use Bb for bluesy minor feel -> G Bb D G)
    'G3','Bb3','D4','G4', 'G3','Bb3','D4','G4', 'G3','Bb3','D4','G4', 'G3','Bb3','D4','G4',
  ];

  // ---- Drums: 16-step pattern per bar × 4 bars ----
  // k=kick, s=snare, h=closed hat, H=open hat, .=rest
  const drumBar = 'k.h.s.hkk.h.s.hH';
  const drumPat = drumBar.repeat(4);

  const start = async () => {
    if (!ctxRef.current) {
      ctxRef.current = new (window.AudioContext || window.webkitAudioContext)();
    }
    const ctx = ctxRef.current;
    if (ctx.state === 'suspended') await ctx.resume();

    const BPM = Math.max(20, Math.min(160, bpmRef.current || 160));
    const sixteenth = 60 / BPM / 4;
    const stopFns = [];

    const master = ctx.createGain();
    master.gain.value = 0.14;
    master.connect(ctx.destination);

    // SID-like warm filter
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass'; lp.frequency.value = 4200; lp.Q.value = 2;
    lp.connect(master);

    // A touch of "vibrato chip" feel using LFO on lead pitch
    const makeLfo = () => {
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.type = 'sine'; lfo.frequency.value = 5.5;
      lfoGain.gain.value = 3; // cents-ish via detune
      lfo.connect(lfoGain);
      lfo.start();
      stopFns.push(()=>{ try{lfo.stop();}catch(e){} });
      return lfoGain;
    };
    const lfoGain = makeLfo();

    // Square/pulse note with ADSR and slight PWM-ish shape via detuned pair
    const playPulse = (noteName, steps, when, vol = 0.12, duty = 'square', useLfo = false) => {
      if (!noteName || noteName === 'R') return;
      const dur = sixteenth * steps;
      const f = freq(N[noteName]);
      const g = ctx.createGain();
      // pseudo-pulse using two detuned squares (12.5% duty illusion)
      const o1 = ctx.createOscillator(); o1.type = 'square'; o1.frequency.value = f;
      const o2 = ctx.createOscillator(); o2.type = 'square'; o2.frequency.value = f; o2.detune.value = duty === 'narrow' ? 18 : 6;
      if (useLfo) lfoGain.connect(o1.detune);
      o1.connect(g); o2.connect(g);
      g.connect(lp);
      g.gain.setValueAtTime(0, when);
      g.gain.linearRampToValueAtTime(vol, when + 0.005);
      g.gain.linearRampToValueAtTime(vol * 0.55, when + 0.05);
      g.gain.setValueAtTime(vol * 0.55, when + Math.max(0.02, dur - 0.04));
      g.gain.exponentialRampToValueAtTime(0.0005, when + dur);
      o1.start(when); o2.start(when);
      o1.stop(when + dur + 0.02); o2.stop(when + dur + 0.02);
    };

    const playTri = (noteName, steps, when, vol = 0.28) => {
      if (!noteName || noteName === 'R') return;
      const dur = sixteenth * steps;
      const o = ctx.createOscillator(); o.type = 'triangle';
      o.frequency.value = freq(N[noteName]);
      const g = ctx.createGain();
      o.connect(g).connect(master);
      g.gain.setValueAtTime(0, when);
      g.gain.linearRampToValueAtTime(vol, when + 0.004);
      g.gain.linearRampToValueAtTime(vol * 0.85, when + 0.03);
      g.gain.setValueAtTime(vol * 0.85, when + Math.max(0.02, dur - 0.03));
      g.gain.exponentialRampToValueAtTime(0.001, when + dur);
      o.start(when); o.stop(when + dur + 0.02);
    };

    // Drums
    const kick = (t) => {
      const o = ctx.createOscillator(); const g = ctx.createGain();
      o.type = 'sine';
      o.frequency.setValueAtTime(160, t);
      o.frequency.exponentialRampToValueAtTime(45, t + 0.12);
      g.gain.setValueAtTime(0.45, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.14);
      o.connect(g).connect(master); o.start(t); o.stop(t + 0.15);
    };
    const snare = (t) => {
      const bufSize = ctx.sampleRate * 0.18;
      const buf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i=0;i<bufSize;i++) d[i] = (Math.random()*2-1) * Math.pow(1 - i/bufSize, 1.5);
      const src = ctx.createBufferSource(); src.buffer = buf;
      const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1800; bp.Q.value = 0.8;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.26, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.15);
      src.connect(bp).connect(g).connect(master);
      // tonal snap
      const o = ctx.createOscillator(); const og = ctx.createGain();
      o.type='triangle'; o.frequency.setValueAtTime(220, t);
      og.gain.setValueAtTime(0.14, t); og.gain.exponentialRampToValueAtTime(0.001, t+0.06);
      o.connect(og).connect(master); o.start(t); o.stop(t+0.07);
      src.start(t); src.stop(t + 0.18);
    };
    const hat = (t, open=false) => {
      const bufSize = ctx.sampleRate * (open?0.12:0.04);
      const buf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i=0;i<bufSize;i++) d[i] = Math.random()*2-1;
      const src = ctx.createBufferSource(); src.buffer = buf;
      const hp = ctx.createBiquadFilter(); hp.type='highpass'; hp.frequency.value = 8000;
      const g = ctx.createGain();
      g.gain.setValueAtTime(open?0.07:0.05, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + (open?0.12:0.04));
      src.connect(hp).connect(g).connect(master);
      src.start(t); src.stop(t + (open?0.13:0.05));
    };

    const STEPS = 64; // 4 bars × 16
    const schedulePattern = (when) => {
      // Lead
      let t = when;
      for (const [n, d] of lead) { playPulse(n, d, t, 0.11, 'square', true); t += sixteenth * d; }
      // Bass
      let tb = when;
      for (const [n, d] of bass) { playTri(n, d, tb, 0.3); tb += sixteenth * d; }
      // Arp (staccato 16ths)
      for (let i = 0; i < arp.length; i++) {
        playPulse(arp[i], 0.9, when + i * sixteenth, 0.055, 'narrow', false);
      }
      // Drums
      for (let i = 0; i < drumPat.length; i++) {
        const ch = drumPat[i];
        const dt = when + i * sixteenth;
        if (ch === 'k') kick(dt);
        else if (ch === 's') snare(dt);
        else if (ch === 'h') hat(dt, false);
        else if (ch === 'H') hat(dt, true);
      }
    };

    const loopLen = STEPS * sixteenth;
    schedulePattern(ctx.currentTime + 0.1);
    schedulePattern(ctx.currentTime + 0.1 + loopLen);
    let nextAt = ctx.currentTime + 0.1 + loopLen * 2;
    const scheduler = setInterval(() => {
      if (ctx.currentTime + 0.8 >= nextAt) {
        schedulePattern(nextAt);
        nextAt += loopLen;
      }
    }, 200);
    stopFns.push(() => clearInterval(scheduler));

    nodesRef.current = { stopFns, master };
  };

  const stop = () => {
    if (!ctxRef.current) return;
    const m = nodesRef.current.master;
    if (m) {
      try {
        m.gain.cancelScheduledValues(ctxRef.current.currentTime);
        m.gain.setValueAtTime(m.gain.value, ctxRef.current.currentTime);
        m.gain.linearRampToValueAtTime(0, ctxRef.current.currentTime + 0.08);
      } catch(e){}
    }
    (nodesRef.current.stopFns || []).forEach(fn => { try { fn(); } catch(e){} });
    nodesRef.current.stopFns = [];
    setTimeout(() => {
      try { ctxRef.current && ctxRef.current.close(); } catch(e){}
      ctxRef.current = null;
    }, 120);
  };

  const toggle = async () => {
    if (playing) { stop(); setPlaying(false); }
    else { await start(); setPlaying(true); }
  };

  React.useEffect(() => () => stop(), []);

  if (compact) {
    return (
      <button
        onClick={toggle}
        className="nav-link"
        style={{
          display:'inline-flex', alignItems:'center', gap: 6,
          background: playing ? 'var(--ink)' : 'transparent',
          color: playing ? 'var(--paper)' : 'var(--ink)',
          border: '2px solid var(--ink)',
          cursor: 'pointer',
        }}
        title={playing ? 'Mute soundtrack' : 'Play 8-bit soundtrack'}
      >
        {playing ? <Equalizer/> : <PlayIcon/>}
        <span>{playing ? 'SOUND·ON' : 'SOUND·OFF'}</span>
      </button>
    );
  }

  return null;
}

function PlayIcon() {
  return (
    <svg width="10" height="10" viewBox="0 0 14 14" style={{imageRendering:'pixelated'}}>
      <rect x="3" y="2" width="2" height="10" fill="currentColor"/>
      <rect x="5" y="3" width="2" height="8" fill="currentColor"/>
      <rect x="7" y="4" width="2" height="6" fill="currentColor"/>
      <rect x="9" y="5" width="2" height="4" fill="currentColor"/>
      <rect x="11" y="6" width="1" height="2" fill="currentColor"/>
    </svg>
  );
}

function Equalizer() {
  const [tick, setTick] = React.useState(0);
  React.useEffect(() => {
    const t = setInterval(() => setTick(x => x + 1), 140);
    return () => clearInterval(t);
  }, []);
  const heights = [[6,10,4,8],[10,4,8,6],[4,8,6,10],[8,6,10,4]];
  const h = heights[tick % heights.length];
  return (
    <svg width="10" height="10" viewBox="0 0 14 14" style={{imageRendering:'pixelated'}}>
      {h.map((bh, i) => (
        <rect key={i} x={i * 3 + 1} y={12 - bh} width="2" height={bh} fill="currentColor"/>
      ))}
    </svg>
  );
}

Object.assign(window, { Chiptune, PlayIcon, Equalizer });
