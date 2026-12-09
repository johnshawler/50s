// Slide 1 "It’s Brass If You Buzz" -- The Buzz Club.
// A little club with a BRASS door, a buzzing-lips sign and a giant horn on its roof, a WOODWIND shed next door, and
// three instruments on stands. The lips buzz and the roof horn sounds; the two brass instruments hop onto the club's
// porch and the saxophone goes to the woodwind shed (it bumps the club door first if the student picked it);
// then the saxophone's reed buzzes and a REED card pops up beside it.
BELL.game({
  slide: 1,
  word: 'BUZZ CLUB',
  title: 'The Buzz Club',
  from: 'It’s Brass If You Buzz',
  questions: [
    { id: 'q1', kind: 'choose', prompt: 'What makes the sound on a brass instrument?', options: [{ id: 'metal', label: 'The shiny metal' }, { id: 'lips', label: 'Buzzing lips' }, { id: 'reed', label: 'A vibrating reed' }], answer: 'lips', explain: 'Buzzing lips make the sound. The buzz, not the shiny metal, is what makes it brass.' },
    { id: 'q2', kind: 'pick', count: 2, prompt: 'Brass or not? Pick the 2 brass instruments.', options: [{ id: 'tp', label: 'Trumpet' }, { id: 'sx', label: 'Saxophone' }, { id: 'pt', label: 'Plastic trombone' }], answer: ['tp', 'pt'], pick: 'inst', explain: 'Brass: the trumpet and the plastic trombone. Lips buzz on both, even with no metal at all.' },
    { id: 'q3', kind: 'choose', prompt: 'A saxophone is made of brass. So why is it a woodwind?', options: [{ id: 'shine', label: 'It isn’t shiny enough' }, { id: 'mp', label: 'It has no mouthpiece' }, { id: 'reed', label: 'A reed vibrates, not lips' }], answer: 'reed', explain: 'A reed vibrates, not lips, so the saxophone is a woodwind. No buzz, no brass!' },
  ],

  // when each instrument moves after the q2 check: the chosen ones first, then the rest (used by build and sound)
  plan(a) {
    const ids = ['tp', 'sx', 'pt'], out = {};
    ids.forEach((id, i) => { const chosen = a.value.includes(id); out[id] = { chosen, t0: a.t + (chosen ? 0 : 1.5) + ids.filter((x, j) => j < i && a.value.includes(x) === chosen).length * 0.55 }; });
    return out;
  },

  build(sg, W) {
    const { THREE, PAL, K } = W;
    const UP = new THREE.Vector3(0, 1, 0), self = this;
    const BRASS = new THREE.MeshStandardMaterial({ color: '#e3ad48', roughness: 0.32, metalness: 0.5, side: THREE.DoubleSide });
    const PLASTIC = new THREE.MeshStandardMaterial({ color: '#3d8fe0', roughness: 0.45, side: THREE.DoubleSide });
    const TEAL = '#2f7f7a', RUST = '#c0582f', LIPS = '#3b2420';
    const tube = (p, a, b, r, mat) => { const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), m = W.put(p, new THREE.CylinderGeometry(r, r, A.distanceTo(B), 12), mat); m.position.copy(A).add(B).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(UP, B.sub(A).normalize()); return m; };
    // a half-round bend in the x-y plane (or the x-z plane when flat), on the +x side (side 1) or the -x side (-1)
    const bend = (p, c, R, r, mat, side, flat) => W.put(p, new THREE.TorusGeometry(R, r, 8, 14, Math.PI), mat, c, [flat ? Math.PI / 2 : 0, 0, -side * Math.PI / 2]);
    const flare = (p, at, dir, r0, R, len, mat = BRASS) => {
      const g = W.group(p, at); g.quaternion.setFromUnitVectors(UP, new THREE.Vector3(...dir).normalize());
      const pts = []; for (let i = 0; i <= 10; i++) { const s = i / 10; pts.push(new THREE.Vector2(r0 + (R - r0) * Math.pow(s, 3), s * len)); }
      W.put(g, new THREE.LatheGeometry(pts, 28), mat); W.put(g, new THREE.TorusGeometry(R, Math.max(0.008, R * 0.07), 6, 28), mat, [0, len, 0], [Math.PI / 2, 0, 0]);
      return g;
    };
    const lipsSign = (p, at, r) => {   // a round mustard sign with lips on it, like the slide's icon
      const g = W.group(p, at);
      W.put(g, new THREE.CylinderGeometry(r, r, 0.06, 40), PAL.mustard, [0, 0, 0.03], [Math.PI / 2, 0, 0]);
      const k = r / 0.25, lip = W.group(g, [0, 0, 0.075]); lip.scale.setScalar(k);
      const upper = W.put(lip, W.prism([[-0.16, 0], [-0.075, 0.075], [0, 0.045], [0.075, 0.075], [0.16, 0]], [0.03, 0.035, 0.02, 0.035, 0.03], 0.04, 0.012), LIPS, [0, 0.006, 0]);
      const lower = W.put(lip, W.prism([[-0.16, 0], [0.16, 0], [0.07, -0.085], [-0.07, -0.085]], [0.03, 0.03, 0.05, 0.05], 0.04, 0.012), LIPS, [0, -0.006, 0]);
      const lines = [-1, 1].flatMap((s) => [-0.055, 0, 0.055].map((y, i) => W.box(g, i === 1 ? 0.08 : 0.06, 0.018, 0.018, PAL.cream, [s * (r + 0.07 + (i === 1 ? 0.01 : 0)), y, 0.05], 0.007)));
      return { g, lip, upper, lower, lines };
    };
    // sound rings: three rings that keep leaving a horn's bell while it plays
    const ringSet = (n = 3) => Array.from({ length: n }, () => { const m = W.put(sg, new THREE.TorusGeometry(1, 0.07, 6, 32), new THREE.MeshBasicMaterial({ color: '#fff6e6', transparent: true, depthWrite: false }), [0, 0, 0], null, false); m.visible = false; return m; });
    const _q = new THREE.Quaternion(), ZAX = new THREE.Vector3(0, 0, 1);
    const ringsAt = (rings, t, t0, dur, mouth, dir, R) => {
      const on = t0 != null && t >= t0 && t < t0 + dur, env = on ? K.seg(t, t0, t0 + 0.12) * (1 - K.seg(t, t0 + dur - 0.25, t0 + dur)) : 0;
      _q.setFromUnitVectors(ZAX, dir);
      rings.forEach((m, k) => {
        const u = ((t - t0) / 0.8 + k / rings.length) % 1;
        m.visible = on && t - t0 >= k * 0.8 / rings.length;
        if (!m.visible) return;
        m.position.copy(mouth).addScaledVector(dir, 0.03 + 0.5 * u); m.quaternion.copy(_q); m.scale.setScalar(R * (0.9 + 1.1 * u));
        m.material.opacity = 0.85 * (1 - u) * env;
      });
    };

    // ---- the Buzz Club: brick walls, a BRASS door, the lips sign, a window and a giant horn on the roof
    const CX = -0.55;
    W.plinth(sg, 2.25, 1.45, [CX, 0, -0.6]);
    W.box(sg, 2.0, 1.0, 1.2, PAL.brick, [CX, 0.6, -0.6], 0.08);
    W.box(sg, 2.12, 0.1, 1.32, PAL.cream, [CX, 1.13, -0.6], 0.04);
    const doorway = W.lampPaint(PAL.dark, '#ffca7a'); W.decal(sg, 0.44, 0.66, 0.04, doorway, [CX, 0.43, 0.012]);
    W.box(sg, 0.06, 0.7, 0.05, PAL.cream, [CX - 0.25, 0.43, 0.02], 0.02); W.box(sg, 0.06, 0.7, 0.05, PAL.cream, [CX + 0.25, 0.43, 0.02], 0.02);
    W.box(sg, 0.7, 0.05, 0.28, PAL.mustard, [CX, 0.83, 0.13], 0.02);
    const brassSign = W.plaque(sg, 'BRASS', 0.62, 0.24, [CX, 0.98, 0.035], { bg: TEAL, fg: '#fff6e6', k: 0.6 });
    const lips = lipsSign(sg, [CX - 0.64, 0.6, 0.0], 0.22);
    W.box(sg, 1.75, 0.07, 0.55, PAL.stone[1], [CX + 0.15, 0.035, 0.3], 0.03);   // the porch
    const HORN_AT = [-0.2, 1.38, -0.78], HORN_DIR = new THREE.Vector3(0, 0.76, 0.65).normalize();
    W.cyl(sg, 0.05, 0.06, 0.26, BRASS, [-0.2, 1.26, -0.78]);
    flare(sg, HORN_AT, HORN_DIR.toArray(), 0.05, 0.3, 0.42);
    const hornMouth = new THREE.Vector3(...HORN_AT).addScaledVector(HORN_DIR, 0.42), hornRings = ringSet();

    // ---- the WOODWIND shed next door
    const SX = 1.5;
    W.plinth(sg, 0.95, 1.0, [SX, 0, -0.55]);
    W.box(sg, 0.8, 0.62, 0.8, PAL.cream, [SX, 0.41, -0.55], 0.06);
    W.put(sg, W.gable(0.96, 0.4, 0.92), RUST, [SX, 0.72, -0.55]);
    W.decal(sg, 0.3, 0.36, 0.04, W.lampPaint(PAL.dark, '#ffca7a'), [SX, 0.28, -0.145]);
    W.plaque(sg, 'WOODWIND', 0.74, 0.22, [SX, 0.84, -0.01], { bg: RUST, fg: '#fff6e6', k: 0.6 });

    // ---- the three instruments, each built round its own centre (the saxophone stands on its base)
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
    function sax() {
      const g = W.group(sg), i = W.group(g, [-0.06, 0, 0]);
      W.cyl(i, 0.042, 0.06, 0.42, BRASS, [0, 0.36, 0]);
      W.put(i, new THREE.TorusGeometry(0.08, 0.06, 10, 16, Math.PI), BRASS, [0.08, 0.15, 0], [0, 0, Math.PI]);
      W.cyl(i, 0.07, 0.06, 0.14, BRASS, [0.16, 0.22, 0]);
      flare(i, [0.16, 0.29, 0], [0.3, 1, 0], 0.07, 0.135, 0.13);
      tube(i, [0, 0.56, 0], [-0.03, 0.66, 0], 0.03, BRASS); tube(i, [-0.03, 0.66, 0], [-0.13, 0.69, 0], 0.024, BRASS);
      W.put(i, new THREE.CylinderGeometry(0.02, 0.028, 0.08, 12), PAL.dark, [-0.17, 0.7, 0], [0, 0, Math.PI / 2 + 0.25]);
      const reed = W.group(i, [-0.15, 0.678, 0]); W.box(reed, 0.09, 0.014, 0.05, '#d9b77a', [-0.03, 0, 0], 0.005);
      [0.25, 0.33, 0.41, 0.49].forEach((y) => W.cyl(i, 0.022, 0.022, 0.014, PAL.cream, [0.004, y, 0.052], [Math.PI / 2, 0, 0]));
      return { g, reed };
    }
    function trombone() {
      const g = W.group(sg), i = W.group(g, [-0.1, 0, 0.12]); i.scale.setScalar(0.85);
      tube(i, [-0.2, 0, 0.035], [0.48, 0, 0.035], 0.017, PLASTIC); tube(i, [-0.2, 0, -0.035], [0.48, 0, -0.035], 0.017, PLASTIC);
      bend(i, [0.48, 0, 0], 0.035, 0.017, PLASTIC, 1, true);
      W.put(i, new THREE.CylinderGeometry(0.032, 0.013, 0.08, 14), PAL.cream, [-0.24, 0, 0.035], [0, 0, Math.PI / 2]);
      bend(i, [-0.2, 0, -0.1175], 0.0825, 0.017, PLASTIC, -1, true);
      tube(i, [-0.2, 0, -0.2], [0.1, 0, -0.2], 0.019, PLASTIC);
      flare(i, [0.1, 0, -0.2], [1, 0, 0], 0.019, 0.13, 0.27, PLASTIC);
      tube(i, [0.4, 0, -0.035], [0.4, 0, 0.035], 0.012, PLASTIC); tube(i, [-0.08, 0, -0.035], [-0.08, 0, -0.2], 0.012, PLASTIC);
      return { g };
    }

    // ---- the stands at the front, with name cards
    const PX = { tp: -1.45, sx: 0, pt: 1.45 }, PZ = 0.95, NAMES = { tp: 'TRUMPET', sx: 'SAXOPHONE', pt: 'PLASTIC TROMBONE' };
    for (const id in PX) {
      const g = W.group(sg, [PX[id], 0, PZ]);
      W.cyl(g, 0.3, 0.33, 0.08, PAL.slate, [0, 0.04, 0], null, 28); W.cyl(g, 0.09, 0.11, 0.24, PAL.cream, [0, 0.2, 0]); W.cyl(g, 0.26, 0.26, 0.05, PAL.cream, [0, 0.315, 0], null, 28);
      W.plaque(g, NAMES[id], id === 'pt' ? 1.1 : 0.86, 0.24, [0, 0.17, 0.37], { k: 0.56 });
      W.pickable(W.hitbox(g, 1.05, 1.0, 0.95, [0, 0.45, 0.1]), 'inst:' + id);
    }
    // rest: on its stand; end: where it belongs (the brass ones stand up on the porch by the door, bells up)
    const S = 1.3;
    const INST = {
      tp: { o: trumpet(), brass: true, rest: { p: [PX.tp, 0.47, PZ], r: [0, -0.3, 0] }, end: { p: [CX + 0.43, 0.57, 0.3], r: [0, 0, Math.PI / 2] }, note: 1 },
      sx: { o: sax(), rest: { p: [PX.sx, 0.34, PZ], r: [0, 0.3, 0] }, end: { p: [SX, 0, 0.36], r: [0, 0.3, 0] } },
      pt: { o: trombone(), brass: true, rest: { p: [PX.pt, 0.54, PZ], r: [0.7, -0.25, 0] }, end: { p: [CX + 0.86, 0.5, 0.3], r: [Math.PI / 2, 0, Math.PI / 2] }, note: 0.6 },
    };
    const DOOR = { p: [CX, 0.07, 0.62], r: [0, 0, 0] };
    for (const id in INST) INST[id].o.g.rotation.order = 'ZYX';
    const hop = (t, t0, len, A, B, h) => {
      const u = K.seg(t, t0, t0 + len), e = K.ease.inOut(u), land = t - t0 - len, j = land > 0 ? Math.exp(-land * 12) * Math.abs(Math.sin(land * 20)) * 0.05 : 0;
      return { p: [K.lerp(A.p[0], B.p[0], e), K.lerp(A.p[1], B.p[1], e) + h * Math.sin(Math.PI * u) + j, K.lerp(A.p[2], B.p[2], e)], r: A.r.map((v, k) => K.lerp(v, B.r[k], e)) };
    };
    const saxRings = ringSet(2), _m = new THREE.Vector3(), _d = new THREE.Vector3();

    // the REED card that pops up beside the saxophone
    const card = W.group(sg, [SX - 0.8, 1.15, 0.46]); W.plaque(card, 'REED', 0.5, 0.24, [0, 0, 0], { bg: PAL.mustard, fg: PAL.dark, k: 0.62 });
    tube(card, [0.2, -0.1, -0.02], [0.46, -0.22, -0.06], 0.012, PAL.cream);

    return (t, A, D) => {
      const a1 = A('q1'), a2 = A('q2'), a3 = A('q3'), draft = D('q2') || [];
      // q1: the lips buzz, then the roof horn sounds
      const buzz = a1 ? K.seg(t, a1.t, a1.t + 0.08) * (1 - K.seg(t, a1.t + 1.4, a1.t + 1.55)) : 0;
      lips.upper.position.y = 0.006 + 0.012 * buzz * Math.sin(t * 90); lips.lower.position.y = -0.006 - 0.012 * buzz * Math.sin(t * 90 + 1);
      lips.lines.forEach((m, i) => { m.visible = buzz > 0.05; m.scale.x = 0.7 + 0.5 * Math.abs(Math.sin(t * 25 + i)); });
      lips.g.scale.setScalar(1 + 0.04 * buzz);
      // the roof horn plays after the buzz, and again as each brass instrument reaches the porch
      const blasts = [];
      if (a1) blasts.push([a1.t + 0.35, 1.4]);
      // q2: the instruments go where they belong
      const P = a2 ? self.plan(a2) : null, arrive = [];
      let bonk = null;
      for (const id in INST) {
        const s = INST[id], o = s.o.g, chosen = P ? P[id].chosen : draft.includes(id);
        let st = { p: s.rest.p.slice(), r: s.rest.r.slice() };
        o.scale.setScalar(S);
        if (!P || t < a2.t) {
          if (chosen) st.p[1] += 0.12 + 0.03 * Math.sin(t * 5 + PX[id]);
          o.scale.setScalar(S * (1 + 0.07 * W.hover('inst:' + id)));
        } else {
          const t0 = P[id].t0, lift = chosen ? { p: [st.p[0], st.p[1] + 0.12, st.p[2]], r: st.r } : s.rest;
          if (s.brass) { st = hop(t, t0, 0.65, lift, s.end, 0.6); arrive.push(t0 + 0.65); blasts.push([t0 + 0.7, 0.6 * s.note + 0.2]); }
          else if (chosen) {
            bonk = t0 + 0.55;
            st = t < t0 + 1.0 ? hop(t, t0, 0.55, lift, DOOR, 0.45) : hop(t, t0 + 1.0, 0.7, DOOR, s.end, 1.0);
            if (t > bonk && t < t0 + 1.0) { st.r[2] += W.wobble(t, bonk, 0.35); st.p[2] += 0.12 * Math.sin(Math.PI * K.seg(t, bonk, t0 + 1.0)); }
          } else st = hop(t, t0, 0.7, lift, s.end, 0.9);
        }
        o.position.set(st.p[0], st.p[1], st.p[2]); o.rotation.set(st.r[0], st.r[1], st.r[2]);
      }
      // the BRASS sign bounces for each brass arrival and shakes when the saxophone bumps the door
      brassSign.scale.setScalar(1 + arrive.reduce((m, ta) => Math.max(m, 0.12 * W.bump(t, ta, 0.35)), 0));
      brassSign.rotation.z = bonk != null ? W.wobble(t, bonk, 0.3) : 0;
      const blast = blasts.filter((b) => t >= b[0]).sort((x, y) => y[0] - x[0])[0];
      ringsAt(hornRings, t, blast ? blast[0] : null, blast ? blast[1] : 0, hornMouth, HORN_DIR, 0.3);
      // q3: the saxophone's reed buzzes, the sax sways and plays, and the REED card pops up
      const sx = INST.sx.o;
      const reedOn = a3 ? K.seg(t, a3.t + 0.3, a3.t + 0.4) * (1 - K.seg(t, a3.t + 1.6, a3.t + 1.7)) : 0;
      sx.reed.rotation.z = 0.09 * reedOn * Math.sin(t * 80);
      if (a3 && t > a3.t + 0.3) { sx.g.rotation.z = 0.06 * reedOn * Math.sin((t - a3.t) * 7); sx.g.position.y += 0.03 * reedOn * Math.abs(Math.sin((t - a3.t) * 7)); }
      const ry = INST.sx.end.r[1];
      _m.set(0.18 * Math.cos(ry), 0.56, -0.18 * Math.sin(ry)).add(sx.g.position); _d.set(0.3 * Math.cos(ry), 1, -0.3 * Math.sin(ry)).normalize();
      ringsAt(saxRings, t, a3 ? a3.t + 0.35 : null, 1.3, _m, _d, 0.18);
      const pop = a3 ? K.spring(t - a3.t - 0.5, 2.2, 0.5) : 0;
      card.visible = pop > 0.001; card.scale.setScalar(Math.max(0.001, pop));
      // evening
      doorway.emissiveIntensity = 0.3 + 1.6 * W.dusk(t);
    };
  },

  sound(k, q, a) {
    const horn = (note, t, dur, g = 1) => {   // a brassy toot: two sawtooths through a filter that opens as the lips buzz
      k.tone(t, { f: note, type: 'sawtooth', dur, a: 0.04, hold: dur * 0.6, gain: 0.1 * g, filter: 'lowpass', f2: [[0, 500], [0.07, 2600], [dur, 1100]], q: 1.2, verb: 0.2 });
      k.tone(t, { f: note, type: 'sawtooth', detune: 9, dur, a: 0.05, hold: dur * 0.6, gain: 0.06 * g, filter: 'lowpass', f2: [[0, 400], [0.09, 1800], [dur, 800]], verb: 0.2 });
    };
    const reedy = (note, t, dur, g = 1) => k.tone(t, { f: note, type: 'square', dur, a: 0.03, hold: dur * 0.6, gain: 0.06 * g, filter: 'lowpass', f2: 1500, q: 2, verb: 0.2 });
    if (q.id === 'q1') { k.play('buzz', a.t, { f: 98, dur: 1.45, gain: 0.8 }); horn('G4', a.t + 0.4, 0.3); horn('C5', a.t + 0.75, 0.3); horn('E5', a.t + 1.1, 0.6); }
    if (q.id === 'q2') {
      const P = this.plan(a);
      for (const id of ['tp', 'sx', 'pt']) {
        const { chosen, t0 } = P[id];
        if (id !== 'sx') { k.play('swish', t0, { gain: 0.3 }); k.play('tock', t0 + 0.65, { gain: 0.35, f: 600 }); horn(id === 'tp' ? 'C5' : 'G3', t0 + 0.7, id === 'tp' ? 0.35 : 0.45); }
        else if (chosen) { k.play('swish', t0, { gain: 0.3 }); k.play('thud', t0 + 0.55, { gain: 0.5, f: 150 }); k.play('swish', t0 + 1.0, { gain: 0.3 }); k.play('tock', t0 + 1.7, { gain: 0.3, f: 420 }); }
        else { k.play('swish', t0, { gain: 0.3 }); k.play('tock', t0 + 0.7, { gain: 0.3, f: 420 }); }
      }
    }
    if (q.id === 'q3') {
      k.noise(a.t + 0.3, { dur: 1.35, filter: 'bandpass', f: 2400, q: 5, gain: 0.04, a: 0.05, hold: 1.1 });
      reedy('D4', a.t + 0.35, 0.35); reedy('F4', a.t + 0.75, 0.35); reedy('A4', a.t + 1.15, 0.55);
      k.play('pop', a.t + 0.5, { gain: 0.35 });
    }
  },
});
