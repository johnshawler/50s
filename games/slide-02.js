// Slide 2 "The 1950s: ten years that changed pop" -- Time Machine.
// A record plant with a crate of records and four year posts, each with a little turntable on top. Each question
// drops one record on a year; the record always lands on its real year, and a wrong post wobbles.
BELL.game({
  slide: 2,
  word: 'TIMELINE',
  title: 'Time Machine',
  from: 'The 1950s: ten years that changed pop',
  questions: [
    { id: 'q1', kind: 'choose', prompt: 'Which year did this happen? Tap its post.', item: { text: 'The 45 rpm single arrives', swatch: '#f0b040' }, options: [{ id: '1949', label: '1949' }, { id: '1951', label: '1951' }, { id: '1954', label: '1954' }, { id: '1957', label: '1957' }], answer: '1949', pick: 'year', explain: '1949: the 45 rpm single arrives.' },
    { id: 'q2', kind: 'choose', prompt: 'Which year did this happen? Tap its post.', item: { text: 'Elvis makes his first record', swatch: '#e88aa0' }, options: [{ id: '1949', label: '1949' }, { id: '1951', label: '1951' }, { id: '1954', label: '1954' }, { id: '1957', label: '1957' }], answer: '1954', pick: 'year', explain: '1954: Elvis makes his first record.' },
    { id: 'q3', kind: 'choose', prompt: 'Which year did this happen? Tap its post.', item: { text: 'American Bandstand goes national', swatch: '#8fbf5a' }, options: [{ id: '1949', label: '1949' }, { id: '1951', label: '1951' }, { id: '1954', label: '1954' }, { id: '1957', label: '1957' }], answer: '1957', pick: 'year', explain: '1957: American Bandstand goes national on TV.' },
  ],

  build(sg, W) {
    const { THREE, K, PAL } = W;
    W.plinth(sg, 3.0, 1.5, [0, 0, -0.62]);
    W.box(sg, 2.8, 1.0, 1.3, PAL.cream, [0, 0.62, -0.62], 0.08);
    const glassA = W.lampPaint(PAL.glass, '#ffe2a8');
    for (let i = -1; i <= 1; i++) { W.put(sg, W.prism([[-0.46, 0], [0.46, 0], [0.46, 0.48]], [0.05, 0.07, 0.08], 1.42, 0.05), PAL.slate, [i * 0.93, 1.1, -0.62]); W.decal(sg, 1.0, 0.22, 0.04, glassA, [i * 0.93 + 0.465, 1.35, -0.62], [0, Math.PI / 2, 0]); }
    const front = 0.04;
    W.box(sg, 0.76, 0.74, 0.08, PAL.mustard, [-0.62, 0.49, front], 0.04);
    const slats = K.canvasTex(64, 64, (ctx) => { ctx.fillStyle = '#e9dcc4'; ctx.fillRect(0, 0, 64, 64); ctx.fillStyle = 'rgba(90,70,50,0.35)'; ctx.fillRect(0, 0, 64, 9); ctx.fillStyle = 'rgba(255,255,255,0.5)'; ctx.fillRect(0, 9, 64, 6); }, { repeat: [1, 6] });
    W.decal(sg, 0.62, 0.6, 0.02, new THREE.MeshStandardMaterial({ map: slats, roughness: 0.7 }), [-0.62, 0.45, front + 0.05]);
    const winA = [W.windowPane(sg, 0.42, 0.36, [0.25, 0.72, front]), W.windowPane(sg, 0.42, 0.36, [-1.18, 0.72, front])];
    W.put(sg, new THREE.CircleGeometry(0.34, 40), PAL.vinyl, [0.95, 0.62, front + 0.01], null, false);
    W.put(sg, new THREE.CircleGeometry(0.13, 32), PAL.mustard, [0.95, 0.62, front + 0.015], null, false);
    W.put(sg, new THREE.CircleGeometry(0.05, 20), PAL.cream, [0.95, 0.62, front + 0.02], null, false);
    W.cyl(sg, 0.12, 0.15, 0.9, PAL.slate, [-1.15, 1.5, -1.0]); W.cyl(sg, 0.16, 0.16, 0.07, PAL.cream, [-1.15, 1.95, -1.0]);
    W.chimney([-1.15, 2.02, -1.0], { size: 0.22, rise: 1.1, drift: 0.2 });
    const crate = W.group(sg, [-1.78, 0, 0.42], 0.25);
    W.box(crate, 0.5, 0.3, 0.42, PAL.kraft, [0, 0.15, 0], 0.03); W.box(crate, 0.42, 0.04, 0.34, '#a87d50', [0, 0.29, 0], 0.01);

    const YEARS = ['1949', '1951', '1954', '1957'], POSTX = [-1.5, -0.5, 0.5, 1.5], POSTZ = 0.98;
    const posts = YEARS.map((y, i) => {
      const g = W.group(sg, [POSTX[i], 0, POSTZ]);
      W.cyl(g, 0.16, 0.19, 0.06, PAL.slate, [0, 0.03, 0]); W.cyl(g, 0.045, 0.045, 0.62, PAL.cream, [0, 0.34, 0]);
      W.cyl(g, 0.31, 0.31, 0.07, PAL.slate, [0, 0.68, 0], null, 32); W.cyl(g, 0.29, 0.29, 0.075, PAL.cream, [0, 0.685, 0], null, 32); W.cyl(g, 0.012, 0.012, 0.08, PAL.chrome, [0, 0.74, 0]);
      W.plaque(g, y, 0.62, 0.27, [0, 0.36, 0.08], { k: 0.72 });
      W.pickable(W.hitbox(g, 0.75, 0.95, 0.7, [0, 0.45, 0]), 'year:' + y);
      return g;
    });
    const Q = this.questions, recs = Q.map((q) => W.record(sg, 0.27, q.item.swatch));

    return (t, A) => {
      Q.forEach((q, i) => {
        const a = A(q.id), rec = recs[i], post = POSTX[YEARS.indexOf(q.answer)];
        const inCrate = [-1.78 + (i - 1) * 0.1, 0.42 + 0.12 * W.active(q.id), 0.42];
        if (!a || t < a.t) { rec.position.set(inCrate[0], inCrate[1], inCrate[2]); rec.rotation.set(0, 0.25, Math.PI / 2 + 0.25 * W.active(q.id) * Math.sin(t * 3)); return; }
        const u = K.seg(t, a.t, a.t + 0.65, K.ease.inOut), land = t - a.t - 0.65, q2 = W.mix(inCrate, [post, 0.765, POSTZ], u);
        rec.position.set(q2[0], q2[1] + Math.sin(Math.PI * u) * 1.1 + (land > 0 ? Math.exp(-land * 10) * Math.abs(Math.sin(land * 18)) * 0.06 : 0), q2[2]);
        rec.rotation.set(0, (t - a.t) * (u < 1 ? 3 : 4.5), (1 - u) * Math.PI / 2);
      });
      posts.forEach((pg, i) => {
        const wrong = Q.map((q) => A(q.id)).filter((a) => a && !a.ok && a.value === YEARS[i]);
        pg.rotation.z = wrong.reduce((s, a) => s + W.wobble(t, a.t, 0.22), 0);
        pg.scale.setScalar(1 + 0.06 * W.hover('year:' + YEARS[i]));
      });
      const dusk = W.dusk(t);
      winA.forEach((m) => { m.emissiveIntensity = 0.5 + 2.4 * dusk; }); glassA.emissiveIntensity = 0.4 + 1.4 * dusk;
    };
  },

  sound(k, q, a) {
    k.play('swish', a.t, { gain: 0.4 });
    k.play('tock', a.t + 0.65, { gain: 0.5, f: 520 });
    k.play('tick', a.t + 0.7, { gain: 0.3 });
  },
});
