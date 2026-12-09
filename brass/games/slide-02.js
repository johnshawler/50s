// Slide 2 "From Buzz to Bell: How Brass Makes Sound" -- Buzz to Bell.
// A giant horn on a long stand shows the four steps (buzz, mouthpiece, tubing, bell); three horns with a medium, a
// short and a long tube wait at the front. A glowing buzz travels from the lips through the mouthpiece and the coiled
// tube and out of the bell; the three horns toot from high to low; the giant lips tighten and the horn plays a call
// that climbs, one note higher each time.
BELL.game({
  slide: 2,
  word: 'BUZZ TO BELL',
  title: 'From Buzz to Bell',
  from: 'From Buzz to Bell: How Brass Makes Sound',
  questions: [
    { id: 'q1', kind: 'choose', prompt: 'Which step of the trip from buzz to bell is this? Tap it.', item: { text: 'Catches the buzz and sends it into the tube', swatch: '#f0b040' }, options: [{ id: 'buzz', label: 'Buzz' }, { id: 'mp', label: 'Mouthpiece' }, { id: 'tube', label: 'Tubing' }, { id: 'bell', label: 'Bell' }], answer: 'mp', pick: 'step', explain: 'Step 2: the mouthpiece catches the buzz and sends it into the tube.' },
    { id: 'q2', kind: 'choose', prompt: 'Same buzz, three tube lengths. Which horn is this? Tap it.', item: { text: 'Plays the lowest note', swatch: '#44718a' }, options: [{ id: 'med', label: 'Medium tube' }, { id: 'short', label: 'Short tube' }, { id: 'long', label: 'Long tube' }], answer: 'long', pick: 'horn', explain: 'Longer tube → lower note. Valves or a slide add tubing.' },
    { id: 'q3', kind: 'choose', prompt: 'A bugle has no valves: every note comes from the lips alone. To play a higher note, the buzz gets…', options: [{ id: 'loose', label: 'Looser and slower' }, { id: 'tight', label: 'Tighter and faster' }, { id: 'soft', label: 'Quieter and softer' }], answer: 'tight', explain: 'Tighter, faster buzz → higher note. Looser buzz → lower note.' },
  ],

  build(sg, W) {
    const { THREE, PAL, K } = W;
    const UP = new THREE.Vector3(0, 1, 0), ZAX = new THREE.Vector3(0, 0, 1);
    const BRASS = new THREE.MeshStandardMaterial({ color: '#e3ad48', roughness: 0.32, metalness: 0.5, side: THREE.DoubleSide });
    const LIPS = '#3b2420', GOLD = '#e0a33a';
    const flare = (p, at, dir, r0, R, len, mat = BRASS) => {
      const g = W.group(p, at); g.quaternion.setFromUnitVectors(UP, new THREE.Vector3(...dir).normalize());
      const pts = []; for (let i = 0; i <= 10; i++) { const s = i / 10; pts.push(new THREE.Vector2(r0 + (R - r0) * Math.pow(s, 3), s * len)); }
      W.put(g, new THREE.LatheGeometry(pts, 28), mat); W.put(g, new THREE.TorusGeometry(R, Math.max(0.008, R * 0.07), 6, 28), mat, [0, len, 0], [Math.PI / 2, 0, 0]);
      return g;
    };
    const ringSet = (n = 3) => Array.from({ length: n }, () => { const m = W.put(sg, new THREE.TorusGeometry(1, 0.07, 6, 32), new THREE.MeshBasicMaterial({ color: '#fff6e6', transparent: true, depthWrite: false }), [0, 0, 0], null, false); m.visible = false; return m; });
    const _q = new THREE.Quaternion();
    const ringsAt = (rings, t, t0, dur, mouth, dir, R, face = dir) => {   // face: which way the rings turn (toward the lens)
      const on = t0 != null && t >= t0 && t < t0 + dur, env = on ? K.seg(t, t0, t0 + 0.12) * (1 - K.seg(t, t0 + dur - 0.25, t0 + dur)) : 0;
      _q.setFromUnitVectors(ZAX, face);
      rings.forEach((m, k) => {
        const u = ((t - t0) / 0.8 + k / rings.length) % 1;
        m.visible = on && t - t0 >= k * 0.8 / rings.length;
        if (!m.visible) return;
        m.position.copy(mouth).addScaledVector(dir, 0.03 + 0.5 * u); m.quaternion.copy(_q); m.scale.setScalar(R * (0.9 + 0.8 * u));
        m.material.opacity = 0.85 * (1 - u) * env;
      });
    };
    const flip = (parent, text, w, at, bg) => {   // a plaque with a highlighted twin that springs up in front of it
      const g = W.group(parent, at); W.plaque(g, text, w, 0.24, [0, 0, 0], { k: 0.56 });
      const hi = W.group(g, [0, -0.12, 0.05]); W.plaque(hi, text, w, 0.24, [0, 0.12, 0], { bg, fg: PAL.dark, k: 0.56 }); hi.visible = false;
      return { g, hi };
    };

    // ---- the stand and the giant horn: step 1 the lips, step 2 the mouthpiece, step 3 the coiled tube, step 4 the bell
    const Y = 0.8, ZB = -0.62;
    W.plinth(sg, 3.8, 1.15, [0, 0, ZB]);
    W.cyl(sg, 0.035, 0.045, Y - 0.12, PAL.cream, [-1.55, (Y + 0.12) / 2, ZB]);
    const lipsG = W.group(sg, [-1.55, Y, ZB + 0.02]);
    W.put(lipsG, new THREE.CylinderGeometry(0.26, 0.26, 0.06, 40), PAL.mustard, [0, 0, 0.03], [Math.PI / 2, 0, 0]);
    const lip = W.group(lipsG, [0, 0, 0.075]); lip.scale.setScalar(1.05);
    const upper = W.put(lip, W.prism([[-0.16, 0], [-0.075, 0.075], [0, 0.045], [0.075, 0.075], [0.16, 0]], [0.03, 0.035, 0.02, 0.035, 0.03], 0.04, 0.012), LIPS, [0, 0.006, 0]);
    const lower = W.put(lip, W.prism([[-0.16, 0], [0.16, 0], [0.07, -0.085], [-0.07, -0.085]], [0.03, 0.03, 0.05, 0.05], 0.04, 0.012), LIPS, [0, -0.006, 0]);
    const lines = [-1, 1].flatMap((s) => [-0.055, 0, 0.055].map((y, i) => W.box(lipsG, i === 1 ? 0.08 : 0.06, 0.018, 0.018, PAL.cream, [s * (0.34 + (i === 1 ? 0.01 : 0)), y, 0.05], 0.007)));
    // the mouthpiece: a wide cup facing the lips, narrowing into the tube
    const MP_AT = [-1.16, Y, ZB];
    const mp = W.group(sg, MP_AT); mp.quaternion.setFromUnitVectors(UP, new THREE.Vector3(1, 0, 0));
    W.put(mp, new THREE.LatheGeometry([[0.15, 0], [0.145, 0.03], [0.12, 0.08], [0.08, 0.13], [0.05, 0.19], [0.042, 0.3], [0.045, 0.52], [0.055, 0.56]].map(([r, y]) => new THREE.Vector2(r, y)), 28), BRASS);
    const mpGlow = W.put(sg, new THREE.TorusGeometry(0.2, 0.025, 8, 32), W.lampPaint(PAL.mustard, '#ffc56e'), [MP_AT[0] + 0.02, Y, ZB], [0, Math.PI / 2, 0], false); mpGlow.visible = false;
    W.cyl(sg, 0.03, 0.04, Y - 0.12, PAL.cream, [-0.85, (Y + 0.12) / 2, ZB]);
    // the tubing: in from the mouthpiece, once round a coil, out to the bell
    const R = 0.3, CXc = 0.25, pts = [[-0.62, Y, ZB], [-0.3, Y, ZB - 0.02], [-0.05, Y, ZB - 0.05]];
    for (let d = -90; d <= 270; d += 15) { const a = d * Math.PI / 180; pts.push([CXc + R * Math.cos(a), Y + R + R * Math.sin(a), ZB - 0.06 + 0.12 * (d + 90) / 360]); }
    pts.push([0.55, Y, ZB + 0.07], [0.88, Y + 0.02, ZB + 0.12]);
    const path = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)), false, 'centripetal');
    W.put(sg, new THREE.TubeGeometry(path, 200, 0.045, 10, false), BRASS);
    W.cyl(sg, 0.03, 0.04, Y - 0.16, PAL.cream, [CXc, (Y + 0.08) / 2, ZB]);
    // the bell, turned toward the road
    const BELL_AT = [0.88, Y + 0.02, ZB + 0.12], BELL_DIR = new THREE.Vector3(0.72, 0.12, 0.68).normalize();
    flare(sg, BELL_AT, BELL_DIR.toArray(), 0.045, 0.36, 0.62);
    const bellMouth = new THREE.Vector3(...BELL_AT).addScaledVector(BELL_DIR, 0.62), bellRings = ringSet();
    W.cyl(sg, 0.03, 0.04, Y - 0.12, PAL.cream, [0.92, (Y + 0.12) / 2, ZB + 0.12]);
    // the step cards along the front of the stand, with arrows between them, and a tap target per step
    const STEPS = { buzz: ['BUZZ', -1.55, 0.5], mp: ['MOUTHPIECE', -0.75, 0.8], tube: ['TUBING', 0.25, 0.68], bell: ['BELL', 1.3, 0.52] };
    const cards = {};
    for (const id in STEPS) {
      const [text, x, w] = STEPS[id];
      cards[id] = flip(sg, text, w, [x, 0.2, 0.0], PAL.mustard);
      W.pickable(W.hitbox(sg, id === 'tube' ? 0.8 : 0.66, id === 'tube' ? 1.5 : 1.15, 1.0, [x, id === 'tube' ? 0.7 : 0.55, ZB + 0.3]), 'step:' + id);
    }
    [-1.225, -0.225, 0.82].forEach((x) => W.put(sg, W.prism([[0, -0.07], [0.09, 0], [0, 0.07], [0.03, 0]], [0.01, 0.015, 0.01, 0.005], 0.04, 0.01), GOLD, [x - 0.04, 0.2, 0.0]));
    const bead = W.put(sg, new THREE.SphereGeometry(0.1, 18, 12), W.lampPaint('#fff0c8', '#ffb84a'), [0, 0, 0], null, false); bead.visible = false; bead.material.emissiveIntensity = 3;
    const TRIP = { buzz: 0.0, mp: 0.45, tube: 0.9, bell: 1.55 };   // when the buzz reaches each step
    const lipsAt = new THREE.Vector3(-1.55, Y, ZB + 0.16), cupAt = new THREE.Vector3(MP_AT[0] + 0.05, Y, ZB), tubeIn = path.getPointAt(0), bellIn = path.getPointAt(1);
    const _v = new THREE.Vector3();
    const tripAt = (u) => {   // where the buzz is, u seconds after it starts
      if (u < 0.35) return _v.copy(lipsAt);
      if (u < 0.7) { const k = K.seg(u, 0.35, 0.7, K.ease.inOut); return k < 0.5 ? _v.copy(lipsAt).lerp(cupAt, k * 2) : _v.copy(cupAt).lerp(tubeIn, k * 2 - 1); }
      if (u < 1.5) return path.getPointAt(K.seg(u, 0.7, 1.5, K.ease.inOut), _v);
      return _v.copy(bellIn).lerp(bellMouth, K.seg(u, 1.5, 1.8));
    };

    // ---- the three horns at the front: medium, short and long tubes
    const HORNS = { med: ['MEDIUM', -1.5, 0.8, 0.72], short: ['SHORT', 0, 0.42, 0.62], long: ['LONG', 1.38, 1.2, 0.6] };
    const horns = {};
    for (const id in HORNS) {
      const [text, x, L, w] = HORNS[id];
      const g = W.group(sg, [x, 0, 0.95]), body = W.group(g, [0, 0, 0], -0.22), x0 = -(L + 0.4) / 2;
      W.put(body, new THREE.CylinderGeometry(0.05, 0.02, 0.1, 14), BRASS, [x0 + 0.05, 0.3, 0], [0, 0, Math.PI / 2]);
      W.put(body, new THREE.CylinderGeometry(0.026, 0.026, L, 12), BRASS, [x0 + 0.1 + L / 2, 0.3, 0], [0, 0, Math.PI / 2]);
      flare(body, [x0 + 0.1 + L, 0.3, 0], [1, 0, 0], 0.026, 0.15, 0.3);
      for (const cx of [-L / 3, L / 3]) { W.box(body, 0.1, 0.24, 0.12, PAL.cream, [cx, 0.14, 0], 0.03); W.box(body, 0.2, 0.04, 0.2, PAL.slate, [cx, 0.02, 0], 0.015); }
      const c = flip(g, text, w, [0, 0.14, 0.34], PAL.mustard);
      W.pickable(W.hitbox(g, L + 0.55, 0.75, 0.8, [0, 0.35, 0.1]), 'horn:' + id);
      const mouth = new THREE.Vector3(x + (x0 + 0.1 + L + 0.3) * Math.cos(0.22), 0.3, 0.95 + (x0 + 0.1 + L + 0.3) * Math.sin(0.22));
      const dir = new THREE.Vector3(Math.cos(0.22), 0, Math.sin(0.22));
      horns[id] = { g, body, card: c, mouth, dir, face: dir.clone().add(new THREE.Vector3(0, 0.5, 1.1)).normalize(), rings: ringSet(2) };
    }
    const TOOT = { short: [0.2, 0.45], med: [0.7, 0.5], long: [1.2, 0.9] };   // high to low: start and length after the answer

    // ---- the climbing call: four notes leave the bell, each one higher
    const notes = [0, 1, 2, 3].map(() => { const m = W.put(sg, new THREE.SphereGeometry(0.07, 16, 12), W.lampPaint(PAL.mustard, '#ffc56e'), [0, 0, 0], null, false); m.material.emissiveIntensity = 0.8; m.visible = false; return m; });
    const CALL = [0.2, 0.55, 0.9, 1.25];

    return (t, A) => {
      const a1 = A('q1'), a2 = A('q2'), a3 = A('q3');
      // q1: the buzz travels the whole way, each step's card hops as it passes, and the mouthpiece card lights
      const u = a1 ? t - a1.t : -1;
      bead.visible = u >= 0 && u < 1.8;
      if (bead.visible) { bead.position.copy(tripAt(u)); bead.scale.setScalar(u < 0.35 ? 0.8 + 0.4 * Math.abs(Math.sin(u * 40)) : 1); }
      for (const id in cards) {
        const c = cards[id], wrong = a1 && !a1.ok && a1.value === id;
        c.g.position.y = 0.2 + (a1 ? 0.1 * W.bump(t, a1.t + TRIP[id], 0.35) : 0);
        c.g.rotation.z = wrong ? W.wobble(t, a1.t, 0.25) : 0;
        c.g.scale.setScalar(1 + 0.06 * W.hover('step:' + id));
        if (id === 'mp') { const k = a1 ? K.spring(t - a1.t - 0.55, 2.2, 0.5) : 0; c.hi.visible = k > 0.001; c.hi.rotation.x = Math.PI / 2 * (1 - k); }
      }
      mpGlow.visible = !!a1 && t > a1.t + 0.45; if (a1) mpGlow.material.emissiveIntensity = 0.6 + 1.6 * Math.exp(-Math.max(0, t - a1.t - 0.45) * 2);
      // the lips: buzz for the trip, then tighten and buzz faster for the climbing call
      const buzz1 = a1 ? K.seg(t, a1.t, a1.t + 0.05) * (1 - K.seg(t, a1.t + 0.6, a1.t + 0.7)) : 0;
      const call = a3 ? K.seg(t, a3.t, a3.t + 0.1) * (1 - K.seg(t, a3.t + 1.75, a3.t + 1.9)) : 0, climb = a3 ? K.seg(t, a3.t + 0.1, a3.t + 1.3) : 0;
      const buzz = Math.max(buzz1, call), speed = 70 + 90 * climb * call;
      upper.position.y = 0.006 + 0.012 * buzz * Math.sin(t * speed); lower.position.y = -0.006 - 0.012 * buzz * Math.sin(t * speed + 1);
      lip.scale.set(1.05 * (1 - 0.22 * climb * call), 1.05 * (1 - 0.1 * climb * call), 1.05);
      lines.forEach((m, i) => { m.visible = buzz > 0.05; m.scale.x = 0.7 + 0.5 * Math.abs(Math.sin(t * (20 + 20 * climb) + i)); });
      // the bell sounds at the end of the trip and for each note of the call
      let blast = a1 && t >= a1.t + 1.65 ? [a1.t + 1.65, 1.2] : null;
      if (a3) CALL.forEach((c, n) => { if (t >= a3.t + c) blast = [a3.t + c, n === 3 ? 0.6 : 0.35]; });
      ringsAt(bellRings, t, blast ? blast[0] : null, blast ? blast[1] : 0, bellMouth, BELL_DIR, 0.36);
      // q2: the horns toot from high to low; the long one's card lights; a wrong tap wobbles
      for (const id in horns) {
        const h = horns[id], [s, len] = TOOT[id], ts = a2 ? a2.t + s : null;
        h.g.scale.setScalar(1 + 0.06 * W.hover('horn:' + id) + (a2 ? 0.07 * W.bump(t, ts, len) : 0));
        h.g.rotation.z = a2 && !a2.ok && a2.value === id ? W.wobble(t, a2.t, 0.2) : 0;
        ringsAt(h.rings, t, ts, len, h.mouth, h.dir, 0.16 + (id === 'long' ? 0.04 : 0), h.face);
        if (id === 'long') { const k = a2 ? K.spring(t - a2.t - 1.5, 2.2, 0.5) : 0; h.card.hi.visible = k > 0.001; h.card.hi.rotation.x = Math.PI / 2 * (1 - k); }
      }
      // q3: one note-ball per note, each climbing higher than the last
      notes.forEach((m, n) => {
        const tn = a3 ? a3.t + CALL[n] : null, age = a3 ? t - tn : -1, gone = a3 ? K.seg(t, a3.t + 3.4, a3.t + 3.7) : 0;
        m.visible = age >= 0 && gone < 1; if (!m.visible) return;
        const k = K.seg(age, 0, 0.45, K.ease.out);
        m.position.set(bellMouth.x - 0.25 + 0.22 * n * k, bellMouth.y + (0.3 + 0.22 * n) * k, bellMouth.z + 0.05);
        m.scale.setScalar(Math.max(0.001, (0.6 + 0.4 * k + 0.25 * W.bump(age, 0, 0.25)) * (1 - gone)));
      });
    };
  },

  sound(k, q, a) {
    const horn = (note, t, dur, g = 1) => {
      k.tone(t, { f: note, type: 'sawtooth', dur, a: 0.04, hold: dur * 0.6, gain: 0.1 * g, filter: 'lowpass', f2: [[0, 500], [0.07, 2600], [dur, 1100]], q: 1.2, verb: 0.2 });
      k.tone(t, { f: note, type: 'sawtooth', detune: 9, dur, a: 0.05, hold: dur * 0.6, gain: 0.06 * g, filter: 'lowpass', f2: [[0, 400], [0.09, 1800], [dur, 800]], verb: 0.2 });
    };
    if (q.id === 'q1') {
      k.play('buzz', a.t, { f: 98, dur: 0.65, gain: 0.8 });
      k.play('pop', a.t + 0.5, { gain: 0.35, f: 420 });
      k.play('whoosh', a.t + 0.7, { dur: 0.85, gain: 0.35, top: 1800 });
      horn('C4', a.t + 1.65, 0.8, 1.1);
    }
    if (q.id === 'q2') { horn('C5', a.t + 0.2, 0.45); horn('F4', a.t + 0.7, 0.5); horn('C4', a.t + 1.2, 0.9, 1.1); }
    if (q.id === 'q3') {
      k.play('buzz', a.t, { f: 110, dur: 0.25, gain: 0.6 });
      ['G4', 'C5', 'E5', 'G5'].forEach((n, i) => horn(n, a.t + [0.2, 0.55, 0.9, 1.25][i], i === 3 ? 0.55 : 0.3));
    }
  },
});
