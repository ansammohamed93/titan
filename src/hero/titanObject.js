import { CylinderGeometry } from 'three';
import { drawing, curve } from './drawing.js';
import { makeDeck, contactShadow } from './deck.js';

export function createObject(palette) {
  const d = drawing(palette);
  const { root, line, fill } = d;
  const top = makeDeck(d, {...palette, deck: "#2a302b"}, 22.2, 9.2);
  const cy = 3.05 + top + .015;
  for (const x of [-6.1,6.1]) {
    contactShadow(root,palette,x+.73,top+.011,-.63,8.6,7.3,.90);
    contactShadow(root,palette,x+.07,top+.016,0,3.9,2.5,.93);
  }
  const ring = (x, r) => curve(72, (a) => [x, cy + Math.sin(a) * r, Math.cos(a) * r]);
  const tube = (x, width, r, from, end, base, rim) => {
    const mesh = fill(root, new CylinderGeometry(r, r, width, 64), from, end, base, rim);
    mesh.rotation.z = Math.PI / 2;
    mesh.position.set(x, cy, 0);
  };
  tube(0, 18.3, .24, .05, .24, palette.face, palette.faceRim);
  line(root, [[[-9.15, cy + .23, .09], [9.15, cy + .23, .09]], [[9.15, cy - .16, .19], [-9.15, cy - .16, .19]]], .01, .25);
  for (const x of [-2.5, 2.5]) {
    const hatches = [];
    for (let i = 0; i < 35; i++) for (const a of [.72, 1.08, 1.45]) {
      const px = x - 1.12 + i * .065;
      hatches.push([[px, cy + Math.sin(a) * .244, Math.cos(a) * .244], [px + .032, cy + Math.sin(a + .24) * .244, Math.cos(a + .24) * .244]]);
    }
    line(root, hatches, .31, .70, palette.line, .95);
  }
  for (const side of [-1, 1]) {
    tube(side * 7.14, 4.21, .59, .15, .32, palette.face, palette.faceRim);
    line(root, [ring(side * 9.26, .58), ring(side * 9.29, .42), ring(side * 9.30, .22)], .53, .83, palette.line);
    [3.05, 2.89, 2.66].forEach((r, i) => {
      const x = side * (5.54 + i * .81);
      const width = .72;
      const a = .16 + i * .11 + (side < 0 ? .055 : 0);
      tube(x, width, r, a + .08, a + .29);
      line(root, [ring(x - width / 2 - .006, r - .012), ring(x + width / 2 + .006, r - .012)], a, a + .24);
      const xOut = x + side * (width / 2 + .024);
      line(root, [ring(xOut, r - .22), ring(xOut, .87)], a + .24, a + .48, i === 2 ? palette.warmHot : palette.lineDim, .82);
      if (i === 2) {
        const ticks = [];
        for (let j = 0; j < 48; j++) {
          const q = j / 48 * Math.PI * 2;
          const point = (rr) => [xOut, cy + Math.sin(q) * rr, Math.cos(q) * rr];
          ticks.push([point(r - .32), point(r - (j % 4 === 0 ? .58 : .43))]);
        }
        line(root, ticks, .45, .95, palette.lineDim, .87);
        line(root, [ring(xOut, 1.24), ring(xOut, 1.16)], .49, .88, palette.lineDim, .69);
      }
    });
    const inside = side * 5.153;
    const outside = side * 7.553;
    for (const [x, r] of [[inside, 3.04], [outside, 2.65]]) {
      const sign = x === inside ? -side : side;
      line(root, [ring(x, r - .065), ring(x + sign * .015, r - .31), ring(x + sign * .020, 1.03), ring(x + sign * .024, .72)], .29, .70);
      const marks = [];
      for (let j = 0; j < 72; j++) {
        const a = j / 72 * Math.PI * 2;
        marks.push([[x, cy + Math.sin(a)*(r-.11), Math.cos(a)*(r-.11)], [x + sign*.006, cy + Math.sin(a)*(r-(j%6===0?.27:.18)), Math.cos(a)*(r-(j%6===0?.27:.18))]]);
      }
      line(root, marks, .51, .89, palette.line, .88);
      for (let j = 0; j < 3; j++) {
        const a = j / 3 * Math.PI * 2 + .31;
        const yc = cy + Math.sin(a) * 1.66;
        const zc = Math.cos(a) * 1.66;
        const bore = fill(root, new CylinderGeometry(.485, .485, .025, 48), .33, .59, '#080b08', palette.faceRim);
        bore.rotation.z = Math.PI / 2;
        bore.position.set(x + sign*.02, yc, zc);
        const rr = (xx, rad) => curve(44, q => [xx, yc + Math.sin(q)*rad, zc + Math.cos(q)*rad]);
        line(root, [rr(x + sign*.038, .495), rr(x + sign*.044, .407), rr(x + sign*.041, .285)], .36 + j*.04, .69 + j*.04, palette.line);
      }
    }
    tube(side * 6.02, .13, 3.04, .36, .65, palette.face, palette.faceRim);
    tube(side * 4.89, .37, .85, .23, .46, palette.face, palette.faceRim);
    line(root, [ring(side*4.705,.848), ring(side*4.775,.849),ring(side*4.973,.852),ring(side*5.08,.849)], .23, .60);
    const threads = [];
    for (let i=0; i<12; i++) threads.push(ring(side*(7.89+i*.098),.596));
    line(root, threads, .40, .82, palette.line, .94);
    for (const [r,x] of [[.592,9.24],[.52,9.275],[.386,9.28],[.285,9.30],[.138,9.316]]) {
      line(root,[ring(side*x,r)],.47,.82,palette.line);
    }
  }
  return d;
}
