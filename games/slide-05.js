// Slide 5 "New technology put music in teen hands" -- Teen Tech.
// A radio and TV shop with three gadgets on plinths, and a street of twenty little homes. Clues are matched to
// gadgets (the right one hops and spins), then the student puts TV antennas on the homes for 1955 and goes on the air.
BELL.game({
  slide: 5,
  word: 'TEEN TECH',
  title: 'Teen Tech',
  from: 'New technology put music in teen hands',
  questions: [
    { id: 'q1', kind: 'choose', prompt: 'Which gadget matches this clue? Tap it.', item: { text: 'Seven inches, one song on each side, under a dollar' }, options: [{ id: 'g78', label: '78 rpm record' }, { id: 'g45', label: '45 rpm record' }, { id: 'grad', label: 'Transistor radio' }], answer: 'g45', pick: 'gadget', explain: 'The 45 (1949): seven inches, one song a side, under a dollar.' },
    { id: 'q2', kind: 'choose', prompt: 'Which gadget matches this clue? Tap it.', item: { text: 'Small enough to fit in your pocket' }, options: [{ id: 'g78', label: '78 rpm record' }, { id: 'g45', label: '45 rpm record' }, { id: 'grad', label: 'Transistor radio' }], answer: 'grad', pick: 'gadget', explain: 'The transistor radio fit in a pocket, so teens could listen anywhere.' },
    { id: 'q3', kind: 'count', prompt: 'About how many of these 20 homes had a TV in 1955? Tap houses to add antennas.', total: 20, answer: 13, range: [11, 15], pick: 'house', unit: 'homes', go: '📺 Go on the air', ref: '1950: about 9% (2 of 20 homes) · 1959: about 86% (17 of 20 homes)', explain: 'About 65% of homes had a TV in 1955: 13 of 20.' },
  ],

  build(sg, W) {
    const { THREE, PAL, K } = W;
    const shop = W.group(sg, [-1.0, 0, -0.62]);
    W.plinth(shop, 1.65, 1.2, [0, 0, 0]);
    W.box(shop, 1.5, 0.85, 1.0, PAL.cream, [0, 0.5, 0], 0.07); W.box(shop, 1.6, 0.08, 1.1, PAL.slate, [0, 0.96, 0], 0.03);
    const awn = K.canvasTex(128, 32, (ctx, w, h) => { for (let i = 0; i < 8; i++) { ctx.fillStyle = i % 2 ? PAL.cream : PAL.mustard; ctx.fillRect(i * w / 8, 0, w / 8, h); } });
    W.put(shop, K.roundedBox(1.55, 0.05, 0.38, 0.02, 2), new THREE.MeshStandardMaterial({ map: awn, roughness: 0.8 }), [0, 0.78, 0.66], [0.45, 0, 0]);
    const shopWin = W.lampPaint(PAL.glass, '#ffe2a8'); W.decal(shop, 0.85, 0.4, 0.04, shopWin, [-0.2, 0.42, 0.505]); W.box(shop, 0.28, 0.55, 0.05, PAL.mustard, [0.5, 0.31, 0.51], 0.02);
    W.plaque(shop, 'RADIO & TV', 1.05, 0.26, [-0.15, 1.15, 0.2], { bg: PAL.slate, fg: '#fff6e6', k: 0.6 });
    const tv = W.group(shop, [0.5, 1.0, -0.2]); W.box(tv, 0.46, 0.36, 0.3, PAL.wood, [0, 0.2, 0], 0.05); const tvScreen = W.lampPaint('#2a3b4f', PAL.tv); W.decal(tv, 0.3, 0.24, 0.05, tvScreen, [-0.04, 0.2, 0.152]);
    W.cyl(tv, 0.008, 0.008, 0.3, PAL.chrome, [-0.07, 0.48, 0], [0, 0, 0.5]); W.cyl(tv, 0.008, 0.008, 0.3, PAL.chrome, [0.07, 0.48, 0], [0, 0, -0.5]);

    const IDS = ['g78', 'g45', 'grad'], GX = [-1.85, -1.1, -0.35], GZ = 0.75;
    const gadgets = IDS.map((id, i) => {
      const g = W.group(sg, [GX[i], 0, GZ]);
      W.cyl(g, 0.22, 0.25, 0.22, PAL.slate, [0, 0.11, 0]); W.cyl(g, 0.23, 0.23, 0.04, PAL.cream, [0, 0.23, 0]);
      const item = W.group(g, [0, 0.25, 0]);
      if (id === 'g78') { const r = W.record(item, 0.27, '#8a2c2c', false); r.rotation.x = Math.PI / 2; r.position.y = 0.29; W.box(item, 0.12, 0.04, 0.1, PAL.slate, [0, 0.02, 0], 0.01); }
      if (id === 'g45') { const r = W.record(item, 0.18, PAL.mustard); r.rotation.x = Math.PI / 2; r.position.y = 0.2; W.box(item, 0.1, 0.04, 0.08, PAL.slate, [0, 0.02, 0], 0.01); }
      if (id === 'grad') { W.box(item, 0.24, 0.32, 0.09, PAL.sky, [0, 0.17, 0], 0.04); W.put(item, new THREE.CircleGeometry(0.075, 24), PAL.cream, [0, 0.12, 0.047], null, false); W.decal(item, 0.16, 0.05, 0.015, '#ffe9a8', [0, 0.26, 0.047]); }
      W.pickable(W.hitbox(g, 0.62, 0.95, 0.62, [0, 0.45, 0]), 'gadget:' + id);
      return { id, g, item };
    });
    const HOUSE = (i) => [0.3 + (i % 5) * 0.4, -0.85 + Math.floor(i / 5) * 0.6];
    const homes = Array.from({ length: 20 }, (_, i) => {
      const [x, z] = HOUSE(i), g = W.group(sg, [x, 0, z]);
      W.box(g, 0.32, 0.22, 0.28, PAL.cream, [0, 0.13, 0], 0.03);
      W.put(g, W.gable(0.34, 0.17, 0.38, 0.04), [PAL.slate, PAL.brick, PAL.leaf[1], PAL.rose, PAL.sky][i % 5], [0, 0.235, 0], [0, Math.PI / 2, 0]);
      const win = W.lampPaint('#33405e', PAL.tv); W.decal(g, 0.1, 0.08, 0.015, win, [-0.06, 0.14, 0.142]); W.box(g, 0.06, 0.12, 0.02, PAL.wood, [0.08, 0.08, 0.142], 0.008);
      const ant = W.group(g, [0.07, 0.34, -0.04]); W.cyl(ant, 0.008, 0.008, 0.2, PAL.dark, [0, 0.1, 0]); W.box(ant, 0.16, 0.012, 0.012, PAL.dark, [0, 0.17, 0], 0.004); W.box(ant, 0.11, 0.012, 0.012, PAL.dark, [0, 0.12, 0], 0.004);
      W.pickable(W.hitbox(g, 0.4, 0.5, 0.5, [0, 0.22, 0]), 'house:' + i);
      return { g, win, ant };
    });
    const Q = this.questions;

    return (t, A, D) => {
      gadgets.forEach((gd) => {
        gd.g.scale.setScalar(1 + 0.06 * W.hover('gadget:' + gd.id));
        const mine = Q.slice(0, 2).map((q) => ({ q, a: A(q.id) })).filter((x) => x.a);
        gd.g.rotation.z = mine.filter((x) => !x.a.ok && x.a.value === gd.id).reduce((s, x) => s + W.wobble(t, x.a.t, 0.2), 0);
        const st = mine.filter((x) => x.q.answer === gd.id)[0];
        if (!st || t < st.a.t) { gd.item.position.y = 0.25; gd.item.rotation.y = 0; return; }
        gd.item.position.y = 0.25 + W.bump(t, st.a.t, 0.45) * 0.35; gd.item.rotation.y = K.seg(t, st.a.t, st.a.t + 0.6, K.ease.out) * Math.PI * 2 + Math.max(0, t - st.a.t - 0.6) * 0.8;
      });
      const a3 = A('q3'), on = a3 ? a3.value : (D('q3') || []);
      homes.forEach((h, i) => {
        const isOn = on.includes(i);
        h.ant.scale.set(1, isOn ? 1 : 0.001, 1);
        h.g.scale.setScalar(1 + 0.1 * W.hover('house:' + i));
        h.win.emissiveIntensity = a3 && isOn ? 2.6 * W.blink(t, a3.t + 0.04 * i) : 0;
      });
      tvScreen.emissiveIntensity = 1.4 + 0.3 * Math.sin(t * 7);
      shopWin.emissiveIntensity = 0.5 + 2 * W.dusk(t);
    };
  },

  sound(k, q, a) {
    if (q.kind === 'choose') { k.play('jump', a.t, { gain: 0.5 }); k.play('tock', a.t + 0.45, { gain: 0.35, f: 600 }); }
    else { k.play('crtOn', a.t, { gain: 0.6 }); for (let i = 0; i < Math.min(a.value.length, 8); i++) k.play('blip', a.t + 0.1 + i * 0.06, { gain: 0.2, f: 'C6', type: 'sine' }); }
  },
});
