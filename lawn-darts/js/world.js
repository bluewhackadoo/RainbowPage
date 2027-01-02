// Lawn Darts '88: the yard. Sky, grass, fences, houses and everything breakable.
import * as T from 'three';
import { part, merge, ball, cap, cyl, box, tor } from './people.js';
const R = (a, b) => a + Math.random() * (b - a);
export const SKIES = {
   gold: { top: 0x3d63b8, mid: 0xff9a5a, low: 0xffdf8a, sun: 0xfff0b0, sun2: 0xff7a3c, light: 0xffd2a0, li: 3.1, hemi: 0xa9c4ff, ground: 0x6a7a3a, hi: 1.25, fog: 0xf0a878, grass: 0x5f9a2c, tip: 0xb9d24e, stars: 0, sunY: .17, hill: 0x6a4a78, hill2: 0x8f5f80, exp: 1 },
   dusk: { top: 0x1b1050, mid: 0xd63a86, low: 0xffa05a, sun: 0xffe66a, sun2: 0xff2f86, light: 0xffa98a, li: 2.6, hemi: 0x9a8aff, ground: 0x4a4a58, hi: 1.25, fog: 0xa0407e, grass: 0x3d7f3a, tip: 0x9cc25a, stars: .6, sunY: .12, hill: 0x2e1650, hill2: 0x571f68, exp: 1.05 },
   night: { top: 0x05061c, mid: 0x221a5c, low: 0x6a2f86, sun: 0xf4f0ff, sun2: 0xb9b4f0, light: 0x9fb2ff, li: 1.9, hemi: 0x6a70d8, ground: 0x2a2a48, hi: 1.25, fog: 0x1c1748, grass: 0x2a6a44, tip: 0x5fa070, stars: 1, sunY: .3, moon: 1, hill: 0x0c0a26, hill2: 0x171238, exp: 1.15 },
   snow: { top: 0x5a6fa0, mid: 0xc9b8cf, low: 0xffc9b0, sun: 0xfff6e6, sun2: 0xffb09a, light: 0xffe2cf, li: 2.3, hemi: 0xc4d4ff, ground: 0x9aa4c0, hi: 1.2, fog: 0xc8c0d4, grass: 0xbfcbe0, tip: 0xf4f8ff, stars: 0, sunY: .13, hill: 0x77799c, hill2: 0x9a98b6, exp: .92, snow: 1 },
};
export const STAIN = { x0: -12, z0: -16, w: 24, d: 26 };

export function createWorld(scene, gl, { low, touch }) {
   const U = { uT: { value: 0 }, uTop: { value: new T.Color() }, uMid: { value: new T.Color() }, uLow: { value: new T.Color() }, uSun: { value: new T.Color() }, uSun2: { value: new T.Color() }, uY: { value: .12 }, uStars: { value: 0 }, uMoon: { value: 0 }, uWind: { value: 0 }, uTip: { value: new T.Color() }, uSnow: { value: 0 } };
   const sky = new T.Mesh(new T.SphereGeometry(90, 40, 24), new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, fog: false, uniforms: U, vertexShader: 'varying vec3 d; void main(){ d=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: `
      varying vec3 d; uniform vec3 uTop,uMid,uLow,uSun,uSun2; uniform float uY,uStars,uMoon,uT;
      float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5); }
      float n(vec2 p){ vec2 i=floor(p),f=fract(p); f*=f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
      void main(){ vec3 v=normalize(d); float y=max(v.y,0.); vec3 c=mix(uLow,uMid,smoothstep(0.,.2,y)); c=mix(c,uTop,smoothstep(.12,.62,y));
         float a=atan(v.x,-v.z); vec2 q=vec2(a*4.,y*18.); float cl=n(q+vec2(uT*.01,0.))*.6+n(q*2.3)*.4; cl=smoothstep(.55,.8,cl)*smoothstep(.02,.12,y)*(1.-smoothstep(.25,.5,y)); c=mix(c,mix(uSun2,uLow,.5)*1.05,cl*.45*(1.-uMoon*.6));
         vec2 s=vec2(a,v.y-uY)/(uMoon>.5?.07:.15); float r=length(s), m=smoothstep(1.,.97,r);
         float band=uMoon>.5?1.:smoothstep(-.02,.02,sin(s.y*22.+1.)*.5+.5-max(0.,.45-s.y*.9)*.75); vec3 sc=mix(uSun2,uSun,clamp(s.y*.6+.5,0.,1.));
         c=mix(c,sc*.98,m*band); c+=uSun2*.3*exp(-r*1.3)*(1.-uMoon*.55);
         vec2 g=floor(vec2(a,asin(clamp(v.y,-1.,1.)))*95.); float st=step(.9965,h(g))*smoothstep(.12,.45,v.y); c+=st*uStars*(.55+.45*sin(uT*2.+h(g+3.)*40.));
         gl_FragColor=vec4(c,1.);
         #include <tonemapping_fragment>
         #include <colorspace_fragment>
      }` })); sky.renderOrder = -10; scene.add(sky);

   const sun = new T.DirectionalLight(0xffffff, 3); sun.castShadow = true; sun.shadow.mapSize.setScalar(low ? 512 : touch ? 1024 : 2048); sun.shadow.bias = -.0005; sun.shadow.normalBias = .035; Object.assign(sun.shadow.camera, { left: -11, right: 11, top: 12, bottom: -11, near: 1, far: 50 }); sun.position.set(-7, 10, -19); sun.target.position.set(0, 0, -3); scene.add(sun, sun.target);
   const hemi = new T.HemisphereLight(0xffffff, 0x444444, 1), fill = new T.DirectionalLight(0xffd9b8, .95); fill.position.set(5, 6, 14); scene.add(hemi, fill); scene.fog = new T.Fog(0, 24, 88);

   // ---------- grass that remembers ----------
   const sc = document.createElement('canvas'); sc.width = sc.height = low ? 512 : 1024; const sx = sc.getContext('2d'); sx.fillStyle = '#000'; sx.fillRect(0, 0, sc.width, sc.height);
   const stain = new T.CanvasTexture(sc); stain.flipY = false; const px = sc.width / STAIN.w, pz = sc.height / STAIN.d;
   const US = { uStain: { value: stain }, uT: U.uT, uWind: U.uWind, uTip: U.uTip, uSnow: U.uSnow };
   const splat = (x, z, r, a = .9, col = '255,0,0') => { const cx = (x - STAIN.x0) * px, cy = (z - STAIN.z0) * pz; r *= px; sx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 4; i++) { const g = R(0, 6.28), d = i ? r * R(.5, 1.7) : 0, q = i ? r * R(.15, .45) : r; sx.fillStyle = `rgba(${col},${a})`; sx.beginPath(); sx.ellipse(cx + Math.cos(g) * d, cy + Math.sin(g) * d, q, q * R(.6, 1), g, 0, 7); sx.fill(); } stain.needsUpdate = true; };
   const wash = () => { sx.globalCompositeOperation = 'source-over'; sx.fillStyle = '#000'; sx.fillRect(0, 0, sc.width, sc.height); stain.needsUpdate = true; };
   // the lawn before and after a hit, so a replay can start clean
   const shots = {}; const keep = k => { const c = shots[k] ||= document.createElement('canvas'); c.width = sc.width; c.height = sc.height; c.getContext('2d').drawImage(sc, 0, 0); }, back = k => { if (!shots[k]) return; sx.globalCompositeOperation = 'source-over'; sx.drawImage(shots[k], 0, 0); stain.needsUpdate = true; };
   const stained = (m, blade) => { m.onBeforeCompile = s => {
      Object.assign(s.uniforms, US); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW; varying float vH; uniform float uT,uWind;').replace('#include <begin_vertex>', blade ? `#include <begin_vertex>
         vH=position.y/.16; vec3 o=(instanceMatrix*vec4(0.,0.,0.,1.)).xyz; float w=sin(o.x*.9+uT*(1.6+abs(uWind)*1.6)+o.z*.5)*.5+.5; float b=vH*vH*(.018+.05*w*(.4+abs(uWind)))*(uWind<0.?-1.:1.); vW=(instanceMatrix*vec4(transformed,1.)).xyz; mat3 gi=mat3(instanceMatrix); transformed+=(transpose(gi)*vec3(b,0.,b*.4))/max(.2,dot(gi[1],gi[1]));` : '#include <begin_vertex>\nvH=0.; vW=(modelMatrix*vec4(transformed,1.)).xyz;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vW; varying float vH; uniform sampler2D uStain; uniform vec3 uTip; uniform float uSnow;\nfloat hh(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5); } float nn(vec2 p){ vec2 i=floor(p),f=fract(p); f*=f*(3.-2.*f); return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y); }')
         .replace('#include <color_fragment>', `#include <color_fragment>
         float mow=smoothstep(.45,.55,abs(fract(vW.x/2.6+.25)-.5)*2.); float pt=nn(vW.xz*.55)*.6+nn(vW.xz*2.7)*.4;
         ${blade ? 'diffuseColor.rgb=mix(diffuseColor.rgb*.5,uTip,clamp(vH,0.,1.)*.72);' : 'diffuseColor.rgb=mix(diffuseColor.rgb*.5,uTip,.16+uSnow*.55+nn(vW.xz*19.)*.12);'}
         diffuseColor.rgb*=(.86+.2*mow*(1.-uSnow))*(.74+.5*pt);
         vec4 st=texture2D(uStain,vec2((vW.x-(${STAIN.x0.toFixed(1)}))/${STAIN.w.toFixed(1)},(vW.z-(${STAIN.z0.toFixed(1)}))/${STAIN.d.toFixed(1)})); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.42,.004,.012),clamp(st.r*1.2,0.,.96)); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.025,.02,.02),clamp(st.g,0.,.9));`);
      if (blade) s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\nnormal=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz);');
   }; return m; };
   const gm = stained(new T.MeshStandardMaterial({ color: 0xffffff, roughness: .95 })), bm = stained(new T.MeshLambertMaterial({ color: 0xffffff, side: T.DoubleSide }), true);
   const ground = new T.Mesh(new T.PlaneGeometry(150, 150).rotateX(-Math.PI / 2), gm); ground.receiveShadow = true; scene.add(ground);
   const bg = new T.BufferGeometry(); bg.setAttribute('position', new T.Float32BufferAttribute([-.014, 0, 0, .014, 0, 0, -.01, .085, .006, .01, .085, .006, 0, .16, .02], 3)); bg.setAttribute('normal', new T.Float32BufferAttribute(Array(5).fill([0, 1, 0]).flat(), 3)); bg.setIndex([0, 1, 2, 1, 3, 2, 2, 3, 4]);
   const nB = low ? 9000 : touch ? 30000 : 85000, blades = new T.InstancedMesh(bg, bm, nB), M = new T.Matrix4(), Q = new T.Quaternion(), E = new T.Euler(), V = new T.Vector3(), S = new T.Vector3();
   for (let i = 0; i < nB; i++) { const k = R(.55, 1.15) * (nB < 40000 ? 1.25 : 1); blades.setMatrixAt(i, M.compose(V.set(R(-8.3, 8.3), 0, R(-11.9, 8.6)), Q.setFromEuler(E.set(R(-.3, .3), R(0, 6.28), R(-.3, .3))), S.set(k * (nB < 40000 ? 1.9 : 1.15), k * .8, k))); } blades.receiveShadow = true; blades.frustumCulled = false; scene.add(blades);

   // ---------- the neighbourhood ----------
   const mat = new T.MeshStandardMaterial({ vertexColors: true, roughness: .8 }), glow = new T.MeshBasicMaterial({ vertexColors: true, fog: false }), flat = [0, 1].map(() => new T.MeshBasicMaterial({ fog: false })), solid = [], lit = [];
   const ridge = (d, h, m, n) => { const s = new T.Shape(); s.moveTo(-90, -2); for (let i = 0; i <= n; i++) { const x = -90 + i / n * 180; s.lineTo(x, h * (.45 + .55 * Math.abs(Math.sin(i * 1.7 + d) * Math.cos(i * .63)))); } s.lineTo(90, -2); const o = new T.Mesh(new T.ShapeGeometry(s), m); o.position.z = -d; scene.add(o); const b = o.clone(); b.position.z = d; b.rotation.y = Math.PI; scene.add(b); }; ridge(80, 9, flat[1], 26); ridge(68, 5, flat[0], 44);
   const sil = []; for (let i = 0; i < 9; i++) { const x = -44 + i * 11 + R(-2, 2), z = -R(30, 46), h = R(6, 9.5); if (Math.abs(x) < 7) continue; sil.push(part(cyl(.1, .17, h, 6), 0xffffff, { p: [x, h / 2, z], r: [0, 0, R(-.07, .07)] })); for (let k = 0; k < 9; k++) { const g = k / 9 * 6.28; sil.push(part(new T.ConeGeometry(.28, 2.7, 4), 0xffffff, { p: [x + Math.cos(g) * 1.05, h - .25, z + Math.sin(g) * .8], r: [0, -g, -2.05], s: [1, 1, .3] })); } }
   for (const [x, z, w] of [[-17, -22, 8], [18, -24, 9], [-30, -26, 9], [33, -25, 8]]) { sil.push(part(box(w, 3, 5), 0xffffff, { p: [x, 1.5, z] }), part(new T.CylinderGeometry(.01, w * .62, 2.1, 4, 1), 0xffffff, { p: [x, 4, z], r: [0, .785, 0], s: [1, 1, .8] })); for (const k of [-.25, .25]) lit.push(part(box(1, .9, .05), 0xffc060, { p: [x + w * k, 1.9, z + 2.55], g: 1.2 })); }
   for (const x of [-26, 26]) sil.push(part(cyl(.13, .16, 9, 6), 0xffffff, { p: [x, 4.5, -32] }), part(box(2.4, .14, .14), 0xffffff, { p: [x, 8.3, -32] }));
   scene.add(new T.Mesh(merge(sil), flat[0])); flat[0].side = T.DoubleSide;
   // fences, dog-eared and slightly tired
   const wood = [0xa9744a, 0x9c6a42, 0xb47d50, 0x946440]; const picket = (x, z, ry) => solid.push(part(box(.2, 1.7, .03), wood[Math.random() * 4 | 0], { p: [x, .83 + R(-.02, .03), z], r: [0, ry, R(-.012, .012)] }));
   for (let x = -8.5; x <= 8.5; x += .215) picket(x, -12.2, 0); for (let z = -12.1; z < 9; z += .215) { picket(-8.6, z, 1.5708); picket(8.6, z, 1.5708); } for (const y of [.45, 1.35]) { solid.push(part(box(17.2, .1, .06), 0x7a5232, { p: [0, y, -12.24] })); for (const x of [-8.64, 8.64]) solid.push(part(box(.06, .1, 21), 0x7a5232, { p: [x, y, -1.6] })); }
   // home, behind the throwing line
   solid.push(part(box(18, 3.1, .3), 0xe9d8b4, { p: [0, 1.55, 11.4] }), part(box(19, .35, 1.9), 0x7a3a2a, { p: [0, 3.25, 11] }), part(box(19, 1.9, .2), 0x8a4432, { p: [0, 4.05, 12], r: [.7, 0, 0] }), part(box(8, .1, 2.6), 0xb9b0a4, { p: [0, .05, 10.1] }), part(box(3.3, 2.35, .1), 0xf4f0e6, { p: [-1.2, 1.25, 11.22] }), part(box(2, 1.3, .1), 0xf4f0e6, { p: [4.8, 1.75, 11.22] })); for (let y = .25; y < 3; y += .24) solid.push(part(box(18, .02, .02), 0xc9b792, { p: [0, y, 11.24] }));
   lit.push(part(box(1.5, 2.1, .06), 0xffb95a, { p: [-2, 1.24, 11.17], g: 1.1 }), part(box(1.5, 2.1, .06), 0xffa94a, { p: [-.4, 1.24, 11.17], g: .9 }), part(box(1.75, 1.05, .06), 0xff7ac0, { p: [4.8, 1.75, 11.17], g: 1 }));
   // lawn chairs, picnic table, satellite dish, clothes line
   const chair = (x, z, ry, c) => { const g = []; for (const s of [-.28, .28]) g.push(part(tor(.24, .014, 3.14), 0xd8dde2, { p: [s, .05, 0], r: [0, 1.57, 0] }), part(cyl(.014, .014, .95, 6), 0xd8dde2, { p: [s, .62, -.28], r: [-.3, 0, 0] })); for (let i = 0; i < 6; i++) g.push(part(box(.56, .055, .008), i % 2 ? 0xfaf6ea : c, { p: [0, .42 + i * .1, -.2 - i * .03], r: [-.3, 0, 0] }), part(box(.56, .008, .06), i % 2 ? 0xfaf6ea : c, { p: [0, .36, -.18 + i * .085] })); solid.push(merge(g).applyMatrix4(M.compose(V.set(x, 0, z), Q.setFromEuler(E.set(0, ry, 0)), S.set(1, 1, 1)))); };
   chair(-7.2, -2.2, 1.3, 0x2fbf7a); chair(-7.3, -.9, 1.7, 0xff7a2a); chair(7.3, -1.6, -1.5, 0x2f8fff); chair(3.4, 9, 3.5, 0x2fbf7a);
   const tx = 7, tz = 2.4; solid.push(part(box(1, .06, 2.2), 0xa86a3c, { p: [tx, .76, tz] }), part(box(.9, .01, 1.5), 0xe8302a, { p: [tx, .797, tz] })); for (let i = 0; i < 9; i++) solid.push(part(box(.1, .012, 1.5), 0xfff6e6, { p: [tx - .4 + (i % 5) * .2, .799, tz] })); for (const s of [-.75, .75]) solid.push(part(box(.35, .05, 2.2), 0xa86a3c, { p: [tx + s, .44, tz] }), part(box(.08, .9, .08), 0x8a5530, { p: [tx + s * .55, .4, tz - .7], r: [0, 0, s * .8] }), part(box(.08, .9, .08), 0x8a5530, { p: [tx + s * .55, .4, tz + .7], r: [0, 0, s * .8] }));
   solid.push(part(cyl(.05, .05, .2), 0xf0c030, { p: [tx + .2, .9, tz + .3] }), part(cyl(.05, .05, .2), 0xd02a20, { p: [tx + .05, .9, tz + .4] }), part(ball(.17), 0xfaf4e0, { p: [tx - .1, .84, tz - .3], s: [1, .55, 1] }), part(cyl(.05, .05, 2.3), 0x9aa0a8, { p: [-7.6, 1.15, 7.6] }), part(new T.SphereGeometry(1.05, 20, 10, 0, 6.283, 0, 1.05), 0xe4e6ea, { p: [-7.35, 2.75, 7.3], r: [-2.3, 0, -.4], s: [1, .5, 1] }));
   mat.side = T.DoubleSide; const yard = new T.Mesh(merge(solid), mat); yard.castShadow = yard.receiveShadow = true; scene.add(yard); const litM = new T.Mesh(merge(lit), glow); scene.add(litM);
   // string lights
   const bulbs = [], wire = []; const string = (a, b, n, sag) => { let p; for (let i = 0; i <= n; i++) { const u = i / n, q = new T.Vector3().lerpVectors(a, b, u); q.y -= Math.sin(u * 3.1416) * sag; if (p) { const l = p.distanceTo(q), m = new T.Mesh(cyl(.008, .008, l, 4)); m.position.lerpVectors(p, q, .5); m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), q.clone().sub(p).normalize()); m.updateMatrix(); wire.push(part(m.geometry, 0x17131c).applyMatrix4(m.matrix)); } if (i && i < n) bulbs.push(part(ball(.055, 8), [0xff5a4a, 0xffd24a, 0x4affb0, 0x4ab4ff, 0xff6ad0][i % 5], { p: [q.x, q.y - .07, q.z], g: 1.9 })); p = q; } };
   const pole = (x, z) => solid2.push(part(cyl(.04, .05, 3.4), 0x6a4a30, { p: [x, 1.7, z] })), solid2 = []; for (const x of [-8.4, 8.4]) for (const z of [-11.9, -3, 6]) pole(x, z); scene.add(new T.Mesh(merge(solid2), mat));
   const v3 = (x, y, z) => new T.Vector3(x, y, z); for (const x of [-8.4, 8.4]) { string(v3(x, 3.35, -11.9), v3(x, 3.35, -3), 15, .6); string(v3(x, 3.35, -3), v3(x, 3.35, 6), 15, .6); } string(v3(-8.4, 3.35, -11.9), v3(8.4, 3.35, -11.9), 26, .8);
   scene.add(new T.Mesh(merge(wire), mat), new T.Mesh(merge(bulbs), glow));
   const lampL = new T.PointLight(0xffb070, 0, 16, 1.5); lampL.position.set(-1.2, 2.2, 9.6); scene.add(lampL);

   // ---------- breakables ----------
   const tri = k => part(new T.ConeGeometry(.17, .34, 14), k, { p: [0, .52, 0] });
   const PG = {
      gnome: () => [part(cyl(.13, .17, .26), 0x2f5fd0, { p: [0, .15, 0] }), part(cyl(.172, .172, .045), 0x2a1a12, { p: [0, .13, 0] }), part(box(.06, .05, .02), 0xffd23a, { p: [0, .13, .17] }), part(ball(.105), 0xf0b090, { p: [0, .36, 0] }), part(new T.ConeGeometry(.12, .24, 12), 0xfbfbf4, { p: [0, .25, .065], r: [3.3, 0, 0], s: [1, 1, .6] }), part(ball(.032), 0xe88a70, { p: [0, .365, .11] }), ...[-1, 1].map(x => part(ball(.014, 8), 0x140e0c, { p: [x * .04, .395, .093] })), tri(0xe8302a), ...[-1, 1].map(x => part(ball(.065), 0x3a2416, { p: [x * .07, .035, .07], s: [1, .6, 1.5] }))],
      flamingo: () => [part(ball(.16), 0xff5fa2, { p: [0, .62, 0], s: [.8, .8, 1.35] }), part(ball(.1), 0xff86bb, { p: [0, .66, -.16], s: [.9, .7, 1.3], r: [.5, 0, 0] }), part(tor(.13, .034, 3.3), 0xff5fa2, { p: [0, .77, .17], r: [0, 1.57, 1.5] }), part(cap(.034, .1), 0xff5fa2, { p: [0, .86, .05] }), part(ball(.06), 0xff5fa2, { p: [0, .94, .08], s: [.8, .9, 1.2] }), part(new T.ConeGeometry(.028, .13, 8), 0x1a1216, { p: [0, .9, .17], r: [2.2, 0, 0] }), ...[-.05, .05].map(x => part(cyl(.009, .009, .55, 6), 0xc8ccd2, { p: [x, .27, 0] }))],
      melon: () => [part(cyl(.34, .34, .05, 20), 0xf4eee0, { p: [0, .7, 0] }), part(cyl(.035, .05, .7), 0xe4dccb, { p: [0, .35, 0] }), part(cyl(.22, .25, .04), 0xe4dccb, { p: [0, .02, 0] }), part(ball(.19, 20), 0x2f8a3a, { p: [0, .89, 0], s: [1.3, 1, 1] }), ...[0, 1, 2, 3, 4, 5].map(i => part(tor(.19, .009), 0x14501e, { p: [0, .89, 0], r: [i * .52, 1.57, 0], s: [1, 1, 1.3] }))],
      cooler: () => [part(box(.66, .34, .4), 0xe0342a, { p: [0, .2, 0] }), part(box(.7, .09, .44), 0xfaf8f0, { p: [0, .41, 0] }), part(tor(.16, .016, 3.14), 0xfaf8f0, { p: [0, .44, 0] }), part(box(.34, .12, .01), 0xfaf8f0, { p: [0, .2, .205] })],
      boombox: () => [part(box(.7, .36, .17), 0x23242c, { p: [0, .3, 0] }), part(box(.68, .06, .18), 0xc4c9d0, { p: [0, .46, 0] }), ...[-.22, .22].flatMap(x => [part(cyl(.12, .12, .02, 22), 0xc4c9d0, { p: [x, .29, .088], r: [1.57, 0, 0] }), part(cyl(.1, .1, .03, 22), 0x0c0c12, { p: [x, .29, .09], r: [1.57, 0, 0] }), part(ball(.035), 0xff3fa0, { p: [x, .29, .1], s: [1, 1, .5] })]), part(box(.15, .1, .02), 0x36f0d0, { p: [0, .32, .088] }), part(tor(.16, .016, 3.14), 0xc4c9d0, { p: [0, .48, 0], s: [1.7, .8, 1] }), part(cyl(.005, .005, .5, 5), 0xd8dce2, { p: [.27, .7, -.05], r: [0, 0, -.4] }), part(box(.9, .1, .35), 0xa86a3c, { p: [0, .06, 0] })],
      grill: () => [part(ball(.34, 20), 0xc81e1a, { p: [0, .78, 0], s: [1, .62, 1] }), part(ball(.345, 20), 0xe2352a, { p: [0, .84, 0], s: [1, .66, 1] }), part(tor(.345, .016), 0xd0d5da, { p: [0, .81, 0], r: [1.57, 0, 0] }), part(cap(.018, .14), 0x1a1414, { p: [0, 1.1, 0], r: [0, 0, 1.57] }), ...[0, 2.09, 4.19].map(g => part(cyl(.016, .016, .74, 6), 0xb0b6bc, { p: [Math.cos(g) * .22, .34, Math.sin(g) * .22], r: [Math.sin(g) * -.22, 0, Math.cos(g) * .22] })), part(cap(.11, .18), 0xf4f4f0, { p: [.42, .2, 0] }), part(cyl(.04, .05, .08), 0x9aa0a6, { p: [.42, .42, 0] }), part(box(.13, .07, .01), 0xe02a20, { p: [.42, .22, .112] })],
      pool: () => [0xff5fa8, 0xffe14a, 0x3fc8ff].map((c, i) => part(tor(1.02, .085), c, { p: [0, .085 + i * .125, 0], r: [1.57, 0, 0] })).concat(part(cyl(1, 1, .02, 28), 0x53d6f0, { p: [0, .24, 0] })),
   }, pgc = {};
   const pmat = new T.MeshStandardMaterial({ vertexColors: true, roughness: .42, side: T.DoubleSide });
   const propMesh = type => { const m = new T.Mesh(pgc[type] ||= merge(PG[type]()), pmat); m.castShadow = m.receiveShadow = true; m.rotation.y = type === 'flamingo' ? R(-1.4, 1.4) : R(-.3, .3); return m; };
   const hoopGeo = merge([part(tor(1, .045), 0xffe01a, { r: [1.57, 0, 0], p: [0, .045, 0], g: 1.5 })]), hoopMat = new T.MeshBasicMaterial({ vertexColors: true }), bullGeo = merge([part(new T.RingGeometry(.13, .17, 32), 0xff2f5a, { r: [-1.57, 0, 0], p: [0, .13, 0], g: 1.5 }), part(new T.CircleGeometry(.035, 16), 0xff2f5a, { r: [-1.57, 0, 0], p: [0, .13, 0], g: 1.5 })]);
   const skate = merge([part(box(.5, .03, 1.5), 0xff3fa0, { p: [0, .09, 0], r: [0, 1.57, 0] }), ...[-.5, .5].flatMap(x => [-.15, .15].map(z => part(cyl(.05, .05, .06), 0x36f0d0, { p: [x, .05, z], r: [1.57, 0, 0] })))]);
   const hoopMesh = h => { const g = new T.Group(), r = new T.Mesh(hoopGeo, hoopMat); r.scale.set(h.r, 1, h.r); const b = new T.Mesh(bullGeo, hoopMat); g.add(r, b); if (h.amp) { const s = new T.Mesh(skate, pmat); s.castShadow = true; g.add(s); } const l = new T.PointLight(0xffd840, 1.6, 3.2, 1.6); l.position.y = .5; g.add(l); return g; };

   let cur = '', env = null; const C = new T.Color(), pm = new T.PMREMGenerator(gl);
   function set(name, wind) {
      U.uWind.value = wind; if (name === cur) return; cur = name; const K = SKIES[name];
      U.uTop.value.set(K.top); U.uMid.value.set(K.mid); U.uLow.value.set(K.low); U.uSun.value.set(K.sun); U.uSun2.value.set(K.sun2); U.uY.value = K.sunY; U.uStars.value = K.stars; U.uMoon.value = K.moon || 0; U.uTip.value.set(K.tip); U.uSnow.value = K.snow || 0;
      sun.color.set(K.light); sun.intensity = K.li; hemi.color.set(K.hemi); hemi.groundColor.set(K.ground); hemi.intensity = K.hi; scene.fog.color.set(K.fog); gm.color.set(K.grass); bm.color.set(K.grass); flat[0].color.set(K.hill); flat[1].color.set(K.hill2); gl.toneMappingExposure = K.exp; lampL.intensity = K.moon ? 26 : K.stars ? 12 : 3; fill.intensity = K.moon ? .8 : 1.15;
      const es = new T.Scene(), sk = sky.clone(); es.add(sk); env?.dispose(); env = pm.fromScene(es, 0, .1, 200); scene.environment = env.texture; scene.environmentIntensity = .42;
   }
   return { set, splat, wash, keep, back, propMesh, hoopMesh, mat: new T.MeshStandardMaterial({ vertexColors: true, roughness: .68 }), tick(t) { U.uT.value = t; }, snowing: () => U.uSnow.value > 0 };
}
