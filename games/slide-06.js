// Slide 6 "Rock and roll: three styles in one" -- Rock and Roll Recipe.
// The Rock-o-Matic mixer, six barrels of music, and a bandstand with a drummer. The right barrels pour into the tank
// (wrong ones topple over), a fresh record pops out of the chute stamped with its year, and the drummer plays the
// beats the student chose.
BELL.game({
  slide: 6,
  word: 'ROCK AND ROLL',
  title: 'Rock and Roll Recipe',
  from: 'Rock and roll: three styles in one',
  questions: [
    { id: 'q1', kind: 'pick', count: 3, prompt: 'Pour in the 3 styles that blended into rock and roll.', options: [
      { id: 'op', label: 'Opera' }, { id: 'rb', label: 'Rhythm and blues' }, { id: 'ch', label: 'Gregorian chant' },
      { id: 'co', label: 'Country' }, { id: 'mb', label: 'Marching band music' }, { id: 'go', label: 'Gospel' }],
      answer: ['rb', 'co', 'go'], pick: 'barrel', explain: 'Rhythm and blues, country and gospel blended into rock and roll.' },
    { id: 'q2', kind: 'choose', prompt: 'Rock and roll appeared as a new sound about when?', options: [{ id: '1944', label: 'About 1944' }, { id: '1954', label: 'About 1954' }, { id: '1964', label: 'About 1964' }], answer: '1954', explain: 'Rock and roll: a new sound, about 1954.' },
    { id: 'q3', kind: 'beats', prompt: 'The backbeat: pick the two beats that get the strong accent, then play it.', answer: [2, 4], explain: 'The backbeat is a strong accent on beats 2 and 4.' },
  ],

  build(sg, W) {
    const { THREE, PAL, K } = W;
    const COLORS = { op: '#c9bfe6', rb: '#4a7fd0', ch: '#a3a7b3', co: '#e0a040', mb: '#e8707a', go: '#9a6fd0' };
    const MX = -0.75, MZ = -0.5, tankY = 0.68, TH = 0.9;
    const mixer = W.group(sg, [MX, 0, MZ]);
    W.plinth(mixer, 1.4, 1.1, [0, 0, 0]);
    W.box(mixer, 1.15, 0.55, 0.85, PAL.cream, [0, 0.4, 0], 0.07);
    [-0.3, 0, 0.3].forEach((x, i) => W.cyl(mixer, 0.06, 0.06, 0.05, [PAL.mustard, PAL.sky, PAL.rose][i], [x, 0.4, 0.43], [Math.PI / 2, 0, 0]));
    const glass = new THREE.MeshStandardMaterial({ color: '#dff3ff', roughness: 0.08, transparent: true, opacity: 0.25, depthWrite: false });
    W.put(mixer, new THREE.CylinderGeometry(0.42, 0.42, TH, 40, 1, true), glass, [0, tankY + TH / 2, 0], null, false);
    W.cyl(mixer, 0.45, 0.45, 0.06, PAL.slate, [0, tankY + 0.02, 0], null, 40); W.cyl(mixer, 0.45, 0.45, 0.05, PAL.slate, [0, tankY + TH, 0], null, 40);
    const funnel = W.put(mixer, new THREE.CylinderGeometry(0.42, 0.1, 0.34, 32, 1, true), new THREE.MeshStandardMaterial({ color: PAL.chrome, roughness: 0.5, side: THREE.DoubleSide }), [0, tankY + TH + 0.2, 0]);
    const layers = [0, 1, 2].map(() => { const m = W.put(mixer, new THREE.CylinderGeometry(0.39, 0.39, TH / 3 - 0.02, 32), W.paint('#ffffff', 0.4)); m.visible = false; return m; });
    W.box(mixer, 0.3, 0.14, 0.26, PAL.slate, [0.68, 0.28, 0], 0.04, [0, 0, -0.3]);
    W.plaque(mixer, 'ROCK-O-MATIC', 0.95, 0.2, [0, 0.55, 0.44], { bg: PAL.slate, fg: '#fff6e6', k: 0.62 });
    const yearCard = W.group(mixer, [0.62, 0.9, 0.25], -0.3); const yearFlip = W.group(yearCard);
    const outRec = W.record(sg, 0.22, PAL.mustard); outRec.visible = false;
    const stream = W.put(sg, new THREE.CylinderGeometry(0.05, 0.05, 1, 12), W.paint('#ffffff', 0.4), [0, 0, 0], null, false); stream.visible = false;
    const IDS = ['op', 'rb', 'ch', 'co', 'mb', 'go'], BXs = (i) => -2.0 + i * 0.6, BZ = 0.98;
    const barrels = IDS.map((id, i) => {
      const g = W.group(sg, [BXs(i), 0, BZ]), inner = W.group(g);
      W.cyl(inner, 0.17, 0.16, 0.36, COLORS[id], [0, 0.18, 0], null, 24);
      W.cyl(inner, 0.176, 0.176, 0.03, PAL.cream, [0, 0.08, 0], null, 24); W.cyl(inner, 0.176, 0.176, 0.03, PAL.cream, [0, 0.28, 0], null, 24);
      W.cyl(inner, 0.15, 0.15, 0.02, PAL.dark, [0, 0.365, 0], null, 24);
      W.pickable(W.hitbox(g, 0.5, 0.6, 0.5, [0, 0.3, 0]), 'barrel:' + id);
      return { id, g, inner, home: [BXs(i), BZ] };
    });
    const stand = W.group(sg, [1.38, 0, -0.32]);
    W.put(stand, W.loft(W.ring(1.45, 1.45, 0.72, 10), [...W.lip(0.05, 0.16), [0, 0, Math.PI / 2]]), [W.paint(PAL.slate), W.paint(PAL.cream)]);
    W.cyl(stand, 0.03, 0.03, 1.1, PAL.cream, [-0.55, 0.7, -0.35]); W.cyl(stand, 0.03, 0.03, 1.1, PAL.cream, [0.55, 0.7, -0.35]);
    W.plaque(stand, 'BANDSTAND', 1.15, 0.24, [0, 1.3, -0.35], { bg: PAL.mustard, fg: PAL.dark, k: 0.6 });
    const kick = W.group(stand, [0, 0.36, 0.12]); W.put(kick, new THREE.CylinderGeometry(0.2, 0.2, 0.18, 28), PAL.cream, [0, 0, 0], [Math.PI / 2, 0, 0]); W.put(kick, new THREE.TorusGeometry(0.2, 0.025, 8, 28), PAL.sky, [0, 0, 0.09]);
    const snare = W.group(stand, [0.3, 0.45, 0.22]); W.put(snare, new THREE.CylinderGeometry(0.11, 0.11, 0.08, 24), PAL.chrome); W.put(snare, new THREE.CylinderGeometry(0.105, 0.105, 0.085, 24), '#ffffff');
    W.cyl(stand, 0.01, 0.01, 0.3, PAL.chrome, [0.3, 0.3, 0.22]);
    const hat = W.group(stand, [-0.32, 0.6, 0.2]); W.cyl(hat, 0.12, 0.12, 0.01, PAL.mustard); W.cyl(stand, 0.01, 0.01, 0.45, PAL.chrome, [-0.32, 0.38, 0.2]);
    const drummer = W.peg(stand, PAL.leaf[1], 'cap', 0.95); drummer.position.set(0, 0.16, -0.22);
    const armR = W.group(drummer, [0.17, 0.4, 0.05]), armL = W.group(drummer, [-0.17, 0.4, 0.05]);
    W.cyl(armR, 0.012, 0.012, 0.34, PAL.trunk, [0, 0, 0.17], [Math.PI / 2, 0, 0]); W.cyl(armL, 0.012, 0.012, 0.34, PAL.trunk, [0, 0, 0.17], [Math.PI / 2, 0, 0]);
    W.plaque(yearFlip, 'ABOUT 1954', 0.78, 0.22, [0, 0.14, 0], { bg: PAL.mustard, fg: PAL.dark, k: 0.62 });
    const RIGHT = this.questions[0].answer, BEAT = 60 / 112;

    return (t, A, D) => {
      const a1 = A('q1'), a2 = A('q2'), a3 = A('q3'), draft = D('q1') || [];
      // the pours: chosen barrels go first; right ones the student missed follow, so the tank always ends right
      const pours = [];
      let streamOn = null;
      barrels.forEach((br, i) => {
        br.g.visible = true; br.inner.rotation.set(0, 0, 0); br.inner.position.set(0, 0, 0); br.g.scale.setScalar(1 + 0.08 * W.hover('barrel:' + br.id));
        const chosen = a1 ? a1.value.includes(br.id) : draft.includes(br.id), belongs = RIGHT.includes(br.id);
        if (!a1 || t < a1.t) { br.g.position.set(br.home[0], chosen ? 0.12 + 0.03 * Math.sin(t * 5 + i) : 0, br.home[1]); return; }
        const t0 = a1.t + (chosen ? 0 : 1.6) + IDS.filter((x, j) => j < i && (a1.value.includes(x) === chosen) && (chosen || RIGHT.includes(x))).length * 0.55;
        if (belongs) {
          pours.push({ id: br.id, t0 });
          if (t < t0) { br.g.position.set(br.home[0], chosen ? 0.12 : 0, br.home[1]); return; }
          const u = K.seg(t, t0, t0 + 0.6, K.ease.inOut), q = W.mix([br.home[0], 0.12, br.home[1]], [MX + 0.28, tankY + TH + 0.62, MZ + 0.1], u);
          br.g.position.set(q[0], q[1] + Math.sin(Math.PI * u) * 0.6, q[2]);
          const tip = K.seg(t, t0 + 0.6, t0 + 0.85, K.ease.inOut) * (1 - K.seg(t, t0 + 1.3, t0 + 1.5));
          br.inner.rotation.z = tip * 2.0; br.inner.position.set(-0.05 * tip, 0.18 * tip, 0);
          if (t > t0 + 0.75 && t < t0 + 1.25) streamOn = COLORS[br.id];
          const gone = K.seg(t, t0 + 1.45, t0 + 1.7); br.g.scale.setScalar(Math.max(0.001, 1 - gone)); br.g.visible = gone < 1;
        } else if (chosen) {
          const h = W.hop(t, t0, 0.3, br.home, br.home, 0.22), fall = K.seg(t, t0 + 0.32, t0 + 0.58, K.ease.outBounce);
          br.g.position.set(br.home[0], h[1], br.home[1]); br.inner.rotation.x = fall * Math.PI / 2; br.inner.position.set(0, 0.17 * fall, 0.1 * fall);
        } else br.g.position.set(br.home[0], 0, br.home[1]);
      });
      stream.visible = !!streamOn; if (streamOn) { stream.material = W.paint(streamOn, 0.4); stream.position.set(MX + 0.05, tankY + TH + 0.25, MZ); stream.scale.set(1, 0.55, 1); }
      pours.sort((a, b) => a.t0 - b.t0);
      layers.forEach((m, k) => {
        const p = pours[k]; if (!p) { m.visible = false; return; }
        const f = K.seg(t, p.t0 + 0.8, p.t0 + 1.25); m.visible = f > 0; m.material = W.paint(COLORS[p.id], 0.4);
        m.scale.set(1, Math.max(0.01, f), 1); m.position.y = tankY + 0.05 + k * TH / 3 + (TH / 3 - 0.02) * f / 2;
      });
      const full = pours.length >= 3 ? pours[2].t0 + 1.4 : Infinity;
      mixer.rotation.z = t > full ? W.wobble(t, full, 0.05) : 0;
      // the year question: the fresh record pops out and a card with the real year flips up
      if (a2 && t >= a2.t) {
        outRec.visible = true; const u = K.seg(t, a2.t + 0.2, a2.t + 0.8, K.ease.inOut), q = W.mix([MX + 0.75, 0.32, MZ], [MX + 1.05, 0.03, MZ + 0.78], u);
        outRec.position.set(q[0], q[1] + Math.sin(Math.PI * u) * 0.4, q[2]); outRec.rotation.set(0, (t - a2.t) * 3, (1 - u) * 0.8);
        yearFlip.rotation.x = -Math.PI / 2 * (1 - K.spring(t - a2.t - 0.9, 2.2, 0.5)); yearCard.visible = t > a2.t + 0.9;
      } else { outRec.visible = false; yearCard.visible = false; }
      // the drummer: kick on 1 and 3, snare on the beats the student chose
      let kickS = 0, snareS = 0, armRz = 0, armLz = 0;
      if (a3) for (let j = 0; j < 8; j++) {
        const tb = a3.t + 0.6 + j * BEAT, n = (j % 4) + 1;
        if (n === 1 || n === 3) kickS = Math.max(kickS, W.bump(t, tb, 0.14));
        if (a3.value.includes(n)) { snareS = Math.max(snareS, W.bump(t, tb, 0.12)); armRz = Math.max(armRz, W.bump(t, tb - 0.1, 0.22)); }
        armLz = Math.max(armLz, W.bump(t, tb - 0.08, 0.18) * 0.6);
      }
      kick.scale.set(1 + 0.08 * kickS, 1 - 0.08 * kickS, 1); snare.position.y = 0.45 + 0.03 * snareS;
      armR.rotation.x = -0.6 + 0.9 * armRz + 0.05 * Math.sin(t * 3); armL.rotation.x = -0.6 + 0.6 * armLz;
      drummer.position.y = 0.16 + 0.02 * Math.abs(Math.sin(t * Math.PI / BEAT));
    };
  },

  sound(k, q, a) {
    const BEAT = 60 / 112;
    if (q.id === 'q1') {
      const ids = ['op', 'rb', 'ch', 'co', 'mb', 'go'];
      ids.forEach((id, i) => {
        const chosen = a.value.includes(id), belongs = q.answer.includes(id);
        const t0 = a.t + (chosen ? 0 : 1.6) + ids.filter((x, j) => j < i && (a.value.includes(x) === chosen) && (chosen || q.answer.includes(x))).length * 0.55;
        if (belongs) { k.play('swish', t0, { gain: 0.3 }); k.noise(t0 + 0.75, { dur: 0.45, color: 'pink', filter: 'bandpass', f: [[0, 500], [0.45, 1400]], q: 2, gain: 0.25, a: 0.05 }); k.play('pop', t0 + 1.2, { gain: 0.3, f: 300 }); }
        else if (chosen) { k.play('jump', t0, { gain: 0.3 }); k.play('thud', t0 + 0.5, { gain: 0.4, f: 140 }); }
      });
    }
    if (q.id === 'q2') { k.play('press', a.t + 0.1, { gain: 0.4 }); k.play('pop', a.t + 0.3, { gain: 0.4 }); k.play('tock', a.t + 0.8, { gain: 0.35, f: 380 }); k.play('swish', a.t + 0.9, { gain: 0.3 }); }
    if (q.id === 'q3') {
      for (let j = 0; j < 8; j++) {
        const tb = a.t + 0.6 + j * BEAT, n = (j % 4) + 1;
        k.noise(tb, { dur: 0.04, filter: 'highpass', f: 7000, gain: 0.08 });
        if (n === 1 || n === 3) k.play('thud', tb, { gain: 0.5, f: 120 });
        if (a.value.includes(n)) { k.noise(tb, { dur: 0.16, filter: 'bandpass', f: 1800, q: 0.8, gain: 0.45 }); k.tone(tb, { f: 190, type: 'triangle', dur: 0.08, gain: 0.15 }); }
      }
    }
  },
});
