import{M as W,O as Pe,B as oe,F as E,S as R,U as j,V as _,W as Q,H,N as ye,C as Re,a as P,b as x,A as Ae,c as De,R as Fe,d as Be,e as Ue,L as Ee,f as Ne,g as ze,h as ae,i as Oe,j as Le,k as Ge,l as Ie,P as te,D as ie,m as Ve,n as ke,s as Qe,o as He,p as We,q as je}from"./ink-N3wBBMcm.js";const le={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class z{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Ke=new Pe(-1,1,1,-1,0,1);class Xe extends oe{constructor(){super(),this.setAttribute("position",new E([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new E([0,2,0,0,2,0],2))}}const qe=new Xe;class q{constructor(e){this._mesh=new W(qe,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Ke)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class ne extends z{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof R?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=j.clone(e.uniforms),this.material=new R({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new q(this.material)}render(e,t,s){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=s.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class se extends z{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,s){const r=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let a,l;this.inverse?(a=0,l=1):(a=1,l=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),i.buffers.stencil.setClear(l),i.buffers.stencil.setLocked(!0),e.setRenderTarget(s),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,4294967295),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}}class Ye extends z{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Je{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const s=e.getSize(new _);this._width=s.width,this._height=s.height,t=new Q(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:H}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ne(le),this.copyPass.material.blending=ye,this.clock=new Re}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let s=!1;for(let r=0,i=this.passes.length;r<i;r++){const a=this.passes[r];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,s),a.needsSwap){if(s){const l=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(l.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(l.EQUAL,1,4294967295)}this.swapBuffers()}se!==void 0&&(a instanceof se?s=!0:a instanceof Ye&&(s=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new _);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const s=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(s,r),this.renderTarget2.setSize(s,r);for(let i=0;i<this.passes.length;i++)this.passes[i].setSize(s,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Ze extends z{constructor(e,t,s=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=s,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new P}render(e,t,s){const r=e.autoClear;e.autoClear=!1;let i,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:s),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}}const $e={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new P(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class N extends z{constructor(e,t,s,r){super(),this.strength=t!==void 0?t:1,this.radius=s,this.threshold=r,this.resolution=e!==void 0?new _(e.x,e.y):new _(256,256),this.clearColor=new P(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Q(i,a,{type:H}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let m=0;m<this.nMips;m++){const M=new Q(i,a,{type:H});M.texture.name="UnrealBloomPass.h"+m,M.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(M);const p=new Q(i,a,{type:H});p.texture.name="UnrealBloomPass.v"+m,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),i=Math.round(i/2),a=Math.round(a/2)}const l=$e;this.highPassUniforms=j.clone(l.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new R({uniforms:this.highPassUniforms,vertexShader:l.vertexShader,fragmentShader:l.fragmentShader}),this.separableBlurMaterials=[];const n=[3,5,7,9,11];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let m=0;m<this.nMips;m++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(n[m])),this.separableBlurMaterials[m].uniforms.invSize.value=new _(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const F=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=F,this.bloomTintColors=[new x(1,1,1),new x(1,1,1),new x(1,1,1),new x(1,1,1),new x(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const w=le;this.copyUniforms=j.clone(w.uniforms),this.blendMaterial=new R({uniforms:this.copyUniforms,vertexShader:w.vertexShader,fragmentShader:w.fragmentShader,blending:Ae,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new P,this.oldClearAlpha=1,this.basic=new De,this.fsQuad=new q(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let s=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(s,r);for(let i=0;i<this.nMips;i++)this.renderTargetsHorizontal[i].setSize(s,r),this.renderTargetsVertical[i].setSize(s,r),this.separableBlurMaterials[i].uniforms.invSize.value=new _(1/s,1/r),s=Math.round(s/2),r=Math.round(r/2)}render(e,t,s,r,i){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),i&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=s.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=s.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let l=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this.fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=l.texture,this.separableBlurMaterials[n].uniforms.direction.value=N.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[n]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=N.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[n]),e.clear(),this.fsQuad.render(e),l=this.renderTargetsVertical[n];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,i&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(s),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){const t=[];for(let s=0;s<e;s++)t.push(.39894*Math.exp(-.5*s*s/(e*e))/e);return new R({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new _(.5,.5)},direction:{value:new _(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new R({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}N.BlurDirectionX=new _(1,0);N.BlurDirectionY=new _(0,1);const et={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class tt extends z{constructor(){super();const e=et;this.uniforms=j.clone(e.uniforms),this.material=new Fe({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new q(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,s){this.uniforms.tDiffuse.value=s.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Be.getTransfer(this._outputColorSpace)===Ue&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ee?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ne?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ze?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ae?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Oe?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Le&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const it=`
  varying vec3 vDir;
  void main() {
    vDir = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,st=`
  varying vec3 vDir;
  uniform vec3 uBase;
  uniform vec3 uBand;
  uniform vec3 uGlow;
  uniform vec3 uGlowDir;
  uniform float uPower;
  void main() {
    vec3 d = normalize(vDir);
    float h = d.y;
    // One broad light low on the left, falling off across the frame: bright lit air on
    // the model's side, a deeper field on the type side. No horizon edge anywhere.
    float g = max(dot(d, normalize(uGlowDir)), 0.0);
    float side = mix(0.72, 1.0, pow(g, 1.4));
    // crown: clean pale green-blue. Low: warm cream. Nothing in between goes muddy.
    vec3 col = uBase;
    col = mix(col, uBand * side, smoothstep(0.34, 0.02, h));
    float vert = exp(-max(h, 0.0) * 18.0);
    col += uGlow * pow(g, 3.0) * vert * 0.30 * uPower;
    col += uGlow * pow(g, 18.0) * vert * 0.55 * uPower;
    col = mix(col, uBand * 0.86 * side, smoothstep(0.01, -0.30, h));
    float n = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
    col += (n - 0.5) * 0.0035;
    gl_FragColor = vec4(col, 1.0);
  }
`;function rt(o){const e={uBase:{value:new P(o.skyBase)},uBand:{value:new P(o.skyBand)},uGlow:{value:new P(o.glow)},uGlowDir:{value:new x(...o.glowDir).normalize()},uPower:{value:o.glowPower}},t=new W(new Ge(220,40,24),new R({uniforms:e,vertexShader:it,fragmentShader:st,side:Ie,depthWrite:!1}));return t.frustumCulled=!1,t.renderOrder=-10,{mesh:t,setGlow(s){e.uPower.value=s},setGlowDirection(s,r,i){e.uGlowDir.value.set(s,r,i).normalize()}}}const ot=`
  uniform vec3 uNear;
  uniform vec3 uFar;
  uniform float uLightSide;
  varying vec2 vUv;
  varying vec3 vW;
  void main() {
    float r = length(vUv - 0.5) * 2.0;
    // lit from the same side as the sky, so the floor reads as a lit surface
    float l = clamp(0.58 - vW.x / 120.0, 0.0, 1.0);
    // uLightSide scales how much the floor follows the sky's lit side
    vec3 col = mix(uNear, uFar, smoothstep(0.0, 0.85, r)) * (1.0 - uLightSide * 0.30 + uLightSide * 0.60 * l);
    // a touch deeper right under the model, so the low lines always have a ground
    col *= 1.0 - 0.17 * exp(-dot(vW.xz, vW.xz) / 320.0);
    float a = (1.0 - smoothstep(0.10, 0.66, r)) * 0.96;
    gl_FragColor = vec4(col, a);
  }
`;function at(o){const e=new W(new te(260,260),new R({uniforms:{uNear:{value:new P(o.groundNear)},uFar:{value:new P(o.groundFar)},uLightSide:{value:o.groundLightSide}},vertexShader:"varying vec2 vUv; varying vec3 vW; void main(){ vUv = uv; vW = (modelMatrix * vec4(position,1.0)).xyz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:ot,transparent:!0,depthWrite:!1,side:ie}));e.rotation.x=-Math.PI/2,e.position.y=-.02,e.renderOrder=-5;const t=new W(new te(46,40),new R({uniforms:{uA:{value:o.shadowAlpha},uTint:{value:new P(...o.shadowColor)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
        varying vec2 vUv; uniform float uA; uniform vec3 uTint;
        void main(){
          vec2 p = (vUv - 0.5) * 2.0;
          float d = length(p * vec2(0.82, 1.0));
          gl_FragColor = vec4(uTint, smoothstep(1.0, 0.05, d) * uA);
        }`,transparent:!0,depthWrite:!1,side:ie}));return t.rotation.x=-Math.PI/2,t.position.y=.005,t.renderOrder=-4,{ground:e,shadow:t}}function lt(o,{extent:e=46,step:t=2.6}={}){const s=o.gridColor,r=o.gridOpacity,i=[],a=[],l=[],n=[],F=Math.round(e/t),w=(v,f,D,T)=>{const B=Math.hypot(v,f),b=Math.hypot(D,T),A=Math.max(0,1-B/e)**1.6,O=Math.max(0,1-b/e)**1.6,U=Math.min(.95,B/e)*.7,L=Math.min(.95,b/e)*.7;i.push(v,0,f,D,0,T),a.push(0,1),l.push(U,L),n.push(A,O)};for(let v=-F;v<=F;v+=1){const f=v*t;Math.abs(f)>16?(w(f,-e,f,e),w(-e,f,e,f)):(w(f,-e,f,-12),w(f,12,f,e),w(-e,f,-18,f),w(18,f,e,f))}const m=new oe;m.setAttribute("position",new E(i,3)),m.setAttribute("aT",new E(a,1)),m.setAttribute("aOff",new E(l,1)),m.setAttribute("aFade",new E(n,1));const M=Ve({color:s,opacity:r,head:0}),p=new ke(m,M);return p.frustumCulled=!1,{lines:p,material:M}}const S=(o,e=0,t=1)=>o<e?e:o>t?t:o,G=o=>{const e=S(o);return e*e*(3-2*e)},re=o=>1-Math.pow(1-S(o),3),I=(o,e,t)=>o+(e-o)*t,nt={uniforms:{tDiffuse:{value:null},uTime:{value:0},uVignette:{value:.3},uGrain:{value:.01},uShadowTint:{value:new x(.92,1.02,.97)},uHighTint:{value:new x(1.04,1,.94)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
    varying vec2 vUv;
    uniform sampler2D tDiffuse;
    uniform float uTime;
    uniform float uVignette;
    uniform float uGrain;
    uniform vec3 uShadowTint;
    uniform vec3 uHighTint;
    void main() {
      vec4 c = texture2D(tDiffuse, vUv);
      vec2 p = vUv - 0.5;
      float v = pow(length(p * vec2(1.12, 1.0)) * 1.42, 2.1);
      c.rgb *= 1.0 - v * uVignette;
      // shadows toward the site's green, highlights toward the sand of the lines
      float l = dot(c.rgb, vec3(0.299, 0.587, 0.114));
      c.rgb = mix(c.rgb * uShadowTint, c.rgb * uHighTint, smoothstep(0.15, 0.75, l));
      float n = fract(sin(dot(vUv * (uTime + 1.0), vec2(12.9898, 78.233))) * 43758.5453);
      c.rgb += (n - 0.5) * uGrain;
      gl_FragColor = c;
    }
  `};function ht(o,e){if(!e||!e.palette||!e.shots||!e.createObject)throw new Error("createLightScene needs a site: { palette, shots, createObject }");const t=e.palette,s=e.introTo??.7,r=e.introSeconds??2.6;Qe(t);const i=new He({canvas:o,antialias:!0,alpha:!1,stencil:!1});i.toneMapping=ae,i.toneMappingExposure=t.exposure,i.setClearColor(new P(t.clear),1);const a=new We,l=new je(38,1,.6,300),n=rt(t);a.add(n.mesh);const{ground:F,shadow:w}=at(t);a.add(F,w);const m=lt(t,{});a.add(m.lines);const M=e.createObject(t);a.add(M.root);let p=1,v=1,f=!1,D=!0,T=0,B=0,b=0,A=0,O=!1,U=0,L=0,K=null,V=null;const C=new Je(i);C.addPass(new Ze(a,l));const Y=new N(new _(720,450),t.bloom.strength,t.bloom.radius,t.bloom.threshold);C.addPass(Y);const k=new ne(nt);k.uniforms.uVignette.value=t.grade.vignette,k.uniforms.uGrain.value=t.grade.grain,C.addPass(k),C.addPass(new tt);const ue=1.5;function J(u,c){p=Math.max(1,Math.floor(u)),v=Math.max(1,Math.floor(c));const h=Number(new URLSearchParams(window.location.search).get("q")),d=h>.3&&h<=1?h:1,g=Math.min(window.devicePixelRatio||1,ue)*d;i.setPixelRatio(g),i.setSize(p,v,!1),C.setPixelRatio(g),C.setSize(p,v),f=p/v<.95,l.fov=f?50:38,l.aspect=p/v,l.updateProjectionMatrix(),Y.resolution.set(p*.5,v*.5)}function he(u){const c=!D&&e.shotsLtr?e.shotsLtr:e.shots;for(let h=0;h<c.length-1;h+=1){const d=c[h],g=c[h+1];if(u<=g.p||h===c.length-2){const y=G(S((u-d.p)/(g.p-d.p)));return{r:I(d.r,g.r,y),elev:I(d.elev,g.elev,y),az:I(d.az,g.az,y),tx:I(d.tx,g.tx,y),ty:I(d.ty,g.ty,y)}}}return c[0]}const Z=new x,$=new x,ee=()=>p<=650&&p/Math.max(1,window.innerWidth)>.88;function fe(u){V!=null?b=V:b+=u,V!=null?T=B:T+=(B-T)*Math.min(1,u*5),A||(A=performance.now());const c=K??(O?r:(performance.now()-A)/1e3),h=re(S(c/r));L=s*h+(1-s)*G(S(T/.6)),M.setBuild(L),M.setPower(S((L-.18)/.72),b),M.setIdle(b),m.material.uniforms.uReveal.value=.55+.55*G(S(T/.5)),e.fullWidthArt&&!ee()&&n.setGlowDirection(D?-.91:.91,.065,.39),n.setGlow((e.fullWidthArt?.75:.42)+.2*G(S((T-.2)/.8)));const d=he(T);U=d.az+Math.sin(b*.17)*.03;const g=d.elev+Math.sin(b*.12+1.1)*.004,y=ee(),be=p/v,Ce=Math.max(1,(y?.95:.87)/be),X=(d.r+Math.sin(b*.09)*.25)*Ce*(y?(D?e.mobileRadius:e.mobileRadiusLtr)??1:1),Se=y?e.fullWidthArt?0:d.tx*.4:d.tx,_e=d.ty+(y?e.mobileLift??0:0);Z.set(Se,_e,0),$.set(Math.sin(U)*Math.cos(g)*X,Math.sin(g)*X+1.6,Math.cos(U)*Math.cos(g)*X),l.position.copy($),l.lookAt(Z),k.uniforms.uTime.value=Math.floor(b*24)/24,C.render()}function ce(u){const h=(u==="price"?new x(2.4,7.4,4):new x(-2.2,7.2,.6)).project(l);return{x:(h.x*.5+.5)*p,y:(-h.y*.5+.5)*v,visible:h.z>-1&&h.z<1}}function de(u){B=S(u)}function me(u){K=u}function pe(u){V=u}function ge(){O=!0,A=-r*1e3}function ve(){}function we(u){D=!!u}function xe(){if(O)return 1;const u=A?(performance.now()-A)/1e3:0;return s*re(S(u/r))+(1-s)*G(S(T/.6))}function Me(){return U}function Te(){var u;a.traverse(c=>{var h,d;(h=c.geometry)==null||h.dispose(),Array.isArray(c.material)?c.material.forEach(g=>g.dispose()):(d=c.material)==null||d.dispose()}),C.passes.forEach(c=>{var h;return(h=c.dispose)==null?void 0:h.call(c)}),(u=C.dispose)==null||u.call(C),i.dispose()}return J(1,1),{setSize:J,setTheme:ve,setMirror:we,setProgress:de,setForcedIntro:me,setForcedClock:pe,skipIntro:ge,render:fe,project:ce,getAzimuth:Me,getBuild:xe,dispose:Te}}export{ht as createLightScene};
