// Slide 2 "Renaissance: Many Voices, Woven Together" -- Woven Voices.
// A little stone chapel with a bell tower; three singers in front of it; a viol, a recorder and a lute on stands at the
// front. The singers come in one after another, each with its own melody, and their three coloured threads weave
// into one braid that flows into the chapel's round window; the chapel lights up, its bell rings and an A CAPPELLA
// card appears (voices only); the lute rises from its stand and plays, and the three instruments get their names.
{
  const VOICE = (a, i) => a.t + 0.2 + i * 0.45;   // q1: when singer i comes in
  const PLUCK = (a) => a.t + 0.5;                 // q3: when the lute starts to play

  BELL.game({
    slide: 2,
    word: 'WOVEN VOICES',
    title: 'Woven Voices',
    from: 'Renaissance: Many Voices, Woven Together',
    questions: [
      { id: 'q1', kind: 'choose', prompt: 'The Renaissance sound is polyphony. What is polyphony?', options: [{ id: 'one', label: 'One melody, sung alone' }, { id: 'many', label: 'Several melodies sung at the same time' }, { id: 'inst', label: 'Instruments playing with no singers' }], answer: 'many', explain: 'Polyphony: several independent melodies sung at the same time, woven together like threads in a tapestry.' },
      { id: 'q2', kind: 'type', prompt: 'Church Masses and motets were often sung with voices only, no instruments. Type the word for that.', answer: 'a cappella', accept: ['acapella', 'a capella', 'acappella'], placeholder: 'Type the word', explain: 'A cappella: voices only, no instruments.' },
      { id: 'q3', kind: 'choose', prompt: 'Which Renaissance instrument matches this clue? Tap it.', item: { text: 'Pear-shaped, with a bent-back neck and paired strings plucked by hand' }, options: [{ id: 'viol', label: 'Viol' }, { id: 'lute', label: 'Lute' }, { id: 'rec', label: 'Recorder' }], answer: 'lute', pick: 'inst', explain: 'The lute, the guitar of the Renaissance: pear-shaped, with a bent-back neck and paired strings.' },
    ],

    build(sg, W) {
      const { THREE, PAL, K } = W;
      const LIGHT = '#e3b97f', WOOD = '#b8743d', DARK = '#5a2e17', STRING = '#f6ebd8';

      // ---- the chapel: stone walls, a red roof with its gable to the front, a door, a round window, a bell tower
      const CX = 0.85, CZ = -0.72, FRONT = CZ + 0.41;
      W.plinth(sg, 1.6, 1.15, [CX + 0.15, 0, CZ]);
      W.box(sg, 1.2, 0.85, 0.82, PAL.stone[1], [CX, 0.545, CZ], 0.06);
      W.put(sg, W.gable(1.38, 0.5, 0.96), PAL.brick, [CX, 0.95, CZ]);
      const door = W.lampPaint(PAL.dark, '#ffca7a');
      W.decal(sg, 0.3, 0.44, 0.13, door, [CX, 0.34, FRONT + 0.006]);
      W.box(sg, 0.42, 0.05, 0.08, PAL.cream, [CX, 0.58, FRONT + 0.02], 0.02);
      const rose = W.lampPaint('#5b4a8a', '#ffd27a');
      W.put(sg, new THREE.CircleGeometry(0.13, 28), rose, [CX, 0.78, FRONT + 0.006], null, false);
      W.put(sg, new THREE.TorusGeometry(0.14, 0.025, 8, 28), PAL.cream, [CX, 0.78, FRONT + 0.01]);
      const TX = CX + 0.78, TZ2 = CZ - 0.05;
      W.box(sg, 0.36, 1.2, 0.36, PAL.stone[1], [TX, 0.72, TZ2], 0.05);
      W.decal(sg, 0.2, 0.24, 0.08, PAL.dark, [TX, 1.12, TZ2 + 0.185]);
      W.put(sg, new THREE.CylinderGeometry(0, 0.3, 0.42, 4), PAL.brick, [TX, 1.53, TZ2], [0, Math.PI / 4, 0]);
      const bell = W.group(sg, [TX, 1.23, TZ2 + 0.2]);
      W.put(bell, new THREE.LatheGeometry([[0, -0.01], [0.04, -0.02], [0.06, -0.07], [0.075, -0.15], [0.09, -0.17], [0, -0.17]].map(([x, y]) => new THREE.Vector2(x, y)), 20), PAL.mustard);
      // the A CAPPELLA card on the gable (q2)
      const capCard = W.group(sg, [CX, 1.17, CZ + 0.55]);
      W.plaque(capCard, 'A CAPPELLA', 0.8, 0.26, [0, 0, 0], { bg: PAL.mustard, fg: PAL.dark, k: 0.6 });

      // ---- the three singers, and the three threads that weave into one braid and flow into the round window
      const SING = [{ x: -1.0, c: PAL.rose, hat: 'bob' }, { x: -0.55, c: PAL.mustard, hat: 'hair' }, { x: -0.1, c: PAL.sky, hat: 'cap' }], SZ = -0.35;
      const singers = SING.map((s) => { const g = W.group(sg, [s.x, 0, SZ]); W.peg(g, s.c, s.hat, 0.95); return g; });
      const axis = new THREE.CatmullRomCurve3([[-0.55, 0.9, -0.3], [-0.2, 1.1, -0.22], [0.2, 1.06, -0.18], [0.55, 0.88, -0.2], [CX, 0.78, FRONT + 0.02]].map((p) => new THREE.Vector3(...p)));
      const SEG = 150, RAD = 6, threads = SING.map((s, i) => {
        const pts = [], mouth = new THREE.Vector3(s.x, 0.52, SZ + 0.14), v = new THREE.Vector3();
        for (let j = 0; j <= 80; j++) {
          const u = j / 80, a = axis.getPointAt(u, v), th = Math.PI * 2 * (2.6 * u + i / 3), r = 0.11 * K.smooth(0.08, 0.25, u) * (1 - K.smooth(0.88, 1, u));
          const p = new THREE.Vector3(a.x, a.y + r * Math.cos(th), a.z + r * Math.sin(th));
          pts.push(u < 0.2 ? mouth.clone().lerp(p, K.ease.inOut(u / 0.2)) : p);
        }
        const geo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), SEG, 0.03, RAD, false);
        const m = W.put(sg, geo, W.lampPaint(s.c, s.c), [0, 0, 0], null, false); m.material.emissiveIntensity = 0.15; m.visible = false;
        return m;
      });

      // ---- the stands at the front, with the three instruments (no names until q3 is answered)
      const PX = { viol: -1.65, rec: 0.2, lute: 1.65 }, PZ = 0.9, NAMES = { viol: 'VIOL', rec: 'RECORDER', lute: 'LUTE' };
      const names = {};
      for (const id in PX) {
        const g = W.group(sg, [PX[id], 0, PZ]);
        W.cyl(g, 0.3, 0.33, 0.08, PAL.slate, [0, 0.04, 0], null, 28); W.cyl(g, 0.09, 0.11, 0.24, PAL.cream, [0, 0.2, 0]); W.cyl(g, 0.26, 0.26, 0.05, PAL.cream, [0, 0.315, 0], null, 28);
        W.pickable(W.hitbox(g, 0.95, 1.35, 0.9, [0, 0.68, 0.05]), 'inst:' + id);
        names[id] = W.group(g, [0, 0.17, 0.37]);
        W.plaque(names[id], NAMES[id], id === 'rec' ? 0.86 : 0.6, 0.24, [0, 0, 0], id === 'lute' ? { bg: PAL.mustard, k: 0.58 } : { k: 0.58 });
      }
      const strip = (p, w, h, x, y, z, c = STRING) => W.box(p, w, h, 0.006, c, [x, y, z], 0.002);
      // the lute: a pear-shaped flat top over a rounded back, a rose, a short neck and a pegbox bent sharply back
      function lute() {
        const g = W.group(sg), i = W.group(g); i.scale.setScalar(1.12);
        const half = [[0.12, 0], [0.19, 0.06], [0.215, 0.16], [0.2, 0.26], [0.15, 0.35], [0.085, 0.42], [0.045, 0.45]];
        W.put(i, W.prism([...half, ...half.slice().reverse().map(([x, y]) => [-x, y])], 0.05, 0.03, 0.01), LIGHT, [0, 0, 0.005]);
        const back = W.put(i, new THREE.SphereGeometry(1, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), WOOD, [0, 0.2, -0.008], [-Math.PI / 2, 0, 0]); back.scale.set(0.2, 0.13, 0.22);
        W.put(i, new THREE.CircleGeometry(0.055, 24), PAL.dark, [0, 0.25, 0.022], null, false);
        W.put(i, new THREE.TorusGeometry(0.058, 0.008, 6, 24), DARK, [0, 0.25, 0.022]);
        W.box(i, 0.17, 0.025, 0.025, DARK, [0, 0.08, 0.03], 0.008);
        W.box(i, 0.08, 0.36, 0.035, DARK, [0, 0.6, 0.005], 0.012);
        const pegbox = W.group(i, [0, 0.77, 0]); pegbox.rotation.x = -1.15;
        W.box(pegbox, 0.075, 0.2, 0.04, DARK, [0, 0.09, 0], 0.012);
        [0.04, 0.09, 0.14].forEach((y) => W.cyl(pegbox, 0.012, 0.012, 0.15, WOOD, [0, y, 0], [0, 0, Math.PI / 2], 8));
        const strings = W.group(i, [0, 0, 0.032]);
        [-0.027, -0.009, 0.009, 0.027].forEach((x) => { strip(strings, 0.004, 0.7, x - 0.0035, 0.43, 0); strip(strings, 0.004, 0.7, x + 0.0035, 0.43, 0); });
        return { g, strings };
      }
      // the viol: a waisted body with sloping shoulders, a fretted neck, a scroll, and its bow leaning on it
      function viol() {
        const g = W.group(sg), i = W.group(g); i.scale.setScalar(1.02);
        const half = [[0.12, 0], [0.19, 0.04], [0.205, 0.14], [0.16, 0.23], [0.135, 0.28], [0.165, 0.36], [0.155, 0.45], [0.08, 0.54], [0.04, 0.57]];
        W.put(i, W.prism([...half, ...half.slice().reverse().map(([x, y]) => [-x, y])], 0.05, 0.11, 0.025), '#8f4a26');
        [-1, 1].forEach((s) => W.box(i, 0.014, 0.1, 0.01, PAL.dark, [s * 0.075, 0.28, 0.056], 0.005, [0, 0, s * 0.25]));
        W.box(i, 0.12, 0.03, 0.03, PAL.cream, [0, 0.19, 0.07], 0.008);
        W.box(i, 0.06, 0.62, 0.025, PAL.dark, [0, 0.62, 0.06], 0.01);
        W.box(i, 0.055, 0.36, 0.04, '#8f4a26', [0, 0.75, 0.025], 0.012);
        W.box(i, 0.05, 0.13, 0.05, '#8f4a26', [0, 0.98, 0.02], 0.015);
        W.put(i, new THREE.SphereGeometry(0.035, 14, 10), '#8f4a26', [0, 1.07, 0.03]);
        [0.62, 0.7, 0.78].forEach((y) => W.box(i, 0.065, 0.006, 0.006, STRING, [0, y, 0.075], 0.002));
        [-0.021, -0.007, 0.007, 0.021].forEach((x) => strip(i, 0.004, 0.75, x, 0.56, 0.088));
        const bow = W.group(i, [0.2, 0.36, 0.12]); bow.rotation.z = 0.55;
        W.box(bow, 0.014, 0.8, 0.014, DARK, [0, 0, 0], 0.006); W.box(bow, 0.006, 0.74, 0.006, STRING, [0.022, 0, 0], 0.002);
        W.box(bow, 0.03, 0.04, 0.02, PAL.dark, [0.012, -0.38, 0], 0.006);
        return { g };
      }
      // the recorder: a slim wooden pipe with a beak, a little window, finger holes and a flared foot
      function recorder() {
        const g = W.group(sg), i = W.group(g); i.scale.setScalar(1.25);
        W.put(i, new THREE.LatheGeometry([[0, 0], [0.045, 0], [0.05, 0.02], [0.038, 0.07], [0.03, 0.12], [0.029, 0.2], [0.033, 0.5], [0.04, 0.52], [0.04, 0.7], [0.032, 0.74], [0.016, 0.77], [0, 0.775]].map(([x, y]) => new THREE.Vector2(x, y)), 20), '#d9a86c');
        [0.11, 0.52].forEach((y) => W.put(i, new THREE.TorusGeometry(0.035, 0.008, 6, 20), DARK, [0, y, 0], [Math.PI / 2, 0, 0]));
        W.box(i, 0.03, 0.025, 0.01, PAL.dark, [0, 0.64, 0.038], 0.004);
        [0.19, 0.24, 0.29, 0.34, 0.39, 0.44, 0.48].forEach((y, k) => W.put(i, new THREE.CircleGeometry(k === 6 ? 0.008 : 0.011, 12), PAL.dark, [0, y, 0.034], null, false));
        return { g };
      }
      const INST = { viol: viol(), rec: recorder(), lute: lute() };
      const REST = { viol: [0, 0.34, 0, -0.08], rec: [0, 0.34, 0, 0], lute: [0, 0.34, 0.02, -0.16] };   // x, y, z, lean back

      // the notes that leave the lute while it plays
      const notes = [0, 1, 2, 3, 4].map(() => { const m = W.put(sg, new THREE.SphereGeometry(0.06, 14, 10), W.lampPaint(PAL.mustard, '#ffc56e'), [0, 0, 0], null, false); m.material.emissiveIntensity = 0.8; m.visible = false; return m; });

      return (t, A) => {
        const a1 = A('q1'), a2 = A('q2'), a3 = A('q3');
        // q1: the singers come in one after another, and each one's thread grows and weaves into the braid
        singers.forEach((g, i) => {
          const t0 = a1 ? VOICE(a1, i) : null, on = a1 && t > t0;
          g.position.y = a1 ? 0.1 * W.bump(t, t0, 0.3) : 0;
          g.rotation.z = on ? 0.05 * Math.sin((t - t0) * 3 + i) : 0;
          const k = a1 ? K.seg(t, t0, t0 + 1.5, K.ease.out) : 0, m = threads[i];
          m.visible = k > 0.002; m.geometry.setDrawRange(0, Math.max(1, Math.floor(k * SEG)) * RAD * 6);
          m.material.emissiveIntensity = 0.15 + 0.5 * W.dusk(t) + (a2 ? 0.5 * W.bump(t, a2.t + 0.2, 1.4) : 0);
        });
        // q2: the chapel lights up, the bell swings and rings, the A CAPPELLA card springs up on the gable
        const lit = a2 ? K.seg(t, a2.t + 0.15, a2.t + 0.6) : 0;
        door.emissiveIntensity = 1.6 * lit + 1.4 * W.dusk(t);
        rose.emissiveIntensity = 1.4 * lit + 1.2 * W.dusk(t);
        const sw = a2 ? t - a2.t - 0.3 : -1;
        bell.rotation.z = sw > 0 ? 0.55 * Math.sin(sw * 7) * Math.exp(-sw * 0.9) : 0;
        const kc = a2 ? K.spring(t - a2.t - 0.6, 2.2, 0.5) : 0;
        capCard.visible = kc > 0.001; capCard.scale.setScalar(Math.max(0.001, kc));
        // q3: the lute rises and plays, notes float up; a wrong tap wobbles; the names come up
        for (const id in INST) {
          const o = INST[id].g, [x, y, z, lean] = REST[id];
          let up = 0, turn = 0, wob = 0;
          if (a3 && id === 'lute') { up = 0.28 * K.seg(t, a3.t + 0.1, a3.t + 0.45, K.ease.out); turn = 0.25 * Math.sin((t - a3.t) * 1.4) * K.seg(t, a3.t + 0.3, a3.t + 0.8); }
          if (a3 && !a3.ok && a3.value === id) wob = W.wobble(t, a3.t, 0.22);
          o.position.set(PX[id] + x, y + up + 0.03 * Math.sin(t * 1.3 + PX[id]) * (up > 0 ? 1 : 0), PZ + z);
          o.rotation.set(lean, turn, wob);
          o.scale.setScalar(1 + 0.06 * W.hover('inst:' + id));
          const kn = a3 ? K.spring(t - a3.t - (id === 'lute' ? 0.4 : 1.0), 2.2, 0.5) : 0;
          names[id].visible = kn > 0.001; names[id].scale.setScalar(Math.max(0.001, kn));
        }
        const play = a3 ? K.seg(t, PLUCK(a3), PLUCK(a3) + 0.05) * (1 - K.seg(t, PLUCK(a3) + 1.6, PLUCK(a3) + 1.8)) : 0;
        INST.lute.strings.scale.x = 1 + 0.5 * play * Math.abs(Math.sin(t * 60));
        notes.forEach((m, n) => {
          const age = a3 ? t - PLUCK(a3) - n * 0.3 : -1;
          m.visible = age > 0 && age < 1.4; if (!m.visible) return;
          const k = K.seg(age, 0, 1.4);
          m.position.set(PX.lute - 0.25 + 0.14 * n + 0.08 * Math.sin(age * 5), 0.95 + 0.7 * k, PZ + 0.05);
          m.scale.setScalar(Math.max(0.001, K.smooth(0, 0.15, age) * (1 - K.smooth(1.0, 1.4, age))));
        });
      };
    },

    sound(k, q, a) {
      const sing = (n, t, dur, g = 1) => {   // a soft "ah": a triangle and a sine a little apart, with a slow swell
        k.tone(t, { f: n, type: 'triangle', dur, a: 0.08, hold: dur * 0.6, gain: 0.05 * g, filter: 'lowpass', f2: 1400, verb: 0.4 });
        k.tone(t, { f: n, type: 'sine', detune: 7, dur, a: 0.1, hold: dur * 0.6, gain: 0.04 * g, verb: 0.4 });
      };
      if (q.id === 'q1') {   // three voices in imitation: the same tune, each a fifth lower and a beat later
        [['D5', 'E5', 'F5', 'E5', 'D5'], ['G4', 'A4', 'B4', 'A4', 'G4'], ['D4', 'E4', 'F4', 'E4', 'D4']].forEach((tune, i) => {
          tune.forEach((n, j) => sing(n, VOICE(a, i) + j * 0.3, j === 4 ? 0.9 : 0.34, i === 2 ? 1.2 : 1));
        });
      }
      if (q.id === 'q2') {
        [0.3, 1.1].forEach((d, i) => k.play('ding', a.t + d, { f: i ? 'G4' : 'C5', gain: 0.5 }));
        for (const n of ['D4', 'A4', 'D5', 'F5']) sing(n, a.t + 0.35, 2.0, 0.9);
      }
      if (q.id === 'q3') {   // the lute: plucked strings, an arpeggio and a chord
        const pluck = (n, t, g = 1) => { k.tone(t, { f: n, type: 'triangle', dur: 0.7, a: 0.003, hold: 0.02, gain: 0.1 * g, verb: 0.3 }); k.noise(t, { dur: 0.015, filter: 'bandpass', f: 2600, q: 2, gain: 0.05 * g }); };
        ['G3', 'D4', 'G4', 'B4', 'D5', 'B4'].forEach((n, i) => pluck(n, PLUCK(a) + i * 0.15));
        ['G3', 'D4', 'G4', 'B4'].forEach((n, i) => pluck(n, PLUCK(a) + 1.0 + i * 0.025, 0.8));
      }
    },
  });
}
