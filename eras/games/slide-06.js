// Slide 6 "Classical: Balance, Clarity & Elegance" -- The Elegant Hall.
// A white concert hall with columns at the back; a grand piano with a loudness meter beside it in the middle; five
// concert posters on easels at the front. Four chord towers pop up and one gold melody ribbon flows over their tops
// (homophony: one clear melody on top, simple chords underneath); the piano is played softly (one light on the meter),
// then hard (every light), and PIANOFORTE appears (soft and loud); the SYMPHONY, SONATA and STRING QUARTET posters
// light up gold and hop while OPERA and MOTET tip over backwards (the new forms).
{
  const FORMS = [{ id: 'opera', label: 'Opera' }, { id: 'sym', label: 'Symphony' }, { id: 'motet', label: 'Motet' }, { id: 'son', label: 'Sonata' }, { id: 'sq', label: 'String quartet' }];
  const NEW = ['sym', 'son', 'sq'];
  const CH = (a, i) => a.t + 0.3 + i * 0.5;           // q1: when chord tower i pops up (the melody plays two notes over each)
  const MEL = [0, 0, 1, 1, 2, 2, 3];                  // q1: which tower each of the seven melody notes sits over
  const SOFT = (a) => a.t + 0.45, LOUD = (a) => a.t + 1.35;   // q2: the soft press, then the hard one
  const RING = (a, i) => a.t + 0.6 + i * 0.45;        // q3: when the i-th new-form poster lights up

  BELL.game({
    slide: 6,
    word: 'CLASSICAL',
    title: 'The Elegant Hall',
    from: 'Classical: Balance, Clarity & Elegance',
    questions: [
      { id: 'q1', kind: 'choose', prompt: 'Homophony is a Classical trait. What is homophony?', options: [{ id: 'top', label: 'One clear melody on top, with simple chords underneath' }, { id: 'woven', label: 'Several melodies woven together at the same time' }, { id: 'voices', label: 'Voices only, no instruments' }], answer: 'top', explain: 'Homophony: one clear melody on top, with simple chords underneath to support it.' },
      { id: 'q2', kind: 'type', prompt: 'The piano’s full name is Italian for “soft and loud.” Type that full name.', answer: 'pianoforte', accept: ['piano forte', 'piano-forte'], placeholder: 'Type the full name', explain: 'Pianoforte: Italian for “soft and loud.” Press harder and it plays louder.' },
      { id: 'q3', kind: 'pick', count: 3, prompt: 'Pick the 3 that became the big new formats of the Classical era.', options: FORMS, answer: NEW, pick: 'form', explain: 'The symphony, the sonata and the string quartet became the big Classical formats.' },
    ],

    build(sg, W) {
      const { THREE, PAL, K } = W;
      const MARBLE = '#f4f1ea', BLUE = '#2c6ba0', LACQUER = '#22242c', GOLD = '#e2b04a';

      // ---- the concert hall at the back: a podium, six columns, a blue frieze and a pediment
      const HX = 0.75, HZ = -0.9, COLZ = HZ + 0.27;
      W.plinth(sg, 2.1, 0.86, [HX, 0, HZ]);
      W.box(sg, 1.92, 0.1, 0.72, MARBLE, [HX, 0.17, HZ], 0.03);
      W.box(sg, 1.6, 0.62, 0.38, MARBLE, [HX, 0.53, HZ - 0.12], 0.04);
      const hallDoor = W.lampPaint('#3a3f52', '#ffd99a');
      W.decal(sg, 0.3, 0.42, 0.05, hallDoor, [HX, 0.43, HZ + 0.075]);
      for (let i = 0; i < 6; i++) { const x = HX - 0.75 + i * 0.3; W.cyl(sg, 0.05, 0.055, 0.62, MARBLE, [x, 0.53, COLZ], null, 16); W.box(sg, 0.14, 0.04, 0.14, MARBLE, [x, 0.86, COLZ], 0.01); }
      W.box(sg, 1.88, 0.1, 0.66, MARBLE, [HX, 0.93, HZ + 0.02], 0.02);
      W.box(sg, 1.9, 0.04, 0.02, BLUE, [HX, 0.93, COLZ + 0.07], 0.01);
      W.put(sg, W.gable(1.98, 0.3, 0.66), MARBLE, [HX, 0.98, HZ + 0.02]);
      W.put(sg, new THREE.CircleGeometry(0.07, 20), W.paint(BLUE), [HX, 1.08, HZ + 0.355], null, false);

      // ---- the grand piano in the middle left: a black curved case on three legs, lid up, a keyboard at the front
      const flat = (parent, pts, r, d, y, color) => W.put(parent, W.prism(pts, r, d, Math.min(0.02, d / 3)), color, [0, y, 0], [Math.PI / 2, 0, 0]);
      const piano = W.group(sg, [-1.05, 0, 0.12]), pi = W.group(piano, [-0.42, 0, -0.26]);
      const OUT = [[0, 0], [0.82, 0], [0.92, 0.04], [0.98, 0.13], [0.94, 0.24], [0.72, 0.32], [0.52, 0.42], [0.42, 0.52], [0, 0.52]];
      flat(pi, OUT, 0.04, 0.17, 0.52, LACQUER);
      flat(pi, OUT.map(([x, y]) => [0.05 + x * 0.9, 0.04 + y * 0.85]), 0.03, 0.012, 0.612, '#c9a15e');
      for (const [x, z] of [[0.08, 0.08], [0.08, 0.45], [0.86, 0.12]]) W.cyl(pi, 0.03, 0.035, 0.44, LACQUER, [x, 0.22, z], null, 10);
      W.box(pi, 0.14, 0.06, 0.5, LACQUER, [-0.05, 0.5, 0.26], 0.015);
      const KEYS = 8, keys = Array.from({ length: KEYS }, (_, k) => W.box(pi, 0.11, 0.03, 0.052, '#fbf8f0', [-0.06, 0.545, 0.06 + k * 0.057], 0.008));
      [0.088, 0.145, 0.259, 0.316, 0.373, 0.487].forEach((z) => W.box(pi, 0.065, 0.025, 0.026, '#16171c', [-0.03, 0.568, z], 0.005));
      const lid = W.group(pi, [0, 0.61, 0]); lid.rotation.x = -0.7;
      flat(lid, OUT, 0.04, 0.024, 0.012, LACQUER);
      // the loudness meter beside it: five lights from green to red on a little post
      const meter = W.group(sg, [-0.3, 0, 0.22]);
      W.cyl(meter, 0.12, 0.14, 0.06, PAL.slate, [0, 0.03, 0], null, 20); W.box(meter, 0.22, 0.62, 0.1, PAL.slate, [0, 0.37, 0], 0.03);
      const lights = ['#5fa574', '#9fc47c', '#f0b040', '#f08a3e', '#e9573f'].map((c, i) => { const m = W.lampPaint(c, c); W.decal(meter, 0.15, 0.085, 0.02, m, [0, 0.13 + i * 0.11, 0.052]); return m; });
      const forte = W.group(sg, [-0.82, 1.25, 0.2]);
      W.plaque(forte, 'PIANOFORTE', 1.0, 0.28, [0, 0, 0], { bg: BLUE, fg: '#fff6e6', k: 0.6 });

      // ---- homophony: four chord towers (three blocks each) and one gold melody ribbon that flows over their tops
      const TX = [0.22, 0.62, 1.02, 1.42], TZ = 0.15, TINT = ['#9cc0de', '#6f9ecb', '#2c6ba0'];
      const towers = TX.map((x) => TINT.map((c, j) => W.box(sg, 0.2, 0.12, 0.2, c, [x, 0.07 + j * 0.125, TZ], 0.03)));
      const curve = new THREE.CatmullRomCurve3([[0.0, 0.47, TZ], [0.22, 0.5, TZ], [0.42, 0.53, TZ], [0.62, 0.6, TZ], [0.82, 0.62, TZ], [1.02, 0.57, TZ], [1.22, 0.62, TZ], [1.42, 0.53, TZ], [1.6, 0.48, TZ]].map((p) => new THREE.Vector3(...p)));
      const SEG = 120, ribbonMat = W.lampPaint(GOLD, '#ffd27a'), ribbon = W.put(sg, new THREE.TubeGeometry(curve, SEG, 0.035, 8, false), ribbonMat, [0, 0, 0], null, false);
      ribbon.visible = false; ribbonMat.emissiveIntensity = 0.35;
      const rider = W.put(sg, new THREE.SphereGeometry(0.065, 16, 12), W.lampPaint('#fff2c8', '#ffe39a'), [0, 0, 0], null, false); rider.material.emissiveIntensity = 1; rider.visible = false;
      const homo = W.group(sg, [0.82, 0.98, TZ + 0.05]);
      W.plaque(homo, 'HOMOPHONY', 0.96, 0.28, [0, 0, 0], { bg: GOLD, fg: PAL.dark, k: 0.6 });

      // ---- the five posters on easels at the front (q3); each hangs from a pivot on its easel's bar, so it can tip back
      const PX = [-1.96, -0.98, 0, 0.98, 1.96], PZ = 1.3, posters = {};
      FORMS.forEach((f, i) => {
        const x = PX[i];
        for (const s of [-1, 1]) W.cyl(sg, 0.014, 0.018, 0.36, GOLD, [x + s * 0.3, 0.18, PZ - 0.03], null, 8);
        W.box(sg, 0.72, 0.03, 0.06, GOLD, [x, 0.3, PZ - 0.02], 0.01);
        const pivot = W.group(sg, [x, 0.3, PZ]), g = W.group(pivot, [0, 0.18, 0]);
        W.plaque(g, f.label.toUpperCase(), 0.88, 0.3, [0, 0, 0], { bg: '#fff9ee', fg: BLUE, frame: BLUE, k: 0.55 });
        const halo = W.lampPaint(BLUE, '#ffd27a'); W.decal(g, 0.98, 0.4, 0.05, halo, [0, 0, -0.035]);
        W.pickable(W.hitbox(sg, 0.94, 0.72, 0.5, [x, 0.36, PZ]), 'form:' + f.id);
        posters[f.id] = { pivot, g, halo, x, order: NEW.indexOf(f.id) };
      });

      const pop = (t, t0) => (t0 == null ? 0 : K.spring(t - t0, 2.3, 0.5));
      const show = (g, k) => { g.visible = k > 0.001; g.scale.setScalar(Math.max(0.001, k)); };
      return (t, A, D) => {
        const a1 = A('q1'), a2 = A('q2'), a3 = A('q3'), draft = D('q3') || [];
        // q1: each tower stacks up block by block on its chord; the ribbon draws itself over the tops with a bright note riding it
        towers.forEach((blocks, i) => blocks.forEach((m, j) => {
          const k = a1 ? pop(t, CH(a1, i) + j * 0.06) : 0;
          m.visible = k > 0.001; m.scale.setScalar(Math.max(0.001, k));
          m.position.y = 0.08 + j * 0.155 + (a1 ? 0.04 * W.bump(t, CH(a1, i) + 0.25, 0.25) : 0);
        }));
        const grow = a1 ? K.seg(t, CH(a1, 0), CH(a1, 3) + 0.5) : 0;
        ribbon.visible = grow > 0; ribbon.geometry.setDrawRange(0, Math.ceil(grow * SEG) * 8 * 6);
        ribbonMat.emissiveIntensity = 0.35 + 0.4 * W.dusk(t);
        rider.visible = grow > 0 && grow < 1;
        if (rider.visible) rider.position.copy(curve.getPointAt(grow));
        show(homo, a1 ? pop(t, CH(a1, 3) + 0.55) : 0);

        // q2: a soft press (one light, a gentle key dip), then a hard press (every light, a big dip and a hop); PIANOFORTE
        const s0 = a2 ? SOFT(a2) : null, l0 = a2 ? LOUD(a2) : null;
        keys.forEach((m, k) => { const d = a2 ? Math.max(k === 4 ? 0.5 * W.bump(t, s0, 0.3) : 0, [0, 2, 4, 7].includes(k) ? W.bump(t, l0, 0.35) : 0) : 0; m.position.y = 0.545 - 0.02 * d; });
        piano.position.y = a2 ? 0.06 * W.bump(t, l0, 0.3) : 0;
        lights.forEach((m, i) => {
          const soft = a2 && i === 0 ? Math.exp(-Math.max(0, t - s0) * 2.5) * (t >= s0 ? 1 : 0) : 0;
          const loud = a2 && t >= l0 + i * 0.05 ? Math.exp(-Math.max(0, t - l0 - 0.6) * 1.2) : 0;
          m.emissiveIntensity = 0.05 + 1.4 * Math.max(soft, loud);
        });
        show(forte, a2 ? pop(t, l0 + 0.3) : 0);

        // q3: chosen posters float; once checked, wrong picks wobble, OPERA and MOTET tip over backwards, and the three
        // new forms light up gold one after another, each with a hop
        for (const id in posters) {
          const p = posters[id], chosen = a3 ? a3.value.includes(id) : draft.includes(id);
          let y = 0.3, tip = 0, hop = 0, rz = 0, lit = 0;
          if (!a3) { if (chosen) y += 0.1 + 0.025 * Math.sin(t * 5 + p.x * 3); }
          else {
            if (chosen) y += 0.1 * (1 - K.seg(t, a3.t, a3.t + 0.3));
            if (p.order < 0) { if (chosen) rz = W.wobble(t, a3.t, 0.25); tip = K.seg(t, a3.t + 0.45, a3.t + 0.85, K.ease.in); }
            else { hop = 0.22 * W.bump(t, RING(a3, p.order), 0.35); lit = K.seg(t, RING(a3, p.order), RING(a3, p.order) + 0.15); }
          }
          p.pivot.position.y = y + hop; p.pivot.rotation.set(-1.45 * tip, 0, rz);
          p.pivot.scale.setScalar(1 + 0.05 * W.hover('form:' + id));
          p.halo.emissiveIntensity = 1.6 * lit + 0.2 * W.dusk(t) * lit;
        }
        hallDoor.emissiveIntensity = (a3 ? 1.3 * K.seg(t, RING(a3, 2) + 0.3, RING(a3, 2) + 0.7) : 0) + 0.5 * W.dusk(t);
      };
    },

    sound(k, q, a) {
      const keyNote = (n, t, g = 1, dur = 1.1) => { k.tone(t, { f: n, type: 'triangle', dur, a: 0.004, hold: 0.04, gain: 0.07 * g, verb: 0.3 }); k.tone(t, { f: k.hz(n) * 2, type: 'sine', dur: dur * 0.6, a: 0.004, hold: 0.02, gain: 0.02 * g, verb: 0.3 }); };
      if (q.id === 'q1') {   // Twinkle: a clear tune on top, one simple chord under each pair of notes
        [['C3', 'E3', 'G3'], ['C3', 'E3', 'G3'], ['F3', 'A3', 'C4'], ['C3', 'E3', 'G3']].forEach((ch, i) => { k.play('pop', CH(a, i), { gain: 0.15, f: 380 + i * 50 }); ch.forEach((n) => keyNote(n, CH(a, i), 0.55, 0.9)); });
        ['C5', 'C5', 'G5', 'G5', 'A5', 'A5', 'G5'].forEach((n, j) => keyNote(n, CH(a, MEL[j]) + (j % 2) * 0.25, 1.1, j === 6 ? 1.4 : 0.5));
        k.play('sparkle', CH(a, 3) + 0.55, { gain: 0.35 });
      }
      if (q.id === 'q2') {   // the same piano, soft and then loud: pressing harder plays louder
        keyNote('E4', SOFT(a), 0.35);
        ['C3', 'G3', 'C4', 'E4', 'G4'].forEach((n) => keyNote(n, LOUD(a), 1.6, 1.6));
        k.play('thud', LOUD(a), { gain: 0.25, f: 110 });
        for (let i = 0; i < 5; i++) k.play('blip', LOUD(a) + i * 0.05, { f: ['C6', 'D6', 'E6', 'G6', 'C7'][i], gain: 0.4 });
      }
      if (q.id === 'q3') {   // each new form announces itself as it reaches the hall
        const bowed = (n, t, d, g = 1) => { k.tone(t, { f: n, type: 'sawtooth', dur: d, a: 0.05, hold: d * 0.6, gain: 0.03 * g, filter: 'lowpass', f2: 2200, verb: 0.35 }); k.tone(t, { f: n, type: 'triangle', detune: 5, dur: d, a: 0.05, hold: d * 0.6, gain: 0.03 * g, verb: 0.35 }); };
        k.play('thud', a.t + 0.8, { gain: 0.2, f: 150 });   // OPERA and MOTET tip over
        const t1 = RING(a, 0), t2 = RING(a, 1), t3 = RING(a, 2);
        ['C3', 'G3', 'C4', 'E4', 'G4', 'C5'].forEach((n) => bowed(n, t1, 0.7, 1.2)); k.play('thud', t1, { gain: 0.35, f: 90 });   // symphony: the whole orchestra
        keyNote('E5', t2, 0.9, 0.5); keyNote('G5', t2 + 0.15, 0.9, 0.5); bowed('C5', t2 + 0.3, 0.4); keyNote('C3', t2, 0.5, 0.8);   // sonata: piano and a violin
        ['C3', 'G3', 'E4', 'C5'].forEach((n) => bowed(n, t3, 0.8, 1.1));   // string quartet: four strings
        k.play('sparkle', t3 + 0.4, { gain: 0.3 });
      }
    },
  });
}
