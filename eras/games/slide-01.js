// Slide 1 "Five Eras on One Timeline" -- The Era Parade.
// A timeline rail at the back, marked 1400 to 1900, and five era wagons in the slide's colours parked out of order at
// the front. The wagons hop into order and their first letters pop up (Really Big Cats Roar Inside); the five era
// bars grow along the timeline to scale, the Renaissance bar longest; a big red heart beats over the Romantic wagon.
{
  const ERAS = [{ id: 'ren', label: 'Renaissance' }, { id: 'bar', label: 'Baroque' }, { id: 'cla', label: 'Classical' }, { id: 'rom', label: 'Romantic' }, { id: 'imp', label: 'Impressionism' }];
  const ORDER = ['ren', 'bar', 'cla', 'rom', 'imp'];
  const START = ['cla', 'imp', 'ren', 'rom', 'bar'];   // how the wagons are parked before the first question
  const HOP = (a, i) => a.t + 0.35 + i * 0.16;          // when wagon i (in era order) hops to its place after q1
  const LETTER = (a, i) => a.t + 1.4 + i * 0.16;        // when its letter pops up
  const GROW = (a) => a.t + 0.25, YEAR = 1.7 / 520;     // q2: the bars grow from 1400 to 1920 in 1.7 s
  const BEAT = (a) => a.t + 0.45;                       // q3: the heart's first beat

  BELL.game({
    slide: 1,
    word: 'TIMELINE',
    title: 'The Era Parade',
    from: 'Five Eras on One Timeline',
    questions: [
      { id: 'q1', kind: 'choose', prompt: 'Really Big Cats Roar Inside! Which era comes next? Tap it.', item: { text: 'Right after the Baroque' }, options: ERAS, answer: 'cla', pick: 'era', explain: 'Classical. In order: Renaissance → Baroque → Classical → Romantic → Impressionism.' },
      { id: 'q2', kind: 'choose', prompt: 'Which era matches this clue? Tap it.', item: { text: 'Lasted the longest of all five' }, options: ERAS, answer: 'ren', pick: 'era', explain: 'The Renaissance, c. 1400–1600: about 200 years. Impressionism lasted only about 30.' },
      { id: 'q3', kind: 'choose', prompt: 'Which era matches this clue? Tap it.', item: { text: 'Big emotions' }, options: ERAS, answer: 'rom', pick: 'era', explain: 'Big emotions: the Romantic era, c. 1820–1900.' },
    ],

    build(sg, W) {
      const { THREE, PAL, K } = W;
      const ERA = {
        ren: { name: 'RENAISSANCE', letter: 'R', color: '#2e7d5b', from: 1400, to: 1600 },
        bar: { name: 'BAROQUE', letter: 'B', color: '#a85a16', from: 1600, to: 1750 },
        cla: { name: 'CLASSICAL', letter: 'C', color: '#2c6ba0', from: 1750, to: 1820 },
        rom: { name: 'ROMANTIC', letter: 'R', color: '#b0263f', from: 1820, to: 1900 },
        imp: { name: 'IMPRESSIONISM', letter: 'I', color: '#7a5bb5', from: 1890, to: 1920 },
      };
      const SLOT = [-1.92, -0.96, 0, 0.96, 1.92], WZ = 0.85;

      // ---- the timeline at the back: a base, a cream rail with century ticks, and the years behind it
      const TZ = -0.78, X = (y) => -1.62 + (y - 1400) / 520 * 3.24;
      W.plinth(sg, 3.75, 0.95, [0, 0, TZ - 0.12]);
      const RY = 0.55;   // the rail stands on a low wall, so the wagons' letters and the heart never hide the bars
      W.box(sg, 3.4, RY - 0.12, 0.28, PAL.kraft, [0, (RY + 0.12) / 2, TZ - 0.02], 0.05);
      W.box(sg, 3.46, 0.1, 0.36, PAL.cream, [0, RY, TZ], 0.04);
      for (let y = 1400; y <= 1900; y += 100) {
        W.box(sg, 0.03, 0.08, 0.02, PAL.dark, [X(y), RY, TZ + 0.185], 0.008);
        W.plaque(sg, String(y), 0.42, 0.25, [X(y), RY + 0.2, TZ - 0.36], { k: 0.62 });
      }
      // the era bars (hidden until q2): one lane, with Impressionism in a front lane where it overlaps the Romantic era
      const bars = {};
      for (const id of ORDER) {
        const e = ERA[id], L = (e.to - e.from) / 520 * 3.24, front = id === 'imp';
        const m = W.box(sg, L, 0.12, front ? 0.12 : 0.16, e.color, [X(e.from) + L / 2, RY + 0.11, TZ + (front ? 0.11 : -0.05)], 0.03);
        bars[id] = { m, L };
      }
      // the marker that runs along the years while the bars grow
      const marker = W.group(sg, [0, 0, TZ]);
      W.cyl(marker, 0.018, 0.018, 0.34, PAL.dark, [0, RY + 0.22, 0.12]); W.put(marker, new THREE.SphereGeometry(0.07, 16, 12), PAL.mustard, [0, RY + 0.43, 0.12]);

      // ---- the five wagons at the front
      const wagons = {};
      START.forEach((id, i) => {
        const e = ERA[id], g = W.group(sg, [SLOT[i], 0, WZ]), body = W.group(g);
        W.box(body, 0.82, 0.34, 0.5, e.color, [0, 0.3, 0], 0.07);
        W.box(body, 0.88, 0.05, 0.56, '#' + new THREE.Color(e.color).lerp(new THREE.Color('#ffffff'), 0.3).getHexString(), [0, 0.49, 0], 0.025);
        for (const [x, z] of [[-0.43, 0.14], [0.43, 0.14], [-0.43, -0.14], [0.43, -0.14]]) {
          W.cyl(body, 0.09, 0.09, 0.05, PAL.dark, [x, 0.1, z], [0, 0, Math.PI / 2]);
          W.cyl(body, 0.04, 0.04, 0.06, PAL.cream, [x, 0.1, z], [0, 0, Math.PI / 2]);
        }
        W.plaque(body, e.name, 0.8, 0.25, [0, 0.3, 0.28], { k: 0.56 });
        const card = W.group(body, [0, 0.52, 0]);
        W.plaque(card, e.letter, 0.32, 0.32, [0, 0.17, 0], { bg: e.color, fg: '#fff6e6', frame: '#fff6e6', k: 0.8 });
        W.pickable(W.hitbox(g, 0.92, 0.95, 0.85, [0, 0.42, 0.05]), 'era:' + id);
        wagons[id] = { g, body, card, from: i, to: ORDER.indexOf(id) };
      });

      // ---- q3: a beating heart over the Romantic wagon, and its card
      const hs = new THREE.Shape();
      hs.moveTo(5, 5); hs.bezierCurveTo(5, 5, 4, 0, 0, 0); hs.bezierCurveTo(-6, 0, -6, 7, -6, 7); hs.bezierCurveTo(-6, 11, -3, 15.4, 5, 19);
      hs.bezierCurveTo(12, 15.4, 16, 11, 16, 7); hs.bezierCurveTo(16, 7, 16, 0, 10, 0); hs.bezierCurveTo(7, 0, 5, 5, 5, 5);
      const hg = new THREE.ExtrudeGeometry(hs, { depth: 3, bevelEnabled: true, bevelThickness: 1.6, bevelSize: 1.4, bevelSegments: 4, curveSegments: 14 });
      hg.center(); hg.scale(0.019, 0.019, 0.019);
      const heart = W.group(sg, [SLOT[3], 1.04, WZ - 0.05]), heartMat = W.lampPaint('#c8243f', '#ff5a6e');
      W.put(heart, hg, heartMat, [0, 0, 0], [0, 0, Math.PI]);
      const feel = W.group(sg, [SLOT[3], 0.15, WZ + 0.52]);   // a placard on the ground in front of the wagon
      W.plaque(feel, 'BIG EMOTIONS', 0.92, 0.26, [0, 0, 0], { bg: '#c8243f', fg: '#fff6e6', k: 0.58 });

      // lub-dub: two quick pulses every 0.9 s, strong for the first three beats, then a gentle beat that keeps going
      const pulse = (u) => { const p = ((u % 0.9) + 0.9) % 0.9; return Math.exp(-Math.pow(p / 0.07, 2)) + 0.7 * Math.exp(-Math.pow((p - 0.24) / 0.07, 2)); };

      return (t, A) => {
        const a1 = A('q1'), a2 = A('q2'), a3 = A('q3');
        // q1: the wagons hop into order (moving left by the back, right by the front), then their letters pop up
        for (const id in wagons) {
          const w = wagons[id], i = w.to;
          let x = SLOT[w.from], y = 0, z = WZ;
          if (a1) {
            const t0 = HOP(a1, i), u = K.seg(t, t0, t0 + 0.62), dir = Math.sign(w.to - w.from), land = t - t0 - 0.62;
            x = K.lerp(SLOT[w.from], SLOT[w.to], K.ease.inOut(u));
            y = (dir ? 0.55 : 0.22) * Math.sin(Math.PI * u) + (land > 0 ? Math.exp(-land * 12) * Math.abs(Math.sin(land * 20)) * 0.05 : 0);
            z = WZ + dir * 0.34 * Math.sin(Math.PI * u);
            const k = K.spring(t - LETTER(a1, i), 2.4, 0.5); w.card.visible = k > 0.001; w.card.scale.setScalar(Math.max(0.001, k));
          } else w.card.visible = false;
          // the right answers take a bow: Classical after q1, Renaissance after q2, Romantic after q3
          if (a1 && id === 'cla') y += 0.22 * W.bump(t, a1.t + 2.25, 0.35);
          if (a2 && id === 'ren') y += 0.22 * (W.bump(t, a2.t + 2.05, 0.35) + W.bump(t, a2.t + 2.45, 0.3));
          if (a3 && id === 'rom') y += 0.12 * W.bump(t, BEAT(a3), 0.3);
          w.g.position.set(x, y, z);
          // a wrong tap wobbles the wagon that was tapped
          const last = [a3, a2, a1].find((a) => a && a.value === id && !a.ok);
          w.body.rotation.z = last ? W.wobble(t, last.t, 0.22) : 0;
          w.body.scale.setScalar(1 + 0.06 * W.hover('era:' + id));
        }
        // q2: the bars grow along the years at one speed, so each takes as long as its era lasted
        const g0 = a2 ? GROW(a2) : null;
        for (const id of ORDER) {
          const e = ERA[id], b = bars[id], k = a2 ? K.seg(t, g0 + (e.from - 1400) * YEAR, g0 + (e.to - 1400) * YEAR) : 0;
          b.m.visible = k > 0.001; b.m.scale.x = Math.max(0.001, k); b.m.position.x = X(e.from) + b.L * k / 2;
          b.m.scale.y = 1 + (id === 'ren' && a2 ? 0.6 * (W.bump(t, a2.t + 2.05, 0.35) + W.bump(t, a2.t + 2.45, 0.3)) : 0);
        }
        marker.visible = !!a2 && t > g0 - 0.15 && t < g0 + 520 * YEAR + 0.4;
        if (marker.visible) { marker.position.x = X(1400 + K.clamp((t - g0) / YEAR, 0, 520)); marker.position.y = 0.05 * Math.abs(Math.sin((t - g0) * 9)); }
        // q3: the heart pops up over the Romantic wagon and beats; its card follows
        const pop = a3 ? K.spring(t - a3.t - 0.3, 2.2, 0.5) : 0;
        heart.visible = pop > 0.001;
        if (heart.visible) {
          const u = t - BEAT(a3), strong = u < 2.7 ? 1 : 0.35, beat = u > 0 ? pulse(u) * strong : 0;
          heart.scale.setScalar(Math.max(0.001, pop) * (1 + 0.16 * beat)); heart.rotation.y = 0.25 * Math.sin(t * 0.8);
          heartMat.emissiveIntensity = 0.25 + 1.4 * beat + 0.8 * W.dusk(t);
        }
        const kc = a3 ? K.spring(t - a3.t - 0.75, 2.2, 0.5) : 0;
        feel.visible = kc > 0.001; feel.scale.setScalar(Math.max(0.001, kc));
      };
    },

    sound(k, q, a) {
      const pluck = (n, t, g = 1) => k.tone(t, { f: n, type: 'triangle', dur: 0.55, a: 0.004, hold: 0.03, gain: 0.09 * g, verb: 0.25 });
      if (q.id === 'q1') {
        ORDER.forEach((id, i) => {
          const moves = START.indexOf(id) !== i;
          k.play('swish', HOP(a, i), { gain: moves ? 0.28 : 0.15 }); k.play('tock', HOP(a, i) + 0.62, { gain: 0.32, f: 480 + i * 70 });
          k.play('pop', LETTER(a, i), { gain: 0.22 }); pluck(['C5', 'D5', 'E5', 'F5', 'G5'][i], LETTER(a, i) + 0.03);
        });
        pluck('C6', a.t + 2.25, 1.1); pluck('G5', a.t + 2.25, 0.7);
      }
      if (q.id === 'q2') {
        const g0 = GROW(a);
        k.play('riser', g0, { dur: 520 * YEAR, gain: 0.5 });
        for (let y = 1500; y <= 1900; y += 100) k.play('tick', g0 + (y - 1400) * YEAR, { gain: 0.5 });
        pluck('C5', a.t + 2.05); pluck('G5', a.t + 2.45);
      }
      if (q.id === 'q3') {
        for (let b = 0; b < 3; b++) { k.play('thud', BEAT(a) + b * 0.9, { gain: 0.75, f: 72 }); k.play('thud', BEAT(a) + b * 0.9 + 0.24, { gain: 0.5, f: 60 }); }
        for (const [n, g] of [['A3', 1], ['C4', 0.8], ['E4', 0.8], ['A4', 0.6]]) k.tone(a.t + 0.4, { f: n, type: 'triangle', dur: 2.6, a: 0.7, hold: 1.2, gain: 0.05 * g, filter: 'lowpass', f2: 1500, verb: 0.4 });
      }
    },
  });
}
