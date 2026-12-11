// Slide 4 "Trumpet: The High Flyer" -- High Flyer.
// A giant trumpet lies on two cradles with its bell pointing straight ahead, a buzzing-lips sign at its mouthpiece.
// Behind it, four voice stands (bass, tenor, alto, soprano) start at one height. At the front right: a fire hydrant,
// a 12-year-old and a lamp post. The stands rise from bass to soprano and the trumpet shoots a glowing note up onto
// the soprano stand; the lips buzz and the three piston valves press one by one as the notes climb; a brass tube (the
// trumpet's tubing, unrolled) rises beside the 12-year-old and comes up to the top of the kid's head.
BELL.game({
  slide: 4,
  word: 'HIGH FLYER',
  title: 'The High Flyer',
  from: 'Trumpet: The High Flyer',
  questions: [
    { id: 'q1', kind: 'choose', prompt: 'Which voice is the trumpet? Tap its stand.', options: [{ id: 'bass', label: 'Bass' }, { id: 'tenor', label: 'Tenor' }, { id: 'alto', label: 'Alto' }, { id: 'soprano', label: 'Soprano' }], answer: 'soprano', pick: 'voice', explain: 'Soprano, the highest voice of the Big Four: the trumpet is the High Flyer.' },
    { id: 'q2', kind: 'pick', count: 2, prompt: 'A trumpet changes notes with 2 things. Pick them.', options: [{ id: 'valves', label: '3 piston valves' }, { id: 'slide', label: 'A slide' }, { id: 'lips', label: 'The player’s lips' }, { id: 'rotary', label: 'Rotary valves' }], answer: ['valves', 'lips'], explain: '3 piston valves + the player’s lips. A slide is the trombone’s; rotary valves are the French horn’s.' },
    { id: 'q3', kind: 'choose', prompt: 'Unroll all of a trumpet’s tubing and stand it up. It’s about as tall as… Tap it.', options: [{ id: 'hydrant', label: 'A fire hydrant' }, { id: 'kid', label: 'A 12-year-old' }, { id: 'lamp', label: 'A lamp post' }], answer: 'kid', pick: 'tall', explain: 'A 12-year-old: a trumpet has 4.9 ft (1.5 m) of tubing.' },
  ],

  // q3: where the unrolled tube goes up, and when (a wrong guess first, then the 12-year-old); used by build and sound
  climb(a) {
    return a.value === 'kid' ? { miss: null, rise: a.t + 0.1 } : { miss: a.value, rise: a.t + 1.6 };
  },

  build(sg, W) {
    const { THREE, PAL, K } = W;
    const UP = new THREE.Vector3(0, 1, 0), ZAX = new THREE.Vector3(0, 0, 1), self = this;
    const BRASS = new THREE.MeshStandardMaterial({ color: '#e3ad48', roughness: 0.32, metalness: 0.5, side: THREE.DoubleSide });
    const LIPS = '#3b2420';
    const tube = (p, a, b, r, mat) => { const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), m = W.put(p, new THREE.CylinderGeometry(r, r, A.distanceTo(B), 12), mat); m.position.copy(A).add(B).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(UP, B.sub(A).normalize()); return m; };
    const bend = (p, c, R, r, mat, side) => W.put(p, new THREE.TorusGeometry(R, r, 8, 14, Math.PI), mat, c, [0, 0, -side * Math.PI / 2]);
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
    const flip = (parent, text, w, at, bg, k = 0.56) => {   // a plaque with a highlighted twin that springs up in front of it
      const g = W.group(parent, at); W.plaque(g, text, w, 0.24, [0, 0, 0], { k });
      const hi = W.group(g, [0, -0.12, 0.05]); W.plaque(hi, text, w, 0.24, [0, 0.12, 0], { bg, fg: PAL.dark, k }); hi.visible = false;
      return { g, hi };
    };
    const show = (c, t, t0) => { const k = t0 != null ? K.spring(t - t0, 2.2, 0.5) : 0; c.hi.visible = k > 0.001; c.hi.rotation.x = Math.PI / 2 * (1 - k); };

    // ---- the giant trumpet: bell to the right and turned toward the road ("bell points straight ahead")
    const TX = -0.62, TZ = 0.85, TY = 0.6, TURN = 0.28, TS = 2.75 * 0.8;   // TS: the model's units to the stop's
    const along = (d, y = TY) => new THREE.Vector3(TX + d * Math.cos(TURN), y, TZ + d * Math.sin(TURN));
    const TP = W.group(sg, [TX, 0, TZ], -TURN);
    for (const [x, top] of [[-0.5, 0.34], [0.38, 0.55]]) { W.box(TP, 0.2, 0.06, 0.24, PAL.slate, [x, 0.03, 0], 0.02); W.box(TP, 0.12, top - 0.05, 0.14, PAL.cream, [x, 0.05 + (top - 0.05) / 2, 0], 0.03); }
    const body = W.group(TP, [0, TY, 0]), tp = W.group(body); tp.scale.setScalar(TS);
    W.put(tp, new THREE.CylinderGeometry(0.036, 0.014, 0.09, 14), BRASS, [-0.43, 0, 0], [0, 0, Math.PI / 2]);
    tube(tp, [-0.39, 0, 0], [0.2, 0, 0], 0.021, BRASS);
    flare(tp, [0.2, 0, 0], [1, 0, 0], 0.021, 0.12, 0.26);
    tube(tp, [-0.22, -0.1, 0], [0.06, -0.1, 0], 0.02, BRASS);
    bend(tp, [-0.22, -0.05, 0], 0.05, 0.02, BRASS, -1); bend(tp, [0.06, -0.05, 0], 0.05, 0.02, BRASS, 1);
    const caps = [-0.12, -0.05, 0.02].map((x) => {
      W.cyl(tp, 0.027, 0.027, 0.17, BRASS, [x, 0, 0]);
      const c = W.group(tp, [x, 0.1, 0]), lit = W.lampPaint(PAL.cream, '#ffc56e');
      W.cyl(c, 0.008, 0.008, 0.05, BRASS, [0, -0.01, 0]); W.cyl(c, 0.024, 0.024, 0.025, lit, [0, 0.02, 0]);
      return { c, lit };
    });
    const bellMouth = along(0.46 * TS), bellDir = along(1).sub(along(0)).normalize(), bellFace = bellDir.clone().add(new THREE.Vector3(0, 0.5, 1.1)).normalize();
    const bellRings = ringSet();
    // the lips sign at the mouthpiece end
    const lipsAt = along(-0.62 * TS - 0.16, 0);
    W.cyl(sg, 0.03, 0.04, 0.5, PAL.cream, [lipsAt.x, 0.25, lipsAt.z]);
    const lipsG = W.group(sg, [lipsAt.x, 0.66, lipsAt.z], 0.3);
    W.put(lipsG, new THREE.CylinderGeometry(0.24, 0.24, 0.05, 36), PAL.mustard, [0, 0, 0.025], [Math.PI / 2, 0, 0]);
    const lip = W.group(lipsG, [0, 0, 0.06]); lip.scale.setScalar(0.95);
    const upper = W.put(lip, W.prism([[-0.16, 0], [-0.075, 0.075], [0, 0.045], [0.075, 0.075], [0.16, 0]], [0.03, 0.035, 0.02, 0.035, 0.03], 0.04, 0.012), LIPS, [0, 0.006, 0]);
    const lower = W.put(lip, W.prism([[-0.16, 0], [0.16, 0], [0.07, -0.085], [-0.07, -0.085]], [0.03, 0.03, 0.05, 0.05], 0.04, 0.012), LIPS, [0, -0.006, 0]);
    const lines = [-1, 1].flatMap((s) => [-0.045, 0, 0.045].map((y, i) => W.box(lipsG, i === 1 ? 0.07 : 0.05, 0.016, 0.016, PAL.cream, [s * (0.31 + (i === 1 ? 0.01 : 0)), y, 0.04], 0.006)));

    // ---- the four voice stands at the back: all the same height until the answer, then lowest to highest
    const VOICES = [['bass', 'BASS', 0.45], ['tenor', 'TENOR', 0.8], ['alto', 'ALTO', 1.15], ['soprano', 'SOPRANO', 1.5]];
    const VZ = -0.7, START = 0.6;
    const stands = VOICES.map(([id, text, h], k) => {
      const x = -1.35 + 0.88 * k, g = W.group(sg, [x, 0, VZ]);
      W.cyl(g, 0.26, 0.29, 0.06, PAL.slate, [0, 0.03, 0], null, 24);
      const post = W.put(g, new THREE.CylinderGeometry(0.045, 0.045, 1, 12).translate(0, 0.5, 0), PAL.cream, [0, 0.06, 0]);
      const pad = W.group(g, [0, START, 0]), lit = W.lampPaint(PAL.cream, '#ffc56e');
      W.cyl(pad, 0.26, 0.23, 0.08, lit, [0, 0.04, 0], null, 28);
      const card = flip(pad, text, 0.74, [0, -0.13, 0.28], PAL.mustard, 0.5);   // the name card hangs on the pad and rises with it
      W.pickable(W.hitbox(sg, 0.82, 1.85, 0.85, [x, 0.9, VZ + 0.1]), 'voice:' + id);
      return { id, x, h, g, post, pad, lit, card, k };
    });
    const note = W.put(sg, new THREE.SphereGeometry(0.12, 18, 12), W.lampPaint(PAL.mustard, '#ffc56e'), [0, 0, 0], null, false); note.visible = false; note.material.emissiveIntensity = 1.2;
    const SOP = stands[3], _p = new THREE.Vector3();

    // ---- the front right: a fire hydrant, a 12-year-old and a lamp post on a strip of pavement, with a slot beside each
    const FZ = 1.0, ITEMS = { hydrant: 1.02, kid: 1.62, lamp: 2.2 };
    W.box(sg, 1.9, 0.05, 0.56, PAL.stone[1], [1.49, 0.025, FZ], 0.02);
    const items = {};
    for (const id in ITEMS) {
      const g = W.group(sg, [ITEMS[id], 0.05, FZ]);
      if (id === 'hydrant') {
        g.scale.setScalar(1.3);
        W.cyl(g, 0.09, 0.1, 0.22, PAL.brick, [0, 0.11, 0]); W.put(g, new THREE.SphereGeometry(0.09, 16, 10, 0, 7, 0, 1.6), PAL.brick, [0, 0.22, 0]);
        W.cyl(g, 0.02, 0.02, 0.04, PAL.brick, [0, 0.32, 0]); W.cyl(g, 0.04, 0.04, 0.26, PAL.brick, [0, 0.14, 0], [0, 0, Math.PI / 2]); W.cyl(g, 0.11, 0.11, 0.03, PAL.brick, [0, 0.015, 0]);
      }
      if (id === 'kid') W.peg(g, PAL.sky, 'cap', 1.25);
      let lamp = null;
      if (id === 'lamp') {
        W.cyl(g, 0.1, 0.12, 0.06, PAL.slate, [0, 0.03, 0]); W.cyl(g, 0.035, 0.045, 1.68, PAL.slate, [0, 0.84, 0]);
        lamp = W.lampPaint('#fff3d6', PAL.lampGlow); W.put(g, new THREE.SphereGeometry(0.12, 16, 12), lamp, [0, 1.78, 0]); W.cyl(g, 0.14, 0.07, 0.06, PAL.slate, [0, 1.9, 0]);
      }
      W.cyl(sg, 0.07, 0.07, 0.012, PAL.dark, [ITEMS[id] - 0.3, 0.055, FZ]);
      W.pickable(W.hitbox(sg, 0.58, id === 'lamp' ? 2.0 : 1.1, 0.65, [ITEMS[id], id === 'lamp' ? 1.0 : 0.55, FZ]), 'tall:' + id);
      items[id] = { g, lamp, s: g.scale.x };
    }
    // the unrolled tubing: a straight brass tube with a little bell on top, as tall as the kid
    const KID_H = 0.05 + 0.73 * 1.25, rod = W.put(sg, new THREE.CylinderGeometry(0.04, 0.04, 1, 12).translate(0, 0.5, 0), BRASS, [0, 0.05, FZ]);
    const rodTop = flare(sg, [0, 0, FZ], [0, 1, 0], 0.04, 0.1, 0.12);
    const ft = W.group(sg, [ITEMS.kid - 0.12, 1.4, FZ + 0.05]); W.plaque(ft, '4.9 FT', 0.62, 0.28, [0, 0, 0], { bg: PAL.mustard, fg: PAL.dark, k: 0.62 });

    return (t, A, D) => {
      const a1 = A('q1'), a2 = A('q2'), a3 = A('q3');
      // q1: the stands rise into a staircase, then the trumpet shoots a note up onto the soprano stand
      for (const s of stands) {
        const wrong = a1 && !a1.ok && a1.value === s.id;
        const k = a1 ? K.spring(t - a1.t - 0.35 - 0.15 * s.k, 2.0, 0.55) : 0, h = START + (s.h - START) * k;
        s.pad.position.y = h; s.post.scale.y = Math.max(0.01, h - 0.06);
        s.g.rotation.z = wrong ? W.wobble(t, a1.t, 0.2) : 0;
        s.g.scale.setScalar(1 + 0.05 * W.hover('voice:' + s.id));
      }
      const land = a1 ? a1.t + 2.0 : null;
      SOP.lit.emissiveIntensity = a1 && t > land ? 0.4 + 1.2 * Math.exp(-(t - land) * 2.5) : 0;
      SOP.pad.scale.setScalar(1 + (a1 ? 0.15 * W.bump(t, land, 0.3) : 0));
      show(SOP.card, t, land);
      note.visible = !!a1 && t >= a1.t + 1.3;
      if (note.visible) {
        const u = K.seg(t, a1.t + 1.3, land, K.ease.inOut), top = _p.set(SOP.x, SOP.pad.position.y + 0.2, VZ);
        note.position.copy(bellMouth).lerp(top, u); note.position.y += 0.7 * Math.sin(Math.PI * u);
        note.scale.setScalar(1 + 0.25 * W.bump(t, land, 0.3));
      }
      // the bell rings when the note leaves, for each valve note, and for the kid's fanfare
      const blasts = [];
      if (a1) blasts.push([a1.t + 1.2, 0.8]);
      // q2: the lips buzz the whole time; the piston valves press one by one, then all three together
      const buzz = a2 ? K.seg(t, a2.t, a2.t + 0.08) * (1 - K.seg(t, a2.t + 2.4, a2.t + 2.55)) : 0;
      upper.position.y = 0.006 + 0.012 * buzz * Math.sin(t * 90); lower.position.y = -0.006 - 0.012 * buzz * Math.sin(t * 90 + 1);
      lines.forEach((m, i) => { m.visible = buzz > 0.05; m.scale.x = 0.7 + 0.5 * Math.abs(Math.sin(t * 25 + i)); });
      lipsG.scale.setScalar(1 + 0.05 * buzz);
      caps.forEach((c, i) => {
        const p1 = a2 ? a2.t + 0.5 + 0.4 * i : null, p2 = a2 ? a2.t + 1.8 : null;
        const down = a2 ? Math.max(W.bump(t, p1, 0.32), K.seg(t, p2, p2 + 0.06) * (1 - K.seg(t, p2 + 0.6, p2 + 0.7))) : 0;
        c.c.position.y = 0.1 - 0.035 * down;
        c.lit.emissiveIntensity = a2 && t > p1 ? Math.max(0.8 * down, 0.35 * K.seg(t, p2 + 0.7, p2 + 1.0)) : 0;
        if (a2) blasts.push([p1, 0.32]);
      });
      if (a2) blasts.push([a2.t + 1.8, 0.75]);
      // q3: the unrolled tube rises beside the guess (too tall for the hydrant, too short for the lamp post), then beside the kid
      const C = a3 ? self.climb(a3) : null;
      let rx = ITEMS.kid - 0.3, rise = 0;
      if (C) {
        if (C.miss && t < C.rise) { rx = ITEMS[C.miss] - 0.3; rise = K.seg(t, a3.t + 0.1, a3.t + 0.55, K.ease.out) * (1 - K.seg(t, a3.t + 1.15, a3.t + 1.45, K.ease.in)); }
        else rise = K.seg(t, C.rise, C.rise + 0.5, K.ease.out);
      }
      rod.position.x = rx; rod.scale.y = Math.max(0.001, rise * (KID_H - 0.05)); rod.visible = rise > 0.002;
      rodTop.position.set(rx, 0.05 + rise * (KID_H - 0.05) - 0.1, FZ); rodTop.visible = rod.visible; rodTop.scale.setScalar(K.clamp(rise * 3));
      for (const id in items) {
        const it = items[id], miss = C && C.miss === id;
        it.g.rotation.z = miss ? W.wobble(t, a3.t + 0.55, 0.18) : 0;
        it.g.scale.setScalar(it.s * (1 + 0.05 * W.hover('tall:' + id)));
        it.g.position.y = 0.05 + (id === 'kid' && C ? 0.18 * W.bump(t, C.rise + 0.55, 0.4) : 0);
        if (it.lamp) it.lamp.emissiveIntensity = 0.2 + 1.8 * W.dusk(t);
      }
      const pop = C ? K.spring(t - C.rise - 0.75, 2.2, 0.5) : 0;
      ft.visible = pop > 0.001; ft.scale.setScalar(Math.max(0.001, pop));
      if (C) blasts.push([C.rise + 0.75, 0.6]);
      // the trumpet bobs and its bell rings for the latest blast
      const blast = blasts.filter((b) => t >= b[0]).sort((x, y) => y[0] - x[0])[0];
      ringsAt(bellRings, t, blast ? blast[0] : null, blast ? blast[1] : 0, bellMouth, bellDir, 0.27, bellFace);
      body.position.y = TY + (blast ? 0.03 * W.bump(t, blast[0], Math.min(0.3, blast[1])) : 0);
    };
  },

  sound(k, q, a) {
    const horn = (note, t, dur, g = 1) => {   // a bright trumpet toot: two sawtooths through a filter that opens as the lips buzz
      k.tone(t, { f: note, type: 'sawtooth', dur, a: 0.03, hold: dur * 0.6, gain: 0.1 * g, filter: 'lowpass', f2: [[0, 700], [0.06, 3400], [dur, 1600]], q: 1.4, verb: 0.2 });
      k.tone(t, { f: note, type: 'sawtooth', detune: 9, dur, a: 0.04, hold: dur * 0.6, gain: 0.06 * g, filter: 'lowpass', f2: [[0, 500], [0.08, 2400], [dur, 1000]], verb: 0.2 });
    };
    if (q.id === 'q1') {
      [0.35, 0.5, 0.65, 0.8].forEach((d, i) => k.play('pop', a.t + d, { gain: 0.3, f: 420 + 140 * i }));
      horn('C5', a.t + 1.2, 0.25); k.play('whoosh', a.t + 1.3, { dur: 0.7, gain: 0.3, top: 3200 });
      horn('C6', a.t + 2.0, 0.6, 0.8);
    }
    if (q.id === 'q2') {
      k.play('buzz', a.t, { f: 120, dur: 2.5, gain: 0.55 });
      ['C5', 'D5', 'E5'].forEach((n, i) => { k.play('tock', a.t + 0.5 + 0.4 * i, { gain: 0.25, f: 900 }); horn(n, a.t + 0.5 + 0.4 * i, 0.3); });
      k.play('tock', a.t + 1.8, { gain: 0.3, f: 900 }); horn('G5', a.t + 1.8, 0.7);
    }
    if (q.id === 'q3') {
      const C = this.climb(a);
      if (C.miss) { k.play('riser', a.t + 0.1, { dur: 0.45, gain: 0.35 }); k.play('thud', a.t + 0.55, { gain: 0.45, f: 150 }); k.play('swish', a.t + 1.15, { gain: 0.3 }); }
      k.play('riser', C.rise, { dur: 0.5, gain: 0.35 }); k.play('jump', C.rise + 0.55, { gain: 0.6 });
      horn('G4', C.rise + 0.75, 0.2); horn('C5', C.rise + 0.95, 0.45);
    }
  },
});
