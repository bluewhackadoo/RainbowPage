// pGAUNTLET: what the four special powers look like. Each hero owns one set of pieces, built once and reused.
import * as T from 'three';
import { HEROES, solid } from './sim.js';

const TAU = Math.PI * 2, rnd = (a, b) => a + Math.random() * (b - a), ease = (a, b, x) => { x = Math.max(0, Math.min(1, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
const M = new T.Matrix4(), Q = new T.Quaternion(), E = new T.Euler(), P = new T.Vector3(), SC = new T.Vector3(), C = new T.Color();
const NOISE = `float h1(float n){ return fract(sin(n*127.1)*43758.5453); } float h2(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
   float n2(vec2 p){ vec2 i=floor(p), f=fract(p); f*=f*(3.-2.*f); return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y); }
   float fbm(vec2 p){ return n2(p)*.55+n2(p*2.1+7.)*.3+n2(p*4.3+3.)*.15; }`;
const VERT = 'varying vec2 u; void main(){ u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }';

export function createSpecials(scene, { low, sparks }) {
   const shader = (frag, add = true, extra = {}) => new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, blending: add ? T.AdditiveBlending : T.NormalBlending, uniforms: { k: { value: 0 }, t: { value: 0 }, seed: { value: 0 }, c: { value: new T.Color() }, ...extra }, vertexShader: VERT, fragmentShader: `varying vec2 u; uniform float k,t,seed; uniform vec3 c; ${NOISE} void main(){ ${frag} }` });
   const mesh = (geo, mat, order = 0) => { const m = new T.Mesh(geo, mat); m.visible = false; m.frustumCulled = false; m.renderOrder = order; scene.add(m); return m; };
   const floor = (r, frag, add) => { const m = mesh(new T.PlaneGeometry(r * 2, r * 2), shader(`vec2 p=(u-.5)*2.; float r=length(p)*${r.toFixed(1)}, a=atan(p.y,p.x); ${frag}`, add), 1); m.rotation.x = -Math.PI / 2; m.position.y = .07; return m; };
   const many = (geo, mat, n, shadow = true) => { const m = new T.InstancedMesh(geo, mat, n); m.count = 0; m.frustumCulled = false; m.castShadow = shadow && !low; m.receiveShadow = true; scene.add(m); return m; };
   const put = (m, x, y, z, sx, sy, sz) => { if (m.count < m.instanceMatrix.count) m.setMatrixAt(m.count++, M.compose(P.set(x, y, z), Q.setFromEuler(E), SC.set(sx, sy, sz))); };
   const facet = g => { g = g.index ? g.toNonIndexed() : g; g.computeVertexNormals(); return g; };

   // Warrior, Cleave: the floor splits into glowing cracks, slabs burst up along them, stones rain down
   const crack = floor(11, `float g=0.,hot=0.; for(int l=0;l<2;l++){ float n=l==0?9.:17., st=l==0?.2:2.6, w0=l==0?.34:.17, q=a+(fbm(vec2(r*.55+seed,float(l)*9.))-.5)*1.15+seed, s=q/6.28318*n, id=mod(floor(s),n)+float(l)*31., len=mix(5.,10.5,h1(id+seed)), d=abs(fract(s)-.5)*6.28318/n*r, w=w0*(1.-r/len)*(.6+.8*n2(vec2(r*3.,id))); if(r>st && r<len*smoothstep(0.,.07,k)){ float e=smoothstep(w,w*.35,d); g=max(g,e); hot=max(hot,e*smoothstep(w*1.1,0.,d)); } g=max(g,0.); hot+=.12*exp(-d*2.2)*step(r,len*smoothstep(0.,.07,k))*step(st,r); }
      g=max(g,smoothstep(1.5,.6,r+fbm(p*20.)*.8)); float cool=1.-smoothstep(.1,.75,k), out1=1.-smoothstep(.75,1.,k); vec3 col=mix(vec3(.02,.012,.01),mix(vec3(1.6,.25,.03),vec3(1.9,.8,.22),hot*cool),cool*clamp(hot*1.4,0.,1.)); gl_FragColor=vec4(col,clamp(g+hot*cool,0.,1.)*out1);`, false);
   const stoneMat = new T.MeshStandardMaterial({ color: 0x6a5c50, roughness: .92, flatShading: true }), slabs = many(facet(new T.ConeGeometry(.5, 1.5, 5, 1)), stoneMat, 40), rocks = many(facet(new T.IcosahedronGeometry(.3, 0)), stoneMat, low ? 60 : 150), stones = [];
   const dust = mesh(new T.CylinderGeometry(1, 1, 1, 48, 1, true), shader('float n=fbm(vec2(u.x*22.+seed,u.y*2.5-t*1.5)); float a=smoothstep(.25,.75,n+.35-u.y*.75)*(1.-u.y)*(1.-k)*.75; gl_FragColor=vec4(c*(.6+n*.6),a);', false), 2);
   // Elf, Volley: she spins inside a whirlwind of leaves
   const wind = [0, 1].map(i => mesh(new T.CylinderGeometry(3.6 - i * 1.4, .7 - i * .2, 4.6 - i, 48, 12, true), shader(`float s=u.x*${3 + i * 2}.+u.y*1.7-t*${(2.4 + i).toFixed(1)}; float b=pow(.5+.5*sin(s*6.28318),7.)+.55*pow(.5+.5*sin(s*18.85+2.),16.); b*=.55+.7*n2(vec2(u.x*14.-t*9.,u.y*4.)); gl_FragColor=vec4(c*b*sin(u.y*3.14159)*smoothstep(0.,.12,k)*(1.-smoothstep(.45,1.,k)),1.);`), 3));
   const leafGeo = new T.BufferGeometry(); leafGeo.setAttribute('position', new T.Float32BufferAttribute([0, 0, .26, .09, .03, 0, -.09, .03, 0, -.09, .03, 0, .09, .03, 0, 0, 0, -.2], 3)); leafGeo.computeVertexNormals();
   const leaves = many(leafGeo, new T.MeshStandardMaterial({ color: 0x5fae48, emissive: 0x1d5a20, emissiveIntensity: .9, side: T.DoubleSide, roughness: .7 }), low ? 40 : 110, false), leaf = [];
   // Valkyrie, Rally: a shaft of light, and two great wings of light opening at her back
   const ray = 'float s=.5+.5*sin(u.x*37.7+sin(t*1.3)*2.)*sin(u.x*81.7-t*2.); float a=pow(max(0.,1.-u.y),1.3)*(.35+.65*s)*smoothstep(0.,.08,k)*(1.-smoothstep(.5,1.,k)); gl_FragColor=vec4(c*a,1.);';
   const shafts = [0, 1, 2, 3].map(() => mesh(new T.CylinderGeometry(1.5, 1.15, 13, 36, 1, true), shader(ray), 3));
   const burst = floor(9, 'float q=a+t*.25, b=pow(.5+.5*cos(q*12.),9.)+.6*pow(.5+.5*cos(q*12.+3.14159),26.); float grow=9.*smoothstep(0.,.22,k); b*=smoothstep(grow,grow*.35,r)*smoothstep(.5,1.6,r); gl_FragColor=vec4(c*b*.8*(1.-smoothstep(.4,1.,k)),1.);', true);
   const plume = (() => { const s = new T.Shape(); s.moveTo(0, -.09); s.quadraticCurveTo(.7, -.24, 1, .02); s.quadraticCurveTo(.6, .16, 0, .09); return new T.ShapeGeometry(s, 8); })();
   const wings = new T.InstancedMesh(plume, new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending, uniforms: { k: { value: 0 }, c: { value: new T.Color() } }, vertexShader: 'varying vec2 q; void main(){ q=position.xy; gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.); }', fragmentShader: 'varying vec2 q; uniform float k; uniform vec3 c; void main(){ float rib=exp(-abs(q.y)*42.), v=.5+.5*sin((q.x*1.4-abs(q.y)*3.)*46.); gl_FragColor=vec4((c*(.3+.28*v)+vec3(1.,.9,.7)*rib*.55)*(.35+q.x*.75)*k,1.); }' }), 60); wings.frustumCulled = false; wings.visible = false; wings.renderOrder = 4; scene.add(wings);
   // Wizard, Freeze: frost creeps over the floor and spears of ice burst out in rings. They stand until the cold breaks.
   const frost = floor(14, `float edge=14.*smoothstep(0.,1.,k)+ (fbm(p*9.+seed)-.5)*3.; float e=0.; vec2 g=p*13.; vec2 i=floor(g), f=fract(g); float d1=9.,d2=9.; for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++){ vec2 o=vec2(x,y); vec2 q=o+vec2(h2(i+o+seed),h2(i+o+seed+17.))-f; float d=length(q); if(d<d1){d2=d1;d1=d;} else if(d<d2) d2=d; }
      float vein=smoothstep(.12,0.,d2-d1), fern=pow(.5+.5*sin(a*26.+sin(r*3.)*1.3),6.)*.5, rim=smoothstep(1.4,0.,abs(r-edge)); float in1=smoothstep(edge+.2,edge-1.2,r); float a1=in1*(.2+.5*vein+.3*fern*fbm(p*30.))+rim*.7*step(r,edge+.6)*(1.-smoothstep(.9,1.,k)); gl_FragColor=vec4(mix(vec3(.25,.5,.85),vec3(.95,1.25,1.6),vein+rim*.6),clamp(a1,0.,.85)*c.r);`, false);
   const iceMat = new T.MeshStandardMaterial({ color: 0xa8d8ff, emissive: 0x2a6ab8, emissiveIntensity: .75, roughness: .12, metalness: .1, transparent: true, opacity: .86, flatShading: true }), iceGeo = facet(new T.ConeGeometry(.32, 1.9, 6, 1)); iceGeo.translate(0, .95, 0); const ice = many(iceGeo, iceMat, low ? 90 : 240), spears = []; let cold = 9, thaw = 9;

   const cast = [0, 0, 0, 0].map(() => ({ on: false, age: 0, x: 0, z: 0 })), set = (m, x, z, hex, power = 1) => { m.position.x = x; m.position.z = z; const w = m.material.uniforms; w.seed.value = Math.random() * 40; if (hex !== undefined) w.c.value.set(hex).multiplyScalar(power); m.visible = true; };
   const chip = (x, z, n, speed, size, up = 1) => { for (let i = 0; i < n && stones.length < rocks.instanceMatrix.count; i++) { const a = Math.random() * TAU, s = speed * rnd(.35, 1); stones.push({ x, y: rnd(.2, 1.1), z, vx: Math.cos(a) * s, vy: speed * rnd(.7, 1.3) * up, vz: Math.sin(a) * s, r: size * rnd(.5, 1.3), a: Math.random() * 6, w: rnd(-9, 9), t: 0 }); } };
   const slabList = [];
   return {
      chip,
      go(slot, x, z, S) {
         const me = cast[slot]; me.on = true; me.age = 0; me.x = x; me.z = z; const open = (a, b) => !solid(S.map, a, b);
         if (slot === 0) {
            set(crack, x, z); set(dust, x, z, 0x8a7460, .5); slabList.length = 0;
            for (let i = 0; i < 34; i++) { const r = 1.8 + (i / 34) ** .8 * 7, a = i * 2.39996 + rnd(-.2, .2), px = x + Math.cos(a) * r, pz = z + Math.sin(a) * r; if (open(px, pz)) slabList.push({ x: px, z: pz, a, r, s: rnd(.6, 1.25) * (1.15 - r / 14), lean: rnd(.35, .75), y: rnd(0, 6) }); }
            chip(x, z, low ? 25 : 70, 9, .8); sparks.burst(x, .4, z, 90, 15, .5, .9, 0xff7a28); sparks.burst(x, .3, z, 50, 8, .3, 1.3, 0xffc070, 1.8, 9);
         } else if (slot === 1) {
            wind.forEach((m, i) => { set(m, x, z, i ? 0xeaffd0 : HEROES[1].color, i ? .75 : 1); m.position.y = 2.1; }); leaf.length = 0;
            for (let i = 0; i < leaves.instanceMatrix.count; i++) leaf.push({ a: Math.random() * TAU, r: rnd(.4, 1.4), y: rnd(0, 1.5), up: rnd(1, 4.2), out: rnd(2, 9), w: rnd(5, 11), t: rnd(0, 6), s: rnd(.8, 1.6) });
            sparks.burst(x, 1, z, 60, 13, .3, .7, 0xb8ff90);
         } else if (slot === 2) {
            let n = 0; for (const h of S.heroes) if (h) { const m = shafts[n++]; set(m, h.x, h.y, h.slot === 2 ? 0xbfe0ff : 0xffe2a0, h.slot === 2 ? .45 : .5); m.position.y = 6.5; m.slot = h.slot; sparks.burst(h.x, .3, h.y, 34, 2.2, .42, 1.3, 0xffe6a8, 3, -1); }
            set(burst, x, z, 0xffdc90, .6); wings.visible = true; wings.material.uniforms.c.value.set(HEROES[2].color).lerp(C.set(0xffffff), .35);
         } else {
            set(frost, x, z, 0xffffff); cold = 0; thaw = 9; spears.length = 0;
            for (let i = 0; i < (low ? 45 : 130); i++) { const r = 1.7 + (i / 130 * (low ? 2.9 : 1)) ** .62 * 11.5, a = i * 2.39996 + rnd(-.25, .25), px = x + Math.cos(a) * r, pz = z + Math.sin(a) * r; if (open(px, pz)) spears.push({ x: px, z: pz, a, r, s: rnd(.45, 1.15), lean: rnd(.1, .6), y: rnd(0, 6) }); }
            sparks.burst(x, 1, z, 110, 16, .32, 1.1, 0xbfe6ff, .6, 3); sparks.burst(x, 2, z, 60, 6, .2, 2.2, 0xffffff, 1.4, 1.5);
         }
      },
      tick(dt, t, S) {
         for (const o of cast) if (o.on) o.age += dt; const [w, e, v, z] = cast;
         // stones fly, bounce once and settle
         rocks.count = 0; for (let i = stones.length; i--;) { const s = stones[i]; if ((s.t += dt) > 2.2) { stones.splice(i, 1); continue; } s.vy -= 24 * dt; s.x += s.vx * dt; s.z += s.vz * dt; s.y += s.vy * dt; if (solid(S.map, s.x, s.z)) { s.vx *= -.4; s.vz *= -.4; s.x += s.vx * dt * 2; s.z += s.vz * dt * 2; } if (s.y < s.r * .2) { s.y = s.r * .2; s.vy = Math.abs(s.vy) > 3 ? -s.vy * .32 : 0; s.vx *= .55; s.vz *= .55; s.w *= .5; } s.a += s.w * dt; E.set(s.a, s.a * .7, 0); const q = s.r * (1 - ease(1.6, 2.2, s.t)); put(rocks, s.x, s.y, s.z, q, q * .8, q); }
         slabs.count = 0; if (w.on) {
            const k = w.age / 3; crack.material.uniforms.k.value = k; const d = Math.min(1, w.age / .9), r = 1 + (1 - (1 - d) ** 3) * 10.5; dust.scale.set(r, 1.9, r); dust.position.y = .95; dust.material.uniforms.k.value = d; dust.material.uniforms.t.value = t; dust.visible = d < 1;
            for (const s of slabList) { const a = w.age - s.r * .022, up = ease(0, .1, a) * (1 - ease(1.3, 2, a)); if (up > 0) { E.set(Math.sin(s.a) * s.lean, s.y, -Math.cos(s.a) * s.lean); put(slabs, s.x, (up - 1) * 1.3 * s.s + .45 * s.s, s.z, s.s, s.s * 1.15, s.s); } }
            if (k >= 1) w.on = crack.visible = dust.visible = false;
         }
         leaves.count = 0; if (e.on) {
            const h = S.heroes[1], k = e.age / 1.15; if (h) { e.x = h.x; e.z = h.y; }
            wind.forEach((m, i) => { m.position.x = e.x; m.position.z = e.z; const g = .55 + ease(0, .5, k) * (.75 + i * .2); m.scale.set(g, 1, g); m.material.uniforms.k.value = k; m.material.uniforms.t.value = t; });
            for (const l of leaf) { l.a += l.w * dt * (1 - k * .6); l.r += l.out * dt * (.35 + k); l.y += l.up * dt * (1 - k * 1.5); const q = l.s * ease(0, .1, k) * (1 - ease(.7, 1, k)); E.set(t * 9 + l.t, l.a, t * 7 + l.t); put(leaves, e.x + Math.cos(l.a) * l.r, Math.max(.1, l.y), e.z + Math.sin(l.a) * l.r, q, q, q); }
            if (k >= 1) { e.on = false; wind.forEach(m => m.visible = false); leaves.count = 0; }
         }
         if (v.on) {
            const k = v.age / 1.7, h = S.heroes[2]; if (h) { v.x = h.x; v.z = h.y; v.a = h.a; }
            for (const m of shafts) if (m.visible) { const o = S.heroes[m.slot]; if (o) { m.position.x = o.x; m.position.z = o.y; } m.material.uniforms.k.value = k; m.material.uniforms.t.value = t; }
            burst.material.uniforms.k.value = k; burst.material.uniforms.t.value = t;
            // Three rows of feathers on each side fan out from the shoulder, then fold as they fade
            const spread = ease(0, .16, k) * (1 - ease(.72, 1, k) * .5), beat = Math.sin(v.age * 5) * .1; wings.material.uniforms.k.value = ease(0, .1, k) * (1 - ease(.6, 1, k)) * .42; let n = 0; const face = Math.PI / 2 - (v.a || 0), S0 = Math.sin(face), C0 = Math.cos(face);
            for (const s of [-1, 1]) for (let row = 0; row < 3; row++) for (let i = 0; i < 10; i++) {
               const f = i / 9, fan = (-1.15 + f * 1.75 * spread + row * .07), len = (2.1 + Math.sin(f * 2.6 + .3) * 2) * (1 - row * .27) * (.35 + .65 * spread), sx = s * (.3 + f * 1.15 * spread), y = 2.5 + f * .75 + beat * f * 2 + row * .07, sz = -.35 - (1 - f) * .15;
               const dx = s * Math.cos(fan), dz = Math.sin(fan) * .85, yaw = Math.atan2(-dz, dx); // lies nearly flat, so it reads from above
               E.set(-Math.PI / 2 + .28, 0, 0); Q.setFromEuler(E); const q2 = new T.Quaternion().setFromAxisAngle(P.set(0, 1, 0), yaw + face); Q.premultiply(q2); M.compose(P.set(v.x + sx * C0 + sz * S0, y, v.z + sz * C0 - sx * S0), Q, SC.set(len, len * .85, len)); wings.setMatrixAt(n++, M);
            }
            wings.instanceMatrix.needsUpdate = true;
            if (k >= 1) { v.on = wings.visible = burst.visible = false; for (const m of shafts) m.visible = false; }
         }
         ice.count = 0; if (z.on) {
            cold += dt; if (thaw > 5 && cold > .6 && !(S.freeze > 0)) { thaw = 0; for (const s of spears) if (Math.random() < .5) sparks.burst(s.x, .8, s.z, 3, 5, .2, .6, 0xc8ecff); }
            if (thaw < 5) thaw += dt; const gone = thaw < 5 ? ease(0, .45, thaw) : 0;
            frost.material.uniforms.k.value = Math.min(1, cold / .55); frost.material.uniforms.c.value.setScalar(1 - gone);
            for (const s of spears) { const a = cold - s.r * .034, up = a <= 0 ? 0 : a < .12 ? (a / .12) * 1.18 : 1 + .18 * Math.exp(-(a - .12) * 14); if (up <= 0) continue; const q = s.s * (1 - gone * .8); E.set(Math.sin(s.a) * s.lean, s.y, -Math.cos(s.a) * s.lean); put(ice, s.x, -gone * 1.2, s.z, q, q * up, q); }
            if (S.freeze > 0) for (const f of S.foes) if (f.hp > 0 && f.type < 4 && ice.count < ice.instanceMatrix.count - 3) for (let i = 0; i < 3; i++) { const a = f.id + i * 2.1; E.set(Math.sin(a) * -.3, a, Math.cos(a) * .3); put(ice, f.x + Math.cos(a) * .55, 0, f.y + Math.sin(a) * .55, .6, .55 + (f.id * 7 + i) % 3 * .15, .6); } // rime round the feet of everything caught
            if (thaw < 5 && gone >= 1) { z.on = frost.visible = false; ice.count = 0; }
         }
         for (const m of [rocks, slabs, leaves, ice]) { m.visible = m.count > 0; m.instanceMatrix.needsUpdate = true; }
      },
   };
}
