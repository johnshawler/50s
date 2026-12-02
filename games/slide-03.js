// Slide 3 "Two worlds: grown-up pop and teen rock" -- Two Worlds.
// The family house (traditional pop) and the school gym with a sock hop (rock and roll). Each answer sends a record
// sleeve from the car into the building where it really belongs; the parents nod or the teens jump.
BELL.game({
  slide: 3,
  word: 'TWO WORLDS',
  title: 'Two Worlds',
  from: 'Two worlds: grown-up pop and teen rock',
  questions: [
    { id: 'q1', kind: 'choose', prompt: 'Living room (traditional pop) or sock hop (rock and roll)?', item: { text: 'Smooth voices and big orchestras' }, options: [{ id: 'P', label: 'Living room' }, { id: 'R', label: 'Sock hop' }], answer: 'P', pick: 'side', explain: 'Smooth voices and big orchestras: traditional pop.' },
    { id: 'q2', kind: 'choose', prompt: 'Living room (traditional pop) or sock hop (rock and roll)?', item: { text: 'Made for teenagers' }, options: [{ id: 'P', label: 'Living room' }, { id: 'R', label: 'Sock hop' }], answer: 'R', pick: 'side', explain: 'Rock and roll was made for teenagers.' },
    { id: 'q3', kind: 'choose', prompt: 'Living room (traditional pop) or sock hop (rock and roll)?', item: { text: 'Nat King Cole' }, options: [{ id: 'P', label: 'Living room' }, { id: 'R', label: 'Sock hop' }], answer: 'P', pick: 'side', explain: 'Nat King Cole sang traditional pop.' },
  ],

  build(sg, W) {
    const { THREE, PAL, K } = W;
    const house = W.group(sg, [-1.1, 0, -0.4]);
    W.plinth(house, 1.75, 1.45, [0, 0, 0], PAL.stone[1]);
    W.box(house, 1.5, 0.82, 1.2, PAL.cream, [0, 0.51, 0], 0.08);
    W.put(house, W.gable(1.6, 0.7, 1.8), PAL.slate, [0, 0.9, 0], [0, Math.PI / 2, 0]);
    W.box(house, 0.24, 0.55, 0.24, PAL.cream, [0.45, 1.35, -0.25], 0.04); W.box(house, 0.3, 0.07, 0.3, PAL.slate, [0.45, 1.64, -0.25], 0.03);
    W.chimney([-1.1 + 0.45, 1.7, -0.4 - 0.25], { size: 0.2, rise: 1.2, drift: 0.5 });
    const hw = [W.windowPane(house, 0.36, 0.34, [-0.42, 0.58, 0.61], 0, PAL.slate), W.windowPane(house, 0.36, 0.34, [0.42, 0.58, 0.61], 0, PAL.slate)];
    W.box(house, 0.36, 0.56, 0.06, PAL.mustard, [0, 0.34, 0.62], 0.03);
    W.plaque(sg, 'LIVING ROOM', 1.2, 0.26, [-1.1, 0.2, 0.62], { k: 0.55 });
    const parents = [W.peg(sg, PAL.slate, 'hair'), W.peg(sg, PAL.mustard, 'bob')];
    parents[0].position.set(-1.55, 0, 0.5); parents[1].position.set(-0.68, 0, 0.5);
    const radio = W.group(sg, [-1.1, 0, 1.0]);
    W.box(radio, 0.34, 0.3, 0.18, PAL.wood, [0, 0.2, 0], 0.04); W.decal(radio, 0.2, 0.16, 0.03, '#d8b98a', [-0.04, 0.22, 0.095]); W.put(radio, new THREE.CircleGeometry(0.035, 16), PAL.cream, [0.1, 0.22, 0.096], null, false);
    W.pickable(W.hitbox(sg, 1.9, 1.7, 2.0, [-1.1, 0.85, 0.0]), 'side:P');

    const gym = W.group(sg, [1.1, 0, -0.4]);
    W.plinth(gym, 1.7, 1.5, [0, 0, 0]);
    W.box(gym, 1.5, 0.95, 1.25, PAL.brick, [0, 0.58, 0], 0.06); W.box(gym, 1.62, 0.09, 1.36, PAL.cream, [0, 1.07, 0], 0.03);
    const gymDoor = W.lampPaint(PAL.dark, '#ffd27a'); W.decal(gym, 0.5, 0.62, 0.04, gymDoor, [0, 0.42, 0.632]);
    W.plaque(gym, 'SOCK HOP', 1.0, 0.24, [0, 0.88, 0.66], { bg: PAL.rose, fg: '#fff6e6', k: 0.62 });
    const gw = [W.windowPane(gym, 0.24, 0.26, [-0.52, 0.52, 0.62]), W.windowPane(gym, 0.24, 0.26, [0.52, 0.52, 0.62])];
    const jb = W.group(sg, [2.05, 0, 0.55], -0.4);
    W.box(jb, 0.34, 0.42, 0.22, PAL.wood, [0, 0.21, 0], 0.05); W.put(jb, new THREE.CylinderGeometry(0.17, 0.17, 0.22, 24, 1, false, 0, Math.PI), PAL.wood, [0, 0.42, 0], [Math.PI / 2, 0, Math.PI / 2]);
    W.decal(jb, 0.22, 0.08, 0.02, W.lampPaint(PAL.rose, PAL.rose), [0, 0.3, 0.115]);
    const teens = [W.peg(sg, PAL.rose, 'bob', 0.9), W.peg(sg, PAL.sky, 'cap', 0.9), W.peg(sg, PAL.leaf[2], 'hair', 0.9)];
    teens.forEach((p, i) => p.position.set(0.62 + i * 0.46, 0, 0.55 + (i % 2) * 0.18));
    W.pickable(W.hitbox(sg, 2.0, 1.7, 2.0, [1.1, 0.85, 0.0]), 'side:R');

    const Q = this.questions, DOOR = { P: [-1.1, 0.35, 0.25], R: [1.1, 0.42, 0.25] };
    const flyers = Q.map(() => { const g = W.group(sg); W.box(g, 0.46, 0.46, 0.035, PAL.cream, [0, 0, 0], 0.02); const r = W.record(g, 0.19, PAL.mustard); r.rotation.x = Math.PI / 2; r.position.set(0, 0.06, 0.03); r.scale.setScalar(0.9); g.visible = false; return g; });
    return (t, A) => {
      const sent = Q.map((q) => ({ a: A(q.id), side: q.answer }));
      flyers.forEach((f, i) => {
        const { a, side } = sent[i]; if (!a || t < a.t || t > a.t + 0.85) { f.visible = false; return; }
        const u = K.seg(t, a.t, a.t + 0.8, K.ease.inOut), p = W.mix(W.carLocal, DOOR[side], u);
        f.visible = true; f.position.set(p[0], p[1] + Math.sin(Math.PI * u) * 1.4, p[2]); f.rotation.set(0.2, u * 6, 0); f.scale.setScalar(Math.max(0.01, 1 - K.smooth(0.8, 1, u)));
      });
      const cheer = (side) => sent.filter((s) => s.a && s.side === side).reduce((s, x) => s + W.bump(t, x.a.t + 0.75, 0.3) + W.bump(t, x.a.t + 1.08, 0.3), 0);
      teens.forEach((p, i) => { p.position.y = Math.abs(Math.sin(t * 5.2 + i * 1.3)) * 0.07 + cheer('R') * 0.22; p.rotation.y = Math.sin(t * 2.6 + i) * 0.5; });
      parents.forEach((p, i) => { p.position.y = cheer('P') * 0.12; p.rotation.z = Math.sin(t * 1.4 + i * 2) * 0.05; p.rotation.y = 0.3 * (i ? -1 : 1); });
      house.scale.setScalar(1 + 0.03 * W.hover('side:P')); gym.scale.setScalar(1 + 0.03 * W.hover('side:R'));
      const wrong = sent.filter((s) => s.a && !s.a.ok);
      house.rotation.z = wrong.filter((s) => s.a.value === 'P').reduce((s, x) => s + W.wobble(t, x.a.t, 0.04), 0);
      gym.rotation.z = wrong.filter((s) => s.a.value === 'R').reduce((s, x) => s + W.wobble(t, x.a.t, 0.04), 0);
      const dusk = W.dusk(t);
      hw.forEach((m) => { m.emissiveIntensity = 1.2 + 2 * dusk; }); gw.forEach((m) => { m.emissiveIntensity = 0.8 + 2 * dusk; }); gymDoor.emissiveIntensity = 0.6 + 1.2 * dusk;
    };
  },

  sound(k, q, a) {
    k.play('whoosh', a.t, { gain: 0.5, dur: 0.75 });
    if (q.answer === 'P') { k.play('thud', a.t + 0.78, { gain: 0.35, f: 150 }); k.play('tock', a.t + 1.0, { gain: 0.3, f: 440 }); }
    else { k.play('thud', a.t + 0.78, { gain: 0.3, f: 170 }); k.play('sparkle', a.t + 0.8, { gain: 0.6, n: 5 }); }
  },
});
