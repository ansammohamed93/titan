import { BoxGeometry, Mesh, PlaneGeometry, ShaderMaterial, Color } from 'three';

export function makeDeck(d, palette, w, depth, y = 0) {
  const {root, fill, line} = d;
  const top = .12 + y;
  const platform = fill(root, new BoxGeometry(w,.24,depth), .01,.29, palette.deck ?? palette.faceRim);
  platform.position.y = y;
  const corners = z => [[-w/2,z,-depth/2],[w/2,z,-depth/2],[w/2,z,depth/2],[-w/2,z,depth/2],[-w/2,z,-depth/2]];
  const edge = corners(top + .020);
  const base = corners(y - .12);
  line(root,[edge,base,...edge.slice(0,4).map((v,i)=>[v,base[i]])],.07,.55,palette.line,.86);
  line(root,[[[-w/2+.21,top+.025,depth/2-.22],[w/2-.21,top+.025,depth/2-.22]]],.43,.75,palette.line,.72);
  return top;
}

export function contactShadow(root, palette, x, y, z, w, depth, opacity = .72) {
  const mesh = new Mesh(new PlaneGeometry(w,depth), new ShaderMaterial({
    uniforms:{uColor:{value:new Color('#040609')},uOpacity:{value:opacity}},
    vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec2 vUv;uniform vec3 uColor;uniform float uOpacity;void main(){vec2 p=vUv*2.-1.;float r=length(p);gl_FragColor=vec4(uColor,uOpacity*(1.-smoothstep(.06,1.,r)));}`,
    transparent:true,depthWrite:false,
  }));
  mesh.rotation.x=-Math.PI/2;
  mesh.position.set(x,y,z);
  mesh.renderOrder=4;
  root.add(mesh);
}
