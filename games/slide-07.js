// Slide 7 "Three more sounds on the jukebox" -- Load the Jukebox.
// A diner with teenagers at its tables and a big jukebox with three coloured rows. Each record flies from the car
// into the jukebox and lights the row it really belongs in; a wrong pick makes the jukebox shudder.
BELL.game({
  slide: 7,
  word: 'JUKEBOX',
  title: 'Load the Jukebox',
  from: 'Three more sounds on the jukebox',
  questions: [
    { id: 'q1', kind: 'choose', prompt: 'Which row of the jukebox does this record go in?', item: { text: 'The Platters' }, options: [{ id: 'doo', label: 'Doo-wop', color: '#e88aa0' }, { id: 'rock', label: 'Rockabilly', color: '#5fb8c9' }, { id: 'teen', label: 'Teen idols', color: '#f0b040' }], answer: 'doo', pick: 'row', explain: 'The Platters were a doo-wop vocal group.' },
    { id: 'q2', kind: 'choose', prompt: 'Which row of the jukebox does this record go in?', item: { text: 'Country plus rock, from Memphis, Tennessee' }, options: [{ id: 'doo', label: 'Doo-wop', color: '#e88aa0' }, { id: 'rock', label: 'Rockabilly', color: '#5fb8c9' }, { id: 'teen', label: 'Teen idols', color: '#f0b040' }], answer: 'rock', pick: 'row', explain: 'Rockabilly: country plus rock, from Memphis.' },
    { id: 'q3', kind: 'choose', prompt: 'Which row of the jukebox does this record go in?', item: { text: 'Paul Anka' }, options: [{ id: 'doo', label: 'Doo-wop', color: '#e88aa0' }, { id: 'rock', label: 'Rockabilly', color: '#5fb8c9' }, { id: 'teen', label: 'Teen idols', color: '#f0b040' }], answer: 'teen', pick: 'row', explain: 'Paul Anka was a teen idol.' },
  ],

  build(sg, W) {
    const { THREE, PAL, K } = W;
    const diner = W.group(sg, [-0.55, 0, -0.62]);
    W.plinth(diner, 2.6, 1.3, [0, 0, 0], PAL.stone[1]);
    W.box(diner, 2.4, 0.78, 1.1, PAL.cream, [0, 0.5, 0], 0.16); W.box(diner, 2.42, 0.07, 1.12, PAL.chrome, [0, 0.36, 0], 0.03); W.box(diner, 2.46, 0.16, 1.16, PAL.mint, [0, 0.92, 0], 0.07);
    const dw = [-0.85, -0.3, 0.3].map((x) => W.windowPane(diner, 0.42, 0.3, [x, 0.6, 0.56], 0, PAL.chrome));
    W.box(diner, 0.34, 0.56, 0.05, PAL.rose, [0.8, 0.36, 0.56], 0.03);
    const dsign = W.group(diner, [0, 1.0, 0.05]); W.cyl(dsign, 0.025, 0.025, 0.3, PAL.slate, [-0.5, 0.15, 0]); W.cyl(dsign, 0.025, 0.025, 0.3, PAL.slate, [0.5, 0.15, 0]);
    W.plaque(dsign, 'DINER', 1.3, 0.38, [0, 0.45, 0], { bg: PAL.rose, fg: '#fff6e6', k: 0.66 });
    [[-1.55, 0.55], [-0.65, 0.62]].forEach(([x, z]) => { const g = W.group(sg, [x, 0, z]); W.cyl(g, 0.03, 0.05, 0.32, PAL.chrome, [0, 0.16, 0]); W.cyl(g, 0.22, 0.22, 0.04, PAL.mint, [0, 0.34, 0], null, 28); });
    const kids = [[-1.92, 0.55, PAL.sky, 'cap'], [-1.18, 0.6, PAL.mustard, 'bob'], [-1.02, 0.85, PAL.leaf[1], 'hair'], [-0.28, 0.6, PAL.rose, 'bob']].map(([x, z, c, h]) => { const p = W.peg(sg, c, h, 0.88); p.position.set(x, 0, z); p.rotation.y = x < -1 ? 0.8 : -0.8; return p; });
    const JX = 1.32, JZ = 0.25;
    const jb = W.group(sg, [JX, 0, JZ], -0.25);
    W.plinth(jb, 1.0, 0.7, [0, 0, 0], PAL.stone[1]);
    W.box(jb, 0.86, 1.0, 0.52, PAL.wood, [0, 0.6, 0], 0.06);
    W.put(jb, new THREE.CylinderGeometry(0.43, 0.43, 0.52, 32, 1, false, 0, Math.PI), PAL.wood, [0, 1.1, 0], [Math.PI / 2, 0, Math.PI / 2]);
    W.put(jb, new THREE.TorusGeometry(0.36, 0.035, 10, 32, Math.PI), W.lampPaint(PAL.mustard, PAL.mustard), [0, 1.1, 0.265]).material.emissiveIntensity = 0.8;
    W.put(jb, new THREE.CircleGeometry(0.3, 32, 0, Math.PI), PAL.glass, [0, 1.1, 0.262], null, false);
    const top = W.record(jb, 0.18, PAL.mustard); top.rotation.x = Math.PI / 2; top.position.set(0, 1.18, 0.27);
    const Q = this.questions, ROWS = Q[0].options;
    const rows = ROWS.map((r, k) => {
      const y = 0.92 - k * 0.2, m = W.lampPaint(r.color, r.color);
      W.decal(jb, 0.66, 0.15, 0.04, m, [0, y, 0.262]);
      W.pickable(W.hitbox(jb, 0.75, 0.19, 0.3, [0, y, 0.2]), 'row:' + r.id);
      return { id: r.id, m };
    });
    W.decal(jb, 0.66, 0.24, 0.04, '#3a1d10', [0, 0.32, 0.262]);
    const flyers = Q.map(() => { const r = W.record(sg, 0.16, PAL.mustard); r.visible = false; return r; });

    return (t, A) => {
      const loaded = Q.map((q) => ({ a: A(q.id), row: q.answer }));
      flyers.forEach((f, i) => {
        const { a } = loaded[i]; if (!a || t < a.t || t > a.t + 0.8) { f.visible = false; return; }
        const u = K.seg(t, a.t, a.t + 0.75, K.ease.inOut), p = W.mix(W.carLocal, [JX, 1.15, JZ + 0.2], u);
        f.visible = true; f.position.set(p[0], p[1] + Math.sin(Math.PI * u) * 1.2, p[2]); f.rotation.set(Math.PI / 2 * u, u * 8, 0); f.scale.setScalar(Math.max(0.01, 1 - K.smooth(0.85, 1, u)));
      });
      const dusk = W.dusk(t);
      rows.forEach((r) => {
        const hits = loaded.filter((L) => L.a && L.row === r.id && t >= L.a.t + 0.75);
        const flash = hits.reduce((s, L) => Math.max(s, Math.exp(-(t - L.a.t - 0.75) * 3)), 0);
        r.m.emissiveIntensity = 0.15 + 0.9 * Math.min(hits.length, 1) + 2.2 * flash + 0.6 * W.hover('row:' + r.id) + 1.2 * dusk;
      });
      jb.rotation.z = loaded.filter((L) => L.a && !L.a.ok).reduce((s, L) => s + W.wobble(t, L.a.t + 0.75, 0.05), 0);
      top.rotation.y = t * 2.5;
      const party = Math.min(1, dusk * 2);
      kids.forEach((p, i) => { p.position.y = party * Math.abs(Math.sin(t * 5.4 + i * 1.1)) * 0.16; });
      dw.forEach((m) => { m.emissiveIntensity = 0.8 + 2.4 * dusk; });
    };
  },

  sound(k, q, a) {
    k.play('whoosh', a.t, { gain: 0.45, dur: 0.7 });
    k.play('tock', a.t + 0.75, { gain: 0.45, f: 300 });
    k.play('click', a.t + 0.8, { gain: 0.35 });
    k.play('blip', a.t + 0.85, { gain: 0.3, f: { doo: 'E6', rock: 'G6', teen: 'C7' }[q.answer], type: 'sine' });
  },
});
