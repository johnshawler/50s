// Slide 4 "Baroque: Drama, Detail & Decoration" -- Drama at the Palace.
// A cream-and-gold palace with a golden dome at the back; a harpsichord, a cello, a violin and a recorder in the middle;
// three volume shapes at the front (steps, a smooth hill, a flat line). A sound ball hops along the steps and every step
// is a sudden jump in volume (terraced dynamics); the harpsichord and the cello play a steady bass line that rings out
// across the ground (basso continuo); the palace doors swing open, a singer steps out and sings, and L'ORFEO 1607 appears
// over the door (opera is born).
{
  const SHAPES = [{ id: 'hill', label: 'Smooth hill' }, { id: 'steps', label: 'Steps' }, { id: 'flat', label: 'Flat line' }];
  const INSTS = [{ id: 'hpsi', label: 'Harpsichord' }, { id: 'cello', label: 'Cello' }, { id: 'violin', label: 'Violin' }, { id: 'rec', label: 'Recorder' }];
  const LEVEL = [0.1, 0.2, 0.32, 0.2, 0.1];               // q1: the five steps, soft, louder, loud, softer, soft
  const LAND = (a, i) => a.t + 0.55 + i * 0.34;           // q1: when the sound ball lands on step i
  const BASS = (a, j) => a.t + 0.45 + j * 0.32;           // q2: the eight steady bass notes
  const OPEN = (a) => a.t + 0.3;                          // q3: when the palace doors start to open
  const SING = (a) => a.t + 1.45;                         // q3: when the singer starts to sing

  BELL.game({
    slide: 4,
    word: 'BAROQUE',
    title: 'Drama at the Palace',
    from: 'Baroque: Drama, Detail & Decoration',
    questions: [
      { id: 'q1', kind: 'choose', prompt: 'Which shape shows this Baroque trait? Tap it.', item: { text: 'Terraced dynamics: volume jumps suddenly between loud and soft' }, options: SHAPES, answer: 'steps', pick: 'shape', explain: 'Steps: in terraced dynamics the volume jumps suddenly between loud and soft, like steps on a staircase.' },
      { id: 'q2', kind: 'pick', count: 2, prompt: 'Basso continuo is a steady bass line that supports the music from start to finish. Pick the 2 instruments that often play it.', options: INSTS, answer: ['hpsi', 'cello'], pick: 'inst', explain: 'Harpsichord + cello: together they play the basso continuo, the steady bass line under Baroque music.' },
      { id: 'q3', kind: 'choose', prompt: 'Monteverdi’s L’Orfeo (1607) is one of the earliest of its kind still performed today. What kind of work is it?', options: [{ id: 'opera', label: 'An opera' }, { id: 'sym', label: 'A symphony' }, { id: 'sq', label: 'A string quartet' }, { id: 'motet', label: 'A motet' }], answer: 'opera', explain: 'An opera! Opera was born in the Baroque era, and L’Orfeo (1607) is one of the earliest still performed today.' },
    ],

    build(sg, W) {
      const { THREE, PAL, K } = W;
      const GOLD = '#e2b04a', WALL = '#f4e6cb', CASE = '#9b4f1c', WOOD = '#b8743d', DARK = '#5a2e17', STRING = '#f6ebd8';

      // ---- the palace at the back: cream walls, a gold cornice, a centre bay with a pediment, a dome, double doors
      const PX = 0.95, PZ = -0.85, FRONT = PZ + 0.38, BAY = FRONT + 0.06;
      W.plinth(sg, 1.85, 1.15, [PX, 0, PZ + 0.08]);
      W.box(sg, 1.66, 0.8, 0.76, WALL, [PX, 0.52, PZ], 0.05);
      W.box(sg, 1.76, 0.08, 0.84, GOLD, [PX, 0.95, PZ], 0.03);
      W.box(sg, 0.62, 0.84, 0.12, WALL, [PX, 0.54, BAY - 0.03], 0.03);
      W.put(sg, W.gable(0.74, 0.26, 0.16), GOLD, [PX, 0.99, BAY - 0.03]);
      W.cyl(sg, 0.27, 0.29, 0.16, WALL, [PX, 1.06, PZ - 0.05], null, 28);
      W.put(sg, new THREE.SphereGeometry(0.28, 28, 12, 0, Math.PI * 2, 0, Math.PI / 2), GOLD, [PX, 1.13, PZ - 0.05]);
      W.put(sg, new THREE.SphereGeometry(0.05, 14, 10), GOLD, [PX, 1.45, PZ - 0.05]);
      for (const x of [-0.8, 0.8]) W.put(sg, new THREE.SphereGeometry(0.065, 14, 10), GOLD, [PX + x, 1.05, FRONT - 0.02]);
      const windows = [-0.56, 0.56].map((x) => W.windowPane(sg, 0.2, 0.36, [PX + x, 0.55, FRONT + 0.005], 0, GOLD));
      const glow = W.lampPaint('#3a2418', '#ffcf7a');
      W.decal(sg, 0.36, 0.5, 0.04, glow, [PX, 0.38, BAY + 0.004]);
      W.box(sg, 0.46, 0.06, 0.06, GOLD, [PX, 0.66, BAY + 0.02], 0.02);
      const doors = [-1, 1].map((s) => {
        const g = W.group(sg, [PX + s * 0.18, 0.38, BAY + 0.02]);
        W.box(g, 0.175, 0.5, 0.03, '#7a3b16', [-s * 0.0885, 0, 0], 0.01);
        W.box(g, 0.12, 0.36, 0.01, GOLD, [-s * 0.0885, 0, 0.018], 0.005);
        W.put(g, new THREE.SphereGeometry(0.016, 10, 8), GOLD, [-s * 0.15, 0, 0.03]);
        return { g, s };
      });
      // the singer who steps out of the doors (q3), and the notes that rise while she sings
      const singer = W.group(sg, [PX, 0.12, BAY]);
      W.peg(singer, '#b0263f', 'bob', 0.85);
      const notes = [0, 1, 2, 3].map(() => { const m = W.put(sg, new THREE.SphereGeometry(0.05, 14, 10), W.lampPaint(PAL.mustard, '#ffc56e'), [0, 0, 0], null, false); m.material.emissiveIntensity = 0.8; m.visible = false; return m; });
      const orfeo = W.group(sg, [PX, 1.2, BAY + 0.16]);
      W.plaque(orfeo, "L'ORFEO 1607", 1.02, 0.28, [0, 0, 0], { bg: '#b0263f', fg: '#fff6e6', frame: GOLD, k: 0.6 });

      // ---- a little garden at the back left (under the question card): a fountain and two clipped trees
      W.cyl(sg, 0.42, 0.45, 0.14, PAL.stone[1], [-1.2, 0.07, -0.95], null, 28);
      W.cyl(sg, 0.36, 0.36, 0.02, PAL.water, [-1.2, 0.14, -0.95], null, 28);
      W.cyl(sg, 0.05, 0.07, 0.34, PAL.stone[1], [-1.2, 0.3, -0.95]);
      W.put(sg, new THREE.SphereGeometry(0.06, 14, 10), GOLD, [-1.2, 0.5, -0.95]);
      W.tree(sg, -1.85, -0.45, 0.42, 'fir'); W.tree(sg, -0.45, -1.15, 0.42, 'fir');

      // ---- the instruments in the middle row, each with its name card
      const IZ = 0.12, IX = { hpsi: -1.4, cello: -0.45, violin: 0.32, rec: 1.62 };
      const flat = (parent, pts, r, d, y, color) => W.put(parent, W.prism(pts, r, d, Math.min(0.02, d / 3)), color, [0, y, 0], [Math.PI / 2, 0, 0]);
      // the harpsichord: a long wing-shaped case on gold legs, an open lid, strings, and a keyboard at the narrow front
      function harpsichord() {
        const g = W.group(sg, [IX.hpsi, 0, IZ]), i = W.group(g, [-0.46, 0, -0.22]);
        const OUT = [[0, 0], [1.0, 0], [1.02, 0.08], [0.8, 0.14], [0.55, 0.24], [0.38, 0.38], [0.3, 0.44], [0, 0.44]];
        flat(i, OUT, 0.03, 0.16, 0.52, CASE);
        flat(i, OUT.map(([x, y]) => [0.04 + x * 0.92, 0.035 + y * 0.84]), 0.02, 0.012, 0.606, '#e3b97f');
        [0.88, 0.74, 0.6, 0.48, 0.36].forEach((len, k) => W.box(i, len, 0.006, 0.006, STRING, [0.12 + len / 2, 0.615, 0.07 + k * 0.055], 0.002));
        for (const [x, z] of [[0.07, 0.06], [0.07, 0.38], [0.93, 0.05], [0.5, 0.2]]) W.cyl(i, 0.022, 0.03, 0.44, GOLD, [x, 0.22, z], null, 10);
        W.box(i, 0.13, 0.06, 0.42, CASE, [-0.05, 0.5, 0.22], 0.015);
        const keys = [0, 1, 2, 3, 4, 5, 6].map((k) => W.box(i, 0.1, 0.03, 0.046, PAL.cream, [-0.06, 0.545, 0.07 + k * 0.05], 0.008));
        [0.095, 0.145, 0.245, 0.295, 0.345].forEach((z) => W.box(i, 0.06, 0.02, 0.022, PAL.dark, [-0.03, 0.565, z], 0.005));
        const lid = W.group(i, [0, 0.6, 0]); lid.rotation.x = -0.95;
        flat(lid, OUT, 0.03, 0.024, 0.012, CASE);
        return { g, keys, y0: 0 };
      }
      // a waisted string instrument (the cello, and the violin at half size): f-holes, bridge, fingerboard, scroll, bow
      function strings(x, color, s, pin) {
        const g = W.group(sg, [x, 0, IZ]), i = W.group(g); i.scale.setScalar(s);
        const half = [[0.12, 0], [0.2, 0.04], [0.22, 0.14], [0.2, 0.23], [0.145, 0.29], [0.145, 0.33], [0.18, 0.39], [0.18, 0.47], [0.12, 0.54], [0.05, 0.57]];
        W.put(i, W.prism([...half, ...half.slice().reverse().map(([u, v]) => [-u, v])], 0.05, 0.12, 0.025), color);
        [-1, 1].forEach((k) => W.box(i, 0.014, 0.11, 0.01, PAL.dark, [k * 0.08, 0.27, 0.061], 0.005, [0, 0, -k * 0.2]));
        W.box(i, 0.12, 0.035, 0.03, PAL.cream, [0, 0.2, 0.075], 0.008);
        W.box(i, 0.06, 0.52, 0.025, PAL.dark, [0, 0.55, 0.068], 0.01);
        W.box(i, 0.055, 0.3, 0.04, color, [0, 0.72, 0.03], 0.012);
        W.box(i, 0.05, 0.12, 0.05, color, [0, 0.92, 0.02], 0.015);
        W.put(i, new THREE.SphereGeometry(0.037, 14, 10), color, [0, 1.0, 0.03]);
        [-0.021, -0.007, 0.007, 0.021].forEach((u) => W.box(i, 0.004, 0.78, 0.006, STRING, [u, 0.52, 0.083], 0.002));
        if (pin) W.cyl(i, 0.01, 0.006, 0.16, PAL.chrome, [0, -0.07, 0], null, 8);
        const bow = W.group(i, [0, 0.31, 0.12]); bow.rotation.z = 1.42;
        W.box(bow, 0.016, 0.8, 0.016, DARK, [0, 0, 0], 0.006); W.box(bow, 0.008, 0.74, 0.006, STRING, [0.024, 0, 0], 0.002);
        W.box(bow, 0.034, 0.045, 0.024, PAL.dark, [0.012, -0.39, 0], 0.006);
        return { g, i, bow };
      }
      function stand(x) {
        const g = W.group(sg, [x, 0, IZ]);
        W.cyl(g, 0.26, 0.29, 0.08, PAL.slate, [0, 0.04, 0], null, 28); W.cyl(g, 0.08, 0.1, 0.22, PAL.cream, [0, 0.19, 0]); W.cyl(g, 0.22, 0.22, 0.05, PAL.cream, [0, 0.305, 0], null, 28);
      }
      // the recorder (as on slide 2): a slim wooden pipe with a beak, a window, finger holes and a flared foot
      function recorder() {
        const g = W.group(sg, [IX.rec, 0, IZ]), i = W.group(g, [0, 0.33, 0]); i.scale.setScalar(0.95);
        W.put(i, new THREE.LatheGeometry([[0, 0], [0.045, 0], [0.05, 0.02], [0.038, 0.07], [0.03, 0.12], [0.029, 0.2], [0.033, 0.5], [0.04, 0.52], [0.04, 0.7], [0.032, 0.74], [0.016, 0.77], [0, 0.775]].map(([u, v]) => new THREE.Vector2(u, v)), 20), '#d9a86c');
        [0.11, 0.52].forEach((y) => W.put(i, new THREE.TorusGeometry(0.035, 0.008, 6, 20), DARK, [0, y, 0], [Math.PI / 2, 0, 0]));
        W.box(i, 0.03, 0.025, 0.01, PAL.dark, [0, 0.64, 0.038], 0.004);
        [0.19, 0.24, 0.29, 0.34, 0.39, 0.44, 0.48].forEach((y, k) => W.put(i, new THREE.CircleGeometry(k === 6 ? 0.008 : 0.011, 12), PAL.dark, [0, y, 0.034], null, false));
        return { g };
      }
      stand(IX.violin); stand(IX.rec);
      const H = harpsichord(), C = strings(IX.cello, '#a0522d', 0.8, true), V = strings(IX.violin, '#c27a3a', 0.45, false), R = recorder();
      C.g.position.y = 0.13; C.i.rotation.x = -0.12;
      V.g.position.y = 0.33; V.i.rotation.x = -0.1; V.bow.visible = false;
      const inst = { hpsi: { o: H, y0: 0 }, cello: { o: C, y0: 0.13 }, violin: { o: V, y0: 0.33 }, rec: { o: R, y0: 0 } };
      const NAME = { hpsi: ['HARPSICHORD', 1.02], cello: ['CELLO', 0.6], violin: ['VIOLIN', 0.64], rec: ['RECORDER', 0.86] };
      for (const id in IX) {
        const nz = IZ + (id === 'hpsi' ? 0.36 : 0.4);   // the name cards stand on little gold posts, so the front row never hides them
        W.plaque(sg, NAME[id][0], NAME[id][1], 0.24, [IX[id], 0.26, nz], { k: 0.58 });
        for (const s of [-1, 1]) W.cyl(sg, 0.012, 0.012, 0.16, GOLD, [IX[id] + s * (NAME[id][1] / 2 - 0.1), 0.07, nz - 0.01], null, 8);
        const big = id === 'hpsi';
        W.pickable(W.hitbox(sg, big ? 1.15 : 0.62, big ? 0.95 : 1.1, big ? 0.62 : 0.62, [IX[id] - (big ? 0.05 : 0), big ? 0.5 : 0.55, IZ]), 'inst:' + id);
      }
      // the steady bass: rings that roll out across the ground from the cello, one per note
      const rings = [0, 1, 2, 3].map(() => { const m = W.put(sg, new THREE.TorusGeometry(1, 0.035, 6, 48), W.lampPaint('#3f866c', '#8fcfc0'), [IX.cello - 0.45, 0.03, IZ], [Math.PI / 2, 0, 0], false); m.material.emissiveIntensity = 0.6; m.visible = false; return m; });
      const continuo = W.group(sg, [-0.92, 1.18, IZ + 0.05]);
      W.plaque(continuo, 'BASSO CONTINUO', 1.18, 0.28, [0, 0, 0], { bg: '#a85a16', fg: '#fff6e6', k: 0.6 });

      // ---- the three volume shapes at the front: a smooth hill, steps and a flat line, all in the same gold
      const SX = { hill: -1.65, steps: 0, flat: 1.65 }, SZ = 1.32, SHAPE = '#efc66a';
      const shapes = {}, steps = [];
      for (const id in SX) {
        const g = W.group(sg, [SX[id], 0, SZ]);
        W.plinth(g, 1.22, 0.56, [0, 0, 0]);
        if (id === 'steps') LEVEL.forEach((h, i) => steps.push(W.box(g, 0.196, h, 0.36, W.lampPaint(SHAPE, '#ffe39a'), [-0.4 + i * 0.2, 0.12 + h / 2, 0], 0.03)));
        if (id === 'hill') {
          const top = Array.from({ length: 17 }, (_, i) => { const u = i / 16; return [0.5 - u, 0.08 + 0.24 * Math.sin(Math.PI * u)]; });
          W.put(g, W.prism([[-0.5, 0], [0.5, 0], ...top], 0.02, 0.36, 0.02), SHAPE, [0, 0.12, 0]);
        }
        if (id === 'flat') W.box(g, 1.0, 0.18, 0.36, SHAPE, [0, 0.21, 0], 0.03);
        W.pickable(W.hitbox(g, 1.28, 0.75, 0.72, [0, 0.3, 0.02]), 'shape:' + id);
        shapes[id] = g;
      }
      const ball = W.put(sg, new THREE.SphereGeometry(0.08, 20, 14), W.lampPaint('#e9573f', '#ff9a6e'), [0, 0, 0]); ball.material.emissiveIntensity = 0.5; ball.visible = false;
      const terraced = W.group(sg, [SX.steps, 0.14, SZ + 0.46]);
      W.plaque(terraced, 'TERRACED DYNAMICS', 1.3, 0.27, [0, 0, 0], { bg: '#a85a16', fg: '#fff6e6', k: 0.58 });

      const pop = (t, t0) => (t0 == null ? 0 : K.spring(t - t0, 2.3, 0.5));
      const show = (g, k) => { g.visible = k > 0.001; g.scale.setScalar(Math.max(0.001, k)); };
      const stepX = (i) => SX.steps - 0.4 + i * 0.2, stepY = (i) => 0.12 + LEVEL[i] + 0.08;
      const CHORD = [[3, 4, 5], [1, 3, 5], [0, 2, 4], [1, 3, 6], [0, 2, 5], [1, 4, 6], [0, 2, 5], [1, 3, 5]];

      return (t, A, D) => {
        const a1 = A('q1'), a2 = A('q2'), a3 = A('q3'), draft = D('q2') || [];
        // q1: a wrong tap wobbles its shape; the sound ball drops onto the steps and hops along them, each step flashing
        for (const id in shapes) {
          const g = shapes[id];
          g.rotation.z = a1 && !a1.ok && a1.value === id ? W.wobble(t, a1.t, 0.16) : 0;
          g.scale.setScalar(1 + 0.05 * W.hover('shape:' + id));
        }
        steps.forEach((m, i) => { const u = a1 ? t - LAND(a1, i) : -1; m.material.emissiveIntensity = (u > 0 ? 1.4 * Math.exp(-u * 3.5) * (0.35 + 0.65 * LEVEL[i] / 0.32) : 0) + 0.3 * W.dusk(t); });
        ball.visible = !!a1 && t > LAND(a1, 0) - 0.45;
        if (ball.visible) {
          if (t < LAND(a1, 0)) { const u = K.seg(t, LAND(a1, 0) - 0.45, LAND(a1, 0)); ball.position.set(stepX(0), stepY(0) + 0.9 * (1 - u * u), SZ); }
          else {
            let i = 0; while (i < 4 && t >= LAND(a1, i + 1)) i++;
            const u = i < 4 ? K.seg(t, LAND(a1, i), LAND(a1, i + 1)) : 1, j = Math.min(4, i + 1);
            ball.position.set(K.lerp(stepX(i), stepX(j), u), K.lerp(stepY(i), stepY(j), u) + 0.17 * Math.sin(Math.PI * u), SZ);
          }
        }
        show(terraced, a1 ? pop(t, LAND(a1, 4) + 0.25) : 0);

        // q2: chosen instruments float up; once checked, wrong ones wobble, the harpsichord and cello hop and play
        for (const id in inst) {
          const s = inst[id], g = s.o.g, chosen = a2 ? a2.value.includes(id) : draft.includes(id), right = id === 'hpsi' || id === 'cello';
          let y = s.y0;
          if (!a2) { if (chosen) y += 0.1 + 0.025 * Math.sin(t * 5 + IX[id] * 3); }
          else {
            if (chosen) y += 0.1 * (1 - K.seg(t, a2.t, a2.t + 0.3));
            if (right) y += 0.18 * W.bump(t, a2.t + 0.2 + (id === 'cello' ? 0.12 : 0), 0.35);
          }
          g.position.y = y;
          g.rotation.z = a2 && chosen && !right ? W.wobble(t, a2.t, 0.2) : 0;
          g.scale.setScalar(1 + 0.05 * W.hover('inst:' + id));
        }
        const b0 = a2 ? BASS(a2, 0) : null, playing = a2 && t > b0 && t < BASS(a2, 7) + 0.4;
        C.bow.position.x = playing ? 0.13 * Math.sin((t - b0) * Math.PI / 0.32) : 0;
        C.i.rotation.z = playing ? 0.04 * Math.sin((t - b0) * Math.PI / 0.64) : 0;
        H.keys.forEach((m, k) => { let d = 0; if (a2) for (let j = 0; j < 8; j++) if (CHORD[j].includes(k)) d = Math.max(d, W.bump(t, BASS(a2, j), 0.22)); m.position.y = 0.545 - 0.018 * d; });
        rings.forEach((m, r) => {
          let age = -1; if (a2) for (let j = r; j < 8; j += 4) if (t >= BASS(a2, j)) age = t - BASS(a2, j);
          m.visible = age >= 0 && age < 1.25;
          if (m.visible) { const k = age / 1.25; m.scale.set(0.2 + 0.75 * k, 0.2 + 0.75 * k, Math.max(0.05, 1 - k)); }
        });
        show(continuo, a2 ? pop(t, a2.t + 0.55) : 0);

        // q3: the doors swing open and light spills out; the singer steps out and sings; L'ORFEO 1607 pops up over the door
        const open = a3 ? K.seg(t, OPEN(a3), OPEN(a3) + 0.6, K.ease.out) : 0;
        doors.forEach((d) => { d.g.rotation.y = -d.s * 1.75 * open; });
        glow.emissiveIntensity = 1.6 * open + 0.2 * W.dusk(t);
        windows.forEach((m) => { m.emissiveIntensity = 0.15 + 0.9 * W.dusk(t) + 0.6 * open; });
        const out = a3 ? K.seg(t, OPEN(a3) + 0.45, OPEN(a3) + 0.95) : 0;
        singer.visible = out > 0;
        if (singer.visible) {
          const u = t - SING(a3), song = u > 0 && u < 3.2;
          singer.position.set(PX, 0.12 + 0.16 * Math.sin(Math.PI * out) + (song ? 0.02 * Math.abs(Math.sin(u * 6)) : 0), BAY + 0.2 * K.ease.inOut(out));
          singer.rotation.z = song ? 0.06 * Math.sin(u * 3) : 0;
        }
        notes.forEach((m, n) => {
          const u = a3 ? t - SING(a3) - n * 0.6 : -1, c = u > 0 && u < 3.0 ? (u % 1.2) / 1.2 : -1;
          m.visible = c >= 0 && u < 3.0;
          if (m.visible) m.position.set(PX + 0.18 * Math.sin(c * 5 + n), 0.95 + 0.6 * c, BAY + 0.22);
        });
        show(orfeo, a3 ? pop(t, OPEN(a3) + 1.0) : 0);
      };
    },

    sound(k, q, a) {
      const pluck = (n, t, g = 1) => { k.tone(t, { f: n, type: 'square', dur: 0.45, a: 0.002, hold: 0.01, gain: 0.022 * g, filter: 'lowpass', f2: 3400, verb: 0.2 }); k.tone(t, { f: n, type: 'triangle', dur: 0.6, a: 0.002, hold: 0.02, gain: 0.05 * g, verb: 0.2 }); };
      if (q.id === 'q1') {   // the ball drops in, then every step is one chord at that step's volume: sudden jumps, no slides
        k.play('whoosh', LAND(a, 0) - 0.45, { dur: 0.45, gain: 0.25 });
        const G = [0.3, 0.65, 1.15, 0.65, 0.3];
        [['C4', 'E4', 'G4'], ['D4', 'F4', 'A4'], ['E4', 'G4', 'C5'], ['D4', 'F4', 'B4'], ['C4', 'E4', 'G4']].forEach((ch, i) => {
          k.play('tock', LAND(a, i), { gain: 0.25 * G[i], f: 500 + i * 60 });
          ch.forEach((n, j) => pluck(n, LAND(a, i) + j * 0.012, 1.4 * G[i]));
        });
        k.play('sparkle', LAND(a, 4) + 0.3, { gain: 0.4 });
      }
      if (q.id === 'q2') {   // a steady walking bass on the cello, with harpsichord chords on every note
        const bass = ['D3', 'C#3', 'B2', 'A2', 'G2', 'F#2', 'G2', 'A2'];
        const chords = [['D4', 'F#4', 'A4'], ['C#4', 'E4', 'A4'], ['B3', 'D4', 'F#4'], ['C#4', 'F#4', 'A4'], ['B3', 'D4', 'G4'], ['A3', 'D4', 'F#4'], ['B3', 'D4', 'G4'], ['C#4', 'E4', 'A4']];
        bass.forEach((n, j) => {
          const t = BASS(a, j);
          k.tone(t, { f: n, type: 'sawtooth', dur: 0.36, a: 0.03, hold: 0.24, gain: 0.07, filter: 'lowpass', f2: 900, verb: 0.2 });
          k.tone(t, { f: n, type: 'triangle', dur: 0.36, a: 0.03, hold: 0.24, gain: 0.08, verb: 0.2 });
          chords[j].forEach((c, i) => pluck(c, t + 0.01 + i * 0.012, 0.9));
        });
      }
      if (q.id === 'q3') {   // the doors open on a festive fanfare, then the singer sings
        k.play('swish', OPEN(a), { dur: 0.4, gain: 0.3 });
        const brass = (n, t, d, g = 1) => { k.tone(t, { f: n, type: 'sawtooth', dur: d, a: 0.02, hold: d * 0.6, gain: 0.05 * g, filter: 'lowpass', f2: 2200, verb: 0.3 }); k.tone(t, { f: n, type: 'square', dur: d, a: 0.02, hold: d * 0.6, gain: 0.015 * g, filter: 'lowpass', f2: 1600, verb: 0.3 }); };
        [['C5', 0, 0.12], ['C5', 0.14, 0.12], ['C5', 0.28, 0.12], ['E5', 0.42, 0.2], ['G5', 0.66, 0.42]].forEach(([n, d, len]) => brass(n, OPEN(a) + 0.1 + d, len));
        k.play('thud', OPEN(a) + 0.1, { gain: 0.4, f: 90 }); k.play('thud', OPEN(a) + 0.76, { gain: 0.5, f: 80 });
        const sing = (n, t, dur) => { k.tone(t, { f: n, type: 'triangle', dur, a: 0.08, hold: dur * 0.6, gain: 0.07, filter: 'lowpass', f2: 1800, verb: 0.45 }); k.tone(t, { f: n, type: 'sine', detune: 8, dur, a: 0.1, hold: dur * 0.6, gain: 0.05, verb: 0.45 }); };
        [['G4', 0.45], ['A4', 0.3], ['B4', 0.3], ['C5', 0.6], ['B4', 0.3], ['A4', 0.3], ['G4', 0.8]].reduce((t, [n, d]) => { sing(n, t, d + 0.05); return t + d; }, SING(a));
        ['C3', 'G3', 'E4'].forEach((n) => k.tone(SING(a), { f: n, type: 'triangle', dur: 3.0, a: 0.4, hold: 2.0, gain: 0.03, verb: 0.4 }));
        k.play('sparkle', OPEN(a) + 1.0, { gain: 0.35 });
      }
    },
  });
}
