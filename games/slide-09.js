// Slide 9 "Inside a 1950s rock and roll band" -- Meet the Band.
// A band shell with five musicians on its stage, in the slide's order: electric guitar, upright bass, drum kit, piano,
// saxophone. The guitar's amplifier flies in from the car and the guitarist rocks; the piano lid flies open and the
// piano is pounded like a drum; the strings step forward and every player's family card pops up over their head.
// A wrong instrument wobbles.
BELL.game({
  slide: 9,
  word: 'THE BAND',
  title: 'Meet the Band',
  from: 'Inside a 1950s rock and roll band',
  questions: [
    { id: 'q1', kind: 'choose', prompt: 'Which instrument matches this clue? Tap it.', item: { text: 'Plugged into an amplifier. The new lead voice.' }, options: [{ id: 'eg', label: 'Electric guitar' }, { id: 'ub', label: 'Upright bass' }, { id: 'dr', label: 'Drum kit' }, { id: 'pi', label: 'Piano' }, { id: 'sx', label: 'Saxophone' }], answer: 'eg', pick: 'inst', explain: 'The electric guitar was plugged into an amplifier and became the new lead voice.' },
    { id: 'q2', kind: 'choose', prompt: 'Which instrument matches this clue? Tap it.', item: { text: 'Pounded hard and fast, almost like a drum.' }, options: [{ id: 'eg', label: 'Electric guitar' }, { id: 'ub', label: 'Upright bass' }, { id: 'dr', label: 'Drum kit' }, { id: 'pi', label: 'Piano' }, { id: 'sx', label: 'Saxophone' }], answer: 'pi', pick: 'inst', explain: 'The piano was pounded hard and fast, almost like a drum.' },
    { id: 'q3', kind: 'pick', count: 2, prompt: 'Pick the 2 instruments in the STRINGS family.', options: [{ id: 'eg', label: 'Electric guitar' }, { id: 'ub', label: 'Upright bass' }, { id: 'dr', label: 'Drum kit' }, { id: 'pi', label: 'Piano' }, { id: 'sx', label: 'Saxophone' }], answer: ['eg', 'ub'], pick: 'inst', explain: 'Guitar and bass are strings. Drum kit: percussion. Piano: keys. Saxophone: wind.' },
  ],

  build(sg, W) {
    const { THREE, PAL, K } = W;
    const TOP = 0.2;   // the stage floor
    // ---- the stage and the band shell behind it
    W.put(sg, W.loft(W.ring(4.3, 2.0, 0.6, 10), [...W.lip(0.05, TOP), [0, 0, Math.PI / 2]]), [W.paint(PAL.slate), W.paint(PAL.cream)], [0, 0, -0.15]);
    const shell = W.group(sg, [0, TOP, -0.72]), SR = 1.5;
    W.put(shell, new THREE.CylinderGeometry(SR, SR, 0.86, 40, 1, true, Math.PI / 2, Math.PI), new THREE.MeshStandardMaterial({ color: PAL.cream, roughness: 0.85, side: THREE.DoubleSide }), [0, 0, 0], [Math.PI / 2, 0, 0]);
    W.put(shell, new THREE.CircleGeometry(SR, 40, 0, Math.PI), new THREE.MeshStandardMaterial({ color: '#e9dcc4', roughness: 0.9, side: THREE.DoubleSide }), [0, 0, -0.42], null, false);
    [[SR, PAL.mustard], [SR - 0.22, PAL.rose], [SR - 0.44, PAL.sky]].forEach(([r, c]) => W.put(shell, new THREE.TorusGeometry(r, 0.045, 10, 40, Math.PI), c, [0, 0, 0.43 - (SR - r) * 0.9]));
    const shellLamp = W.lampPaint('#fff4dd', PAL.lampGlow); W.put(shell, new THREE.SphereGeometry(0.07, 14, 10), shellLamp, [0, SR - 0.12, 0.1]);

    // ---- the five musicians, in the slide's order
    const IDS = ['eg', 'ub', 'dr', 'pi', 'sx'], MX = [-1.68, -0.84, 0, 0.84, 1.68], MZ = 0.42;
    const brass = W.paint(PAL.mustard, 0.38);
    const band = IDS.map((id, i) => {
      const g = W.group(sg, [MX[i], TOP, MZ]), inner = W.group(g), o = { id, g, inner, home: [MX[i], MZ] };
      if (id === 'eg') {
        o.player = W.peg(inner, PAL.leaf[1], 'hair', 0.92);
        const gt = W.group(inner, [0.03, 0.3, 0.17]); gt.rotation.z = -0.65;
        W.box(gt, 0.22, 0.27, 0.06, '#e2b36a', [0, 0, 0], 0.07); W.decal(gt, 0.1, 0.12, 0.03, PAL.dark, [0.03, -0.03, 0.032]);
        W.box(gt, 0.035, 0.36, 0.03, '#d9b27a', [0, 0.3, 0], 0.01); W.box(gt, 0.06, 0.09, 0.03, PAL.dark, [0, 0.5, 0], 0.012);
      } else if (id === 'ub') {
        o.player = W.peg(inner, PAL.sky, 'cap', 0.92); o.player.position.set(-0.14, 0, -0.1);
        const bs = W.group(inner, [0.12, 0, 0.1]); bs.rotation.z = 0.14;
        W.put(bs, new THREE.SphereGeometry(1, 20, 14), PAL.wood, [0, 0.33, 0]).scale.set(0.19, 0.24, 0.09);
        W.put(bs, new THREE.SphereGeometry(1, 20, 14), PAL.wood, [0, 0.6, 0]).scale.set(0.14, 0.15, 0.08);
        W.box(bs, 0.04, 0.52, 0.03, PAL.dark, [0, 0.92, 0.02], 0.012); W.put(bs, new THREE.SphereGeometry(0.04, 12, 8), PAL.dark, [0, 1.19, 0.02]);
        W.box(bs, 0.05, 0.62, 0.012, '#f3ead8', [0, 0.56, 0.088], 0.004); W.cyl(bs, 0.008, 0.008, 0.1, PAL.chrome, [0, 0.05, 0]);
      } else if (id === 'dr') {
        o.player = W.peg(inner, PAL.slate, 'cap', 0.92); o.player.position.set(0, 0, -0.22);
        const kick = W.group(inner, [0, 0.2, 0.08]); o.kick = kick;
        W.put(kick, new THREE.CylinderGeometry(0.2, 0.2, 0.16, 28), PAL.cream, [0, 0, 0], [Math.PI / 2, 0, 0]); W.put(kick, new THREE.TorusGeometry(0.2, 0.024, 8, 28), PAL.rose, [0, 0, 0.085]);
        W.cyl(inner, 0.01, 0.01, 0.3, PAL.chrome, [0.27, 0.15, 0.14]); W.cyl(inner, 0.11, 0.11, 0.08, PAL.chrome, [0.27, 0.33, 0.14], null, 24); W.cyl(inner, 0.105, 0.105, 0.085, '#ffffff', [0.27, 0.33, 0.14], null, 24);
        W.cyl(inner, 0.01, 0.01, 0.56, PAL.chrome, [-0.29, 0.28, 0.04]); W.cyl(inner, 0.14, 0.14, 0.012, PAL.mustard, [-0.29, 0.57, 0.04], [0.15, 0, 0], 28);
      } else if (id === 'pi') {
        const pg = W.group(inner, [-0.1, 0, -0.05], 0.18); o.piano = pg;
        W.box(pg, 0.66, 0.6, 0.3, PAL.wood, [0, 0.32, 0], 0.04);
        W.box(pg, 0.66, 0.05, 0.17, PAL.wood, [0, 0.33, 0.2], 0.015);
        o.keys = W.lampPaint('#fff9ee', '#fff0c8');
        W.put(pg, K.roundedBox(0.6, 0.03, 0.13, 0.01, 2), o.keys, [0, 0.365, 0.21]);
        for (let j = 0; j < 7; j++) W.box(pg, 0.03, 0.025, 0.07, PAL.dark, [-0.25 + j * 0.083, 0.385, 0.18], 0.006);
        for (const x of [-0.29, 0.29]) W.box(pg, 0.05, 0.3, 0.05, PAL.wood, [x, 0.15, 0.22], 0.015);
        o.lid = W.group(pg, [0, 0.62, -0.15]); W.box(o.lid, 0.68, 0.035, 0.3, '#7a3f24', [0, 0.017, 0.15], 0.012);
        o.player = W.peg(inner, PAL.rose, 'bob', 0.88); o.player.position.set(0.36, 0, 0.12);
      } else {
        o.player = W.peg(inner, PAL.brick, 'hair', 0.92);
        const sx = W.group(inner, [0.1, 0, 0.17]);
        W.put(sx, new THREE.CylinderGeometry(0.04, 0.035, 0.34, 16), brass, [0, 0.36, 0], [0, 0, 0.22]);
        W.put(sx, new THREE.CylinderGeometry(0.08, 0.04, 0.13, 20), brass, [0.06, 0.2, 0.02], [0, 0, -0.75]);
        W.put(sx, new THREE.CylinderGeometry(0.014, 0.014, 0.14, 8), brass, [-0.07, 0.55, 0], [0, 0, 1.0]);
        for (let j = 0; j < 3; j++) W.put(sx, new THREE.SphereGeometry(0.018, 8, 6), PAL.cream, [-0.01 + j * 0.016, 0.3 + j * 0.07, 0.04]);
      }
      W.pickable(W.hitbox(g, 0.78, id === 'ub' ? 1.3 : 1.1, 0.8, [0, id === 'ub' ? 0.65 : 0.55, 0]), 'inst:' + id);
      return o;
    });
    const byId = Object.fromEntries(band.map((b) => [b.id, b]));

    // ---- the amplifier that flies in for the electric guitar
    const AMP = [-1.98, TOP, -0.15], amp = W.group(sg);
    W.box(amp, 0.36, 0.36, 0.22, PAL.dark, [0, 0.18, 0], 0.04);
    const grill = W.decal(amp, 0.28, 0.22, 0.03, '#b9a27e', [0, 0.17, 0.112]);
    const jewel = W.lampPaint('#7a1f1f', '#ff4a3a'); W.put(amp, new THREE.SphereGeometry(0.022, 10, 8), jewel, [0.12, 0.32, 0.112]);
    W.box(amp, 0.14, 0.025, 0.04, PAL.chrome, [0, 0.375, 0], 0.01);

    // ---- the family cards: they pop up over every player once the strings question is answered
    const FAM = ['STRINGS', 'STRINGS', 'PERCUSSION', 'KEYS', 'WIND'];
    const cards = band.map((b, i) => { const c = W.group(b.g, [0, 1.45, 0]); W.plaque(c, FAM[i], 0.78, 0.26, [0, 0, 0], { bg: FAM[i] === 'STRINGS' ? PAL.mustard : PAL.cream, fg: PAL.dark, k: 0.56 }); c.visible = false; return c; });
    const RIGHT = this.questions[2].answer;

    return (t, A, D) => {
      const a1 = A('q1'), a2 = A('q2'), a3 = A('q3'), draft = D('q3') || [], dusk = W.dusk(t), party = Math.min(1, dusk * 2);
      // wobbles for wrong taps, hover and the strings stepping forward
      band.forEach((b, i) => {
        const wrong = [a1, a2].filter((a) => a && !a.ok && a.value === b.id);
        let z = b.home[1], wob = wrong.reduce((s, a) => s + W.wobble(t, a.t, 0.2), 0);
        const chosen = a3 ? a3.value.includes(b.id) : draft.includes(b.id), belongs = RIGHT.includes(b.id);
        let y = 0;
        if (!a3 || t < a3.t) { if (chosen) { z += 0.14; y = 0.03 * Math.abs(Math.sin(t * 5 + i)); } }
        else if (belongs) {
          const t0 = a3.t + (chosen ? 0.1 : 0.9) + i * 0.12, h = W.hop(t, t0, 0.38, [b.home[0], b.home[1] + (chosen ? 0.14 : 0)], [b.home[0], b.home[1] + 0.22], 0.24);
          z = h[2]; y = h[1];
        } else if (chosen) {
          wob += W.wobble(t, a3.t + 0.25, 0.22); z += 0.14 * (1 - K.seg(t, a3.t + 0.6, a3.t + 0.95, K.ease.inOut));
        }
        y = Math.max(y, party * 0.08 * Math.abs(Math.sin(t * 5.4 + i * 1.2)));
        b.g.position.set(b.home[0], TOP + y, z); b.inner.rotation.z = wob;
        b.g.scale.setScalar(1 + 0.06 * W.hover('inst:' + b.id));
        // family cards
        const tc = a3 ? a3.t + 1.5 + i * 0.12 : Infinity;
        cards[i].visible = t >= tc; if (t >= tc) cards[i].scale.setScalar(Math.max(0.01, K.spring(t - tc, 2.4, 0.5)));
      });
      // the amplifier flies in from the car, lands next to the guitarist, and the guitarist rocks out
      const eg = byId.eg;
      if (a1 && t >= a1.t) {
        amp.visible = true;
        const u = K.seg(t, a1.t, a1.t + 0.7, K.ease.inOut), p = W.mix(W.carLocal, AMP, u), land = t - a1.t - 0.7;
        amp.position.set(p[0], p[1] + Math.sin(Math.PI * u) * 1.1, p[2]); amp.rotation.set(0, (1 - u) * 3, (1 - u) * 0.5);
        amp.scale.set(1 + (land > 0 ? 0.12 * Math.exp(-land * 9) * Math.sin(land * 30) : 0), 1, 1);
        const rock = land > 0.15 && land < 1.35 ? Math.abs(Math.sin((land - 0.15) * Math.PI / 0.4)) : 0;
        eg.player.position.y = 0.1 * rock; eg.inner.rotation.x = -0.12 * rock;
        jewel.emissiveIntensity = land > 0.1 ? 3 : 0;
        grill.scale.setScalar(1 + 0.06 * rock);
      } else { amp.visible = false; eg.player.position.y = 0; eg.inner.rotation.x = 0; jewel.emissiveIntensity = 0; }
      // the piano lid flies open and the piano is pounded hard and fast
      const pi = byId.pi;
      if (a2 && t >= a2.t) {
        pi.lid.rotation.x = -1.0 * K.seg(t, a2.t + 0.15, a2.t + 0.45, K.ease.outBounce);
        const pound = t > a2.t + 0.45 && t < a2.t + 1.85 ? Math.abs(Math.sin((t - a2.t - 0.45) * Math.PI / 0.15)) : 0;
        pi.piano.position.y = 0.035 * pound; pi.piano.scale.set(1 + 0.03 * pound, 1 - 0.03 * pound, 1);
        pi.keys.emissiveIntensity = 1.6 * pound; pi.player.position.y = 0.06 * pound;
      } else { pi.lid.rotation.x = 0; pi.piano.position.y = 0; pi.piano.scale.setScalar(1); pi.keys.emissiveIntensity = 0; pi.player.position.y = 0; }
      shellLamp.emissiveIntensity = 0.3 + 4 * dusk;
    };
  },

  sound(k, q, a) {
    if (q.id !== 'q3' && !a.ok) { k.play('tock', a.t + 0.03, { gain: 0.3, f: 420 }); k.play('buzz', a.t + 0.06, { gain: 0.3, dur: 0.18 }); }
    if (q.id === 'q1') {
      k.play('whoosh', a.t, { gain: 0.45, dur: 0.7 }); k.play('thud', a.t + 0.7, { gain: 0.45, f: 150 }); k.play('click', a.t + 0.8, { gain: 0.3 });
      for (let s = 0; s < 3; s++) ['E3', 'B3', 'E4', 'G#4'].forEach((n, j) => k.tone(a.t + 0.85 + s * 0.4 + j * 0.012, { f: n, type: 'sawtooth', dur: 0.34, gain: 0.05, hold: 0.12, filter: 'lowpass', f2: 1600 }));
    }
    if (q.id === 'q2') {
      k.play('tock', a.t + 0.2, { gain: 0.35, f: 300 });
      for (let j = 0; j < 10; j++) { const tb = a.t + 0.45 + j * 0.15; ['C4', 'E4', 'G4'].forEach((n) => k.tone(tb, { f: n, type: 'triangle', dur: 0.12, gain: 0.07, hold: 0.04 })); k.tone(tb, { f: j % 2 ? 'G2' : 'C3', type: 'triangle', dur: 0.12, gain: 0.12, hold: 0.04 }); }
    }
    if (q.id === 'q3') {
      const ids = ['eg', 'ub', 'dr', 'pi', 'sx'];
      ids.forEach((id, i) => {
        const chosen = a.value.includes(id), belongs = q.answer.includes(id);
        if (belongs) k.play('jump', a.t + (chosen ? 0.1 : 0.9) + i * 0.12, { gain: 0.35 });
        else if (chosen) { k.play('tock', a.t + 0.25, { gain: 0.3, f: 420 }); k.play('buzz', a.t + 0.28, { gain: 0.3, dur: 0.18 }); }
        k.play('pop', a.t + 1.5 + i * 0.12, { gain: 0.3, f: 500 + i * 60 });
      });
    }
  },
});
