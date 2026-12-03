// Slide 8 "Four records that changed pop" -- The Listening Booths.
// A record shop with four listening booths out front, one per artist on the slide. Each record flies from the car to
// the booth of the artist who really made it, lands on that booth's turntable and spins while the singer dances and
// the booth lights up. A wrong booth wobbles. The fourth booth (Elvis Presley) is the decoy, so the last one is not free.
BELL.game({
  slide: 8,
  word: 'FOUR RECORDS',
  title: 'The Listening Booths',
  from: 'Four records that changed pop',
  questions: [
    { id: 'q1', kind: 'choose', prompt: 'Who made this record? Tap their booth.', item: { text: '“Rock Around the Clock”' }, options: [{ id: 'haley', label: 'Bill Haley and His Comets' }, { id: 'richard', label: 'Little Richard' }, { id: 'elvis', label: 'Elvis Presley' }, { id: 'berry', label: 'Chuck Berry' }], answer: 'haley', pick: 'booth', explain: '“Rock Around the Clock” was by Bill Haley and His Comets.' },
    { id: 'q2', kind: 'choose', prompt: 'Who made this record? Tap their booth.', item: { text: '“Tutti Frutti” (1955)' }, options: [{ id: 'haley', label: 'Bill Haley and His Comets' }, { id: 'richard', label: 'Little Richard' }, { id: 'elvis', label: 'Elvis Presley' }, { id: 'berry', label: 'Chuck Berry' }], answer: 'richard', pick: 'booth', explain: '“Tutti Frutti”: Little Richard, 1955.' },
    { id: 'q3', kind: 'choose', prompt: 'Who made this record? Tap their booth.', item: { text: '“Johnny B. Goode” (1958)' }, options: [{ id: 'haley', label: 'Bill Haley and His Comets' }, { id: 'richard', label: 'Little Richard' }, { id: 'elvis', label: 'Elvis Presley' }, { id: 'berry', label: 'Chuck Berry' }], answer: 'berry', pick: 'booth', explain: '“Johnny B. Goode”: Chuck Berry, 1958.' },
  ],

  build(sg, W) {
    const { THREE, PAL, K } = W;
    // ---- the record shop at the back
    const shop = W.group(sg, [0, 0, -0.68]);
    W.plinth(shop, 2.75, 1.25, [0, 0, 0], PAL.stone[1]);
    W.box(shop, 2.55, 0.9, 1.05, PAL.cream, [0, 0.52, 0], 0.08);
    W.box(shop, 2.65, 0.09, 1.15, PAL.slate, [0, 1.0, 0], 0.04);
    const awn = K.canvasTex(128, 32, (ctx, w, h) => { for (let i = 0; i < 10; i++) { ctx.fillStyle = i % 2 ? PAL.cream : PAL.rose; ctx.fillRect(i * w / 10, 0, w / 10, h); } });
    W.put(shop, K.roundedBox(2.45, 0.05, 0.34, 0.02, 2), new THREE.MeshStandardMaterial({ map: awn, roughness: 0.8 }), [0, 0.88, 0.66], [0.45, 0, 0]);
    const shopWin = [-0.78, 0.78].map((x) => {
      const m = W.windowPane(shop, 0.68, 0.4, [x, 0.5, 0.53]);
      for (const dx of [-0.17, 0.17]) { W.put(shop, new THREE.CircleGeometry(0.12, 28), PAL.vinyl, [x + dx, 0.5, 0.575], null, false); W.put(shop, new THREE.CircleGeometry(0.045, 20), dx < 0 ? PAL.mustard : PAL.rose, [x + dx, 0.5, 0.58], null, false); }
      return m;
    });
    W.box(shop, 0.36, 0.58, 0.05, PAL.mustard, [0, 0.33, 0.53], 0.03);
    W.put(shop, new THREE.SphereGeometry(0.025, 10, 8), PAL.cream, [0.12, 0.33, 0.565]);
    const roof = W.group(shop, [0, 1.04, 0.2]);
    W.cyl(roof, 0.025, 0.025, 0.24, PAL.slate, [-0.45, 0.12, 0]); W.cyl(roof, 0.025, 0.025, 0.24, PAL.slate, [0.45, 0.12, 0]);
    W.plaque(roof, 'RECORDS', 1.25, 0.34, [0, 0.4, 0], { bg: PAL.dark, fg: PAL.mustard, k: 0.62 });

    // ---- four listening booths out front, one per artist, in the slide's order
    const IDS = ['haley', 'richard', 'elvis', 'berry'], NAMES = ['BILL HALEY', 'LITTLE RICHARD', 'ELVIS', 'CHUCK BERRY'];
    const BX = [-1.8, -0.6, 0.6, 1.8], BZ = 0.78;
    const WALL = [PAL.mint, PAL.sky, PAL.mustard, PAL.rose], COAT = [PAL.slate, PAL.cream, PAL.leaf[1], PAL.brick], HAIR = ['hair', 'bob', 'hair', 'cap'];
    const booths = IDS.map((id, i) => {
      const g = W.group(sg, [BX[i], 0, BZ]), inner = W.group(g);
      W.cyl(inner, 0.44, 0.46, 0.08, PAL.slate, [0, 0.04, 0], null, 32);
      W.box(inner, 0.88, 1.0, 0.08, WALL[i], [0, 0.58, -0.3], 0.06);
      const glow = W.lampPaint('#f6ebd8', PAL.lampGlow); W.decal(inner, 0.66, 0.62, 0.06, glow, [0, 0.52, -0.255]);
      W.plaque(inner, NAMES[i], 0.88, 0.27, [0, 1.22, -0.28], { bg: PAL.dark, fg: '#fff6e6', k: 0.58 });
      const singer = W.peg(inner, COAT[i], HAIR[i], 0.88); singer.position.set(-0.15, 0.08, -0.08);
      W.cyl(inner, 0.012, 0.012, 0.5, PAL.chrome, [-0.15, 0.33, 0.15]); W.cyl(inner, 0.06, 0.07, 0.02, PAL.slate, [-0.15, 0.09, 0.15]);
      W.put(inner, new THREE.CapsuleGeometry(0.04, 0.06, 4, 12), PAL.chrome, [-0.15, 0.6, 0.15], [0.3, 0, 0]);
      W.box(inner, 0.32, 0.3, 0.28, PAL.wood, [0.24, 0.23, 0.12], 0.04);
      W.cyl(inner, 0.13, 0.13, 0.02, PAL.dark, [0.24, 0.39, 0.12], null, 28);
      const arm = W.group(inner, [0.37, 0.4, 0.01]); W.box(arm, 0.025, 0.02, 0.18, PAL.chrome, [0, 0.01, 0.08], 0.008);
      W.pickable(W.hitbox(g, 1.0, 1.45, 0.95, [0, 0.72, -0.05]), 'booth:' + id);
      return { id, g, inner, singer, glow, arm };
    });

    // ---- the three records: each one is parented to the booth it really belongs to
    const Q = this.questions;
    const LABEL = ['#f6ebd8', '#c9bfe6', '#f6ebd8'];   // record labels: plain colours that match no booth
    const recs = Q.map((q, i) => { const b = booths[IDS.indexOf(q.answer)], r = W.record(b.inner, 0.14, LABEL[i]); r.visible = false; return { r, b, k: IDS.indexOf(q.answer) }; });

    return (t, A) => {
      const dusk = W.dusk(t), landed = {};
      Q.forEach((q, i) => {
        const a = A(q.id), { r, k } = recs[i];
        if (!a || t < a.t) { r.visible = false; return; }
        const u = K.seg(t, a.t, a.t + 0.75, K.ease.inOut), from = [W.carLocal[0] - BX[k], W.carLocal[1], W.carLocal[2] - BZ], to = [0.24, 0.415, 0.12];
        const p = W.mix(from, to, u), after = t - a.t - 0.75;
        r.visible = true;
        r.position.set(p[0], p[1] + Math.sin(Math.PI * u) * 1.3 + (after > 0 ? Math.exp(-after * 10) * Math.abs(Math.sin(after * 18)) * 0.05 : 0), p[2]);
        r.rotation.set((1 - u) * 1.3, (t - a.t) * (u < 1 ? 6 : 3.5), 0);
        landed[k] = a.t + 0.75;
      });
      booths.forEach((b, i) => {
        const L = landed[i], on = L != null && t >= L, since = on ? t - L : 0;
        const wrong = Q.map((q) => A(q.id)).filter((a) => a && !a.ok && a.value === b.id);
        b.inner.rotation.z = wrong.reduce((s, a) => s + W.wobble(t, a.t, 0.16), 0);
        b.g.scale.setScalar(1 + 0.05 * W.hover('booth:' + b.id));
        b.glow.emissiveIntensity = 0.1 + (on ? 1.2 + 2.2 * Math.exp(-since * 3) : 0) + 0.5 * W.hover('booth:' + b.id) + 1.6 * dusk;
        b.arm.rotation.y = on ? -0.5 * K.seg(since, 0, 0.3) : 0;
        const party = Math.min(1, dusk * 2);
        const hopping = on ? Math.abs(Math.sin(since * 9)) * 0.13 * Math.exp(-since * 0.8) + 0.03 * Math.abs(Math.sin(t * 4.5 + i)) : 0;
        b.singer.position.y = 0.08 + Math.max(hopping, party * 0.1 * Math.abs(Math.sin(t * 5.4 + i * 1.3)));
        b.singer.rotation.y = on ? 0.25 * Math.sin(t * 3 + i) : 0;
      });
      shopWin.forEach((m) => { m.emissiveIntensity = 0.5 + 2.4 * dusk; });
    };
  },

  sound(k, q, a) {
    k.play('whoosh', a.t, { gain: 0.45, dur: 0.7 });
    if (!a.ok) { k.play('tock', a.t + 0.04, { gain: 0.3, f: 420 }); k.play('buzz', a.t + 0.07, { gain: 0.3, dur: 0.18 }); }
    k.play('tock', a.t + 0.75, { gain: 0.45, f: 460 });
    k.play('click', a.t + 0.82, { gain: 0.35 });
    // a little boogie riff from the booth the record landed in
    const riff = { haley: ['C4', 'E4', 'G4', 'A4', 'G4', 'E4'], richard: ['F4', 'A4', 'C5', 'D5', 'C5', 'A4'], berry: ['G4', 'B4', 'D5', 'E5', 'D5', 'B4'] }[q.answer] || ['C4', 'E4', 'G4'];
    riff.forEach((n, i) => k.tone(a.t + 0.92 + i * 0.13, { f: n, type: 'triangle', dur: 0.12, gain: 0.14, hold: 0.07 }));
  },
});
