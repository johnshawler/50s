// Slide 3 "Renaissance Superstars: Masters of Voices" -- Count the Voices.
// Three little stages in a row, one per composer, each with the composer and a music stand. Forty tiny singers in eight
// choirs of five pop up in a ring behind Tallis's stage (Spem in alium); six singers come in one by one on
// Palestrina's stage (the Pope Marcellus Mass); a printed book flies in to Josquin's music stand and opens (1502),
// then his four singers come in. Each stage ends with its count: 4, 40 and 6 voices.
{
  const WHO = [{ id: 'josquin', label: 'Josquin des Prez' }, { id: 'tallis', label: 'Thomas Tallis' }, { id: 'palestrina', label: 'Palestrina' }];
  const CHOIR = (a, c) => a.t + 0.3 + c * 0.2;       // q1: when Tallis's choir c (of 8) pops up
  const SIX = (a, j) => a.t + 0.3 + j * 0.2;          // q2: when Palestrina's singer j comes in
  const LAND = (a) => a.t + 0.85;                     // q3: when the book lands on Josquin's stand
  const FOUR = (a, j) => a.t + 1.35 + j * 0.25;       // q3: when Josquin's singer j comes in

  BELL.game({
    slide: 3,
    word: 'SUPERSTARS',
    title: 'Count the Voices',
    from: 'Renaissance Superstars: Masters of Voices',
    questions: [
      { id: 'q1', kind: 'choose', prompt: 'Who is famous for this piece? Tap their stage.', item: { text: 'Spem in alium (c. 1570), a motet sung by 40 voices' }, options: WHO, answer: 'tallis', pick: 'who', explain: 'Thomas Tallis of England wrote Spem in alium for 40 voices.' },
      { id: 'q2', kind: 'choose', prompt: 'Count the voices! Palestrina’s Pope Marcellus Mass (1567) is sung by how many voices?', options: [{ id: '4', label: '4 voices' }, { id: '6', label: '6 voices' }, { id: '40', label: '40 voices' }, { id: '100', label: '100 voices' }], answer: '6', explain: '6 voices. Count the voices: Josquin 4, Palestrina 6, Tallis 40.' },
      { id: 'q3', kind: 'choose', prompt: 'Who matches this fun fact? Tap their stage.', item: { text: 'The first composer with a printed book all his own (1502)' }, options: WHO, answer: 'josquin', pick: 'who', explain: 'Josquin des Prez of France: the first composer with a printed book all his own, in 1502.' },
    ],

    build(sg, W) {
      const { THREE, PAL, K } = W;
      const SZ = 0.5, STAGE = {
        josquin: { x: -1.65, name: 'JOSQUIN', robe: '#44718a', mat: '#cfe0e8', hat: null },
        tallis: { x: 0, name: 'TALLIS', robe: '#3b2f4a', mat: '#e9d8ee', hat: 'hair' },
        palestrina: { x: 1.65, name: 'PALESTRINA', robe: '#6d2e46', mat: '#f4dccf', hat: 'bob' },
      };

      // ---- the stages: a platform, a coloured top, the composer, a music stand and a name plaque
      const stages = {};
      for (const id in STAGE) {
        const s = STAGE[id], g = W.group(sg, [s.x, 0, SZ]);
        W.plinth(g, 1.3, 1.0, [0, 0, 0]);
        W.decal(g, 1.13, 0.84, 0.13, W.paint(s.mat), [0, 0.125, 0], [-Math.PI / 2, 0, 0]);
        const who = W.group(g, [-0.38, 0.12, 0.24]); const p = W.peg(who, s.robe, s.hat, 1.2);
        if (id === 'josquin') W.put(p, new THREE.SphereGeometry(0.175, 20, 10, 0, Math.PI * 2, 0, 1.45), PAL.cream, [0, 0.61, 0]);   // his head wrap
        const stand = W.group(g, [0.4, 0.12, 0.32]);
        W.cyl(stand, 0.07, 0.09, 0.03, PAL.dark, [0, 0.015, 0]); W.cyl(stand, 0.014, 0.014, 0.5, PAL.dark, [0, 0.26, 0]);
        W.box(stand, 0.34, 0.24, 0.02, PAL.dark, [0, 0.6, 0], 0.01, [-0.45, 0, 0]);
        W.plaque(g, s.name, id === 'palestrina' ? 0.98 : 0.86, 0.27, [0, 0.13, 0.55], { k: 0.58 });
        W.pickable(W.hitbox(g, 1.35, 1.3, 1.15, [0, 0.6, 0.05]), 'who:' + id);
        const card = W.group(sg, [s.x, 1.45, SZ + 0.05]);
        W.plaque(card, { josquin: '4 VOICES', tallis: '40 VOICES', palestrina: '6 VOICES' }[id], 0.86, 0.28, [0, 0, 0], { bg: PAL.mustard, fg: PAL.dark, k: 0.62 });
        stages[id] = { g, who, card };
      }

      // ---- the singers: one pool of little pegs (body and head), 4 for Josquin, 40 for Tallis, 6 for Palestrina
      const body = new THREE.LatheGeometry([[0, 0], [0.15, 0], [0.185, 0.04], [0.17, 0.3], [0.12, 0.43], [0, 0.46]].map(([x, y]) => new THREE.Vector2(x, y)), 14);
      const N = 50, bodies = new THREE.InstancedMesh(body, W.paint('#ffffff'), N), heads = new THREE.InstancedMesh(new THREE.SphereGeometry(0.15, 14, 10), W.paint(PAL.skin), N);
      for (const m of [bodies, heads]) { m.castShadow = m.receiveShadow = true; m.frustumCulled = false; sg.add(m); }
      const CHOIRS = ['#c0473b', '#e9573f', '#f0b040', '#8fbf5a', '#3f866c', '#5fb8c9', '#44718a', '#7a5bb5'];
      const singers = [];   // { p: [x, y, z], s: scale, c: colour, when: (A) => time it pops up or null }
      const onStage = (id, slots, color, when) => slots.forEach(([x, z], j) => singers.push({ p: [STAGE[id].x + x, 0.12, SZ + z], s: 0.6, c: color, when: (A) => when(A, j) }));
      onStage('josquin', [[-0.02, -0.29], [0.28, -0.29], [0.12, -0.04], [0.42, -0.04]], '#5f9fb8', (A, j) => (A('q3') ? FOUR(A('q3'), j) : null));
      onStage('palestrina', [[-0.16, -0.3], [0.12, -0.3], [0.4, -0.3], [-0.02, -0.05], [0.26, -0.05], [0.5, -0.05]], '#c9667e', (A, j) => (A('q2') ? SIX(A('q2'), j) : null));
      for (let j = 0; j < 40; j++) {   // three rows in an arc behind Tallis's stage, eight choirs of five, front to back
        const row = j < 12 ? 0 : j < 26 ? 1 : 2, k = row === 0 ? j : row === 1 ? j - 12 : j - 26, n = row === 0 ? 12 : 14;
        const R = [0.95, 1.2, 1.45][row], a = (145 - k * 110 / (n - 1)) * Math.PI / 180, c = Math.floor(j / 5);
        singers.push({ p: [R * Math.cos(a), row * 0.06, 0.45 - R * Math.sin(a)], s: 0.42, c: CHOIRS[c], when: (A) => (A('q1') ? CHOIR(A('q1'), c) + (j % 5) * 0.035 : null) });
      }
      singers.forEach((s, i) => bodies.setColorAt(i, new THREE.Color(s.c)));

      // ---- q3: the printed book that flies from the car to Josquin's music stand and opens
      const book = W.group(sg), PAGE = '#fbf6ec', COVER = '#8b3a2b'; book.scale.setScalar(1.35);
      W.box(book, 0.17, 0.012, 0.24, COVER, [0.085, 0, 0], 0.004);
      W.box(book, 0.155, 0.02, 0.225, PAGE, [0.083, 0.016, 0], 0.004);
      const flap = W.group(book, [0, 0.032, 0]); W.box(flap, 0.17, 0.012, 0.24, COVER, [-0.085, 0, 0], 0.004);
      W.box(flap, 0.155, 0.006, 0.225, PAGE, [-0.083, -0.009, 0], 0.003);
      const tilt = Math.PI / 2 - 0.45, REST = new THREE.Vector3(STAGE.josquin.x + 0.4, 0.12 + 0.6, SZ + 0.32).add(new THREE.Vector3(0, Math.sin(0.45), Math.cos(0.45)).multiplyScalar(0.03));
      const year = W.group(sg, [STAGE.josquin.x, 0.14, SZ + 1.05]);   // a placard on the ground in front of his stage
      W.plaque(year, 'PRINTED 1502', 0.86, 0.26, [0, 0, 0], { bg: COVER, fg: '#fff6e6', k: 0.6 });

      const pop = (t, t0) => (t0 == null ? 0 : K.spring(t - t0, 2.4, 0.5));
      return (t, A) => {
        const a1 = A('q1'), a2 = A('q2'), a3 = A('q3');
        // the singers pop up when their piece is answered, then sway as they sing
        singers.forEach((s, i) => {
          const t0 = s.when(A), k = Math.max(1e-4, pop(t, t0) * s.s), bob = t0 != null && t > t0 ? 0.015 * Math.abs(Math.sin((t - t0) * 5 + i)) : 0;
          K.place(bodies, i, [s.p[0], s.p[1] + bob, s.p[2]], [0, 0, t0 != null ? 0.05 * Math.sin(t * 2.2 + i * 0.7) : 0], k);
          K.place(heads, i, [s.p[0], s.p[1] + bob + 0.58 * k, s.p[2]], null, k);
        });
        bodies.instanceMatrix.needsUpdate = true; heads.instanceMatrix.needsUpdate = true;
        // the stages: a wrong tap wobbles; each composer hops when their piece is answered; the counts pop up
        const hopAt = { tallis: a1 ? a1.t + 0.2 : null, palestrina: a2 ? a2.t + 0.2 : null, josquin: a3 ? LAND(a3) + 0.1 : null };
        const countAt = { tallis: a1 ? a1.t + 2.0 : null, palestrina: a2 ? a2.t + 1.6 : null, josquin: a3 ? FOUR(a3, 3) + 0.4 : null };
        for (const id in stages) {
          const st = stages[id], last = [a3, a1].find((a) => a && !a.ok && a.value === id);
          st.g.rotation.z = last ? W.wobble(t, last.t, 0.12) : 0;
          st.g.scale.setScalar(1 + 0.04 * W.hover('who:' + id));
          st.who.position.y = 0.12 + (hopAt[id] != null ? 0.22 * W.bump(t, hopAt[id], 0.35) : 0);
          const kc = pop(t, countAt[id]); st.card.visible = kc > 0.001; st.card.scale.setScalar(Math.max(0.001, kc));
        }
        // q3: the book arcs in from the car, turning, settles on the stand and opens; the year pops up
        book.visible = !!a3 && t > a3.t;
        if (book.visible) {
          const u = K.seg(t, a3.t, LAND(a3)), e = K.ease.inOut(u), from = W.carLocal;
          book.position.set(K.lerp(from[0], REST.x, e), K.lerp(from[1], REST.y, e) + 0.9 * Math.sin(Math.PI * u), K.lerp(from[2], REST.z, e));
          book.rotation.set(tilt * e, Math.PI * 2 * (1 - e), 0);
          flap.rotation.z = -Math.PI * (1 - K.seg(t, LAND(a3) + 0.1, LAND(a3) + 0.45, K.ease.out));
        }
        const ky = a3 ? pop(t, LAND(a3) + 0.35) : 0; year.visible = ky > 0.001; year.scale.setScalar(Math.max(0.001, ky));
      };
    },

    sound(k, q, a) {
      const sing = (n, t, dur, g = 1) => {
        k.tone(t, { f: n, type: 'triangle', dur, a: 0.12, hold: dur * 0.6, gain: 0.04 * g, filter: 'lowpass', f2: 1400, verb: 0.45 });
        k.tone(t, { f: n, type: 'sine', detune: 7, dur, a: 0.15, hold: dur * 0.6, gain: 0.035 * g, verb: 0.45 });
      };
      if (q.id === 'q1') {   // eight choirs come in one after another and build a huge chord
        ['G2', 'D3', 'G3', 'B3', 'D4', 'G4', 'B4', 'D5'].forEach((n, c) => { k.play('pop', CHOIR(a, c), { gain: 0.15, f: 500 + c * 60 }); sing(n, CHOIR(a, c), a.t + 3.0 - CHOIR(a, c), c < 2 ? 1.2 : 0.8); });
        k.play('sparkle', a.t + 1.9, { gain: 0.5 });
      }
      if (q.id === 'q2') ['D4', 'F4', 'A4', 'D5', 'F5', 'A5'].forEach((n, j) => { k.play('pop', SIX(a, j), { gain: 0.2 }); sing(n, SIX(a, j), a.t + 2.4 - SIX(a, j), 0.9); });
      if (q.id === 'q3') {
        k.play('whoosh', a.t, { dur: 0.85, gain: 0.35 }); k.play('thud', LAND(a), { gain: 0.35, f: 260 }); k.play('paper', LAND(a) + 0.1, { dur: 0.3, gain: 0.5 });
        k.play('ding', LAND(a) + 0.35, { f: 'E6', gain: 0.35 });
        // Josquin's four voices enter one after another, each copying the one before
        [['C5', 'D5', 'E5', 'C5'], ['G4', 'A4', 'B4', 'G4'], ['C4', 'D4', 'E4', 'C4'], ['G3', 'A3', 'B3', 'G3']].forEach((tune, v) => tune.forEach((n, j) => sing(n, FOUR(a, v) + j * 0.25, j === 3 ? 0.8 : 0.28, 1.1)));
      }
    },
  });
}
