// Dessins 3D de la section « Formes & paniers » (rendus en images par outils/dessins.mjs).
// Style : mêmes faces unies, ruban et nœud que les coffrets des sections 3 et 4.
import * as T from 'three';
const R = Math.PI / 180, DS = T.DoubleSide;
const mat = (c, o = {}) => new T.MeshLambertMaterial({ color: c, side: DS, ...o });
const mesh = (g, m, p = [0, 0, 0], r = [0, 0, 0]) => {
  const o = new T.Mesh(g, typeof m === 'object' ? m : mat(m));
  o.position.set(...p); o.rotation.set(r[0] * R, r[1] * R, r[2] * R); o.castShadow = o.receiveShadow = true; return o;
};
const box = (w, h, d, c, p, r) => mesh(new T.BoxGeometry(w, h, d), c, p, r);
const cyl = (a, b, h, c, p, r, n = 72, open = false) => mesh(new T.CylinderGeometry(a, b, h, n, 1, open), c, p, r);
const ball = (r, c, p, s) => { const m = mesh(new T.SphereGeometry(r, 40, 28), c, p); if (s) m.scale.set(...s); return m; };
const grp = (p = [0, 0, 0], r = [0, 0, 0], ...k) => { const g = new T.Group(); g.position.set(...p); g.rotation.set(r[0] * R, r[1] * R, r[2] * R); g.add(...k); return g; };
const V = (x, y, z = 0) => new T.Vector3(x, y, z);

// bande de ruban le long d'une courbe du plan XY, largeur selon Z
function strip(pts, w, c, taper) {
  const cv = new T.CatmullRomCurve3(pts), n = 60, pos = [], idx = [];
  for (let i = 0; i <= n; i++) {
    const q = cv.getPoint(i / n), k = taper ? taper(i / n) : 1;
    pos.push(q.x, q.y, q.z - w * k / 2, q.x, q.y, q.z + w * k / 2);
    if (i < n) { const a = 2 * i; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  }
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  return mesh(g, c);
}
const loop = (L, H, w, c) => strip([V(0, 0), V(L * .35, H * .62), V(L * .8, H), V(L, H * .62), V(L * .8, H * .2), V(L * .35, H * .06), V(0, 0)], w, c, t => .4 + .6 * Math.sin(Math.PI * t));
// nœud à 4 boucles posé sur le dessus (comme les sections 3 et 4)
function bowTop(c, s = 1) {
  const g = new T.Group();
  [20, 110, 200, 290].forEach(a => { const l = grp([0, 0, 0], [0, a, 0], loop(.62, .46, .17, c)); g.add(l); });
  g.add(ball(.1, c, [0, .07, 0], [1.1, .8, 1.1])); g.scale.setScalar(s); return g;
}
// pan de ruban plat (vue de face), extrémité en V
function tail(L, w, a, c, z = 0) {
  const s = new T.Shape(); s.moveTo(-w * .22, 0); s.quadraticCurveTo(-w * .62, -L * .5, -w / 2, -L); s.lineTo(0, -L + w * .38); s.lineTo(w / 2, -L); s.quadraticCurveTo(w * .4, -L * .5, w * .22, 0);
  return mesh(new T.ExtrudeGeometry(s, { depth: .012, bevelEnabled: false, curveSegments: 20 }), c, [0, 0, z], [0, 0, a]);
}
// nœud vu de face : 2 boucles bombées + pans
function bowFace(c, dark, s = 1, tails = [-28, 26], L = .85) {
  const g = new T.Group();
  tails.forEach((a, i) => g.add(tail(L, .24, a, c, .02 + i * .015)));
  [1, -1].forEach(k => {
    const lp = (m, z, f) => { const s = new T.Shape(); s.moveTo(0, .05); s.bezierCurveTo(.22, .36 * f, .62 * f, .44 * f, .68 * f, .2 * f); s.bezierCurveTo(.72 * f, -.06, .6 * f, -.26 * f, .4 * f, -.2 * f); s.bezierCurveTo(.24, -.15, .1, -.08, 0, -.05);
      const o = mesh(new T.ExtrudeGeometry(s, { depth: .05, bevelEnabled: true, bevelSize: .025, bevelThickness: .03, bevelSegments: 4, curveSegments: 24 }), m, [0, 0, z]); o.scale.x = k; return o; };
    g.add(lp(c, .07, 1));
    const h = new T.Shape(); h.moveTo(.16, .045); h.bezierCurveTo(.32, .2, .54, .27, .58, .14); h.bezierCurveTo(.6, 0, .5, -.1, .4, -.09); h.bezierCurveTo(.3, -.07, .22, -.01, .16, .045);
    const o = mesh(new T.ExtrudeGeometry(h, { depth: .006, bevelEnabled: false, curveSegments: 24 }), dark, [0, 0, .152]); o.scale.x = k; g.add(o);
  });
  g.add(ball(.1, c, [0, 0, .15], [.95, 1.1, .8])); g.scale.setScalar(s); return g;
}
function weave(a, b, nx, ny) { // tressage d'osier
  const c = document.createElement('canvas'); c.width = 128; c.height = 128; const x = c.getContext('2d');
  x.fillStyle = b; x.fillRect(0, 0, 128, 128);
  for (let r = 0; r < 4; r++) for (let i = -1; i < 3; i++) {
    x.fillStyle = r % 2 ? a[0] : a[1]; x.beginPath(); x.roundRect(i * 64 + (r % 2) * 32 + 3, r * 32 + 3, 58, 25, 12); x.fill();
    x.fillStyle = 'rgba(255,255,255,.14)'; x.beginPath(); x.roundRect(i * 64 + (r % 2) * 32 + 10, r * 32 + 7, 44, 6, 3); x.fill();
  }
  const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(nx, ny); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 16; return t;
}
function braid(pts, r, c1, c2, closed = true) { // bord tressé
  const g = new T.Group(), cv = new T.CatmullRomCurve3(pts, closed), n = Math.round(cv.getLength() / (r * 1.25));
  for (let i = 0; i < n; i++) {
    const p = cv.getPointAt(i / n), t = cv.getTangentAt(i / n), m = ball(r, i % 2 ? c1 : c2, [p.x, p.y, p.z], [.8, 1, 1.35]);
    m.quaternion.setFromUnitVectors(V(0, 0, 1), t); m.rotateX(.5); g.add(m);
  }
  return g;
}
const ring = (r, y, n = 60) => Array.from({ length: n }, (_, i) => V(Math.cos(i / n * 2 * Math.PI) * r, y, Math.sin(i / n * 2 * Math.PI) * r));
function rose(s, tones) {
  const g = new T.Group();
  const petal = (r, h, a, span, open, c) => { // pétale bombé, bord supérieur arrondi
    const nu = 28, nv = 12, pos = [], idx = [];
    for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) {
      const u = i / nu, v = j / nv, top = h * (.45 + .55 * Math.pow(Math.sin(Math.PI * u), .55)), y = v * top, k = y / h;
      const q = r * (Math.pow(Math.min(1, k * 1.9), .55) + open * k * k * k) * (1 + .05 * u), b = (a + (u - .5) * span) * R;
      pos.push(Math.cos(b) * q, y, Math.sin(b) * q);
      if (i < nu && j < nv) { const n = i * (nv + 1) + j; idx.push(n, n + 1, n + nv + 1, n + 1, n + nv + 2, n + nv + 1); }
    }
    const q = new T.BufferGeometry(); q.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); q.setIndex(idx); q.computeVertexNormals(); return mesh(q, c);
  };
  [[.54, .42, .3, 5, 100], [.42, .54, .16, 4, 125], [.3, .62, .08, 3, 165], [.19, .68, .03, 3, 170], [.09, .71, 0, 2, 220]].forEach(([r, h, o, n, sp], k) => {
    for (let i = 0; i < n; i++) { const p = petal(r * (1 + i * .03), h, i * 360 / n + k * 47, sp, o, tones[(k * 2 + i) % tones.length]); p.receiveShadow = false; g.add(p); }
  });
  g.scale.setScalar(s); return g;
}
const leaf = (p, r, c = '#4E6B3C') => { const s = new T.Shape(); s.moveTo(0, 0); s.quadraticCurveTo(.16, .16, 0, .42); s.quadraticCurveTo(-.16, .16, 0, 0); return mesh(new T.ShapeGeometry(s, 16), c, p, r); };
const poly = (n, r, off) => { const s = new T.Shape(); for (let i = 0; i < n; i++) { const a = off * R + i / n * 2 * Math.PI; s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } s.closePath(); return s; };
const heart = (k = 1) => { const s = new T.Shape(); s.moveTo(0, -.95 * k); s.bezierCurveTo(-.5 * k, -.55 * k, -1.08 * k, -.12 * k, -1.02 * k, .36 * k); s.bezierCurveTo(-.95 * k, .88 * k, -.3 * k, .92 * k, 0, .5 * k); s.bezierCurveTo(.3 * k, .92 * k, .95 * k, .88 * k, 1.02 * k, .36 * k); s.bezierCurveTo(1.08 * k, -.12 * k, .5 * k, -.55 * k, 0, -.95 * k); return s; };
const ext = (s, d, c, p, r, b = 0) => mesh(new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: !!b, bevelSize: b, bevelThickness: b, bevelSegments: 4, curveSegments: 40 }), c, p, r);
const rr = (w, h, r) => { const s = new T.Shape(), x = w / 2, y = h / 2; s.moveTo(-x + r, -y); s.lineTo(x - r, -y); s.quadraticCurveTo(x, -y, x, -y + r); s.lineTo(x, y - r); s.quadraticCurveTo(x, y, x - r, y); s.lineTo(-x + r, y); s.quadraticCurveTo(-x, y, -x, y - r); s.lineTo(-x, -y + r); s.quadraticCurveTo(-x, -y, -x + r, -y); return s; };

const M = {
  'panier-garni'() {
    const w = new T.MeshLambertMaterial({ map: weave(['#C9813F', '#B56C2E'], '#7A431A', 22, 4.5), side: DS }), g = new T.Group();
    g.add(cyl(.82, .66, 1.15, w, [0, 0, 0], [0, 0, 0], 72, true), cyl(.66, .66, .04, '#8A4E20', [0, -.56, 0]), cyl(.77, .77, .02, '#6B3A17', [0, .3, 0]));
    g.add(braid(ring(.84, .58), .062, '#D08C49', '#B06A2E'), braid(ring(.68, -.55), .05, '#C07A39', '#A15F28'));
    const btl = [[0, 0], [.2, 0], [.21, .05], [.21, .72], [.17, .86], [.075, 1.0], [.07, 1.28], [.085, 1.29], [.085, 1.34], [0, 1.34]].map(a => new T.Vector2(...a));
    g.add(grp([-.22, .3, -.1], [-3, 0, 7], mesh(new T.LatheGeometry(btl, 48), '#4A1E16'), cyl(.214, .214, .34, '#F3EBDD', [0, .52, 0], [0, 0, 0], 48, true), cyl(.217, .217, .035, '#B22A2A', [0, .65, 0], [0, 0, 0], 48, true), cyl(.217, .217, .035, '#B22A2A', [0, .39, 0], [0, 0, 0], 48, true), cyl(.08, .08, .22, '#B22A2A', [0, 1.2, 0]), cyl(.095, .095, .07, '#EFE6D6', [0, 1.36, 0])));
    g.add(grp([-.52, .34, .2], [6, 0, 24], cyl(.13, .13, .46, '#E6DCC2', [0, .2, 0]), cyl(.133, .133, .2, '#2F6DB5', [0, .2, 0], [0, 0, 0], 48, true), cyl(.055, .13, .16, '#E6DCC2', [0, .5, 0]), cyl(.06, .06, .08, '#C9A24F', [0, .61, 0])));
    const card = [box(.4, .85, .07, '#F6E9DA', [0, .42, 0])]; for (let i = 0; i < 5; i++) card.push(box(.045, .855, .075, '#E2583E', [-.17 + i * .085, .42, 0]));
    card.push(box(.24, .3, .085, '#FBF5EA', [0, .5, 0])); g.add(grp([.24, .42, -.3], [-6, -8, -11], ...card));
    g.add(ball(.24, '#F08A24', [.36, .62, .3]), cyl(.03, .03, .02, '#5B7A3A', [.36, .86, .32], [8, 0, 0], 8), ball(.15, '#D3222B', [-.02, .6, .5], [.95, 1.12, .95]), ball(.13, '#D3222B', [-.24, .56, .52], [.95, 1.1, .95]));
    [[-.02, .77, .5], [-.24, .7, .52]].forEach(p => [0, 72, 144, 216, 288].forEach(a => { const l = leaf(p, [68, 0, a]); l.scale.setScalar(.3); g.add(l); }));
    g.add(mesh(new T.CapsuleGeometry(.1, .5, 8, 24), '#4C7F35', [.62, .68, .06], [10, 0, -38]), mesh(new T.CapsuleGeometry(.09, .4, 8, 24), '#5B9040', [.08, .68, .12], [0, 0, 32]));
    [-14, -22].forEach((a, i) => { const s = []; for (let j = 0; j < 9; j++) s.push(cyl(.027, .027, .1, j % 2 ? '#fff' : '#E0402F', [0, j * .1, 0], [0, 0, 0], 16)); g.add(grp([.44 + i * .1, .5, -.12], [0, 0, a], ...s)); });
    // anse en cuir et couvercle en bois appuyé
    const h = strip([V(-.8, .42), V(-1.05, .5), V(-1.12, .1), V(-1.0, -.34), V(-.76, -.3)], .16, '#9A4A20'); h.rotation.y = 40 * R; g.add(h);
    const lid = ext((() => { const s = new T.Shape(); s.absellipse(0, 0, .78, .44, 0, 2 * Math.PI); const o = new T.Path(); o.absellipse(-.58, 0, .035, .1, 0, 2 * Math.PI); s.holes.push(o); return s; })(), .06, '#C98F52', [-1.12, -.2, .5], [-10, 18, 52], .012);
    [-.24, -.08, .09, .25].forEach(y => { const L = 2 * .74 * Math.sqrt(1 - (y / .44) ** 2) - .1; lid.add(box(L * .8, .012, .004, '#A8713A', [.06, y, .074])); }); g.add(lid);
    g.rotation.y = -8 * R; g.scale.setScalar(.86); g.position.set(.22, -.12, 0); return g;
  },
  'box-ronde'() {
    const g = new T.Group(), N = '#2B2C33', P = '#E3A3BC';
    g.add(cyl(.86, .86, .95, N, [0, 0, 0]), cyl(.9, .9, .4, '#34353E', [0, .3, 0], [0, 0, 0], 72, true), cyl(.908, .908, .17, P, [0, .24, 0], [0, 0, 0], 72, true), cyl(.88, .88, .02, '#1C1B1F', [0, .5, 0]));
    const t = ['#E79AB4', '#EFB0C5', '#D9839F', '#F3BFD0'], put = (n, r, y, s, tilt, o) => { for (let i = 0; i < n; i++) { const a = i / n * 2 * Math.PI + o, q = rose(s, t); const h = grp([Math.cos(a) * r, y, Math.sin(a) * r]); q.rotation.y = i * 1.7; h.rotation.set(Math.sin(a) * tilt, 0, -Math.cos(a) * tilt); h.add(q); g.add(h); } };
    put(11, .7, .56, .52, .42, .15); put(6, .38, .68, .55, .2, .3); put(1, 0, .78, .58, 0, 0);
    for (let i = 0; i < 9; i++) { const a = i / 9 * 360 + 12; const l = leaf([0, 0, 0], [0, 0, 0], i % 2 ? '#55724A' : '#466038'); l.position.set(0, .0, .86); l.rotation.set(100 * R, 0, 0); l.scale.set(1.3, .8, 1); g.add(grp([0, .6, 0], [0, a, 0], l)); }
    const b = bowFace(P, '#C67E9B', .46, [-16, 14], 1.1); const f = grp([0, .24, .92], [0, 0, 0], b, box(.2, .3, .012, '#F6EFE6', [.03, -.34, .06], [0, 0, -6]), box(.12, .012, .004, '#C9A7B2', [.035, -.32, .068], [0, 0, -6]), box(.09, .012, .004, '#C9A7B2', [.03, -.37, .068], [0, 0, -6]));
    g.add(grp([0, 0, 0], [0, 14, 0], f)); return g;
  },
  'box-losange'() {
    const c = '#EFE8DC', r = '#D81E26', d = '#9E1019', g = new T.Group();
    g.add(box(1.5, 1.5, .5, c), box(1.56, 1.56, .2, c, [0, 0, .2]));
    g.add(box(.26, 1.57, .52, r, [0, 0, .055 - .005]), box(1.57, .26, .52, r, [0, 0, .05]));
    const o = grp([0, 0, 0], [0, 0, 45], g);
    const b = bowFace(r, d, 1.02, [-34, 30], .92), b2 = bowFace(r, d, .72, [], 0); b2.rotation.z = 90 * R; 
    o.add(grp([0, 0, .32], [0, 0, 0], b)); const b3 = grp([0, 0, .33], [0, 0, 0], b2); b3.scale.z = .9; o.add(b3);
    return grp([0, 0, 0], [-6, -24, 0], o);
  },
  'corbeille'() {
    const g = new T.Group(), w = new T.MeshLambertMaterial({ map: weave(['#C99A5C', '#B78546'], '#7D5426', 4, 3), side: DS });
    const wall = rr(1.62, 1.94, .3); wall.holes.push(rr(1.5, 1.82, .26)); w.map.repeat.set(7, 7);
    g.add(ext(wall, .5, w, [0, 0, -.25]), ext(rr(1.6, 1.92, .3), .03, '#9C6D36', [0, 0, -.25]), ext(rr(1.5, 1.82, .26), .02, '#E2CB98', [0, 0, -.02]));
    g.add(braid(rr(1.58, 1.9, .28).getSpacedPoints(120).slice(0, -1).map(p => V(p.x, p.y, .26)), .06, '#D6A868', '#B9874A'));
    let s = 7; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647; // frisure de papier
    for (let i = 0; i < 230; i++) { const x = (rnd() - .5) * 1.3, y = (rnd() - .5) * 1.62, a = rnd() * 360, k = .06 + rnd() * .1; const c = strip([V(-k, 0), V(-k * .3, .03), V(k * .3, -.03), V(k, .02)], .022, ['#EAD6A8', '#D9BF86', '#F2E3BD', '#CFB277'][i % 4]); c.rotation.x = 90 * R; g.add(grp([x, y, .02 + rnd() * .06], [0, 0, a], c)); }
    g.add(ext(rr(.86, 1.38, .03), .2, '#FAF6EE', [.2, .08, .06], [0, 0, -3]), ext(rr(.6, .62, .03), .12, '#CDB9A0', [-.36, -.48, .05], [0, 0, 2]));
    g.add(grp([-.46, .42, .08], [90, 0, 0], cyl(.2, .2, .3, '#9A6240', [0, .15, 0]), cyl(.17, .17, .02, '#F3E4CC', [0, .305, 0]), cyl(.012, .012, .06, '#3A2A1E', [0, .33, 0]), mesh(new T.TorusGeometry(.19, .018, 12, 48), '#B87B54', [0, .3, 0], [90, 0, 0])));
    g.add(box(.36, .016, .004, '#B9AB95', [.26, .5, .264], [0, 0, -3]));
    for (let i = 0; i < 9; i++) { const a = -40 + i * 10, L = .24 + (i % 3) * .05; g.add(box(.008, L, .006, '#B49A6A', [.2 + Math.sin(a * R) * L / 2, .02 + Math.cos(a * R) * L / 2, .27], [0, 0, -a]), ball(.024, '#F0DFA8', [.2 + Math.sin(a * R) * L, .02 + Math.cos(a * R) * L, .28])); }
    const I = '#F1E3CB'; g.add(box(1.71, .27, .02, I, [0, -.12, .325]), box(.05, .27, .57, I, [.83, -.12, .04]), box(.05, .27, .57, I, [-.83, -.12, .04]));
    g.add(grp([.05, -.12, .35], [0, 0, 0], bowFace(I, '#CDB994', .78, [-24, 28], 1)));
    return grp([0, 0, 0], [-24, -20, 4], g);
  },
  'box-octogonale'() {
    const g = new T.Group(), k = [-90, 0, 0], B = '#26231F', lid = 1.06;
    g.add(ext(poly(8, 1, 22.5), 1.0, B, [0, -.6, 0], k), ext(poly(8, lid, 22.5), .3, '#302C27', [0, .3, 0], k), ext(poly(8, lid - .012, 22.5), .012, '#B9B6B2', [0, .6, 0], k));
    const c = '#E2452F', a = bowTop(c, .85); a.position.y = .61; a.rotation.y = 20 * R; g.add(a);
    [[35, .72], [-28, .62]].forEach(([r, L]) => { const t = tail(L, .22, 0, c); t.rotation.x = -90 * R; g.add(grp([0, .635, 0], [0, r, 0], t)); });
    g.rotation.y = 8 * R; return g;
  },
  'box-coeur'() {
    const g = new T.Group(), N = '#23201E', O = '#E04E2C';
    g.add(ext(heart(.97), .42, '#1B1816', [0, 0, -.42]), ext(heart(1.03), .2, N, [0, 0, -.12], [0, 0, 0], .012));
    g.add(grp([-.34, .0, .1], [0, 0, 24], bowFace(O, '#A93318', .95, [-46, 14], .86)));
    return grp([0, 0, 0], [-10, -26, 0], g);
  },
  'box-slim'() {
    const g = new T.Group(), F = '#C7196F', P = '#F3B9CB';
    g.add(box(1.4, 1.86, .26, F), box(1.45, 1.91, .12, '#D01F78', [0, 0, .09]), box(.2, 1.925, .29, P, [-.3, 0, .015]), box(1.465, .2, .29, P, [0, .4, .015]));
    const b = bowFace(P, '#D487A0', .86, [-26, 28], 1.02), b1 = bowFace(P, '#D487A0', .7, [], 0), b2 = bowFace('#A01226', '#6E0A18', .5, [-7, 9], 1.5);
    b1.children.forEach(() => 0); const up = grp([0, .05, -.005], [0, 0, 0]); [1, -1].forEach(k => { const l = bowFace(P, '#D487A0', .62, [], 0); l.rotation.z = k * 42 * R; up.add(l); });
    g.add(grp([-.3, .4, .17], [0, 0, 0], up, b), grp([-.3, .4, .3], [0, 0, 0], b2));
    return grp([0, 0, 0], [-6, -30, 0], g);
  },
  'box-carree'() {
    const g = new T.Group(), N = '#24306E', S = '#C3CCD6';
    g.add(box(1.5, 1.05, 1.5, N, [0, 0, 0]), box(1.6, .34, 1.6, '#2A3880', [0, .5, 0]));
    [[1.51, 1.06, 0], [1.61, .35, .5]].forEach(([w, h, y]) => g.add(box(.2, h, w, S, [0, y, 0]), box(w, h, .2, S, [0, y, 0])));
    const st = grp([0, .68, 0]); // nœud étoile argenté
    [[8, .56, 4, 0], [8, .48, 26, 22], [6, .36, 48, 10], [4, .24, 68, 30]].forEach(([n, L, e, o], k) => { for (let i = 0; i < n; i++) {
      const l = strip([V(.02, 0), V(L * .5, .05), V(L, .09), V(L * 1.06, .15), V(L * .92, .19), V(L * .5, .16), V(.02, .12)], .2, (i + k) % 2 ? '#CDD5DE' : '#AEB9C6', t => .35 + .65 * Math.sin(Math.PI * Math.min(1, t * 1.02)));
      st.add(grp([0, .02 + k * .04, 0], [0, i * 360 / n + o, 0], grp([0, 0, 0], [0, 0, e], l))); } });
    st.scale.setScalar(1.12); g.add(st); g.rotation.y = -30 * R; return g;
  },
};
const FRONT = ['box-losange', 'corbeille', 'box-coeur', 'box-slim'];

window.draw = name => {
  const S = 1400, r = new T.WebGLRenderer({ alpha: true, antialias: true, preserveDrawingBuffer: true });
  r.setSize(S, S); r.shadowMap.enabled = true; r.shadowMap.type = T.PCFShadowMap;
  const sc = new T.Scene(), cam = new T.PerspectiveCamera(26, 1, .1, 50), up = FRONT.includes(name) ? 8 : 24;
  cam.position.set(0, Math.sin(up * R) * 7.4, Math.cos(up * R) * 7.4); cam.lookAt(0, .1, 0);
  sc.add(new T.AmbientLight('#fff', 1.75));
  const l = new T.DirectionalLight('#fff', 1.75); l.position.set(-2.2, 4.2, 5); l.castShadow = true; l.shadow.mapSize.set(4096, 4096); l.shadow.radius = 5; l.shadow.bias = -.0006; l.shadow.normalBias = .012;
  Object.assign(l.shadow.camera, { left: -2.4, right: 2.4, top: 2.4, bottom: -2.4 }); sc.add(l);
  sc.add(M[name]()); r.render(sc, cam); const u = r.domElement.toDataURL('image/png'); r.dispose(); return u;
};
window.noms = Object.keys(M);
