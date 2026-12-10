import { BufferGeometry, Float32BufferAttribute, Group, ShaderMaterial, Color, LineSegments, Mesh } from 'three';
import { inkLine } from './ink.js';

const clamp = (v) => Math.max(0, Math.min(v, 1));
const smooth = (v) => { const t = clamp(v); return t * t * (3 - 2 * t); };

// One pen per part: curves draw by length, details on the same part follow in order.
export function drawing(palette) {
  const root = new Group();
  const strokes = [];
  const fills = [];
  function line(parent, paths, from, until, color = palette.line, opacity = 1) {
    const data = [];
    let total = 0;
    for (const path of paths) for (let i = 1; i < path.length; i++) {
      const a = path[i - 1], b = path[i];
      const distance = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
      data.push({ a, b, start: total, end: total + distance });
      total += distance;
    }
    const geo = new BufferGeometry();
    geo.setAttribute('position', new Float32BufferAttribute(data.flatMap(({ a, b }) => [...a, ...b]), 3));
    geo.setAttribute('aOff', new Float32BufferAttribute(data.flatMap(({ start, end }) => [start / total, end / total]), 1));
    geo.setAttribute('aT', new Float32BufferAttribute(data.flatMap(() => [0, 0]), 1));
    geo.setAttribute('aFade', new Float32BufferAttribute(data.flatMap(() => [1, 1]), 1));
    const mat = inkLine({ color, opacity });
    const mesh = new LineSegments(geo, mat);
    mesh.renderOrder = 10;
    parent.add(mesh);
    strokes.push({ mat, mesh, from, until });
    return mesh;
  }
  function fill(parent, geometry, from, until, base = palette.face, rim = palette.faceRim) {
    const mat = new ShaderMaterial({
      uniforms: { uColor: {value:new Color(base)}, uOpacity:{value:0} },
      vertexShader: `void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`, 
      fragmentShader: `uniform vec3 uColor;uniform float uOpacity;void main(){gl_FragColor=vec4(uColor,uOpacity);}`,
      transparent:true, polygonOffset:true, polygonOffsetFactor:2, polygonOffsetUnits:6,
    });
    const mesh = new Mesh(geometry, mat);
    mesh.renderOrder = 2;
    mesh.visible = false;
    parent.add(mesh);
    fills.push({ mesh, mat, from, until });
    return mesh;
  }
  function setBuild(v) {
    for (const { mesh, mat, from, until } of strokes) {
      mesh.visible = v > from;
      mat.uniforms.uReveal.value = 1.13 * clamp((v - from) / (until - from));
    }
    for (const { mesh, mat, from, until } of fills) {
      const opacity = smooth((v - from) / (until - from));
      mesh.visible = opacity > 0.015;
      mat.depthWrite = opacity > 0.78;
      mat.uniforms.uOpacity.value = opacity;
    }
  }
  return { root, line, fill, setBuild, setPower() {}, setIdle() {} };
}

export function curve(segments, f) {
  return Array.from({ length: segments + 1 }, (_, i) => f(i / segments * Math.PI * 2, i / segments));
}
