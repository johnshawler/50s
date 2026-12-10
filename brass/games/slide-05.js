// Slide 5 "French Horn: The Blender" -- The Blender.
// Three instruments on stands at the front, marked only A, B and C: a trumpet, a French horn and a trombone. Behind
// them, three little bandstands: BRASS, STRING and WOODWIND, each with four players and one empty spot. The name cards
// flip over and the horn hops and plays; a left glove presses the horn's rotary valves while a right glove slips into
// its bell; then small horns fly into the empty spots of the brass and woodwind bandstands (a string player fills the
// string one) and all three play together.
BELL.game({
  slide: 5,
  word: 'THE BLENDER',
  title: 'The Blender',
  from: 'French Horn: The Blender',
  questions: [
    { id: 'q1', kind: 'choose', prompt: 'Spot the French horn. Tap it.', options: [{ id: 'a', label: 'A' }, { id: 'b', label: 'B' }, { id: 'c', label: 'C' }], answer: 'b', pick: 'inst', explain: 'B: round, coiled tubing and a bell that points backward. That’s the French horn.' },
    { id: 'q2', kind: 'choose', prompt: 'Where does a horn player’s right hand go?', options: [{ id: 'valves', label: 'On the valves, to change notes' }, { id: 'bell', label: 'Inside the bell, to shape the tone' }, { id: 'slide', label: 'On a slide, to glide between notes' }], answer: 'bell', explain: 'Inside the bell, to shape the tone. The left hand presses the rotary valves.' },
    { id: 'q3', kind: 'pick', count: 2, prompt: 'The French horn is “The Blender.” It plays in 2 of these quintets. Pick them.', options: [{ id: 'brass', label: 'Brass quintet' }, { id: 'string', label: 'String quintet' }, { id: 'wood', label: 'Woodwind quintet' }], answer: ['brass', 'wood'], pick: 'group', explain: 'Brass and woodwind quintets: the French horn blends with both.' },
  ],

  build(sg, W) {
    const { THREE, PAL, K } = W;
    const UP = new THREE.Vector3(0, 1, 0), ZAX = new THREE.Vector3(0, 0, 1);
    const BRASS = new THREE.MeshStandardMaterial({ color: '#e3ad48', roughness: 0.32, metalness: 0.5, side: THREE.DoubleSide });
    const TEAL = '#2f7f7a', RUST = '#c0582f', PLUM = '#7b4f8e', GLOVE = '#fbfaf6';
    const tube = (p, a, b, r, mat) => { const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), m = W.put(p, new THREE.CylinderGeometry(r, r, A.distanceTo(B), 12), mat); m.position.copy(A).add(B).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(UP, B.sub(A).normalize()); return m; };
    const bend = (p, c, R, r, mat, side, flat) => W.put(p, new THREE.TorusGeometry(R, r, 8, 14, Math.PI), mat, c, [flat ? Math.PI / 2 : 0, 0, -side * Math.PI / 2]);
    const flare = (p, at, dir, r0, R, len, mat = BRASS) => {
      const g = W.group(p, at); g.quaternion.setFromUnitVectors(UP, new THREE.Vector3(...dir).normalize());
      const pts = []; for (let i = 0; i <= 10; i++) { const s = i / 10; pts.push(new THREE.Vector2(r0 + (R - r0) * Math.pow(s, 3), s * len)); }
      W.put(g, new THREE.LatheGeometry(pts, 28), mat); W.put(g, new THREE.TorusGeometry(R, Math.max(0.008, R * 0.07), 6, 28), mat, [0, len, 0], [Math.PI / 2, 0, 0]);
      return g;
    };
    const ringSet = (n = 3) => Array.from({ length: n }, () => { const m = W.put(sg, new THREE.TorusGeometry(1, 0.07, 6, 32), new THREE.MeshBasicMaterial({ color: '#fff6e6', transparent: true, depthWrite: false }), [0, 0, 0], null, false); m.visible = false; return m; });
    const _q = new THREE.Quaternion();
    const ringsAt = (rings, t, t0, dur, mouth, dir, R, face = dir) => {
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
    // a card whose twin (another text, another colour) springs up in front of it
    const flip = (parent, text, w, at, twin, tw, bg, k = 0.56) => {
      const g = W.group(parent, at); W.plaque(g, text, w, 0.24, [0, 0, 0], { k });
      const hi = W.group(g, [0, -0.12, 0.05]); W.plaque(hi, twin, tw, 0.24, [0, 0.12, 0], { bg, fg: PAL.dark, k }); hi.visible = false;
      return { g, hi };
    };
    const show = (c, t, t0) => { const k = t0 != null ? K.spring(t - t0, 2.2, 0.5) : 0; c.hi.visible = k > 0.001; c.hi.rotation.x = Math.PI / 2 * (1 - k); };

    // ---- the instruments. The French horn: round coiled tubing facing us, rotary valves with levers on the left,
    // a mouthpiece pipe at the top left, and the bell leaving the coil at the bottom right and pointing backward.
    const H_BELL = [0.14, -0.14, 0], H_DIR = new THREE.Vector3(0.55, 0.12, -0.83).normalize();
    function horn(parent = sg) {
      const g = W.group(parent), i = W.group(g);
      W.put(i, new THREE.TorusGeometry(0.2, 0.02, 8, 44), BRASS);
      W.put(i, new THREE.TorusGeometry(0.155, 0.017, 8, 40), BRASS, [0, 0, -0.035]);
      tube(i, [-0.141, 0.141, 0], [-0.23, 0.22, 0.02], 0.016, BRASS);
      W.put(i, new THREE.CylinderGeometry(0.013, 0.03, 0.07, 12), BRASS, [-0.252, 0.24, 0.02], [0, 0, 1.25 * Math.PI]);
      const levers = [0.065, 0, -0.065].map((y) => {
        W.cyl(i, 0.03, 0.03, 0.07, BRASS, [-0.025, y, 0.03], [Math.PI / 2, 0, 0], 16);
        const lv = W.group(i, [-0.05, y, 0.065]);
        W.box(lv, 0.09, 0.016, 0.02, BRASS, [-0.045, 0, 0], 0.006); W.put(lv, new THREE.SphereGeometry(0.017, 10, 8), PAL.cream, [-0.095, 0, 0]);
        return lv;
      });
      tube(i, [0.141, -0.141, 0], H_BELL, 0.02, BRASS);
      flare(i, H_BELL, H_DIR.toArray(), 0.02, 0.16, 0.34);
      return { g, i, levers };
    }
    function trumpet() {
      const g = W.group(sg), i = W.group(g); i.scale.setScalar(0.8);
      W.put(i, new THREE.CylinderGeometry(0.036, 0.014, 0.09, 14), BRASS, [-0.43, 0, 0], [0, 0, Math.PI / 2]);
      tube(i, [-0.39, 0, 0], [0.2, 0, 0], 0.021, BRASS);
      flare(i, [0.2, 0, 0], [1, 0, 0], 0.021, 0.12, 0.26);
      tube(i, [-0.22, -0.1, 0], [0.06, -0.1, 0], 0.02, BRASS);
      bend(i, [-0.22, -0.05, 0], 0.05, 0.02, BRASS, -1); bend(i, [0.06, -0.05, 0], 0.05, 0.02, BRASS, 1);
      [-0.12, -0.05, 0.02].forEach((x) => { W.cyl(i, 0.027, 0.027, 0.17, BRASS, [x, 0, 0]); W.cyl(i, 0.024, 0.024, 0.025, PAL.cream, [x, 0.1, 0]); });
      return { g };
    }
    function trombone() {
      const g = W.group(sg), i = W.group(g, [-0.1, 0, 0.12]); i.scale.setScalar(0.85);
      tube(i, [-0.2, 0, 0.035], [0.48, 0, 0.035], 0.017, BRASS); tube(i, [-0.2, 0, -0.035], [0.48, 0, -0.035], 0.017, BRASS);
      bend(i, [0.48, 0, 0], 0.035, 0.017, BRASS, 1, true);
      W.put(i, new THREE.CylinderGeometry(0.032, 0.013, 0.08, 14), BRASS, [-0.24, 0, 0.035], [0, 0, Math.PI / 2]);
      bend(i, [-0.2, 0, -0.1175], 0.0825, 0.017, BRASS, -1, true);
      tube(i, [-0.2, 0, -0.2], [0.1, 0, -0.2], 0.019, BRASS);
      flare(i, [0.1, 0, -0.2], [1, 0, 0], 0.019, 0.13, 0.27);
      tube(i, [0.4, 0, -0.035], [0.4, 0, 0.035], 0.012, BRASS); tube(i, [-0.08, 0, -0.035], [-0.08, 0, -0.2], 0.012, BRASS);
      return { g };
    }
    const glove = (parent) => {   // a cartoon glove, fingers along +y
      const g = W.group(parent); g.visible = false;
      W.box(g, 0.1, 0.12, 0.045, GLOVE, [0, 0.035, 0], 0.022); W.box(g, 0.034, 0.07, 0.04, GLOVE, [0.062, 0.0, 0], 0.016, [0, 0, -0.5]);
      W.cyl(g, 0.052, 0.056, 0.045, PAL.mustard, [0, -0.045, 0], null, 16);
      g.scale.setScalar(1.9);
      return g;
    };

    // ---- the stands at the front, marked A, B and C; their names flip up once answered
    const PX = { a: -1.5, b: 0, c: 1.5 }, PZ = 0.95, S = 1.45;
    const NAMES = { a: ['TRUMPET', 0.86, PAL.cream], b: ['FRENCH HORN', 1.04, PAL.mustard], c: ['TROMBONE', 0.92, PAL.cream] };
    const cards = {};
    for (const id in PX) {
      const g = W.group(sg, [PX[id], 0, PZ]);
      W.cyl(g, 0.3, 0.33, 0.08, PAL.slate, [0, 0.04, 0], null, 28); W.cyl(g, 0.09, 0.11, 0.24, PAL.cream, [0, 0.2, 0]); W.cyl(g, 0.26, 0.26, 0.05, PAL.cream, [0, 0.315, 0], null, 28);
      cards[id] = flip(sg, id.toUpperCase(), 0.4, [PX[id], 0.17, PZ + 0.37], NAMES[id][0], NAMES[id][1], NAMES[id][2], 0.62);
      W.pickable(W.hitbox(g, 1.05, 1.05, 0.95, [0, 0.48, 0.1]), 'inst:' + id);
    }
    const H = horn(), INST = {
      a: { o: trumpet(), p: [PX.a, 0.5, PZ], r: [0, -0.3, 0] },
      b: { o: H, p: [PX.b, 0.71, PZ - 0.02], r: [0, -0.15, 0] },
      c: { o: trombone(), p: [PX.c, 0.56, PZ], r: [0.7, -0.25, 0] },
    };
    for (const id in INST) { const s = INST[id]; s.o.g.scale.setScalar(S); s.o.g.rotation.order = 'ZYX'; s.o.g.rotation.set(...s.r); }
    // where the big horn's bell is, in the stop's frame (it only hops straight up, so this holds)
    H.g.position.set(...INST.b.p); H.g.updateMatrix();
    const hornMouth = new THREE.Vector3(...H_BELL).addScaledVector(H_DIR, 0.34).applyMatrix4(H.g.matrix);
    const hornDir = H_DIR.clone().applyQuaternion(H.g.quaternion), hornFace = hornDir.clone().add(new THREE.Vector3(0, 0.9, 1.6)).normalize(), hornRings = ringSet();
    // the gloves, in the horn's own frame
    const right = glove(H.i), left = glove(H.i);
    const R_END = new THREE.Vector3(...H_BELL).addScaledVector(H_DIR, 0.29), R_START = new THREE.Vector3(...H_BELL).addScaledVector(H_DIR, 1.0).add(new THREE.Vector3(0.2, 0.6, 0));
    right.quaternion.setFromUnitVectors(UP, H_DIR.clone().negate());
    const L_END = new THREE.Vector3(-0.31, 0, 0.075), L_START = new THREE.Vector3(-0.9, 0.55, 0.45);
    left.quaternion.setFromUnitVectors(UP, new THREE.Vector3(1, 0, 0));
    const TAPS = [0.95, 1.2, 1.45];

    // ---- the three bandstands at the back, each with four players and an empty spot at the front
    const BZ = -0.78, BANDS = { brass: ['BRASS', -1.35, TEAL, 0.8, [PAL.mustard, PAL.slate, PAL.brick, PAL.sky]], string: ['STRING', 0, PLUM, 0.84, [PAL.rose, PAL.mint, PAL.slate, PAL.mustard]], wood: ['WOODWIND', 1.35, RUST, 1.12, [PAL.sky, PAL.mint, PAL.rose, PAL.slate]] };
    const SPOTS = [[-0.3, -0.11], [-0.11, -0.25], [0.11, -0.25], [0.3, -0.11]];
    const bands = {};
    for (const id in BANDS) {
      const [text, x, color, w, coats] = BANDS[id], g = W.group(sg, [x, 0, BZ]);
      W.cyl(g, 0.55, 0.57, 0.1, PAL.slate, [0, 0.05, 0], null, 32); W.cyl(g, 0.52, 0.52, 0.03, PAL.cream, [0, 0.11, 0], null, 32);
      W.put(g, new THREE.CylinderGeometry(0.54, 0.54, 0.8, 24, 1, true, Math.PI / 2, Math.PI), new THREE.MeshStandardMaterial({ color, roughness: 0.86, side: THREE.DoubleSide }), [0, 0.52, 0]);
      const players = SPOTS.map(([px, pz], j) => { const p = W.group(g, [px, 0.125, pz]); W.peg(p, coats[j], j % 2 ? 'hair' : 'bob', 0.58); return p; });
      W.cyl(g, 0.08, 0.08, 0.012, PAL.mustard, [0, 0.13, 0.19], null, 20);   // the empty spot
      const card = flip(sg, text, w, [x, 1.06, BZ - 0.48], text, w, PAL.mustard, 0.62);
      W.pickable(W.hitbox(sg, 1.2, 1.3, 1.2, [x, 0.6, BZ]), 'group:' + id);
      bands[id] = { g, players, card, x };
    }
    const minis = ['brass', 'wood'].map((id, n) => { const m = horn(); m.g.scale.setScalar(S * 0.55); m.g.visible = false; return { id, m, t0: 0.25 + 0.95 * n }; });
    const fifth = W.group(sg, [0, 0.125, BZ + 0.19]); W.peg(fifth, PLUM, 'cap', 0.58); fifth.visible = false;
    const _a = new THREE.Vector3(), _b = new THREE.Vector3();

    return (t, A, D) => {
      const a1 = A('q1'), a2 = A('q2'), a3 = A('q3'), draft = D('q3') || [];
      // q1: the names flip up, the horn's in mustard; the horn hops and plays; a wrong pick wobbles
      for (const id in INST) {
        const s = INST[id], o = s.o.g, wrong = a1 && !a1.ok && a1.value === id;
        o.position.set(s.p[0], s.p[1] + (id === 'b' && a1 ? 0.16 * W.bump(t, a1.t + 0.45, 0.45) : 0), s.p[2]);
        o.rotation.set(s.r[0], s.r[1], s.r[2] + (wrong ? W.wobble(t, a1.t, 0.25) : 0));
        o.scale.setScalar(S * (1 + 0.06 * W.hover('inst:' + id)));
        show(cards[id], t, a1 ? a1.t + 0.35 + 0.15 * 'abc'.indexOf(id) : null);
      }
      // q2: the left glove presses the rotary valves while the right glove slides into the bell, and the horn plays
      const inR = a2 ? K.seg(t, a2.t + 0.15, a2.t + 0.85, K.ease.inOut) : 0, inL = a2 ? K.seg(t, a2.t + 0.1, a2.t + 0.7, K.ease.inOut) : 0;
      right.visible = a2 != null && t >= a2.t + 0.15; right.position.copy(R_START).lerp(R_END, inR);
      left.visible = a2 != null && t >= a2.t + 0.1; left.position.copy(L_START).lerp(L_END, inL);
      H.levers.forEach((lv, j) => { const p = a2 ? W.bump(t, a2.t + TAPS[j], 0.22) : 0; lv.rotation.y = 0.5 * p; if (j === 1) left.position.x += 0.025 * Math.max(...TAPS.map((d) => (a2 ? W.bump(t, a2.t + d, 0.22) : 0))); });
      let blast = a1 && t >= a1.t + 0.5 ? [a1.t + 0.5, 1.1] : null;
      if (a2 && t >= a2.t + 0.95) blast = [a2.t + 0.95, 1.5];
      if (a3 && t >= a3.t + 2.2) blast = [a3.t + 2.2, 1.3];
      ringsAt(hornRings, t, blast ? blast[0] : null, blast ? blast[1] : 0, hornMouth, hornDir, 0.2, hornFace);
      // q3: small horns fly into the brass and woodwind bandstands, a string player fills the string one, then all play
      for (const id in bands) {
        const b = bands[id], chosen = a3 ? a3.value.includes(id) : draft.includes(id), wrong = a3 && chosen && id === 'string';
        const lift = !a3 ? (chosen ? 0.08 + 0.02 * Math.sin(t * 5 + b.x) : 0) : 0;
        b.g.position.y = lift; b.g.scale.setScalar(1 + 0.04 * W.hover('group:' + id));
        b.g.rotation.z = wrong ? W.wobble(t, a3.t, 0.12) : 0;
        const arrive = !a3 ? null : id === 'string' ? a3.t + 1.95 : a3.t + minis.find((m) => m.id === id).t0 + 0.7;
        b.players.forEach((p, j) => { p.position.y = 0.125 + (a3 ? 0.07 * W.bump(t, arrive + 0.05 * j, 0.25) + 0.03 * Math.abs(Math.sin((t - a3.t - 2.2) * 6 + j)) * K.seg(t, a3.t + 2.2, a3.t + 2.3) * (1 - K.seg(t, a3.t + 3.3, a3.t + 3.5)) : 0); });
        show(b.card, t, a3 && id !== 'string' ? a3.t + 2.2 : null);
      }
      for (const { id, m, t0 } of minis) {
        const ts = a3 ? a3.t + t0 : null; m.g.visible = !!a3 && t >= ts; if (!m.g.visible) continue;
        const u = K.seg(t, ts, ts + 0.7, K.ease.inOut), b = bands[id];
        _a.set(INST.b.p[0], INST.b.p[1], INST.b.p[2]); _b.set(b.x, 0.36 + b.g.position.y, BZ + 0.19);
        m.g.position.copy(_a).lerp(_b, u); m.g.position.y += 0.9 * Math.sin(Math.PI * u);
        m.g.rotation.set(0, -0.15 + 2 * Math.PI * (1 - u), 0);
      }
      const pop = a3 ? K.spring(t - a3.t - 1.95, 2.2, 0.5) : 0;
      fifth.visible = pop > 0.001; fifth.scale.setScalar(Math.max(0.001, pop));
    };
  },

  sound(k, q, a) {
    const horn = (note, t, dur, g = 1, dark = 0) => {   // a warm, round horn note; dark closes the filter (a hand in the bell)
      const top = 1300 - 600 * dark;
      k.tone(t, { f: note, type: 'sawtooth', dur, a: 0.09, hold: dur * 0.7, gain: 0.07 * g, filter: 'lowpass', f2: [[0, 350], [0.15, top], [dur, top * 0.6]], q: 0.7, verb: 0.35 });
      k.tone(t, { f: note, type: 'sine', dur, a: 0.08, hold: dur * 0.7, gain: 0.09 * g, verb: 0.35 });
    };
    const reedy = (note, t, dur, g = 1) => k.tone(t, { f: note, type: 'square', dur, a: 0.04, hold: dur * 0.6, gain: 0.045 * g, filter: 'lowpass', f2: 1400, q: 2, verb: 0.25 });
    if (q.id === 'q1') { [0.35, 0.5, 0.65].forEach((d) => k.play('tock', a.t + d, { gain: 0.3, f: 700 })); horn('F3', a.t + 0.5, 0.45); horn('C4', a.t + 0.9, 0.7); }
    if (q.id === 'q2') {
      k.play('whoosh', a.t + 0.1, { dur: 0.7, gain: 0.3, top: 1800 });
      [0.95, 1.2, 1.45].forEach((d) => k.play('tick', a.t + d, { gain: 0.35 }));
      horn('F4', a.t + 0.95, 0.5); horn('A4', a.t + 1.2, 0.5, 1, 0.5); horn('C5', a.t + 1.45, 0.95, 1, 1);
    }
    if (q.id === 'q3') {
      [0.25, 1.2].forEach((d) => k.play('whoosh', a.t + d, { dur: 0.7, gain: 0.25, top: 2200 }));
      k.play('pop', a.t + 0.95, { gain: 0.35 }); ['C4', 'E4', 'G4'].forEach((n) => horn(n, a.t + 1.0, 0.5, 0.6));
      k.play('pop', a.t + 1.9, { gain: 0.35, f: 760 }); ['C5', 'E5', 'G5'].forEach((n) => reedy(n, a.t + 1.95, 0.45, 0.7));
      ['F3', 'C4', 'F4', 'A4'].forEach((n, i) => (i % 2 ? reedy(n, a.t + 2.2, 1.2, 0.7) : horn(n, a.t + 2.2, 1.2, 0.8)));
    }
  },
});
