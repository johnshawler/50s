// Slide 5 "Baroque Superstars: Vivaldi, Bach & Handel" -- Wigs, Kids & Hallelujah.
// Three little scenes in a row, each with its composer in a white powdered wig: Vivaldi in a gondola in front of a pink
// Venetian house, Bach outside a church whose front is an organ, Handel outside a concert hall with columns. Vivaldi's
// wig flies off to show his red hair and he plays his violin (the Red Priest); risers rise beside the hall and a choir
// sings HALLELUJAH! for Handel (Messiah); Bach's 20 children march out of the church while the organ roars.
{
  const WHO = [{ id: 'vivaldi', label: 'Antonio Vivaldi' }, { id: 'bach', label: 'J. S. Bach' }, { id: 'handel', label: 'George Frideric Handel' }];
  const LIFT = (a) => a.t + 0.25;                    // q1: the wig lifts off Vivaldi's head
  const PLAY = (a) => a.t + 1.1;                     // q1: Vivaldi starts to play
  const VOICE = (a, j) => a.t + 0.35 + j * 0.08;     // q2: when Handel's singer j pops up
  const HAL = (a) => a.t + 1.0;                      // q2: the first HALLELUJAH
  const KID = (a, j) => a.t + 0.35 + j * 0.08;       // q3: when Bach's child j steps out of the church door
  const ORGAN = (a) => a.t + 0.3;                    // q3: the organ starts

  BELL.game({
    slide: 5,
    word: 'BAROQUE STARS',
    title: 'Wigs, Kids & Hallelujah',
    from: 'Baroque Superstars: Vivaldi, Bach & Handel',
    questions: [
      { id: 'q1', kind: 'choose', prompt: 'Who matches this fun fact? Tap him.', item: { text: 'Nicknamed “the Red Priest” because of his red hair' }, options: WHO, answer: 'vivaldi', pick: 'who', explain: 'Antonio Vivaldi was nicknamed “the Red Priest” because of his red hair.' },
      { id: 'q2', kind: 'choose', prompt: 'Who is famous for this piece? Tap him.', item: { text: 'Messiah (1741) and its famous “Hallelujah” chorus' }, options: WHO, answer: 'handel', pick: 'who', explain: 'George Frideric Handel wrote Messiah (1741), with its famous “Hallelujah” chorus.' },
      { id: 'q3', kind: 'choose', prompt: 'J. S. Bach wrote more than 1,000 works. How many children did he have?', options: [{ id: '4', label: '4' }, { id: '20', label: '20' }, { id: '40', label: '40' }, { id: '1000', label: '1,000' }], answer: '20', explain: '20 children! And more than 1,000 works.' },
    ],

    build(sg, W) {
      const { THREE, PAL, K } = W;
      const WIG = '#f3eee6', RED = '#c8452c', GOLD = '#e2b04a', VZ = 0.38;
      const SCENE = { vivaldi: { x: -1.58, name: 'VIVALDI', w: 0.82 }, bach: { x: 0, name: 'BACH', w: 0.6 }, handel: { x: 1.58, name: 'HANDEL', w: 0.8 } };
      const scenes = {};
      for (const id in SCENE) {
        const s = SCENE[id], g = W.group(sg, [s.x, 0, VZ]);
        W.plinth(g, 1.36, 1.1, [0, 0, 0]);
        W.plaque(sg, s.name.split('').join('\u200a'), s.w, 0.25, [s.x, 0.13, VZ + 0.65], { k: 0.6 });   // hair spaces, so VI never reads as N
        W.pickable(W.hitbox(g, 1.4, 1.45, 1.2, [0, 0.65, 0.02]), 'who:' + id);
        scenes[id] = { g };
      }
      // a composer: a peg in a long coat with a white powdered wig (a cap, curls at the sides and a bun at the back)
      function composer(parent, coat, p, red) {
        const g = W.group(parent, p), body = W.peg(g, coat, null, 1.0);
        if (red) W.put(body, new THREE.SphereGeometry(0.162, 20, 10, 0, Math.PI * 2, 0, 1.75), RED, [0, 0.59, -0.012], [-0.35, 0, 0]);
        const wig = W.group(body, [0, 0.5, 0]);
        W.put(wig, new THREE.SphereGeometry(0.176, 20, 10, 0, Math.PI * 2, 0, 1.6), WIG, [0, 0.1, -0.012], [-0.3, 0, 0]);
        for (const x of [-1, 1]) { W.put(wig, new THREE.SphereGeometry(0.072, 14, 10), WIG, [x * 0.155, 0.0, -0.02]); W.put(wig, new THREE.SphereGeometry(0.062, 14, 10), WIG, [x * 0.15, -0.1, -0.05]); }
        W.put(wig, new THREE.SphereGeometry(0.1, 14, 10), WIG, [0, -0.04, -0.12]);
        return { g, wig };
      }

      // ---- Vivaldi: a pink Venetian house, a canal, a gondola, and Vivaldi in it with his violin
      const VG = scenes.vivaldi.g;
      W.box(VG, 1.0, 0.72, 0.3, '#e9a48f', [0, 0.48, -0.36], 0.04);
      W.box(VG, 1.06, 0.06, 0.36, PAL.cream, [0, 0.86, -0.36], 0.02);
      for (const x of [-0.3, 0, 0.3]) {
        W.decal(VG, 0.15, 0.24, 0.07, PAL.dark, [x, 0.6, -0.205]);
        W.box(VG, 0.2, 0.03, 0.05, PAL.cream, [x, 0.46, -0.2], 0.01);
      }
      W.decal(VG, 1.22, 0.5, 0.16, W.paint(PAL.water, 0.35), [0, 0.124, 0.05], [-Math.PI / 2, 0, 0]);
      const boat = W.group(VG, [0.02, 0.1, 0.06]);
      W.put(boat, W.prism([[-0.45, 0.05], [-0.3, 0], [0.3, 0], [0.45, 0.05], [0.6, 0.27], [0.53, 0.28], [0.4, 0.12], [-0.4, 0.12], [-0.52, 0.22], [-0.57, 0.2]], 0.02, 0.24, 0.02), '#22242c');
      W.box(boat, 0.05, 0.12, 0.1, GOLD, [0.57, 0.3, 0], 0.015);
      W.box(boat, 0.7, 0.025, 0.25, '#8b3a2b', [0, 0.12, 0], 0.01);
      const viv = composer(boat, '#56506e', [-0.08, 0.12, 0], true);
      // his violin, held at the shoulder, and the bow that saws across it once his wig is off
      const fid = W.group(viv.g, [0.1, 0.46, 0.13]); fid.rotation.set(0.35, 0.25, -1.35);
      { const half = [[0.06, 0], [0.1, 0.02], [0.11, 0.07], [0.1, 0.12], [0.072, 0.145], [0.072, 0.165], [0.09, 0.195], [0.09, 0.235], [0.06, 0.27], [0.025, 0.285]];
        W.put(fid, W.prism([...half, ...half.slice().reverse().map(([u, v]) => [-u, v])], 0.025, 0.06, 0.012), '#c27a3a');
        W.box(fid, 0.03, 0.26, 0.015, PAL.dark, [0, 0.3, 0.035], 0.006); W.put(fid, new THREE.SphereGeometry(0.02, 10, 8), '#c27a3a', [0, 0.45, 0.01]); }
      const bow = W.group(viv.g, [-0.02, 0.5, 0.24]); bow.rotation.set(0, 0, 0.55);
      W.box(bow, 0.012, 0.56, 0.012, '#5a2e17', [0, 0, 0], 0.005); W.box(bow, 0.006, 0.52, 0.005, PAL.cream, [0.016, 0, 0], 0.002);

      // ---- Bach: a church whose front is an organ (silver pipes over the door), Bach beside it
      const BG = scenes.bach.g;
      W.box(BG, 0.95, 0.75, 0.42, '#e8dcc6', [0, 0.495, -0.32], 0.04);
      W.put(BG, W.gable(1.08, 0.36, 0.5), PAL.brick, [0, 0.87, -0.32]);
      W.box(BG, 0.62, 0.4, 0.05, '#6b3a1e', [0, 0.66, -0.095], 0.02);
      const PIPE = [0.18, 0.25, 0.32, 0.38, 0.32, 0.25, 0.18], pipeMat = W.lampPaint('#dfe5ea', '#fff2c8');
      PIPE.forEach((h, i) => { W.put(BG, new THREE.CylinderGeometry(0.03, 0.03, h, 14), pipeMat, [-0.24 + i * 0.08, 0.5 + h / 2, -0.06]); W.put(BG, new THREE.CylinderGeometry(0.012, 0.03, 0.04, 14), PAL.dark, [-0.24 + i * 0.08, 0.5 + 0.02, -0.06]); });
      const churchDoor = W.lampPaint('#3a2418', '#ffcf7a');
      W.decal(BG, 0.22, 0.3, 0.05, churchDoor, [0, 0.27, -0.097]);
      const bach = composer(BG, '#5a4030', [-0.46, 0.12, 0.08], false);
      // his children: one pool of little pegs that march out of the door into two rows of ten
      const kidBody = new THREE.LatheGeometry([[0, 0], [0.15, 0], [0.185, 0.04], [0.17, 0.3], [0.12, 0.43], [0, 0.46]].map(([x, y]) => new THREE.Vector2(x, y)), 12);
      const kids = new THREE.InstancedMesh(kidBody, W.paint('#ffffff'), 20), kidHeads = new THREE.InstancedMesh(new THREE.SphereGeometry(0.15, 12, 8), W.paint(PAL.skin), 20);
      for (const m of [kids, kidHeads]) { m.castShadow = m.receiveShadow = true; m.frustumCulled = false; BG.add(m); }
      const KIDC = ['#e9573f', '#f0b040', '#8fbf5a', '#5fb8c9', '#7a5bb5', '#e88aa0', '#44718a', '#c9667e'];
      const SLOT = Array.from({ length: 20 }, (_, j) => [-0.5 + (j % 10) * 0.112, j < 10 ? 0.2 : 0.37]);
      SLOT.forEach((_, j) => kids.setColorAt(j, new THREE.Color(KIDC[j % 8])));
      const DOOR = [0, -0.06];

      // ---- Handel: a brick concert hall with white columns; risers and a choir that rise beside him (q2)
      const HG = scenes.handel.g;
      W.box(HG, 0.95, 0.66, 0.38, PAL.brick, [0, 0.45, -0.36], 0.04);
      for (const x of [-0.3, 0.3]) W.decal(HG, 0.14, 0.22, 0.06, PAL.dark, [x, 0.48, -0.168]);
      for (const x of [-0.27, -0.09, 0.09, 0.27]) W.cyl(HG, 0.035, 0.04, 0.5, PAL.cream, [x, 0.37, -0.1], null, 14);
      W.box(HG, 0.72, 0.07, 0.16, PAL.cream, [0, 0.655, -0.12], 0.02);
      W.put(HG, W.gable(0.78, 0.2, 0.16), PAL.cream, [0, 0.69, -0.12]);
      const handel = composer(HG, '#3f5f4a', [-0.43, 0.12, 0.22], false);
      const risers = W.group(HG, [0.17, 0.12, 0.12]);
      W.box(risers, 0.8, 0.18, 0.2, PAL.slate, [0, 0.09, -0.08], 0.03); W.box(risers, 0.8, 0.08, 0.2, PAL.slate, [0, 0.04, 0.12], 0.03);
      const choir = [0, 1, 2, 3, 4, 5, 6, 7].map((j) => {
        const back = j < 4, g = W.group(HG, [0.17 + (-0.27 + (j % 4) * 0.18), 0.12 + (back ? 0.18 : 0.08), 0.12 + (back ? -0.08 : 0.12)]);
        W.peg(g, ['#c0473b', '#f0b040', '#5fb8c9', '#7a5bb5'][j % 4], j % 2 ? 'bob' : 'hair', 0.5);
        return g;
      });

      // ---- the cards that pop up over each scene
      const priest = W.group(sg, [SCENE.vivaldi.x, 1.36, VZ + 0.1]);
      W.plaque(priest, 'THE RED PRIEST', 1.08, 0.28, [0, 0, 0], { bg: RED, fg: '#fff6e6', k: 0.6 });
      const halle = W.group(sg, [SCENE.handel.x + 0.1, 1.4, VZ + 0.1]);
      W.plaque(halle, 'HALLELUJAH!', 0.98, 0.28, [0, 0, 0], { bg: PAL.mustard, fg: PAL.dark, k: 0.62 });
      const twenty = W.group(sg, [SCENE.bach.x, 1.42, VZ + 0.1]);
      W.plaque(twenty, '20 CHILDREN', 0.98, 0.28, [0, 0, 0], { bg: '#5a4030', fg: '#fff6e6', k: 0.6 });

      const pop = (t, t0) => (t0 == null ? 0 : K.spring(t - t0, 2.3, 0.5));
      const show = (g, k) => { g.visible = k > 0.001; g.scale.setScalar(Math.max(0.001, k)); };
      return (t, A) => {
        const a1 = A('q1'), a2 = A('q2'), a3 = A('q3');
        // every scene: hover grows it a little; a wrong tap wobbles it
        for (const id in scenes) {
          const g = scenes[id].g, last = [a2, a1].find((a) => a && !a.ok && a.value === id);
          g.rotation.z = last ? W.wobble(t, last.t, 0.12) : 0;
          g.scale.setScalar(1 + 0.04 * W.hover('who:' + id));
        }
        // q1: the wig pops up, spins away and vanishes; Vivaldi hops with his red hair showing and plays his violin
        boat.position.y = 0.1 + 0.012 * Math.sin(t * 1.6); boat.rotation.z = 0.02 * Math.sin(t * 1.3);
        const u = a1 ? K.seg(t, LIFT(a1), LIFT(a1) + 0.7) : 0;
        viv.wig.visible = u < 1;
        viv.wig.position.set(-0.5 * u * u, 0.5 + 0.6 * Math.sin(Math.PI * 0.6 * u) + (a1 ? 0.04 * W.bump(t, LIFT(a1) - 0.15, 0.15) : 0), 0);
        viv.wig.rotation.set(0, 0, 4 * u * u); viv.wig.scale.setScalar(Math.max(0.001, 1 - K.smooth(0.6, 1, u)));
        viv.g.position.y = 0.12 + (a1 ? 0.2 * W.bump(t, LIFT(a1) + 0.65, 0.35) : 0);
        const playing = a1 && t > PLAY(a1) && t < PLAY(a1) + 2.6;
        bow.position.set(-0.02 + (playing ? 0.07 * Math.sin((t - PLAY(a1)) * 14) : 0), 0.5, 0.24);
        viv.g.rotation.z = playing ? 0.05 * Math.sin((t - PLAY(a1)) * 5) : 0;
        show(priest, a1 ? pop(t, LIFT(a1) + 0.8) : 0);

        // q2: the risers rise, the choir pops up, and they sing (bobbing) while Handel conducts
        const r = a2 ? K.seg(t, a2.t + 0.1, a2.t + 0.4, K.ease.out) : 0;
        risers.visible = r > 0.001; risers.scale.set(1, Math.max(0.001, r), 1);
        choir.forEach((g, j) => {
          const k = a2 ? pop(t, VOICE(a2, j)) : 0, s = a2 ? t - HAL(a2) : -1;
          g.visible = k > 0.001; g.scale.setScalar(Math.max(0.001, k));
          g.position.y = 0.12 + (j < 4 ? 0.18 : 0.08) + (s > 0 && s < 2.4 ? 0.03 * Math.abs(Math.sin(s * 7 + j)) : 0);
        });
        const c = a2 ? t - HAL(a2) : -1;
        handel.g.rotation.z = c > 0 && c < 2.4 ? 0.12 * Math.sin(c * 7) : 0;
        handel.g.position.y = 0.12 + (a2 ? 0.2 * W.bump(t, a2.t + 0.15, 0.35) : 0);
        show(halle, a2 ? pop(t, HAL(a2) - 0.1) : 0);

        // q3: the door glows, the organ pipes light up, and twenty children march out into two rows
        churchDoor.emissiveIntensity = (a3 ? 1.2 * K.seg(t, a3.t, a3.t + 0.3) * (1 - K.seg(t, KID(a3, 19) + 0.6, KID(a3, 19) + 1.2)) : 0) + 0.8 * W.dusk(t);
        pipeMat.emissiveIntensity = a3 ? 1.1 * K.seg(t, ORGAN(a3), ORGAN(a3) + 0.1) * (1 - K.seg(t, ORGAN(a3) + 2.6, ORGAN(a3) + 3.2)) : 0;
        for (let j = 0; j < 20; j++) {
          const t0 = a3 ? KID(a3, j) : null, v = t0 == null ? -1 : K.seg(t, t0, t0 + 0.45), on = v >= 0 && t >= t0, k = on ? 0.32 : 1e-4;
          const [x1, z1] = SLOT[j], x = on ? K.lerp(DOOR[0], x1, K.ease.inOut(v)) : 0, z = on ? K.lerp(DOOR[1], z1, K.ease.inOut(v)) : 0, y = 0.12 + (on ? 0.08 * Math.abs(Math.sin(Math.PI * v * 2)) : 0);
          K.place(kids, j, [x, y, z], null, k); K.place(kidHeads, j, [x, y + 0.58 * k, z], null, k);
        }
        kids.instanceMatrix.needsUpdate = true; kidHeads.instanceMatrix.needsUpdate = true;
        bach.g.position.y = 0.12 + (a3 ? 0.2 * W.bump(t, a3.t + 0.15, 0.35) : 0);
        show(twenty, a3 ? pop(t, KID(a3, 19) + 0.45) : 0);
      };
    },

    sound(k, q, a) {
      const voice = (n, t, dur, g = 1) => { k.tone(t, { f: n, type: 'triangle', dur, a: 0.04, hold: dur * 0.6, gain: 0.045 * g, filter: 'lowpass', f2: 1800, verb: 0.45 }); k.tone(t, { f: n, type: 'sine', detune: 7, dur, a: 0.05, hold: dur * 0.6, gain: 0.035 * g, verb: 0.45 }); };
      if (q.id === 'q1') {   // the wig pops off; then a bright spring-like tune on the violin
        k.play('pop', LIFT(a), { gain: 0.35, f: 700 }); k.play('whoosh', LIFT(a) + 0.05, { dur: 0.6, gain: 0.3 }); k.play('thud', LIFT(a) + 0.8, { gain: 0.25, f: 200 });
        const fiddle = (n, t, d) => { k.tone(t, { f: n, type: 'sawtooth', dur: d, a: 0.02, hold: d * 0.7, gain: 0.04, filter: 'lowpass', f2: 3200, verb: 0.3 }); k.tone(t, { f: n, type: 'triangle', detune: 6, dur: d, a: 0.02, hold: d * 0.7, gain: 0.04, verb: 0.3 }); };
        [['E5', 0.24], ['G#5', 0.16], ['G#5', 0.16], ['G#5', 0.24], ['F#5', 0.12], ['E5', 0.12], ['B5', 0.5], ['C#6', 0.08], ['B5', 0.08], ['C#6', 0.08], ['B5', 0.5]].reduce((t, [n, d]) => { fiddle(n, t, d + 0.03); return t + d; }, PLAY(a));
        ['E3', 'B3'].forEach((n) => k.tone(PLAY(a), { f: n, type: 'triangle', dur: 2.3, a: 0.2, hold: 1.8, gain: 0.04, verb: 0.3 }));
      }
      if (q.id === 'q2') {   // the risers thump up, the singers pop in, then HAL-LE-LU-JAH twice
        k.play('thud', a.t + 0.1, { gain: 0.3, f: 160 });
        for (let j = 0; j < 8; j++) k.play('pop', VOICE(a, j), { gain: 0.15, f: 520 + j * 40 });
        const D = ['D3', 'A3', 'D4', 'F#4', 'A4'], Aa = ['A2', 'E3', 'A3', 'C#4', 'E4'];
        [[D, 0, 0.3], [D, 0.3, 0.15], [D, 0.45, 0.15], [D, 0.6, 0.45], [Aa, 1.15, 0.3], [Aa, 1.45, 0.15], [Aa, 1.6, 0.15], [D, 1.75, 0.7]].forEach(([ch, d, len]) => ch.forEach((n) => voice(n, HAL(a) + d, len + 0.05, 0.8)));
      }
      if (q.id === 'q3') {   // the organ: a famous-sounding flourish over a low pedal note, and little footsteps
        const organ = (n, t, d, g = 1) => { k.tone(t, { f: n, type: 'square', dur: d, a: 0.01, hold: d * 0.85, gain: 0.03 * g, filter: 'lowpass', f2: 2600, verb: 0.55 }); k.tone(t, { f: n, type: 'sine', dur: d, a: 0.01, hold: d * 0.85, gain: 0.05 * g, verb: 0.55 }); };
        [['A5', 0, 0.1], ['G5', 0.1, 0.08], ['A5', 0.18, 0.5], ['G5', 0.85, 0.1], ['F5', 0.95, 0.1], ['E5', 1.05, 0.1], ['D5', 1.15, 0.1], ['C#5', 1.25, 0.35], ['D5', 1.65, 0.9]].forEach(([n, d, len]) => { organ(n, ORGAN(a) + d, len); organ(k.hz(n) / 2, ORGAN(a) + d, len, 0.7); });
        ['D2', 'A2', 'D3', 'F3'].forEach((n) => organ(n, ORGAN(a) + 1.65, 1.2, 0.8));
        for (let j = 0; j < 20; j++) k.play('tick', KID(a, j) + 0.2, { gain: 0.35, f: 3000 + (j % 4) * 300 });
        k.play('sparkle', KID(a, 19) + 0.45, { gain: 0.35 });
      }
    },
  });
}
