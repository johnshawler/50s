// Slide 10 "1950s ideas we still use today" -- Then and Now.
// Four 1950s things stand on little plinths out front (THEN): a 45 single, a guitar-bass-and-drums trio, a songwriter
// at a desk, and a TV set. Behind them is a modern NOW building with four dark screens. Each answer sends a stream of
// sparks from the right 1950s thing to its screen, which lights up with today's version. A wrong pick wobbles.
// The songwriter is never the answer, so the last question is not free.
BELL.game({
  slide: 10,
  word: 'THEN AND NOW',
  title: 'Then and Now',
  from: '1950s ideas we still use today',
  questions: [
    { id: 'q1', kind: 'choose', prompt: 'NOW: which 1950s idea (THEN) led to this? Tap it.', item: { text: 'Music videos and viral clips' }, options: [{ id: 'single', label: 'The 45 rpm single' }, { id: 'band', label: 'Guitar, bass, and drums' }, { id: 'writer', label: 'Singers who write their own songs' }, { id: 'tv', label: 'Stars on television' }], answer: 'tv', pick: 'then', explain: 'Stars on television led to today’s music videos and viral clips.' },
    { id: 'q2', kind: 'choose', prompt: 'NOW: which 1950s idea (THEN) led to this? Tap it.', item: { text: 'The line-up of most bands today' }, options: [{ id: 'single', label: 'The 45 rpm single' }, { id: 'band', label: 'Guitar, bass, and drums' }, { id: 'writer', label: 'Singers who write their own songs' }, { id: 'tv', label: 'Stars on television' }], answer: 'band', pick: 'then', explain: 'Guitar, bass, and drums became the line-up of most bands today.' },
    { id: 'q3', kind: 'choose', prompt: 'NOW: which 1950s idea (THEN) led to this? Tap it.', item: { text: 'Hit singles and streaming charts' }, options: [{ id: 'single', label: 'The 45 rpm single' }, { id: 'band', label: 'Guitar, bass, and drums' }, { id: 'writer', label: 'Singers who write their own songs' }, { id: 'tv', label: 'Stars on television' }], answer: 'single', pick: 'then', explain: 'The 45 rpm single led to today’s hit singles and streaming charts.' },
  ],

  build(sg, W) {
    const { THREE, PAL, K } = W;
    const IDS = ['single', 'band', 'writer', 'tv'], TX = [-1.8, -0.6, 0.6, 1.8], TZ = 0.85;

    // ---- the NOW building at the back: sleek, glassy, with four screens that light up one by one
    const now = W.group(sg, [0, 0, -0.66]);
    W.plinth(now, 2.75, 1.3, [0, 0, 0], PAL.stone[2]);
    W.box(now, 2.5, 1.15, 1.05, '#2f3442', [0, 0.66, 0], 0.1);
    W.box(now, 2.58, 0.07, 1.13, PAL.chrome, [0, 1.25, 0], 0.03);
    const stripes = W.lampPaint('#3c4456', '#9fe3ff'); W.decal(now, 2.2, 0.06, 0.02, stripes, [0, 1.12, 0.53]);
    const SW = 0.5, SH = 0.4, SX = [-0.87, -0.29, 0.29, 0.87], SY = 0.68;
    const icon = (draw) => K.canvasTex(256, 200, (ctx, w, h) => { ctx.fillStyle = '#10151f'; ctx.fillRect(0, 0, w, h); ctx.strokeStyle = ctx.fillStyle = '#ffffff'; ctx.lineWidth = 10; ctx.lineCap = ctx.lineJoin = 'round'; draw(ctx, w, h); });
    const ICONS = {
      single: icon((c, w, h) => { [150, 118, 92, 70].forEach((bw, i) => { c.globalAlpha = 1 - i * 0.18; c.fillRect(70, 30 + i * 38, bw, 24); }); c.globalAlpha = 1; c.beginPath(); c.moveTo(26, 34); c.lineTo(52, 48); c.lineTo(26, 62); c.fill(); }),
      band: icon((c, w, h) => { [70, 128, 186].forEach((x, i) => { c.beginPath(); c.arc(x, 62, 18, 0, 7); c.fill(); c.beginPath(); c.moveTo(x - 24, 160); c.quadraticCurveTo(x, 70, x + 24, 160); c.fill(); }); c.beginPath(); c.arc(128, 150, 26, 0, 7); c.stroke(); }),
      writer: icon((c, w, h) => { c.strokeRect(46, 34, 110, 132); for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(66, 66 + i * 24); c.lineTo(136, 66 + i * 24); c.stroke(); } c.beginPath(); c.arc(196, 132, 16, 0, 7); c.fill(); c.beginPath(); c.moveTo(210, 132); c.lineTo(210, 52); c.lineTo(232, 64); c.stroke(); }),
      tv: icon((c, w, h) => { c.beginPath(); c.roundRect(88, 18, 80, 164, 16); c.stroke(); c.beginPath(); c.moveTo(114, 74); c.lineTo(148, 100); c.lineTo(114, 126); c.fill(); c.fillRect(118, 160, 20, 6); }),
    };
    const screens = IDS.map((id, i) => {
      W.box(now, SW + 0.08, SH + 0.08, 0.05, PAL.chrome, [SX[i], SY, 0.53], 0.03);
      const m = new THREE.MeshStandardMaterial({ color: '#10151f', roughness: 0.4, emissive: '#ffffff', emissiveMap: ICONS[id], emissiveIntensity: 0 });
      W.decal(now, SW, SH, 0.03, m, [SX[i], SY, 0.56]);
      return m;
    });
    const sign = W.group(now, [0, 1.29, 0.1]);
    W.cyl(sign, 0.025, 0.025, 0.2, PAL.chrome, [-0.35, 0.1, 0]); W.cyl(sign, 0.025, 0.025, 0.2, PAL.chrome, [0.35, 0.1, 0]);
    W.plaque(sign, 'NOW', 0.95, 0.34, [0, 0.36, 0], { bg: PAL.dark, fg: '#fff6e6', k: 0.62 });

    // ---- the THEN row out front: four 1950s things on round plinths
    const post = W.group(sg, [0, 0, 0.3]); W.cyl(post, 0.025, 0.03, 0.42, PAL.slate, [0, 0.21, 0]);
    W.plaque(post, 'THEN', 0.62, 0.26, [0, 0.52, 0], { bg: PAL.mustard, fg: PAL.dark, k: 0.62 });
    const things = IDS.map((id, i) => {
      const g = W.group(sg, [TX[i], 0, TZ]), inner = W.group(g);
      W.cyl(inner, 0.36, 0.38, 0.12, PAL.cream, [0, 0.06, 0], null, 32); W.cyl(inner, 0.38, 0.38, 0.03, PAL.slate, [0, 0.015, 0], null, 32);
      if (id === 'single') {
        W.box(inner, 0.05, 0.3, 0.05, PAL.slate, [0, 0.27, -0.05], 0.015, [-0.25, 0, 0]);
        const r = W.record(inner, 0.26, PAL.mustard); r.rotation.x = Math.PI / 2 - 0.25; r.position.set(0, 0.42, 0.03);
      } else if (id === 'band') {
        W.put(inner, new THREE.CylinderGeometry(0.13, 0.13, 0.12, 24), PAL.cream, [0, 0.26, 0.05], [Math.PI / 2, 0, 0]); W.put(inner, new THREE.TorusGeometry(0.13, 0.018, 8, 24), PAL.rose, [0, 0.26, 0.11]);
        const gt = W.group(inner, [-0.21, 0.24, 0.08]); gt.rotation.z = 0.35;
        W.put(gt, new THREE.SphereGeometry(1, 16, 12), '#e2b36a', [0, 0, 0]).scale.set(0.1, 0.1, 0.035); W.put(gt, new THREE.SphereGeometry(1, 16, 12), '#e2b36a', [0, 0.11, 0]).scale.set(0.075, 0.075, 0.035);
        W.put(gt, new THREE.CircleGeometry(0.025, 16), PAL.dark, [0, 0.06, 0.037], null, false); W.box(gt, 0.03, 0.28, 0.025, PAL.dark, [0, 0.3, 0], 0.008); W.box(gt, 0.05, 0.07, 0.025, PAL.dark, [0, 0.46, 0], 0.01);
        const bs = W.group(inner, [0.22, 0.12, -0.04]); bs.rotation.z = -0.2;
        W.put(bs, new THREE.SphereGeometry(1, 16, 12), PAL.wood, [0, 0.2, 0]).scale.set(0.12, 0.16, 0.06); W.box(bs, 0.03, 0.36, 0.02, PAL.dark, [0, 0.48, 0], 0.008);
      } else if (id === 'writer') {
        W.box(inner, 0.42, 0.04, 0.26, PAL.kraft, [0, 0.33, 0.06], 0.015);
        for (const x of [-0.17, 0.17]) W.box(inner, 0.04, 0.2, 0.04, PAL.kraft, [x, 0.22, 0.06], 0.01);
        W.box(inner, 0.2, 0.012, 0.14, '#fff9ee', [-0.04, 0.357, 0.08], 0.004, [0, 0.2, 0]);
        W.cyl(inner, 0.012, 0.012, 0.16, PAL.mustard, [0.12, 0.365, 0.08], [Math.PI / 2, 0.6, 0]);
        const p = W.peg(inner, PAL.leaf[1], 'hair', 0.72); p.position.set(0, 0.12, -0.18);
      } else {
        W.box(inner, 0.46, 0.38, 0.3, PAL.wood, [0, 0.33, 0], 0.05);
        const scr = W.lampPaint('#2a3b4f', PAL.tv); scr.emissiveIntensity = 0.7; W.decal(inner, 0.28, 0.24, 0.05, scr, [-0.05, 0.34, 0.152]);
        W.cyl(inner, 0.025, 0.025, 0.02, PAL.cream, [0.16, 0.38, 0.155], [Math.PI / 2, 0, 0]); W.cyl(inner, 0.025, 0.025, 0.02, PAL.cream, [0.16, 0.3, 0.155], [Math.PI / 2, 0, 0]);
        W.cyl(inner, 0.008, 0.008, 0.32, PAL.chrome, [-0.07, 0.64, 0], [0, 0, 0.5]); W.cyl(inner, 0.008, 0.008, 0.32, PAL.chrome, [0.07, 0.64, 0], [0, 0, -0.5]);
        const star = W.peg(inner, PAL.rose, 'bob', 0.3); star.position.set(-0.05, 0.25, 0.15);
      }
      W.pickable(W.hitbox(g, 0.85, 0.95, 0.85, [0, 0.45, 0]), 'then:' + id);
      return { id, g, inner };
    });

    // ---- the sparks that carry an idea from THEN to NOW
    const sparkMat = W.lampPaint('#fff4dd', '#ffd27a'); sparkMat.emissiveIntensity = 3;
    const sparks = [0, 1, 2].map(() => [0, 1, 2, 3, 4, 5].map(() => { const m = W.put(sg, new THREE.SphereGeometry(0.06, 12, 8), sparkMat, [0, 0, 0], null, false); m.visible = false; return m; }));
    const Q = this.questions;

    return (t, A) => {
      const dusk = W.dusk(t), lit = {};
      Q.forEach((q, i) => {
        const a = A(q.id), k = IDS.indexOf(q.answer);
        const from = [TX[k], 0.55, TZ], to = [SX[k], SY, -0.66 + 0.6];
        sparks[i].forEach((m, j) => {
          const u = a ? (t - a.t - 0.15 - j * 0.06) / 0.65 : -1;
          m.visible = u > 0 && u < 1;
          if (m.visible) { const p = W.mix(from, to, K.ease.inOut(u)); m.position.set(p[0], p[1] + Math.sin(Math.PI * u) * 0.9, p[2]); m.scale.setScalar(1 - 0.5 * j / 6); }
        });
        if (a) lit[k] = a.t + 0.85;
      });
      screens.forEach((m, i) => {
        const L = lit[i], on = L != null && t >= L;
        m.emissiveIntensity = on ? 1.3 + 2.5 * Math.exp(-(t - L) * 3) * W.blink(t, L) : 0.04 * dusk;
      });
      things.forEach((th, i) => {
        const wrong = Q.map((q) => A(q.id)).filter((a) => a && !a.ok && a.value === th.id);
        th.inner.rotation.z = wrong.reduce((s, a) => s + W.wobble(t, a.t, 0.18), 0);
        const right = Q.map((q) => A(q.id) && q.answer === th.id ? A(q.id) : null).filter(Boolean);
        th.inner.position.y = right.reduce((s, a) => s + 0.18 * W.bump(t, a.t, 0.32), 0);
        th.g.scale.setScalar(1 + 0.06 * W.hover('then:' + th.id));
      });
      stripes.emissiveIntensity = 0.4 + 2.0 * dusk;
    };
  },

  sound(k, q, a) {
    k.play('select', a.t, { gain: 0.4 });
    if (!a.ok) { k.play('tock', a.t + 0.03, { gain: 0.3, f: 420 }); k.play('buzz', a.t + 0.06, { gain: 0.3, dur: 0.18 }); }
    k.play('riser', a.t + 0.15, { gain: 0.4, dur: 0.7 });
    k.play('boot', a.t + 0.45, { gain: 0.5 });
    k.play('sparkle', a.t + 0.9, { gain: 0.6 });
  },
});
