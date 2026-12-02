// Slide 4 "Before rock: crooners ruled the charts" -- The Crooner's Studio.
// A recording studio with an empty neon sign on the roof, six musicians waiting outside, and a door. The key word
// lights the sign letter by letter; the session's right musicians hop inside; the songwriters' sheets fly in.
BELL.game({
  slide: 4,
  word: 'CROONERS',
  title: 'The Crooner’s Studio',
  from: 'Before rock: crooners ruled the charts',
  questions: [
    { id: 'q1', kind: 'type', prompt: 'Key word: a singer with a soft, close-to-the-mic style is called a…', answer: 'crooner', placeholder: 'Type the word', explain: 'A crooner sings soft and close to the mic, like Nat King Cole.' },
    { id: 'q2', kind: 'pick', count: 3, prompt: 'Book the session: pick the 3 who belong in a crooner’s recording.', options: [
      { id: 'eg', label: '🎸 Cranked-up electric guitar' }, { id: 'st', label: '🎻 String section' }, { id: 'dr', label: '🥁 Pounding drums' },
      { id: 'bs', label: '🎤 Backup singers' }, { id: 'gb', label: '🔊 Loud teen garage band' }, { id: 'hn', label: '🎺 Horn section' }],
      answer: ['st', 'bs', 'hn'], pick: 'band', explain: 'Crooners sang with big studio orchestras: strings, horns and backup singers.' },
    { id: 'q3', kind: 'choose', prompt: 'Who wrote most of the hit songs before rock and roll?', options: [{ id: 'singers', label: 'The singers themselves' }, { id: 'ny', label: 'Professional songwriting teams in New York' }, { id: 'teens', label: 'Teenagers on street corners' }], answer: 'ny', explain: 'Songs were written by professional songwriting teams in New York.' },
  ],

  build(sg, W) {
    const { THREE, PAL, K } = W;
    W.plinth(sg, 2.9, 1.45, [0, 0, -0.62]);
    W.box(sg, 2.7, 1.0, 1.25, PAL.mint, [0, 0.6, -0.62], 0.08); W.box(sg, 2.82, 0.1, 1.36, PAL.cream, [0, 1.12, -0.62], 0.04);
    const front = 0.02;
    const doorway = W.lampPaint(PAL.dark, '#ffca7a'); W.decal(sg, 0.46, 0.7, 0.04, doorway, [0, 0.45, front + 0.012]);
    const door = W.group(sg, [-0.23, 0.45, front + 0.03]); W.box(door, 0.46, 0.7, 0.05, PAL.slate, [0.23, 0, 0], 0.025); W.put(door, new THREE.SphereGeometry(0.03, 10, 8), PAL.cream, [0.4, 0, 0.03]);
    const onAir = W.lampPaint('#7a2a2a', '#ff5a4a'); W.box(sg, 0.46, 0.15, 0.06, PAL.dark, [0, 0.93, front + 0.01], 0.03); W.decal(sg, 0.4, 0.1, 0.02, onAir, [0, 0.93, front + 0.045]);
    const studioWin = [W.windowPane(sg, 0.62, 0.38, [-0.85, 0.62, front]), W.windowPane(sg, 0.62, 0.38, [0.85, 0.62, front])];
    const mic = W.group(sg, [-0.85, 0.42, front - 0.25]); W.cyl(mic, 0.01, 0.01, 0.3, PAL.chrome, [0, 0.15, 0]); W.put(mic, new THREE.CapsuleGeometry(0.05, 0.08, 4, 12), PAL.chrome, [0, 0.36, 0]);
    // the neon sign: seven empty tubes
    const board = W.group(sg, [0, 1.17, -0.42]);
    W.cyl(board, 0.03, 0.03, 0.4, PAL.slate, [-0.95, 0.2, 0]); W.cyl(board, 0.03, 0.03, 0.4, PAL.slate, [0.95, 0.2, 0]);
    W.box(board, 2.5, 0.6, 0.08, PAL.dark, [0, 0.62, 0], 0.05);
    const WORD = 'CROONER', letters = WORD.split('').map((ch, i) => {
      const x = -1.02 + i * 0.34;
      W.decal(board, 0.27, 0.42, 0.06, '#3a3f4c', [x, 0.62, 0.045]);
      const m = K.textPlane(ch, { font: W.FONT.replace('160px', '200px'), color: PAL.neon, height: 0.42, glow: 2.6 });
      m.position.set(x, 0.62, 0.06); board.add(m); m.visible = false; return m;
    });
    // six musicians waiting to be invited in
    const BX = (i) => -1.75 + i * 0.7, BZ = 1.02, IDS = ['eg', 'st', 'dr', 'bs', 'gb', 'hn'];
    const band = IDS.map((id, i) => {
      const g = W.group(sg, [BX(i), 0, BZ]), inner = W.group(g);
      if (id === 'dr') {
        W.put(inner, new THREE.CylinderGeometry(0.18, 0.18, 0.16, 24), PAL.cream, [0, 0.2, 0], [Math.PI / 2, 0, 0]); W.put(inner, new THREE.TorusGeometry(0.18, 0.02, 8, 24), '#b3443a', [0, 0.2, 0.085]);
        W.cyl(inner, 0.1, 0.1, 0.08, PAL.chrome, [0.2, 0.32, 0.05]); W.cyl(inner, 0.012, 0.012, 0.5, PAL.chrome, [-0.2, 0.25, 0]); W.cyl(inner, 0.13, 0.13, 0.012, PAL.mustard, [-0.2, 0.5, 0]);
      } else if (id === 'gb') {
        W.box(inner, 0.3, 0.32, 0.2, PAL.dark, [0.12, 0.16, 0.1], 0.03); W.decal(inner, 0.22, 0.2, 0.03, '#5a5f6e', [0.12, 0.17, 0.202]);
        const p = W.peg(inner, PAL.sky, 'cap', 0.85); p.position.set(-0.1, 0, -0.08);
      } else {
        const color = { eg: PAL.leaf[1], st: PAL.cream, bs: PAL.rose, hn: PAL.slate }[id], hat = { eg: 'hair', st: 'bob', bs: 'bob', hn: 'cap' }[id];
        W.peg(inner, color, hat, 0.95);
        if (id === 'st') { W.put(inner, new THREE.SphereGeometry(1, 16, 12), PAL.wood, [0.14, 0.36, 0.12], [0, 0, 0.6]).scale.set(0.07, 0.11, 0.035); W.box(inner, 0.025, 0.22, 0.02, PAL.dark, [0.06, 0.5, 0.12], 0.008, [0, 0, 0.6]); }
        if (id === 'hn') { W.cyl(inner, 0.022, 0.022, 0.26, PAL.mustard, [0.16, 0.44, 0.14], [0, 0, Math.PI / 2]); W.cyl(inner, 0.08, 0.02, 0.08, PAL.mustard, [0.3, 0.44, 0.14], [0, 0, Math.PI / 2]); }
        if (id === 'bs') { const p2 = W.peg(inner, PAL.mustard, 'bob', 0.8); p2.position.set(0.2, 0, -0.08); W.cyl(inner, 0.012, 0.012, 0.55, PAL.chrome, [0.05, 0.28, 0.2]); W.put(inner, new THREE.SphereGeometry(0.04, 12, 8), PAL.dark, [0.05, 0.57, 0.2]); }
        if (id === 'eg') { W.box(inner, 0.2, 0.24, 0.05, '#3f78c0', [0.08, 0.3, 0.15], 0.06, [0, 0, -0.6]); W.box(inner, 0.035, 0.32, 0.03, PAL.dark, [0.2, 0.48, 0.15], 0.01, [0, 0, -0.6]); }
      }
      W.pickable(W.hitbox(g, 0.6, 0.9, 0.6, [0, 0.45, 0]), 'band:' + id);
      return { id, g, inner, home: [BX(i), BZ] };
    });
    // a stack of song sheets that flies in from the car
    const sheets = W.group(sg); for (let i = 0; i < 4; i++) W.box(sheets, 0.32, 0.012, 0.42, i % 2 ? '#fff9ee' : PAL.cream, [0.02 * i, i * 0.016, -0.01 * i], 0.005); sheets.visible = false;
    const RIGHT = this.questions[1].answer;

    return (t, A, D) => {
      const a1 = A('q1'), a2 = A('q2'), a3 = A('q3'), draft = D('q2') || [];
      letters.forEach((m, i) => { const t0 = a1 ? a1.t + 0.4 + 0.16 * i : Infinity; m.visible = t >= t0; m.material.color.setScalar(2.6 * W.blink(t, t0)); });
      let open = 0;
      band.forEach((b, i) => {
        b.g.visible = true; b.inner.rotation.set(0, 0, 0); b.g.scale.setScalar(1 + 0.08 * W.hover('band:' + b.id));
        const chosen = a2 ? a2.value.includes(b.id) : draft.includes(b.id), belongs = RIGHT.includes(b.id);
        if (!a2 || t < a2.t) { b.g.position.set(b.home[0], 0.02 + 0.02 * Math.sin(t * 2 + i), b.home[1] + (chosen ? 0.28 : 0)); b.inner.rotation.y = chosen ? Math.sin(t * 4) * 0.2 : 0; return; }
        const t0 = a2.t + (chosen ? i * 0.12 : 1.4 + i * 0.12), from = [b.home[0], b.home[1] + (chosen ? 0.28 : 0)];
        if (belongs) {     // a right musician hops in (the ones the student missed follow a moment later)
          const mid = [b.home[0] * 0.55, 0.6], doorP = [0, 0.18];
          if (t < t0) { b.g.position.set(from[0], 0.02, from[1]); return; }
          const h = t < t0 + 0.32 ? W.hop(t, t0, 0.32, from, mid, 0.3) : W.hop(t, t0 + 0.32, 0.32, mid, doorP, 0.24);
          const into = K.seg(t, t0 + 0.66, t0 + 0.95);
          b.g.position.set(h[0], h[1], h[2] - into * 0.4); b.g.scale.setScalar(Math.max(0.001, 1 - into)); b.g.visible = into < 1;
          open = Math.max(open, W.bump(t, t0 + 0.45, 0.8));
        } else if (chosen) {   // a wrong one bounces off the closed door and wobbles back
          const near = [b.home[0] * 0.6, 0.5];
          const h = t < t0 + 0.34 ? W.hop(t, t0, 0.34, from, near, 0.28) : W.hop(t, t0 + 0.4, 0.34, near, b.home, 0.2);
          b.g.position.set(h[0], h[1], h[2]); b.inner.rotation.z = W.wobble(t, t0 + 0.74, 0.3); b.inner.rotation.x = 0.18 * K.seg(t, t0 + 0.8, t0 + 1.1);
        } else b.g.position.set(b.home[0], 0.02, b.home[1]);
      });
      // the song sheets
      if (a3 && t > a3.t && t < a3.t + 0.9) { const u = K.seg(t, a3.t, a3.t + 0.85, K.ease.inOut), p = W.mix(W.carLocal, [0, 0.5, 0.2], u); sheets.visible = true; sheets.position.set(p[0], p[1] + Math.sin(Math.PI * u) * 1.3, p[2]); sheets.rotation.set(0.3 * Math.sin(u * 9), u * 4, 0); sheets.scale.setScalar(Math.max(0.01, 1 - K.smooth(0.8, 1, u))); }
      else sheets.visible = false;
      if (a3) open = Math.max(open, W.bump(t, a3.t + 0.5, 0.7));
      door.rotation.y = 1.7 * open;
      onAir.emissiveIntensity = 3 * W.blink(t, a3 ? a3.t + 1.0 : Infinity) + (a2 ? 0.8 * W.blink(t, a2.t + 2.4) : 0);
      doorway.emissiveIntensity = 1.4 * open;
      const dusk = W.dusk(t);
      studioWin.forEach((m) => { m.emissiveIntensity = 0.6 + 2.2 * dusk; });
    };
  },

  sound(k, q, a) {
    if (q.id === 'q1') { for (let i = 0; i < 7; i++) k.play('neon', a.t + 0.4 + 0.16 * i, { gain: 0.35, dur: 0.12 }); k.play('ding', a.t + 1.6, { gain: 0.35, f: 'G6' }); }
    if (q.id === 'q2') {
      const ids = ['eg', 'st', 'dr', 'bs', 'gb', 'hn'];
      ids.forEach((id, i) => {
        const chosen = a.value.includes(id), belongs = q.answer.includes(id), t0 = a.t + (chosen ? i * 0.12 : 1.4 + i * 0.12);
        if (belongs) { k.play('tock', t0 + 0.32, { gain: 0.3, f: 560 }); k.play('tock', t0 + 0.64, { gain: 0.3, f: 620 }); k.play('click', t0 + 0.5, { gain: 0.3 }); }
        else if (chosen) { k.play('tock', t0 + 0.34, { gain: 0.3, f: 420 }); k.play('buzz', t0 + 0.36, { gain: 0.35, dur: 0.18 }); }
      });
    }
    if (q.id === 'q3') { k.play('paper', a.t, { gain: 0.5, dur: 0.4 }); k.play('whoosh', a.t + 0.1, { gain: 0.35 }); k.play('click', a.t + 1.0, { gain: 0.4 }); k.play('blip', a.t + 1.05, { gain: 0.3, f: 'E6', type: 'sine' }); }
  },
});
