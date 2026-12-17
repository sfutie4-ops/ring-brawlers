/* Eclipse Chess V12 · three.js effects engine (window.ECFX)
   One render loop at the display's own refresh rate (60/120/144/240 Hz and up),
   adaptive resolution, bloom, GPU particles, move/capture/check/victory effects,
   living idle board and smooth camera moves. Uses the game's bundled three.js. */
(() => {
  "use strict";
  const KEY = "eclipse.gfx.v2";
  const PRESETS = {
    hd: { dpr: 2, bloom: false, fx: 0.7, living: true, label: "HD" },
    uhd: { dpr: 2.5, bloom: true, fx: 0.85, living: true, label: "Ultra HD" },
    "4k": { dpr: 3, bloom: true, fx: 1, living: true, label: "4K" }
  };
  const coarse = matchMedia("(pointer: coarse)").matches;
  const reducedOS = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let S = { quality: coarse ? "hd" : "uhd", fps: 0, anim: 0.62, meter: false, motion: reducedOS ? "reduced" : "full" };
  try { Object.assign(S, JSON.parse(localStorage.getItem(KEY)) || {}); } catch {}
  S.quality = { battery: "hd", balanced: "hd", high: "uhd", ultra: "4k" }[S.quality] || S.quality;
  if (!PRESETS[S.quality]) S.quality = coarse ? "hd" : "uhd";
  if (S.fps && S.fps < 60) S.fps = 0;
  const P = () => PRESETS[S.quality];
  const calm = () => S.motion === "reduced";

  let A = null, T = null, ok = false, raw = null;
  let queue = [], dirty = true, running = false, lastTick = 0, lastFrame = 0, t0 = performance.now();
  let now = performance.now() / 1000 - t0 / 1000, autoCap = 0, dyn = 1, bloomOff = false, attract = false, attractA = 0, flipped = false;
  let shakeAmt = 0, frames = 0, meterT = 0, meterEl = null, deltas = [], slowT = 0, fastT = 0, hz = 60;
  const st = { sel: null, check: null, mateKey: "", checkT: 0, emberT: 0 };
  const noiseU = { value: null };
  const uTime = { value: 0 }, uBoost = { value: 1 }, uWind = { value: 0.12 }, uShock = { value: null };

  /* ---------- shaders ---------- */
  const PV = `attribute vec4 aP;attribute vec4 aV;attribute vec4 aC;attribute vec4 aS;attribute vec4 aE;
uniform float uTime;uniform float uBoost;uniform float uWind;varying vec2 vUv;varying vec4 vC;varying float vK;varying float vT;
void main(){float age=uTime-aP.w;float t=age/max(aV.w,1e-3);vUv=position.xy;vK=aE.x;vT=t;
if(age<0.0||t>=1.0){gl_Position=vec4(0.0,0.0,2.0,1.0);vC=vec4(0.0);return;}
float k=aS.z;vec3 p=aP.xyz+(k>1e-3?aV.xyz*(1.0-exp(-k*age))/k:aV.xyz*age);p.y-=0.5*aS.w*age*age;
if(aE.x>3.5&&aE.x<4.5){float w=age*0.35;p.x+=sin(uTime*0.6+aE.z*9.0+p.z*0.7)*w+uWind*age;p.z+=cos(uTime*0.5+aE.z*7.0+p.x*0.6)*w*0.6;}
float size=mix(aS.x,aS.y,t);vec2 c=position.xy;
if(aE.x>2.5&&aE.x<3.5){gl_Position=projectionMatrix*viewMatrix*vec4(p+vec3(c.x*size,0.0,c.y*size),1.0);}
else{vec4 mv=viewMatrix*vec4(p,1.0);
 if(aE.x>0.5&&aE.x<1.5){vec3 vel=aV.xyz*exp(-k*age)-vec3(0.0,aS.w*age,0.0);vec2 d=(viewMatrix*vec4(vel,0.0)).xy;float sp=length(d);
  d=sp>1e-4?d/sp:vec2(0.0,1.0);vec2 n=vec2(-d.y,d.x);mv.xy+=d*c.y*size*(1.0+aE.w*min(sp,2.5)*0.6)+n*c.x*size*0.75;}
 else{float a=aE.x>5.5?sin(age*4.0+aE.z*6.0)*0.35:aE.y*age+aE.z*6.2832;float cs=cos(a),sn=sin(a);mv.xy+=vec2(c.x*cs-c.y*sn,c.x*sn+c.y*cs)*size;}
 gl_Position=projectionMatrix*mv;}
float f=smoothstep(0.0,0.06,t)*(1.0-smoothstep(0.5,1.0,t));
if(aE.x>3.5&&aE.x<4.5)f*=0.55+0.45*sin(uTime*(5.0+aE.z*7.0)+aE.z*31.0);
vC=vec4(aC.rgb*uBoost,aC.a*f);}`;
  const PF = `varying vec2 vUv;varying vec4 vC;varying float vK;varying float vT;
void main(){float r=length(vUv);float a;
if(vK>2.5&&vK<3.5){float w=mix(0.12,0.4,vT);a=smoothstep(1.0,1.0-w*0.35,r)*smoothstep(1.0-w,1.0-w*0.4,r)+0.16*(1.0-r)*(1.0-vT);}
else if(vK>0.5&&vK<1.5){float q=length(vUv*vec2(1.0,0.55));a=exp(-q*q*4.5)*0.9+exp(-q*q*18.0)*0.5;}
else if(vK>1.5&&vK<2.5){a=smoothstep(1.0,0.0,r);a*=a;}
else if(vK>4.5&&vK<5.5){float an=atan(vUv.y,vUv.x)+1.5708;float e=0.42+0.3*pow(abs(cos(2.5*an)),3.0);a=smoothstep(e,e-0.12,r)+exp(-r*r*4.0)*0.35;}
else if(vK>5.5){vec2 h=vec2(vUv.x,vUv.y+0.18)*1.35;float v=pow(h.x*h.x+h.y*h.y-1.0,3.0)-h.x*h.x*h.y*h.y*h.y;a=smoothstep(0.02,-0.06,v)+exp(-r*r*4.0)*0.3;}
else{a=exp(-r*r*5.0)*0.85+exp(-r*r*26.0)*0.6;a*=1.0-smoothstep(0.82,1.0,r);}
a*=vC.a;if(a<0.004)discard;gl_FragColor=vec4(vC.rgb*a,a);
#include <colorspace_fragment>
}`;
  const RIM_V = `varying vec2 vP;void main(){vec4 w=modelMatrix*vec4(position,1.0);vP=w.xz;gl_Position=projectionMatrix*viewMatrix*w;}`;
  const RIM_F = `uniform sampler2D tN;uniform float uTime;uniform float uI;uniform float uBoost;uniform vec3 uCol;uniform vec3 uHot;varying vec2 vP;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){vec2 q=abs(vP)-vec2(4.28);float d=length(max(q,0.0))+min(max(q.x,q.y),0.0);if(d<0.0)discard;
float g=exp(-d*3.4);float fl=texture2D(tN,vP*0.06+vec2(uTime*0.012,-uTime*0.008)).r*0.6+texture2D(tN,vP*0.15-uTime*0.02).b*0.4;fl=clamp((fl-0.3)*2.2,0.0,1.0);
float a=g*(0.3+0.7*fl)*uI;if(a<0.003)discard;gl_FragColor=vec4(mix(uCol,uHot,g*fl)*a*uBoost,a);
#include <colorspace_fragment>
}`;
  const RUNE_V = `varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`;
  const RUNE_F = `uniform float uTime;uniform float uBoost;uniform vec3 uCol;uniform float uA;varying vec2 vUv;
void main(){vec2 p=vUv*2.0-1.0;float r=length(p);float an=atan(p.y,p.x);
float ring=smoothstep(0.05,0.0,abs(r-0.8));float ring2=smoothstep(0.03,0.0,abs(r-0.64))*0.55;
float ticks=step(0.55,fract((an+uTime*0.7)*16.0/6.2832))*smoothstep(0.035,0.0,abs(r-0.72));
float arcs=smoothstep(0.55,1.0,sin(an*3.0-uTime*2.4))*smoothstep(0.06,0.0,abs(r-0.9));
float core=(1.0-smoothstep(0.0,0.8,r))*0.16;
float a=(ring+ring2+ticks*0.75+arcs+core)*uA*(0.82+0.18*sin(uTime*4.2));a*=1.0-smoothstep(0.93,1.0,r);
if(a<0.003)discard;gl_FragColor=vec4(uCol*a*uBoost,a);
#include <colorspace_fragment>
}`;
  const OV_F = `uniform sampler2D tOv;uniform vec2 uOx;varying vec2 vUv;
void main(){vec2 q=vUv;vec4 o=(texture2D(tOv,q)*2.0+texture2D(tOv,q+vec2(uOx.x,0.0))+texture2D(tOv,q-vec2(uOx.x,0.0))+texture2D(tOv,q+vec2(0.0,uOx.y))+texture2D(tOv,q-vec2(0.0,uOx.y)))/6.0;
vec4 w=(texture2D(tOv,q+uOx*vec2(3.0,3.0))+texture2D(tOv,q+uOx*vec2(-3.0,3.0))+texture2D(tOv,q+uOx*vec2(3.0,-3.0))+texture2D(tOv,q+uOx*vec2(-3.0,-3.0)))*0.25;
vec3 rgb=o.rgb*o.a*1.35+w.rgb*w.a*0.6;gl_FragColor=vec4(rgb,o.a*0.3);
#include <colorspace_fragment>
}`;
  const SCORCH_V = `varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`;
  const SCORCH_F = `uniform float uTime;uniform float uBirth;uniform float uSeed;uniform float uHeat;uniform float uBoost;varying vec2 vUv;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.0,a=0.5;for(int i=0;i<5;i++){v+=a*n(p);p*=2.03;a*=0.5;}return v;}
void main(){vec2 p=vUv*2.0-1.0;float r=length(p);vec2 sp=p*3.0+uSeed*17.0;float q=fbm(sp);
float shape=1.0-smoothstep(0.2,0.8,r+(q-0.5)*0.5);
float ang=atan(p.y,p.x);float rad=abs(sin(ang*4.0+uSeed*23.0+fbm(p*2.5+uSeed)*4.0));
float crack=smoothstep(0.06,0.0,rad)*smoothstep(1.0,0.15,r);
float ridge=1.0-abs(fbm(p*5.0+uSeed*9.0)*2.0-1.0);crack=max(crack,smoothstep(0.86,0.97,ridge)*smoothstep(0.85,0.1,r));
float age=uTime-uBirth;float heat=exp(-age*0.55)*uHeat;float smolder=(0.12+0.1*sin(uTime*2.7+uSeed*40.0+q*12.0))*exp(-age*0.04)*uHeat;
float a=shape*(0.88+0.12*q);a=max(a,crack*0.95);if(a<0.01)discard;
vec3 col=vec3(0.035,0.025,0.022)*(0.6+0.8*fbm(sp*2.0));
float g=clamp((crack*1.2+(1.0-smoothstep(0.0,0.45,r))*0.7*q)*(heat+smolder),0.0,1.0);
vec3 hot=mix(vec3(1.0,0.22,0.02),vec3(1.0,0.82,0.38),clamp(heat*1.2,0.0,1.0));
col=mix(col,hot*1.8*uBoost,g);gl_FragColor=vec4(col*a,a);
#include <colorspace_fragment>
}`;
  const LAVA_V = `varying vec2 vP;void main(){vec4 w=modelMatrix*vec4(position,1.0);vP=w.xz;gl_Position=projectionMatrix*viewMatrix*w;}`;
  const LAVA_F = `uniform float uTime;uniform float uBoost;uniform sampler2D tN;varying vec2 vP;
void main(){float d=length(vP);vec2 uv=vP*0.022;float t=uTime*0.012;
vec2 w=texture2D(tN,uv*0.7+vec2(t,-t*0.7)).gb-0.5;float f=texture2D(tN,uv+w*0.45+vec2(t*0.6,t*0.3)).r;float dt=texture2D(tN,uv*4.0-t).b;
float pool=1.0-smoothstep(0.24,0.3,f);float crack=1.0-smoothstep(0.0,0.03,abs(f-0.46+0.04*sin(uTime*0.7+d)));float pulse=0.75+0.25*sin(uTime*1.3+f*9.0);
vec3 hot=mix(vec3(1.0,0.18,0.02),vec3(1.0,0.6,0.15),smoothstep(0.1,0.3,f))*pulse*(0.55+0.35*uBoost);
vec3 col=vec3(0.05,0.016,0.012)*(0.5+1.2*dt);col=mix(col,hot,pool)+hot*crack*0.8;
col+=vec3(1.0,0.3,0.05)*exp(-max(d-5.0,0.0)*0.6)*0.12;
float a=(1.0-smoothstep(7.0,17.0,d))*0.8;if(a<0.01)discard;gl_FragColor=vec4(col*a,a);
#include <colorspace_fragment>
}`;
  const QV = `varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.0,1.0);}`;
  const BRIGHT_F = `uniform sampler2D tMap;uniform sampler2D tOv;uniform float uOv;uniform vec2 uTx;uniform float uThr;varying vec2 vUv;
void main(){vec4 c=(texture2D(tMap,vUv+uTx*vec2(-.5,-.5))+texture2D(tMap,vUv+uTx*vec2(.5,-.5))+texture2D(tMap,vUv+uTx*vec2(-.5,.5))+texture2D(tMap,vUv+uTx*vec2(.5,.5)))*0.25;
float l=max(c.r,max(c.g,c.b));vec4 o=texture2D(tOv,vUv);gl_FragColor=vec4(c.rgb*smoothstep(uThr,uThr+0.6,l)+o.rgb*o.a*uOv*1.3,1.0);}`;
  const DOWN_F = `uniform sampler2D tMap;uniform vec2 uTx;varying vec2 vUv;
void main(){vec3 c=texture2D(tMap,vUv).rgb*4.0+texture2D(tMap,vUv+uTx*vec2(-1,-1)).rgb+texture2D(tMap,vUv+uTx*vec2(1,-1)).rgb+texture2D(tMap,vUv+uTx*vec2(-1,1)).rgb+texture2D(tMap,vUv+uTx*vec2(1,1)).rgb;
gl_FragColor=vec4(c/8.0,1.0);}`;
  const UP_F = `uniform sampler2D tMap;uniform sampler2D tBase;uniform vec2 uTx;varying vec2 vUv;
void main(){vec3 c=texture2D(tMap,vUv+uTx*vec2(-1,0)).rgb+texture2D(tMap,vUv+uTx*vec2(1,0)).rgb+texture2D(tMap,vUv+uTx*vec2(0,-1)).rgb+texture2D(tMap,vUv+uTx*vec2(0,1)).rgb;
gl_FragColor=vec4(c*0.25+texture2D(tBase,vUv).rgb,1.0);}`;
  const COMP_F = `uniform sampler2D tScene;uniform sampler2D tBloom;uniform sampler2D tOv;uniform float uOv;uniform vec2 uOx;uniform float uStr;uniform vec4 uSh;uniform float uAsp;varying vec2 vUv;
void main(){vec2 uv=vUv;vec2 d=(uv-uSh.xy)*vec2(uAsp,1.0);float r=length(d);float w=uSh.z;float band=exp(-pow((r-w)*14.0,2.0))*uSh.w;vec2 off=normalize(d+1e-5)*band*0.03/vec2(uAsp,1.0);
vec4 s=texture2D(tScene,uv-off);s.r=texture2D(tScene,uv-off*1.3).r;s.b=texture2D(tScene,uv-off*0.4).b;vec3 b=texture2D(tBloom,uv-off).rgb*uStr+vec3(1.0,0.75,0.5)*band*0.25;
vec4 o=vec4(0.0);if(uOv>0.0){vec2 q=uv-off;o=(texture2D(tOv,q)*2.0+texture2D(tOv,q+vec2(uOx.x,0.0))+texture2D(tOv,q-vec2(uOx.x,0.0))+texture2D(tOv,q+vec2(0.0,uOx.y))+texture2D(tOv,q-vec2(0.0,uOx.y)))/6.0;}
vec3 rgb=s.rgb*(1.0-o.a*0.3*uOv)+o.rgb*o.a*1.35*uOv+b;
vec3 hi=max(rgb-0.75,0.0);rgb=min(rgb,0.75)+0.25*(1.0-exp(-hi*3.2));
vec2 vc=vUv-0.5;rgb*=1.0-dot(vc,vc)*0.55;rgb+=(fract(sin(dot(vUv*1000.0+uSh.z,vec2(12.9898,78.233)))*43758.5453)-0.5)*0.012;
gl_FragColor=vec4(rgb,clamp(max(s.a,o.a*uOv)+dot(b,vec3(0.3,0.5,0.2)),0.0,1.0));
#include <colorspace_fragment>
}`;

  /* ---------- helpers ---------- */
  const rnd = (a, b) => a + Math.random() * (b - a);
  const cache = new Map();
  const C = hex => { let c = cache.get(hex); if (!c) cache.set(hex, c = new T.Color(hex)); return c; };
  const PAL = { p: [0xff4a13, 0xffcf4f], n: [0x008cff, 0x6affff], b: [0x4371ff, 0xa0edff], r: [0xe03b12, 0xffac42], q: [0xa432ff, 0xff89ec], k: [0xffac24, 0xfff5a1] };
  const EMBER = [0xff5a14, 0xff8a2a, 0xffb347, 0xff3d1f, 0xffd27a];
  const qty = n => Math.max(1, Math.round(n * P().fx * (calm() ? 0.6 : 1)));

  function system(max, blending) {
    const geo = new T.BufferGeometry();
    geo.setAttribute("position", new T.Float32Attr([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3));
    geo.setIndex([0, 1, 2, 0, 2, 3]);
    const arr = {}, att = {};
    for (const n of ["aP", "aV", "aC", "aS", "aE"]) {
      const a = new T.InstAttr(new Float32Array(max * 4), 4);
      a.setUsage(35048); geo.setAttribute(n, att[n] = a); arr[n] = a.array;
    }
    for (let i = 0; i < max; i++) { arr.aP[i * 4 + 3] = -1e6; arr.aV[i * 4 + 3] = 1; }
    const mat = new T.ShaderMaterial({ uniforms: { uTime, uBoost, uWind }, vertexShader: PV, fragmentShader: PF, transparent: true, depthWrite: false, blending, premultipliedAlpha: true, side: 2 });
    const mesh = new T.InstancedMesh(geo, mat, max);
    mesh.count = max; mesh.frustumCulled = false; mesh.renderOrder = blending === 2 ? 30 : 20;
    A.scene.add(mesh);
    return { max, arr, att, mesh, head: 0, d0: -1, dn: 0, until: 0 };
  }
  let ADD, SMK;
  function emit(sys, p) {
    const i = sys.head, o = i * 4, a = sys.arr, c = p.c, d = p.delay || 0;
    sys.head = (i + 1) % sys.max;
    if (sys.d0 < 0) sys.d0 = i;
    sys.dn++;
    a.aP[o] = p.x; a.aP[o + 1] = p.y + (p.world ? 0 : A.board.position.y - (A.board.userData.fy || 0)); a.aP[o + 2] = p.z; a.aP[o + 3] = now + d;
    a.aV[o] = p.vx || 0; a.aV[o + 1] = p.vy || 0; a.aV[o + 2] = p.vz || 0; a.aV[o + 3] = p.life;
    a.aC[o] = c.r; a.aC[o + 1] = c.g; a.aC[o + 2] = c.b; a.aC[o + 3] = p.a ?? 1;
    a.aS[o] = p.s0; a.aS[o + 1] = p.s1 ?? p.s0; a.aS[o + 2] = p.drag || 0; a.aS[o + 3] = p.grav || 0;
    a.aE[o] = p.k || 0; a.aE[o + 1] = p.spin || 0; a.aE[o + 2] = Math.random(); a.aE[o + 3] = p.str || 0;
    sys.until = Math.max(sys.until, now + d + p.life);
  }
  function flush(sys) {
    if (sys.dn <= 0) return;
    const n = Math.min(sys.dn, sys.max), d0 = sys.d0;
    for (const a of Object.values(sys.att)) {
      if (n >= sys.max) a.clearUpdateRanges();
      if (n >= sys.max) a.addUpdateRange(0, sys.max * 4);
      else if (d0 + n <= sys.max) a.addUpdateRange(d0 * 4, n * 4);
      else { a.addUpdateRange(d0 * 4, (sys.max - d0) * 4); a.addUpdateRange(0, (d0 + n - sys.max) * 4); }
      a.needsUpdate = true;
    }
    sys.d0 = -1; sys.dn = 0;
  }
  const alive = () => ok && (now < ADD.until || now < SMK.until || rubble.length > 0);

  /* ---------- effect library ---------- */
  function sparks(x, y, z, n, cols, speed, life, opt = {}) {
    for (let i = 0; i < n; i++) {
      const th = Math.random() * 6.2832, up = opt.up ?? 0.55, ph = Math.acos(rnd(up, 1));
      const sp = speed * rnd(0.45, 1.15), s = Math.sin(ph);
      emit(ADD, { x, y, z, vx: Math.cos(th) * s * sp, vy: Math.cos(ph) * sp * (opt.lift ?? 1), vz: Math.sin(th) * s * sp,
        life: life * rnd(0.6, 1.2), c: C(cols[i % cols.length]), a: opt.a ?? 1, s0: opt.size ?? 0.07, s1: 0.01,
        drag: opt.drag ?? 1.6, grav: opt.grav ?? 3.2, k: 1, str: opt.str ?? 0.4, delay: (opt.delay || 0) + Math.random() * (opt.spread || 0) });
    }
  }
  function glow(x, y, z, hex, s0, s1, life, a = 1, delay = 0) {
    emit(ADD, { x, y, z, life, c: C(hex), a, s0, s1, k: 0, delay });
  }
  function ring(x, z, hex, s0, s1, life, a = 1, delay = 0, y = 0.016) {
    emit(ADD, { x, y, z, life, c: C(hex), a, s0, s1, k: 3, delay });
  }
  function dust(x, z, n, hex = 0xc9a27c, size = 0.12, a = 0.45) {
    for (let i = 0; i < n; i++) {
      const th = Math.random() * 6.2832, sp = rnd(0.25, 0.7);
      emit(SMK, { x: x + Math.cos(th) * 0.12, y: 0.04, z: z + Math.sin(th) * 0.12, vx: Math.cos(th) * sp, vy: rnd(0.08, 0.3), vz: Math.sin(th) * sp,
        life: rnd(0.55, 0.95), c: C(hex), a, s0: size * 0.5, s1: size * rnd(1.3, 2), drag: 3.5, k: 2, spin: rnd(-1, 1) });
    }
  }
  function flash(x, y, z, hex, power, dur) {
    fl.light.position.set(x, y, z); fl.light.color.setHex(hex); fl.peak = power * (calm() ? 0.5 : 1); fl.t = 0; fl.dur = dur;
  }
  const fl = { light: null, peak: 0, t: 1, dur: 1 };
  function shake(a) { if (!calm()) shakeAmt = Math.min(1, shakeAmt + a); }

  function trail(pos, type) {
    const [c1, c2] = PAL[type] || PAL.p;
    emit(ADD, { x: pos.x + rnd(-0.05, 0.05), y: 0.18 + rnd(0, 0.28), z: pos.z + rnd(-0.05, 0.05), vy: rnd(0.05, 0.25), life: rnd(0.35, 0.7),
      c: C(Math.random() < 0.6 ? c1 : c2), a: 0.8, s0: rnd(0.08, 0.14), s1: 0.015, drag: 1, k: 0 });
    if (Math.random() < 0.45) emit(ADD, { x: pos.x, y: rnd(0.1, 0.5), z: pos.z, vx: rnd(-0.3, 0.3), vy: rnd(0.2, 0.7), vz: rnd(-0.3, 0.3),
      life: rnd(0.4, 0.8), c: C(c2), s0: 0.045, s1: 0.008, drag: 2, grav: 0.6, k: 4 });
  }
  function land(pos, type, heavy) {
    const [c1, c2] = PAL[type] || PAL.p;
    ring(pos.x, pos.z, c1, 0.18, heavy ? 1.05 : 0.8, 0.55, 0.9);
    ring(pos.x, pos.z, c2, 0.1, 0.55, 0.4, 0.6, 0.06);
    cute(pos.x, 0.25, pos.z, qty(5), { speed: 1, hearts: 0.15 });
    dust(pos.x, pos.z, qty(heavy ? 10 : 6));
    sparks(pos.x, 0.05, pos.z, qty(heavy ? 14 : 8), [c1, c2], 1.6, 0.6, { up: 0.15, lift: 0.8, size: 0.06 });
    glow(pos.x, 0.12, pos.z, c2, 0.2, 0.7, 0.28, 0.6);
    flash(pos.x, 0.6, pos.z, c1, heavy ? 3 : 1.6, 0.35);
    if (heavy) shake(0.22);
  }
  function captureBurst(pos, type, victim) {
    const [c1, c2] = PAL[type] || PAL.p, v = PAL[victim] || PAL.p, x = pos.x, z = pos.z;
    glow(x, 0.35, z, 0xfff1d6, 0.15, 0.7, 0.2, 0.5);
    glow(x, 0.3, z, c1, 0.2, 0.6, 0.4, 0.35);
    shockAt(x, z, 1);
    splash(x, z, c1, qty(28));
    scorch(x, z, rnd(1.5, 1.95)); debris(x, z, coarse ? 10 : 18);
    cute(x, 0.4, z, qty(18));
    sparks(x, 0.3, z, qty(46), [c1, c2, 0xffffff, v[1]], 3.4, 0.9, { up: 0.05, size: 0.085, str: 0.5 });
    sparks(x, 0.25, z, qty(22), [c2, 0xffe6a8], 1.4, 1.6, { up: 0.4, size: 0.055, grav: 1.2, drag: 1 });
    for (let i = 0; i < qty(24); i++) emit(ADD, { x: x + rnd(-0.3, 0.3), y: rnd(0.1, 0.5), z: z + rnd(-0.3, 0.3), vx: rnd(-0.4, 0.4), vy: rnd(0.3, 1.1), vz: rnd(-0.4, 0.4),
      life: rnd(1.2, 2.4), c: C(EMBER[i % 5]), s0: rnd(0.045, 0.085), s1: 0.01, drag: 1.4, grav: -0.15, k: 4 });
    ring(x, z, c1, 0.2, 1.8, 0.6, 1); ring(x, z, 0xfff1d6, 0.15, 1.15, 0.45, 0.7, 0.05); ring(x, z, c2, 0.1, 2.4, 0.9, 0.45, 0.12);
    dust(x, z, qty(12), 0x3b2a2e, 0.2, 0.55);
    for (let i = 0; i < qty(14); i++) emit(SMK, { x: x + rnd(-0.25, 0.25), y: rnd(0.1, 0.4), z: z + rnd(-0.25, 0.25), vx: rnd(-0.3, 0.3), vy: rnd(0.35, 0.8), vz: rnd(-0.3, 0.3), life: rnd(1.4, 2.4), c: C(i % 3 ? 0x2a1e22 : 0x55403a), a: 0.5, s0: 0.15, s1: rnd(0.6, 0.95), drag: 1.2, grav: -0.1, k: 2, spin: rnd(-0.6, 0.6), delay: rnd(0, 0.15) });
    flash(x, 0.8, z, c1, 5, 0.5);
    shake(0.5);
    flt.vx += z * 0.08 + (Math.random() - 0.5) * 0.9; flt.vz -= x * 0.08 + (Math.random() - 0.5) * 0.9;
    for (let i = 0; i < qty(10); i++) { const th = Math.random() * 6.2832; emit(ADD, { x, y: 0.02, z, vx: Math.cos(th) * 2.6, vz: Math.sin(th) * 2.6, vy: 0.05, life: 0.5, c: C(c2), s0: 0.12, s1: 0.02, drag: 3, k: 1, str: 0.6 }); }
  }
  const CUTE = [0xff8fc7, 0xffd36e, 0x9be7ff, 0xc9a7ff, 0xfff1a8, 0xff9e9e];
  function cute(x, y, z, n, opt = {}) { // pastel stars and hearts that pop up and float down
    for (let i = 0; i < n; i++) { const th = Math.random() * 6.2832, sp = rnd(0.6, opt.speed ?? 2.2), heart = Math.random() < (opt.hearts ?? 0.35);
      emit(ADD, { x, y, z, vx: Math.cos(th) * sp, vy: rnd(1.6, 3.4), vz: Math.sin(th) * sp, life: rnd(1, 1.7), c: C(heart ? (Math.random() < 0.6 ? 0xff8fc7 : 0xff9e9e) : CUTE[i % CUTE.length]),
        s0: rnd(0.15, 0.25), s1: 0.07, grav: 3.6, drag: 1.6, k: heart ? 6 : 5, spin: rnd(-4, 4), delay: (opt.delay || 0) + Math.random() * 0.1 }); }
  }
  const sh = { x: 0.5, y: 0.5, t: 9, s: 0 };
  function shockAt(x, z, strength) { if (calm()) return; const v = new T.Vector3(x, 0.2 + A.board.position.y, z).project(A.camera); sh.x = (v.x + 1) / 2; sh.y = (v.y + 1) / 2; sh.t = 0; sh.s = strength; }
  function splash(x, z, hex, n) { // molten droplets arcing out and falling
    for (let i = 0; i < n; i++) { const th = Math.random() * 6.2832, sp = rnd(1.2, 3.2);
      emit(ADD, { x, y: 0.1, z, vx: Math.cos(th) * sp, vy: rnd(2.2, 4.2), vz: Math.sin(th) * sp, life: rnd(0.8, 1.3), c: C(i % 3 ? hex : 0xffe6a8), s0: rnd(0.06, 0.11), s1: 0.03, grav: 9, drag: 0.3, k: 1, str: 0.35 });
    }
  }
  function arc(from, to, type) { // motion-graphic light swoosh along the move path
    const [c1, c2] = PAL[type] || PAL.p, n = qty(26);
    for (let i = 0; i <= n; i++) { const u = i / n, h = Math.sin(u * Math.PI) * 0.7;
      emit(ADD, { x: from.x + (to.x - from.x) * u, y: 0.15 + h, z: from.z + (to.z - from.z) * u, vy: 0.1, life: 0.55, c: C(u < 0.5 ? c1 : c2), a: 0.7, s0: 0.11, s1: 0.01, k: 0, delay: u * 0.25 }); }
  }
  function wind(dt) { // drifting wisps and ash carried by the wind
    st.windT = (st.windT || 0) + dt * (coarse ? 2 : 5) * P().fx;
    while (st.windT > 1) { st.windT--;
      const z = rnd(-7, 7), y = rnd(0, 2.2);
      emit(ADD, { x: -9, y, z, vx: rnd(1.8, 3.2), vy: rnd(-0.05, 0.1), vz: rnd(-0.2, 0.2), life: rnd(4, 6), c: C(Math.random() < 0.6 ? 0xffb37a : 0xff7a3a), a: 0.18, s0: rnd(0.14, 0.24), s1: 0.08, k: 4 });
      if (Math.random() < 0.6) emit(SMK, { x: rnd(-8, -3), y: rnd(0.2, 2.5), z: rnd(-6, 6), vx: rnd(0.8, 1.6), vy: rnd(-0.1, 0.1), life: rnd(4, 7), c: C(0x2a2024), a: 0.5, s0: 0.03, s1: 0.025, k: 2, spin: rnd(-3, 3) });
    }
  }
  const decals = [], rubble = [];
  let rubMesh = null, rubMat4, rubQ, rubV, rubS;
  function scorch(x, z, size, heat = 1) {
    const m = new T.Mesh(new T.PlaneGeometry(1, 1), new T.ShaderMaterial({ uniforms: { uTime, uBoost, uBirth: { value: now }, uSeed: { value: Math.random() }, uHeat: { value: heat } },
      vertexShader: SCORCH_V, fragmentShader: SCORCH_F, transparent: true, depthWrite: false, premultipliedAlpha: true, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 }));
    m.rotation.x = -Math.PI / 2; m.rotation.z = Math.random() * 6.28; m.position.set(x, 0.004, z); m.scale.set(size, size, 1); m.renderOrder = 4;
    m.userData.ply = st.ply || 0; A.board.add(m); decals.push(m);
    while (decals.length > 28) { const o = decals.shift(); A.board.remove(o); o.geometry.dispose(); o.material.dispose(); }
  }
  function clearDamage(ply = -1) {
    for (let i = decals.length - 1; i >= 0; i--) if (ply < 0 || decals[i].userData.ply > ply) { const o = decals[i]; A.board.remove(o); o.geometry.dispose(); o.material.dispose(); decals.splice(i, 1); }
    if (ply < 0) rubble.length = 0;
  }
  function debris(x, z, n, power = 1, cols = [0x2b1d18, 0x3a2620, 0x1e1512], size = [0.03, 0.085]) { // chunks of board that fly, tumble, bounce and can fall off the floating board
    if (!rubMesh) {
      rubMesh = new T.InstancedMesh(new T.Box(1, 1, 1), new T.Std({ color: 0xffffff, roughness: 0.55, metalness: 0.1, emissive: 0x3a0c02 }), 140);
      rubMesh.count = 0; rubMesh.frustumCulled = false; rubMesh.castShadow = rubMesh.receiveShadow = true; A.board.add(rubMesh);
      rubMat4 = new T.Mat4(); rubQ = new T.Quat(); rubV = new T.Vector3(); rubS = new T.Vector3();
    }
    for (let i = 0; i < n; i++) {
      const th = Math.random() * 6.2832, sp = rnd(0.8, 2.6) * power, s = rnd(size[0], size[1]);
      rubble.push({ p: new T.Vector3(x + Math.cos(th) * 0.15, 0.1, z + Math.sin(th) * 0.15), v: new T.Vector3(Math.cos(th) * sp, rnd(2, 4.5) * power, Math.sin(th) * sp),
        q: new T.Quat().setFromAxisAngle(new T.Vector3(Math.random(), Math.random(), Math.random()).normalize(), Math.random() * 6), w: new T.Vector3(rnd(-12, 12), rnd(-12, 12), rnd(-12, 12)), s, t: 0, rest: 0, col: C(cols[i % cols.length]), sq: rnd(0.5, 1.6) });
    }
    while (rubble.length > 140) rubble.shift();
  }
  const dq = () => rubQ;
  function physics(dt) {
    if (!rubMesh || !rubble.length) { if (rubMesh) rubMesh.count = 0; return false; }
    let moving = false, k = 0;
    for (let i = rubble.length - 1; i >= 0; i--) {
      const r = rubble[i]; r.t += dt;
      const on = Math.abs(r.p.x) < 4.24 && Math.abs(r.p.z) < 4.24, floor = on ? r.s / 2 : -50;
      if (r.rest < 1) {
        r.v.y -= 14 * dt; r.p.addScaledVector(r.v, dt);
        const wl = r.w.length(); if (wl > 0.01) { rubV.copy(r.w).multiplyScalar(1 / wl); dq().setFromAxisAngle(rubV, wl * dt); r.q.premultiply(rubQ); }
        if (r.p.y < floor) { r.p.y = floor; r.v.y *= -0.32; r.v.x *= 0.62; r.v.z *= 0.62; r.w.multiplyScalar(0.55); if (Math.abs(r.v.y) < 0.35 && r.v.lengthSq() < 0.05) { r.rest = 1; r.v.set(0, 0, 0); } }
        moving = true;
      }
      const fade = r.t > 9 ? Math.max(0, 1 - (r.t - 9) / 1.5) : 1;
      if (fade <= 0 || r.p.y < -8) { rubble.splice(i, 1); continue; }
      rubS.set(r.s * fade, r.s * fade * r.sq, r.s * fade * (2.1 - r.sq) * 0.7); rubMat4.compose(r.p, r.q, rubS); rubMesh.setColorAt(k, r.col); rubMesh.setMatrixAt(k++, rubMat4);
    }
    rubMesh.count = k; rubMesh.instanceMatrix.needsUpdate = true; if (rubMesh.instanceColor) rubMesh.instanceColor.needsUpdate = true;
    rubMesh.material.emissiveIntensity = Math.max(0, 1 - (rubble[0]?.t || 9) / 3);
    return moving || k > 0;
  }
  const SHARD = { w: [0xf4ead6, 0xe9d3a8, 0xfff7e8], b: [0x1d161c, 0x2c2230, 0x7a5a2a] };
  function shatter(pos, color) { // captured piece breaks into tumbling shards that bounce and roll
    const cols = SHARD[color] || SHARD.w;
    debris(pos.x, pos.z, coarse ? 12 : 22, 0.9, cols, [0.045, 0.12]);
    for (let i = 0; i < qty(10); i++) emit(SMK, { x: pos.x + rnd(-0.15, 0.15), y: rnd(0.15, 0.6), z: pos.z + rnd(-0.15, 0.15), vx: rnd(-0.4, 0.4), vy: rnd(0.2, 0.6), vz: rnd(-0.4, 0.4), life: rnd(0.8, 1.4), c: C(color === "b" ? 0x3a2e3a : 0xd8cbb8), a: 0.45, s0: 0.1, s1: 0.45, drag: 2, k: 2 });
  }
  function bubbles(dt) { // lava bubbles bursting on the sea below
    st.bubT = (st.bubT || 0) + dt * (coarse ? 1.2 : 2.5);
    while (st.bubT > 1) { st.bubT--;
      const th = Math.random() * 6.2832, r = rnd(5, 12), x = Math.cos(th) * r, z = Math.sin(th) * r, y = LAVA_Y + 0.05;
      emit(ADD, { x, y, z, life: 0.5, c: C(0xffb347), a: 0.8, s0: 0.1, s1: 0.5, k: 0, world: true });
      emit(ADD, { x, y, z, life: 0.7, c: C(0xff6a1a), s0: 0.1, s1: 0.9, k: 3, world: true });
      for (let i = 0; i < 6; i++) { const a2 = Math.random() * 6.2832, sp = rnd(0.4, 1.2); emit(ADD, { x, y, z, vx: Math.cos(a2) * sp, vy: rnd(1.2, 2.6), vz: Math.sin(a2) * sp, life: 0.8, c: C(0xffa040), s0: 0.07, s1: 0.03, grav: 6, k: 1, str: 0.3, world: true }); }
    }
  }
  let ann = null, annT = 0;
  function announce(text, big, hex = "#ffd27a") {
    if (!ann) { ann = document.createElement("div"); ann.id = "announcer"; document.body.append(ann); }
    ann.textContent = text; ann.className = big ? "big" : ""; ann.style.setProperty("--c", hex);
    requestAnimationFrame(() => ann.classList.add("show")); clearTimeout(annT); annT = setTimeout(() => ann.classList.remove("show"), big ? 2200 : 1300);
    try { const s = window.ECGAME?.sound; if (s) { s(523, 784, 0.25, 0.05); setTimeout(() => s(659, 988, 0.3, 0.05), 110); if (big) setTimeout(() => s(784, 1318, 0.5, 0.06), 230); } } catch {}
  }
  const LAVA_Y = -3.2;
  const FIN = { p: ["UNDERDOG UPPERCUT", "#ff7a2a"], n: ["THUNDER CHARGE", "#6affff"], b: ["DIVINE JUDGMENT", "#fff3b0"], r: ["SIEGE BREAKER", "#ff5a1f"], q: ["VOID COLLAPSE", "#d26bff"], k: ["ROYAL DECREE", "#ffd76b"] };
  let finEl = null, flashEl = null, finT = 0;
  function finisherUI(type, big) {
    if (!finEl) { finEl = document.createElement("div"); finEl.id = "finisher"; flashEl = document.createElement("div"); flashEl.id = "fxflash"; document.body.append(flashEl, finEl); }
    const [name, col] = FIN[type] || FIN.p;
    flashEl.style.background = col; flashEl.classList.remove("on"); requestAnimationFrame(() => flashEl.classList.add("on"));
    if (!big) return;
    finEl.textContent = name; finEl.style.setProperty("--c", col); finEl.classList.remove("on"); requestAnimationFrame(() => finEl.classList.add("on"));
    clearTimeout(finT); finT = setTimeout(() => finEl.classList.remove("on"), 2300);
    try { const s = window.ECGAME?.sound; s(110, 34, 0.9, 0.22, "sawtooth"); s(62, 26, 1.4, 0.25); setTimeout(() => s(880, 220, 0.5, 0.05, "triangle"), 60); } catch {}
  }
  function bolt(x0, y0, z0, x1, y1, z1, hex, delay, segs = 12, jit = 0.45) {
    let px = x0, py = y0, pz = z0;
    for (let i = 1; i <= segs; i++) { const u = i / segs, j = jit * (1 - u * 0.6);
      const nx = x0 + (x1 - x0) * u + (i < segs ? rnd(-j, j) : 0), ny = y0 + (y1 - y0) * u, nz = z0 + (z1 - z0) * u + (i < segs ? rnd(-j, j) : 0);
      for (let k = 0; k < 4; k++) { const t = k / 4; glow(px + (nx - px) * t, py + (ny - py) * t, pz + (nz - pz) * t, k % 2 ? hex : 0xffffff, 0.13, 0.04, 0.3, 1, delay); }
      if (Math.random() < 0.3 && i < segs - 1) bolt(nx, ny, nz, nx + rnd(-1, 1), ny - rnd(0.6, 1.4), nz + rnd(-1, 1), hex, delay, 4, 0.3);
      px = nx; py = ny; pz = nz; }
  }
  function fatality(type, from, to, victim, vColor) {
    const x = to.x, z = to.z, big = victim && victim !== "p";
    if (big && !calm()) { slowMo = 0.75 * Math.min(1, (+S.anim || 0.62) + 0.15); punch = 1; punchAt = new T.Vector3(x, 0.4 + A.board.position.y, z); }
    finisherUI(type, big);
    if (type === "p") { // scrappy brawler: fire uppercut column
      for (let i = 0; i < qty(70); i++) emit(ADD, { x: x + rnd(-0.2, 0.2), y: rnd(0, 0.3), z: z + rnd(-0.2, 0.2), vx: rnd(-0.3, 0.3), vy: rnd(3, 6.5), vz: rnd(-0.3, 0.3), life: rnd(0.5, 0.9), c: C(EMBER[i % 5]), s0: rnd(0.12, 0.22), s1: 0.02, drag: 1.2, k: 4 });
      ring(x, z, 0xff7a2a, 0.3, 2.2, 0.5, 1); scorch(x, z, 1.3);
    } else if (type === "n") { // lightning cavalry: bolts from the sky
      for (let b2 = 0; b2 < 3; b2++) bolt(x + rnd(-1.5, 1.5), 7, z + rnd(-1.5, 1.5), x, 0.05, z, b2 % 2 ? 0x6affff : 0x9fd8ff, b2 * 0.09);
      flash(x, 2, z, 0x8fe8ff, 14, 0.5); ring(x, z, 0x6affff, 0.2, 2.6, 0.5, 1, 0.05);
    } else if (type === "b") { // holy priest: pillar of judgement + descending halos
      for (let i = 0; i < qty(90); i++) emit(ADD, { x: x + rnd(-0.3, 0.3), y: rnd(0, 6), z: z + rnd(-0.3, 0.3), vy: rnd(-0.5, 0.5), life: rnd(0.8, 1.4), c: C(i % 4 ? 0xfff3c4 : 0xa0edff), a: 0.9, s0: rnd(0.14, 0.26), s1: 0.02, k: 0, delay: rnd(0, 0.15) });
      for (let k = 0; k < 4; k++) ring(x, z, k % 2 ? 0xffffff : 0xfff3b0, 0.9 - k * 0.1, 0.2, 0.7, 0.9, k * 0.12, 2.6 - k * 0.6);
      flash(x, 3, z, 0xfff1c8, 12, 0.8);
    } else if (type === "r") { // fortress: a meteor slams down
      const sx = x - 3, sy = 9, sz = z - 2.5;
      for (let i = 0; i < 40; i++) { const u = i / 40; emit(ADD, { x: sx + (x - sx) * u, y: sy + (0.4 - sy) * u, z: sz + (z - sz) * u, life: 0.45, c: C(i % 2 ? 0xff6a1a : 0xffd27a), s0: 0.35 * (1 - u * 0.5), s1: 0.02, k: 0, delay: u * 0.22 }); }
      debris(x, z, coarse ? 16 : 30, 1.5); for (let k = 0; k < 3; k++) ring(x, z, k ? 0xffac42 : 0xff3d0c, 0.4, 3.2 + k, 0.8, 1, 0.22 + k * 0.1);
      scorch(x, z, 2.2); setTimeout(() => shake(0.9), 220);
    } else if (type === "q") { // sorceress: void implosion then nova
      for (let i = 0; i < qty(60); i++) { const th = Math.random() * 6.2832, r = rnd(1.6, 2.6);
        emit(SMK, { x: x + Math.cos(th) * r, y: rnd(0.1, 1.2), z: z + Math.sin(th) * r, vx: -Math.cos(th) * r * 3, vz: -Math.sin(th) * r * 3, life: 0.45, c: C(0x1a0626), a: 0.8, s0: 0.35, s1: 0.05, drag: 2.5, k: 2 }); }
      sparks(x, 0.5, z, qty(60), [0xa432ff, 0xff89ec, 0xffffff], 4.5, 1, { up: -1, size: 0.1, delay: 0.4 }); ring(x, z, 0xd26bff, 0.2, 3.4, 0.7, 1, 0.4);
      flash(x, 1, z, 0xc860ff, 12, 0.9);
    } else { // king: golden sword of light + crown nova
      for (let i = 0; i < 30; i++) { const u = i / 30; glow(x, 6 - u * 5.8, z, u > 0.85 ? 0xffffff : 0xffd76b, 0.3 - u * 0.1, 0.05, 0.6, 1, u * 0.18); }
      cute(x, 0.6, z, qty(30), { hearts: 0, speed: 3 }); ring(x, z, 0xffd76b, 0.3, 3, 0.8, 1, 0.2); flash(x, 2, z, 0xffd27a, 12, 0.8);
    }
  }
  // signature 3D attack effect per piece type
  function signature(type, from, to) {
    const x = to.x, z = to.z, fx = from.x, fz = from.z, n = qty(1);
    if (type === "n") { // lightning: jagged bolts from attacker to target
      for (let b = 0; b < 3; b++) { let px = fx, pz = fz, py = 0.6;
        for (let i = 1; i <= 14; i++) { const u = i / 14, jx = (Math.random() - 0.5) * 0.35, jz = (Math.random() - 0.5) * 0.35;
          const nx = fx + (x - fx) * u + jx * (1 - u * u), nz = fz + (z - fz) * u + jz * (1 - u * u), ny = 0.6 + Math.sin(u * 3.14) * 0.5;
          for (let k = 0; k < 3; k++) glow(px + (nx - px) * k / 3, py + (ny - py) * k / 3, pz + (nz - pz) * k / 3, k ? 0x6affff : 0xffffff, 0.09, 0.03, 0.28, 1, b * 0.08);
          px = nx; pz = nz; py = ny; } }
      sparks(x, 0.3, z, qty(30), [0x6affff, 0x008cff, 0xffffff], 3, 0.7, { up: 0.1, size: 0.07 });
    } else if (type === "b") { // holy light pillar
      for (let i = 0; i < qty(60); i++) { const th = Math.random() * 6.2832, r = rnd(0, 0.35);
        emit(ADD, { x: x + Math.cos(th) * r, y: rnd(0, 0.3), z: z + Math.sin(th) * r, vy: rnd(1.5, 4), life: rnd(0.6, 1.1), c: C(i % 3 ? 0xa0edff : 0xffffff), s0: rnd(0.08, 0.16), s1: 0.02, drag: 0.6, k: 1, str: 0.3, delay: rnd(0, 0.25) }); }
      ring(x, z, 0xa0edff, 0.3, 1.4, 0.9, 0.9); ring(x, z, 0xffffff, 0.2, 0.8, 0.6, 0.8, 0.15);
    } else if (type === "r") { // stone quake: debris + heavy ground waves
      for (let i = 0; i < qty(26); i++) { const th = Math.random() * 6.2832, sp = rnd(1, 2.6);
        emit(SMK, { x, y: 0.1, z, vx: Math.cos(th) * sp, vy: rnd(1.5, 3), vz: Math.sin(th) * sp, life: rnd(0.8, 1.3), c: C(i % 2 ? 0x5a4640 : 0x7a6255), a: 0.95, s0: rnd(0.06, 0.12), s1: 0.05, grav: 7, drag: 0.4, k: 2, spin: rnd(-6, 6) }); }
      for (let k = 0; k < 3; k++) ring(x, z, k ? 0xffac42 : 0xe03b12, 0.3, 2.2 + k * 0.6, 0.7 + k * 0.15, 0.8 - k * 0.2, k * 0.12);
      shake(0.4);
    } else if (type === "q") { // void vortex: spiral in, then nova
      for (let i = 0; i < qty(70); i++) { const th = i * 0.55, r = 1.4 - i / 70;
        emit(ADD, { x: x + Math.cos(th) * r, y: 0.15 + i * 0.012, z: z + Math.sin(th) * r, vx: -Math.cos(th) * r * 2.2 - Math.sin(th) * 1.2, vz: -Math.sin(th) * r * 2.2 + Math.cos(th) * 1.2, life: 0.5, c: C(i % 2 ? 0xa432ff : 0xff89ec), s0: 0.1, s1: 0.03, drag: 0.5, k: 0 }); }
      glow(x, 0.4, z, 0xff89ec, 0.2, 2, 0.5, 0.9, 0.45); sparks(x, 0.4, z, qty(40), [0xa432ff, 0xff89ec, 0xffffff], 3.8, 0.8, { up: -1, size: 0.08, delay: 0.45 });
    } else if (type === "k") { // golden crown nova
      for (let k = 0; k < 4; k++) ring(x, z, k % 2 ? 0xfff5a1 : 0xffac24, 0.2, 1.4 + k * 0.5, 0.8, 0.9, k * 0.1, 0.02 + k * 0.15);
      for (let i = 0; i < 16; i++) { const th = i / 16 * 6.2832; emit(ADD, { x, y: 0.4, z, vx: Math.cos(th) * 3, vz: Math.sin(th) * 3, life: 0.5, c: C(0xfff5a1), s0: 0.14, s1: 0.02, drag: 2, k: 1, str: 0.8 }); }
    } else { // pawn: fire slash
      for (let i = 0; i < qty(40); i++) { const u = i / 40 - 0.5;
        emit(ADD, { x: x + u * 1.1, y: 0.3 + u * 0.6, z: z - u * 0.3, vy: rnd(0.2, 0.9), life: rnd(0.4, 0.8), c: C(i % 3 ? 0xff4a13 : 0xffcf4f), s0: rnd(0.1, 0.18), s1: 0.02, drag: 1, k: 4, delay: i * 0.004 }); }
      sparks(x, 0.3, z, qty(24), [0xff4a13, 0xffcf4f], 2.4, 0.9, { up: 0.3, size: 0.07 });
    }
  }
  function celebrate(winSq, loseSq) {
    if (!winSq) return;
    const w = A.sq(winSq), l = loseSq ? A.sq(loseSq) : null, gold = [0xffd76b, 0xfff1b8, 0xffa733, 0xffffff];
    if (l) { captureBurst(l, "q", "k"); ring(l.x, l.z, 0xff3b2b, 0.3, 3.2, 1.2, 0.8, 0.2); }
    for (let k = 0; k < 6; k++) sparks(w.x, 0.3, w.z, qty(22), gold, 3.6, 1.5, { up: 0.82, size: 0.09, grav: 2.4, drag: 0.9, delay: k * 0.35, spread: 0.2 });
    for (let k = 0; k < qty(9); k++) {
      const x = rnd(-3.2, 3.2), y = rnd(1.6, 3.2), z = rnd(-3.2, 2.2), d = 0.4 + k * 0.33, cols = [gold, [0xff6a3d, 0xffc06b], [0x8fd8ff, 0xffffff], [0xff89ec, 0xffd6f4]][k % 4];
      sparks(x, y, z, qty(30), cols, 2.6, 1.3, { up: -1, size: 0.08, grav: 1.4, drag: 1.2, delay: d });
      glow(x, y, z, cols[0], 0.3, 1.3, 0.4, 0.9, d);
    }
    ring(w.x, w.z, 0xffd76b, 0.3, 3.4, 1.4, 0.9, 0.1);
    for (let k = 0; k < 5; k++) cute(w.x + rnd(-2, 2), 0.5, w.z + rnd(-2, 2), qty(16), { delay: k * 0.3, hearts: 0.5 });
    flash(w.x, 1.2, w.z, 0xffd27a, 7, 1.4);
    shake(0.35);
    wake();
  }

  /* ---------- ambient + idle ---------- */
  let rim, sel, chk, lava, lava2;
  function rune(hex) {
    const m = new T.Mesh(new T.PlaneGeometry(1.32, 1.32), new T.ShaderMaterial({ uniforms: { uTime, uBoost, uCol: { value: C(hex).clone() }, uA: { value: 0 } },
      vertexShader: RUNE_V, fragmentShader: RUNE_F, transparent: true, depthWrite: false, blending: 2, premultipliedAlpha: true }));
    m.rotation.x = -Math.PI / 2; m.position.y = 0.014; m.renderOrder = 25; m.visible = false; A.scene.add(m);
    return m;
  }
  function fadeRune(m, sq, dt) {
    const u = m.material.uniforms.uA, want = sq && !busyNow ? 1 : 0;
    if (sq) { const v = A.sq(sq); m.position.x = v.x; m.position.z = v.z; }
    u.value += (want - u.value) * Math.min(1, dt * 9);
    m.visible = u.value > 0.01;
    const s = 1 + 0.04 * Math.sin(now * 3.2); m.scale.set(s, s, 1);
    return m.visible;
  }
  function ambient(dt) {
    if (!P().living) return;
    wind(dt); bubbles(dt);
    st.emberT += dt * 30 * P().fx * (calm() ? 0.5 : 1);
    while (st.emberT > 1) {
      st.emberT--;
      const over = Math.random() < 0.18, th = Math.random() * 6.2832, r = over ? 0 : rnd(4.6, 8.5);
      const x = over ? rnd(-3.8, 3.8) : Math.cos(th) * r, z = over ? rnd(-3.8, 3.8) : Math.sin(th) * r;
      emit(ADD, { x, y: over ? rnd(0.05, 0.4) : rnd(-1.4, 0.1), z, vx: rnd(-0.08, 0.08), vy: rnd(0.14, 0.38), vz: rnd(-0.08, 0.08),
        life: rnd(4.5, 8), c: C(EMBER[(Math.random() * 5) | 0]), a: over ? 0.55 : 0.9, s0: rnd(0.035, 0.07), s1: 0.01, drag: 0.15, grav: -0.02, k: 4 });
    }
    st.twT = (st.twT || 0) + dt * 2.5 * P().fx;
    while (st.twT > 1) { st.twT--; emit(ADD, { x: rnd(-4, 4), y: rnd(0.4, 1.6), z: rnd(-4, 4), vy: rnd(0.02, 0.1), life: rnd(1.5, 2.6), c: C(CUTE[(Math.random() * 6) | 0]), a: 0.8, s0: rnd(0.05, 0.09), s1: 0.01, k: 5, spin: rnd(-1, 1) }); }
    st.dripT = (st.dripT || 0) + dt * 6 * P().fx;
    while (st.dripT > 1) {
      st.dripT--;
      const e = Math.random() * 4 | 0, t = rnd(-4.2, 4.2), x = e < 2 ? t : (e === 2 ? -4.3 : 4.3), z = e < 2 ? (e ? -4.3 : 4.3) : t;
      emit(ADD, { x, y: -0.4, z, vy: rnd(-0.6, -0.2), life: rnd(1, 1.8), c: C(Math.random() < 0.5 ? 0xff5a14 : 0xffb347), s0: rnd(0.05, 0.09), s1: 0.01, grav: 1.5, k: 1, str: 0.8 });
    }
    if (st.check) {
      st.checkT += dt * 26 * P().fx;
      const v = A.sq(st.check);
      while (st.checkT > 1) {
        st.checkT--;
        const th = Math.random() * 6.2832;
        emit(ADD, { x: v.x + Math.cos(th) * 0.36, y: 0.04, z: v.z + Math.sin(th) * 0.36, vy: rnd(0.4, 1), life: rnd(0.6, 1.1), c: C(Math.random() < 0.7 ? 0xff2d1f : 0xff8a5a), s0: 0.075, s1: 0.015, drag: 0.5, k: 4 });
      }
    }
    if (lava) { const f = 1 + 0.12 * Math.sin(now * 5.3) + 0.08 * Math.sin(now * 11.7 + 1) + 0.06 * Math.sin(now * 1.3); lava.intensity = 5 * f; lava2.intensity = 3 * (2 - f); const fz = flipped ? -1 : 1; lava.position.z = 6.6 * fz; lava2.position.z = -6.6 * fz; }
    if (lights.length) for (const L of lights) L.o.intensity = L.base * (1 + L.amp * (Math.sin(now * 7.1 + L.ph) * 0.5 + Math.sin(now * 13.7 + L.ph * 2) * 0.3 + Math.sin(now * 2.3) * 0.2));
  }
  let lights = [], busyNow = false, idled = new Set();
  let firstKid = null;
  const flt = { tx: 0, tz: 0, vx: 0, vz: 0, gx: 0, gz: 0 };
  function floaty(dt) {
    if (!A.floatObjs) A.floatObjs = [A.board, A.group, A.marks, sel, chk];
    const on = !calm();
    // spring the tilt toward its goal, goal decays back to level
    flt.gx *= Math.exp(-dt * 2.2); flt.gz *= Math.exp(-dt * 2.2);
    flt.vx += ((flt.gx - flt.tx) * 34 - flt.vx * 4.5) * dt; flt.vz += ((flt.gz - flt.tz) * 34 - flt.vz * 4.5) * dt;
    flt.tx += flt.vx * dt; flt.tz += flt.vz * dt;
    const y = on ? 0.32 + 0.16 * Math.sin(now * 0.8) + 0.04 * Math.sin(now * 2.1) : 0, rx = on ? flt.tx + 0.018 * Math.sin(now * 0.6) : 0, rz = on ? flt.tz + 0.016 * Math.sin(now * 0.5 + 1) : 0;
    rim.material.uniforms.uI.value *= on ? 1.35 - 0.25 * Math.sin(now * 0.8) : 1;
    for (const o of A.floatObjs) { o.position.y = (o.userData.fy ??= o.position.y) + y; o.rotation.x = (o.userData.frx ??= o.rotation.x) + rx; o.rotation.z = (o.userData.frz ??= o.rotation.z) + rz; }
    return on;
  }
  function idle(dt) {
    const map = A.pieces(), living = P().living && !calm();
    if (A.group.children[0] !== firstKid) { firstKid = A.group.children[0]; idled.clear(); }
    for (const g of A.group.children) {
      const root = g.rig?.root;
      if (!root) continue;
      const b = root.userData.fx || (root.userData.fx = { sx: root.scale.x, sy: root.scale.y, py: root.position.y, lift: 0, ph: Math.random() * 6.28 });
      if (busyNow || !living) { if (idled.has(root)) { root.scale.set(b.sx, b.sy, b.sx); root.position.y = b.py; idled.delete(root); b.lift = 0; } continue; }
      const isSel = st.sel && map[st.sel] === g;
      b.lift += ((isSel ? 1 : 0) - b.lift) * Math.min(1, dt * 10);
      const br = Math.sin(now * 1.7 + b.ph);
      root.scale.set(b.sx * (1 - 0.006 * br), b.sy * (1 + 0.016 * br + 0.05 * b.lift), b.sx * (1 - 0.006 * br));
      root.position.y = b.py + b.lift * (0.08 + 0.035 * Math.abs(Math.sin(now * 5.2)));
      idled.add(root);
      const sh = g.children[1];
      if (sh && sh.material?.transparent) { const k = 1 / (1 + 2.4 * b.lift * 0.07); sh.scale.set(k, k, k); }
    }
    for (const m of A.marks.children) {
      if (!living || busyNow) { m.scale.set(1, 1, 1); continue; }
      const u = m.userData;
      if (u.fxB === undefined) u.fxB = now;
      const pop = Math.min(1, (now - u.fxB) / 0.22), e = 1 + 2.2 * (pop - 1) ** 3 + 1.2 * (pop - 1) ** 2;
      const ty = m.geometry.type, wob = ty === "CircleGeometry" ? 0.12 * Math.sin(now * 5 + m.position.x * 1.3 + m.position.z) : ty === "RingGeometry" ? 0.07 * Math.sin(now * 6) : 0;
      const s = (ty === "PlaneGeometry" ? 1 : e) * (1 + wob);
      m.scale.set(s, s, s);
    }
  }

  /* ---------- camera ---------- */
  const cam = { has: false, pos: null, aim: null, lp: null, la: null, tw: null, wasBusy: false, att: 0, ox: 0, oy: 0 };
  const sph = v => { const r = v.length(); return { r, ph: Math.acos(Math.max(-1, Math.min(1, v.y / (r || 1)))), th: Math.atan2(v.x, v.z) }; };
  function camera(dt) {
    const Cm = A.camera, busy = busyNow || A.film();
    if (busy) {
      cam.pos.copy(Cm.position); Cm.getWorldDirection(tmp); cam.aim.copy(Cm.position).addScaledVector(tmp, Cm.position.distanceTo(A.aim));
      cam.has = true; cam.wasBusy = true; cam.tw = null; return false;
    }
    let tp = A.home, ta = A.aim;
    if (attract) {
      attractA += dt * (calm() ? 0.025 : 0.07);
      const base = sph(tmp.copy(A.home).sub(A.aim)), r = base.r * 1.08, ph = base.ph * 0.86, th = cam.att + attractA;
      ta = tmp3.set(0, 0.1, 0);
      tp = tmp2.set(Math.sin(ph) * Math.sin(th) * r, Math.cos(ph) * r + 0.35 * Math.sin(now * 0.4), Math.sin(ph) * Math.cos(th) * r).add(ta);
    }
    if (!cam.has) { cam.pos.copy(tp); cam.aim.copy(ta); cam.lp.copy(tp); cam.la.copy(ta); cam.has = true; }
    const jumped = cam.wasBusy || tp.distanceToSquared(cam.lp) > 1e-5 || ta.distanceToSquared(cam.la) > 1e-5;
    let moving = false;
    if (attract && !cam.wasBusy) {
      const k = 1 - Math.exp(-dt * 2.4);
      cam.pos.lerp(tp, k); cam.aim.lerp(ta, k); moving = true; cam.tw = null;
    } else {
      if (jumped && (cam.pos.distanceToSquared(tp) > 1e-4 || cam.aim.distanceToSquared(ta) > 1e-4)) cam.tw = { fp: cam.pos.clone(), fa: cam.aim.clone(), t: 0, d: calm() ? 0.01 : 0.85 };
      if (cam.tw) {
        const w = cam.tw; w.t = Math.min(1, w.t + dt / w.d);
        const u = w.t < 0.5 ? 4 * w.t ** 3 : 1 - (-2 * w.t + 2) ** 3 / 2;
        cam.aim.copy(w.fa).lerp(ta, u);
        const a = sph(tmp.copy(w.fp).sub(w.fa)), b = sph(tmp4.copy(tp).sub(ta));
        let dth = b.th - a.th; dth -= Math.round(dth / 6.2832) * 6.2832;
        const r = a.r + (b.r - a.r) * u, ph = a.ph + (b.ph - a.ph) * u, th = a.th + dth * u;
        cam.pos.set(Math.sin(ph) * Math.sin(th) * r, Math.cos(ph) * r, Math.sin(ph) * Math.cos(th) * r).add(cam.aim);
        if (w.t >= 1) cam.tw = null;
        moving = true;
      } else { cam.pos.copy(tp); cam.aim.copy(ta); }
    }
    cam.wasBusy = false; cam.lp.copy(tp); cam.la.copy(ta);
    Cm.position.copy(cam.pos); Cm.lookAt(cam.aim); Cm.updateMatrixWorld();
    const W = innerWidth, H = innerHeight, tall = W / H < 1.2;
    const wx = attract ? (tall ? 0 : -W * 0.17) : 0, wy = attract ? (tall ? H * 0.2 : 0) : 0, k = 1 - Math.exp(-dt * 3.2);
    cam.ox += (wx - cam.ox) * k; cam.oy += (wy - cam.oy) * k;
    if (Math.abs(cam.ox) + Math.abs(cam.oy) > 0.5) { Cm.setViewOffset(W, H, cam.ox, cam.oy, W, H); moving = true; }
    else if (Cm.view && Cm.view.enabled) { cam.ox = cam.oy = 0; Cm.clearViewOffset(); }
    return moving;
  }
  let tmp, tmp2, tmp3, tmp4;

  /* ---------- bloom ---------- */
  let B = null;
  function bloomOn() { return ok && P().bloom && !bloomOff; }
  function targets() {
    const R = A.renderer, sz = R.getDrawingBufferSize(dbs), w = Math.max(2, sz.x), h = Math.max(2, sz.y);
    if (B && B.w === w && B.h === h) return B;
    if (B) for (const t of B.all) t.dispose();
    const caps = R.capabilities, ext = R.extensions, hf = ext.has("EXT_color_buffer_float") || ext.has("EXT_color_buffer_half_float");
    const mk = (W, H, o = {}) => new T.RenderTarget(W, H, Object.assign({ depthBuffer: false, type: hf ? 1016 : 1009, minFilter: 1006, magFilter: 1006 }, o));
    const scene = mk(w, h, hf ? { depthBuffer: true, samples: pixelRatio() >= 2 ? 0 : Math.min(4, caps.maxSamples || 0) } : { depthBuffer: true, type: 1009, colorSpace: "srgb", samples: Math.min(4, caps.maxSamples || 0) });
    B = B || {}; B.hdr = hf;
    const d = [mk(w >> 1, h >> 1), mk(w >> 2, h >> 2), mk(w >> 3, h >> 3)], u = [mk(w >> 1, h >> 1), mk(w >> 2, h >> 2)];
    B = Object.assign(B || {}, { w, h, scene, d, u, all: [scene, ...d, ...u] });
    return B;
  }
  let quad, qScene, qCam, M = {}, dbs, ovTex = null;
  function setupPost() {
    dbs = new T.Vector2(); qScene = new T.Scene(); qCam = new T.OrthoCam(-1, 1, 1, -1, 0, 1);
    const mat = (f, u) => new T.ShaderMaterial({ uniforms: u, vertexShader: QV, fragmentShader: f, depthTest: false, depthWrite: false, blending: 0 });
    M.bright = mat(BRIGHT_F, { tOv: { value: null }, uOv: { value: 0 }, tMap: { value: null }, uTx: { value: new T.Vector2() }, uThr: { value: 1 } });
    M.down = mat(DOWN_F, { tMap: { value: null }, uTx: { value: new T.Vector2() } });
    M.up = mat(UP_F, { tMap: { value: null }, tBase: { value: null }, uTx: { value: new T.Vector2() } });
    M.comp = mat(COMP_F, { tOv: { value: null }, uOv: { value: 0 }, uOx: { value: new T.Vector2() }, tScene: { value: null }, tBloom: { value: null }, uStr: { value: 0.5 }, uSh: { value: { x: 0.5, y: 0.5, z: 0, w: 0 } }, uAsp: { value: 1 } });
    M.ov = new T.ShaderMaterial({ uniforms: { tOv: { value: null }, uOx: { value: new T.Vector2() } }, vertexShader: QV, fragmentShader: OV_F, depthTest: false, depthWrite: false, transparent: true, blending: 1, premultipliedAlpha: true });
    quad = new T.Mesh(new T.PlaneGeometry(2, 2), M.bright); quad.frustumCulled = false; qScene.add(quad);
  }
  function pass(m, target) { quad.material = m; A.renderer.setRenderTarget(target); raw(qScene, qCam); }
  function draw() {
    const R = A.renderer, Cm = A.camera;
    let ox = 0, oy = 0;
    if (shakeAmt > 0.001) {
      const s = shakeAmt * shakeAmt * 0.12;
      ox = s * (Math.sin(now * 61) + Math.sin(now * 37) * 0.5); oy = s * (Math.cos(now * 53) + Math.sin(now * 29) * 0.5);
      Cm.position.x += ox; Cm.position.y += oy; Cm.updateMatrixWorld();
    }
    const ov = A.overlay, ovOn = !!(ov && ov._on);
    if (ovOn) {
      if (!ovTex || ovTex.image !== ov || ovTex._w !== ov.width || ovTex._h !== ov.height) { ovTex?.dispose(); ovTex = new T.CanvasTexture(ov); ovTex.colorSpace = "srgb"; ovTex.generateMipmaps = false; ovTex.minFilter = 1006; ovTex._w = ov.width; ovTex._h = ov.height; }
      ovTex.needsUpdate = true;
    }
    const tox = 1.6 / Math.max(1, ov?.width || 1), toy = 1.6 / Math.max(1, ov?.height || 1);
    let px = 0, py = 0, pz = 0;
    if (punch > 0.001 && punchAt) { const k = Math.sin(Math.min(1, punch) * Math.PI / 2) * 0.22; px = (punchAt.x - Cm.position.x) * k; py = (punchAt.y - Cm.position.y) * k; pz = (punchAt.z - Cm.position.z) * k; Cm.position.x += px; Cm.position.y += py; Cm.position.z += pz; Cm.updateMatrixWorld(); }
    if (bloomOn()) {
      const b = targets();
      M.bright.uniforms.uOv.value = M.comp.uniforms.uOv.value = ovOn ? 1 : 0;
      M.bright.uniforms.tOv.value = M.comp.uniforms.tOv.value = ovOn ? ovTex : null; M.comp.uniforms.uOx.value.set(tox, toy);
      R.setRenderTarget(b.scene); R.render(A.scene, Cm);
      M.bright.uniforms.tMap.value = b.scene.texture; M.bright.uniforms.uTx.value.set(1 / b.w, 1 / b.h); pass(M.bright, b.d[0]);
      for (let i = 1; i < 3; i++) { M.down.uniforms.tMap.value = b.d[i - 1].texture; M.down.uniforms.uTx.value.set(1 / b.d[i - 1].width, 1 / b.d[i - 1].height); pass(M.down, b.d[i]); }
      M.up.uniforms.tMap.value = b.d[2].texture; M.up.uniforms.tBase.value = b.d[1].texture; M.up.uniforms.uTx.value.set(1 / b.d[2].width, 1 / b.d[2].height); pass(M.up, b.u[1]);
      M.up.uniforms.tMap.value = b.u[1].texture; M.up.uniforms.tBase.value = b.d[0].texture; M.up.uniforms.uTx.value.set(1 / b.u[1].width, 1 / b.u[1].height); pass(M.up, b.u[0]);
      M.comp.uniforms.uAsp.value = b.w / b.h; Object.assign(M.comp.uniforms.uSh.value, { x: sh.x, y: sh.y, z: sh.t * 0.9, w: sh.t < 0.6 ? sh.s * (1 - sh.t / 0.6) : 0 });
      M.comp.uniforms.tScene.value = b.scene.texture; M.comp.uniforms.tBloom.value = b.u[0].texture; pass(M.comp, null);
    } else {
      R.setRenderTarget(null); R.render(A.scene, Cm);
      if (ovOn) { M.ov.uniforms.tOv.value = ovTex; M.ov.uniforms.uOx.value.set(tox, toy); const ac = R.autoClear; R.autoClear = false; pass(M.ov, null); R.autoClear = ac; }
    }
    if (ox || oy || px || pz) { Cm.position.x -= ox + px; Cm.position.y -= oy + py; Cm.position.z -= pz; Cm.updateMatrixWorld(); }
  }

  /* ---------- captured pieces line up on the capturer's side of the table ---------- */
  const TPL = {}, tray = { key: "", meshes: new Map(), n: 0 };
  function grabTemplates() {
    const g0 = A.group; if (!g0) return;
    for (const g of g0.children) { const u = g.userData; if (!u?.t || !u.c || TPL[u.c + u.t] || !g.visible || g.breakup || g.scale.x < 0.9) continue;
      g.updateMatrixWorld(true); const inv = new T.Mat4().copy(g.matrixWorld).invert(), parts = [];
      g.traverse(m => { if (m.isMesh && m.visible && m.castShadow && m.geometry && m.material) parts.push({ geo: m.geometry, mat: m.material, rs: m.receiveShadow, rel: new T.Mat4().multiplyMatrices(inv, m.matrixWorld) }); });
      if (parts.length) TPL[u.c + u.t] = { parts, y: g.position.y };
    }
  }
  function trays(chess) {
    const cap = { w: [], b: [] }, ORD = "qrbnp";
    for (const m of chess.history({ verbose: true })) if (m.captured) cap[m.color].push(m.captured);
    for (const k in cap) cap[k].sort((a, b) => ORD.indexOf(a) - ORD.indexOf(b));
    const key = cap.w.join("") + "|" + cap.b.join("");
    if (key === tray.key) { if (!Object.keys(TPL).length) grabTemplates(); return; }
    grabTemplates(); const grew = key.length > tray.key.length; tray.key = key;
    for (const im of tray.meshes.values()) im.count = 0;
    const a1 = A.sq("a1"), h1 = A.sq("h1"), a8 = A.sq("a8"), fileDir = h1.clone().sub(a1).normalize(), rankDir = a8.clone().sub(a1).normalize();
    const sq = a1.distanceTo(A.sq("b1")), mid = a1.clone().add(h1).multiplyScalar(0.5), mid8 = a8.clone().add(A.sq("h8")).multiplyScalar(0.5);
    A.board.updateMatrixWorld(true); A.group.updateMatrixWorld(true);
    const toBoard = new T.Mat4().copy(A.board.matrixWorld).invert().multiply(A.group.matrixWorld);
    if (!tray.lip) { let W = 0, top = 0; A.board.traverse(o => { const g = o.geometry?.parameters; if (o.isMesh && g?.width > 8 && g.width > W && g.height < 2) { W = g.width; const v = new T.Vector3(0, g.height / 2, 0); o.updateMatrixWorld(true); v.applyMatrix4(o.matrixWorld); top = v.y; } });
      const gi = new T.Mat4().copy(A.group.matrixWorld).invert(), v = new T.Vector3(0, top, 0).applyMatrix4(gi);
      tray.lip = W ? { out: (W / 2 - 4 * sq) / 2 + 0.5 * sq, y: v.y } : { out: 0.98 * sq, y: null }; }
    const sc = 0.6, gap = sq * 0.5, M = new T.Mat4(), S = new T.Mat4(), R = new T.Mat4(), out = new T.Mat4();
    let newest = null;
    for (const side of ["w", "b"]) {
      const list = cap[side], foe = side === "w" ? "b" : "w", home = side === "w" ? mid : mid8, out1 = side === "w" ? -1 : 1;
      list.forEach((t, i) => {
        const tp = TPL[foe + t]; if (!tp) return;
        const off = (i - (list.length - 1) / 2) * gap * (side === "w" ? 1 : -1);
        const pos = home.clone().addScaledVector(rankDir, out1 * tray.lip.out).addScaledVector(fileDir, off);
        R.makeRotationY(side === "w" ? 0 : Math.PI); S.makeScale(sc, sc, sc); M.makeTranslation(pos.x, tray.lip.y ?? tp.y, pos.z).multiply(R).multiply(S);
        for (const pt of tp.parts) {
          const k = pt.geo.id + "/" + pt.mat.id; let im = tray.meshes.get(k);
          if (!im) { im = new T.InstancedMesh(pt.geo, pt.mat, 16); im.castShadow = true; im.receiveShadow = pt.rs; im.frustumCulled = false; im.count = 0; A.board.add(im); tray.meshes.set(k, im); }
          if (im.count < 16) { out.multiplyMatrices(toBoard, M).multiply(pt.rel); im.setMatrixAt(im.count++, out); }
        }
        newest = pos;
      });
    }
    for (const im of tray.meshes.values()) { im.visible = im.count > 0; im.instanceMatrix.needsUpdate = true; }
    if (grew && newest) for (let i = 0; i < qty(10); i++) emit(ADD, { x: newest.x + rnd(-0.15, 0.15), y: rnd(0.05, 0.35), z: newest.z + rnd(-0.15, 0.15), vx: rnd(-0.3, 0.3), vy: rnd(0.4, 1.1), vz: rnd(-0.3, 0.3), life: rnd(0.4, 0.8), c: C(Math.random() < 0.5 ? 0xffd76b : 0xfff1b8), s0: rnd(0.05, 0.1), s1: 0.01, drag: 1.4, k: 5 });
    dirty = true; A.renderer.shadowMap.needsUpdate = true; wake();
  }

  /* ---------- long moves: booster flight instead of sprinting ---------- */
  const jets = [];
  const easeJet = t => t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2; // gentle take-off, fast cruise, soft landing
  function flyJets(dt) {
    for (let i = jets.length - 1; i >= 0; i--) {
      const j = jets[i], g = j.g, x = Math.min(1, j.x);
      if (j.done || !g.parent) { jets.splice(i, 1); continue; }
      const L = j.from.distanceTo(j.to), p = easeJet(x), lift = Math.min(1.3, 0.35 + L * 0.12) * Math.sin(Math.PI * Math.min(1, x * 1.08)) ** 0.8;
      g.position.x = j.from.x + (j.to.x - j.from.x) * p; g.position.z = j.from.z + (j.to.z - j.from.z) * p;
      g.position.y = j.from.y + Math.max(0, lift);
      pose(j, x, L);
      const thrust = x < 0.15 ? 1.4 : x > 0.85 ? 1.2 : 0.75; // big burn at take-off and braking burn before landing
      if (x < 0.97 && ok) {
        const n = Math.max(1, Math.round(qty(5) * thrust)), dx = j.to.x - j.from.x, dz = j.to.z - j.from.z, dl = Math.hypot(dx, dz) || 1;
        for (let k = 0; k < n; k++) {
          const hot = Math.random() < 0.45;
          emit(ADD, { x: g.position.x + rnd(-0.06, 0.06), y: g.position.y + 0.02, z: g.position.z + rnd(-0.06, 0.06),
            vx: -dx / dl * rnd(0.3, 0.9) + rnd(-0.25, 0.25), vy: -rnd(1.4, 2.6) * thrust, vz: -dz / dl * rnd(0.3, 0.9) + rnd(-0.25, 0.25),
            life: rnd(0.18, 0.34), c: C(hot ? 0xbfe6ff : Math.random() < 0.5 ? 0xffb347 : 0xff6a1f), s0: rnd(0.13, 0.24) * thrust, s1: 0.03, drag: 2.2, k: hot ? 0 : 1 });
        }
        if (Math.random() < 0.35 * thrust) emit(SMK, { x: g.position.x, y: Math.max(0.05, g.position.y - 0.15), z: g.position.z, vx: rnd(-0.2, 0.2), vy: rnd(-0.1, 0.25), vz: rnd(-0.2, 0.2), life: rnd(0.6, 1.0), c: C(0x4a3a36), a: 0.5, s0: 0.12, s1: rnd(0.35, 0.5), drag: 1.2, k: 2 });
        if (x < 0.12 && !j.lift) { j.lift = true; dust(j.from.x, j.from.z, qty(10), 0xc9a27c, 0.12, 0.6); ring(j.from.x, j.from.z, 0xffb347, 0.15, 1.3, 0.45, 0.6, 0.05); shake(0.08); }
      }
      if (x >= 1) { if (j.qb) g.quaternion.copy(j.qb); wob.push({ g, t: 0, ux: (j.to.x - j.from.x) / (L || 1), uz: (j.to.z - j.from.z) / (L || 1), qb: (j.qb || g.quaternion).clone() }); j.done = true; dust(j.to.x, j.to.z, qty(12), 0xc9a27c, 0.12, 0.7); ring(j.to.x, j.to.z, 0x9fd8ff, 0.15, 1.2, 0.4, 0.5, 0.05); shake(0.1); jets.splice(i, 1); }
    }
  }

  /* animation-principles pose for flying pieces: anticipation, lean, spin, flare, squash & stretch */
  const wob = []; let _q1, _q2, _ax, _up; const tmpQ = () => { if (!_q1) { _q1 = new T.Quat(); _q2 = new T.Quat(); _ax = new T.Vector3(); _up = new T.Vector3(0, 1, 0); } };
  const sstep = (a, b, v) => { const t = Math.max(0, Math.min(1, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
  function pose(j, x, L) {
    tmpQ();
    const g = j.g, rt = g.rig?.root;
    if (!(j.qw && g.quaternion.equals(j.qw))) j.qb = g.quaternion.clone(); // the game set a new facing this frame
    const ux = (j.to.x - j.from.x) / (L || 1), uz = (j.to.z - j.from.z) / (L || 1);
    // lean: back on the crouch, hard forward into the boost, flare back to brake, upright on touch-down
    const lean = -0.22 * sstep(0, 0.06, x) * (1 - sstep(0.06, 0.14, x)) + 0.5 * sstep(0.08, 0.3, x) * (1 - sstep(0.62, 0.8, x)) - 0.38 * sstep(0.7, 0.82, x) * (1 - sstep(0.9, 1, x));
    _ax.set(uz, 0, -ux); _q1.setFromAxisAngle(_ax, lean);
    const spin = L > 4.4 ? Math.PI * 2 * sstep(0.28, 0.66, x) * (j.spinDir ||= Math.random() < 0.5 ? 1 : -1) : 0; // barrel spin on the longest flights
    _q2.setFromAxisAngle(_up, spin);
    g.quaternion.copy(_q1).multiply(_q2).multiply(j.qb); j.qw = g.quaternion.clone();
    if (rt) { // crouch before launch, stretch on the climb, squash on landing
      const crouch = Math.sin(Math.PI * sstep(0, 0.1, x)) * (1 - sstep(0.1, 0.13, x)), climb = Math.sin(Math.PI * sstep(0.1, 0.4, x)), land = Math.sin(Math.PI * sstep(0.9, 1, x));
      const sy = 1 - 0.28 * crouch + 0.22 * climb - 0.18 * land, sx = 1 + 0.16 * crouch - 0.08 * climb + 0.12 * land;
      rt.scale.x *= sx; rt.scale.y *= sy; rt.scale.z *= sx;
    }
  }
  function wobble(dt) { // follow-through: a springy settle after the landing
    tmpQ();
    for (let i = wob.length - 1; i >= 0; i--) {
      const w = wob[i], g = w.g, rt = g.rig?.root; w.t += dt;
      const k = Math.exp(-6 * w.t), a = -0.2 * k * Math.sin(w.t * 24);
      _ax.set(w.uz, 0, -w.ux); _q1.setFromAxisAngle(_ax, a); g.quaternion.copy(_q1).multiply(w.qb);
      const b = rt?.userData.fx0; if (rt && b) { const q = 0.12 * k * Math.cos(w.t * 24); rt.scale.set(b.x * (1 + q * 0.6), b.y * (1 - q), b.x * (1 + q * 0.6)); }
      if (w.t > 0.7 || !g.parent) { g.quaternion.copy(w.qb); if (rt && b) rt.scale.set(b.x, b.y, b.x); wob.splice(i, 1); }
    }
    return wob.length > 0;
  }

  /* ---------- shader warm-up: draw one real frame containing every capture effect, so no shader is built mid-fight ---------- */
  const keep = []; let warmed = 0, boxG = null;
  function warmUp() {
    if (!ok || !A) return;
    try {
      const temps = [], R = A.renderer;
      scorch(3.2, 3.2, 0.02, 0); const d = decals.pop(); if (d) { temps.push(d); keep.push(d.material); }
      debris(3.3, 3.3, 1, 0.01);
      const seen = new Set();
      for (const g of [...A.group.children, A.board]) g.traverse(m => { // the fade-out (transparent) look of every piece and board material
        if (!m.isMesh || m.isInstancedMesh || !m.material?.isMeshStandardMaterial || seen.has(m.material.id)) return; seen.add(m.material.id);
        boxG ||= new T.Box(0.1, 0.1, 0.1);
        for (const geo of [m.geometry, boxG]) for (const side of new Set([m.material.side, 2])) for (const tr of [true, false]) { // every look a captured piece or shard can take
          for (const sp of side === 2 && tr ? [false, true] : [false]) {
          const mt = m.material.clone(); mt.side = side; mt.transparent = tr; mt.forceSinglePass = sp; if (tr) mt.opacity = 0.5; keep.push(mt);
          const im = new T.InstancedMesh(geo, mt, 1); im.castShadow = m.castShadow || geo === boxG; im.receiveShadow = m.receiveShadow || geo === boxG; im.frustumCulled = false;
          im.position.set(0, -50, 0); A.scene.add(im); temps.push(im); }
        }
      });
      for (const mk of [rune(0xffffff), new T.Mesh(new T.PlaneGeometry(0.1, 0.1), new T.Basic({ color: 0xd98632, transparent: true, opacity: 0.5 }))]) { mk.position.set(0, -50, 0); mk.visible = true; mk.frustumCulled = false; A.scene.add(mk); temps.push(mk); keep.push(mk.material); }
      R.shadowMap.needsUpdate = true; draw();
      for (const o of temps) o.parent?.remove(o);
      warmed++; dirty = true; wake();
    } catch (e) { console.warn("warmUp", e); }
  }

  /* ---------- loop ---------- */
  function wake() { if (!running) { running = true; requestAnimationFrame(tick); } }
  let frozen = false, sdt = 1 / 60, tscale = 1, slowMo = 0, vts = 0, punch = 0, punchAt = null;
  function tick(ts) {
    if (frozen) { running = false; return; }
    const cap = S.fps || autoCap;
    if (cap && lastFrame && ts - lastFrame < 1000 / cap - 1.2) { requestAnimationFrame(tick); return; }
    const raw_dt = lastTick ? ts - lastTick : 16.7; lastTick = ts;
    const rdt = Math.min(raw_dt, 100) / 1000;
    if (slowMo > 0) slowMo -= rdt;
    tscale += ((slowMo > 0 ? 0.2 : 1) - tscale) * Math.min(1, rdt * (slowMo > 0 ? 14 : 4));
    sdt += (rdt * tscale - sdt) * 0.35; const dt = sdt;
    vts += raw_dt * tscale; now += rdt * tscale; uTime.value = now;
    const cbs = queue; queue = [];
    busyNow = A.busy();
    for (const f of cbs) f(vts);
    if (jets.length) flyJets(rdt * tscale);
    busyNow = A.busy();
    let needs = dirty || cbs.length > 0;
    if (ok) {
      ambient(dt); idle(dt);
      const mv = camera(dt);
      const s1 = fadeRune(sel, st.sel, dt), s2 = fadeRune(chk, st.check, dt);
      if (fl.t < 1) { fl.t = Math.min(1, fl.t + dt / fl.dur); fl.light.intensity = fl.peak * (1 - fl.t) ** 2; needs = true; } else fl.light.intensity = 0;
      if (physics(dt)) { needs = true; A.renderer.shadowMap.needsUpdate = true; }
      if (sh.t < 0.6) { sh.t += dt; needs = true; }
      if (punch > 0.001) { punch = Math.max(0, punch - rdt * 1.3); needs = true; }
      if (shakeAmt > 0) { shakeAmt = Math.max(0, shakeAmt - dt * 1.7); needs = true; }
      rim.material.uniforms.uI.value = 0.66 + 0.12 * Math.sin(now * 1.3);
      uBoost.value = bloomOn() && B?.hdr !== false ? 1.3 : 1;
      floaty(dt);
      const wb = wob.length ? wobble(dt) : false;
      flush(ADD); flush(SMK);
      ADD.mesh.visible = now < ADD.until + 0.05; SMK.mesh.visible = now < SMK.until + 0.05; // skip empty particle draws
      needs = needs || mv || s1 || s2 || alive() || wb || P().living || attract;
      if (pendingPR) { pendingPR = false; A.renderer.setPixelRatio(pixelRatio()); needs = true; }
      if (needs) {
        const R = A.renderer;
        const shT = true; R.shadowMap.needsUpdate = dirty || ((cbs.length > 0 || busyNow) && shT) || (st.sel != null && ts - (tick.sh || 0) >= 60);
        if (R.shadowMap.needsUpdate) tick.sh = ts;
        draw(); frames++;
        if (cap || P().living) adapt(raw_dt);
      }
    } else if (needs) A.renderer.render(A.scene, A.camera);
    dirty = false; lastFrame = ts;
    meter(ts);
    running = queue.length > 0 || (ok && (slowMo > 0 || wob.length > 0 || punch > 0.001 || P().living || attract || alive() || !!cam.tw || shakeAmt > 0 || fl.t < 1 || sel.visible || chk.visible));
    if (running) requestAnimationFrame(tick);
    else if (meterEl && S.meter) meterEl.textContent = "idle · renders on change";
  }
  function adapt(d) {
    if (document.hidden) return;
    deltas.push(d); if (deltas.length > 90) deltas.shift();
    if (deltas.length < 30) return;
    const s = deltas.slice().sort((a, b) => a - b), fast = s[3], med = s[s.length >> 1];
    const rates = [30, 48, 50, 60, 72, 75, 90, 100, 120, 144, 165, 170, 180, 200, 240, 280, 300, 360, 480, 500, 540];
    const est = 1000 / fast, cand = rates.reduce((a, b) => Math.abs(b - est) < Math.abs(a - est) ? b : a, 60); if (cand > hz) hz = cand;
    const target = S.fps ? 1000 / Math.min(S.fps, hz) : 1000 / hz;
    if (med > target * 1.35) { slowT += d; fastT = 0; } else if (med < target * 1.08) { fastT += d; slowT = 0; }
    if (slowT > 650) {
      slowT = 0; deltas.length = 0;
      if (P().bloom && !bloomOff) bloomOff = true; else if (dyn > 0.86) { dyn = Math.max(0.85, dyn - 0.05); resize(); }
    } else if (fastT > 6000 && (dyn < 1 || bloomOff)) {
      fastT = 0; deltas.length = 0;
      if (autoCap) autoCap = 0; else if (bloomOff) bloomOff = false; else { dyn = Math.min(1, dyn + 0.05); resize(); }
    }
  }
  let pendingPR = false;
  function resize() { if (A && ok) { pendingPR = true; dirty = true; wake(); } }
  function meter(ts) {
    if (!S.meter) { if (meterEl) meterEl.hidden = true; return; }
    if (!meterEl) { meterEl = document.createElement("div"); meterEl.id = "fpsMeter"; document.body.append(meterEl); }
    meterEl.hidden = false;
    if (ts - meterT >= 500) {
      const fps = Math.round(frames * 1000 / (ts - meterT || 1));
      meterEl.textContent = fps + " fps · " + hz + " Hz · " + pixelRatio().toFixed(2) + "x" + (bloomOn() ? " · bloom" : "");
      frames = 0; meterT = ts;
    }
  }
  function pixelRatio() { const top = Math.min(devicePixelRatio || 1, P().dpr); return Math.max(Math.min(top, 1.5), top * dyn); }

  /* ---------- Blender-baked materials: marble board, wood frame, lava-world reflections ---------- */
  function tex(url, srgb, cb) {
    const img = new Image();
    img.onload = () => { const t = new T.CanvasTexture(img); if (srgb) t.colorSpace = "srgb"; t.wrapS = t.wrapT = 1000; t.anisotropy = A.renderer.capabilities.getMaxAnisotropy?.() || 4; t.needsUpdate = true; cb(t); dirty = true; wake(); };
    img.src = url;
  }
  function dressBoard() {
    tex("lava_noise.png", false, t => { noiseU.value = t; });
    const squares = [], frames = [];
    A.board.traverse(o => { const w = o.geometry?.parameters?.width; if (!o.isMesh || !w) return; if (Math.abs(w - 0.993) < 0.01) squares.push(o); else if (w > 8 && o.material?.color && o.material.metalness < 0.5) frames.push(o); });
    const fm = [...new Set(frames.map(m => m.material))];
    tex("wood.jpg", true, t => { t.repeat.set(3, 1); for (const m of fm) { m.map = t; m.color.setHex(0xffffff); m.roughness = 0.38; m.needsUpdate = true; } });
    if (!coarse) tex("env.jpg", true, t => { t.mapping = 303; try { const pm = new T.PMREM(A.renderer); A.scene.environment = pm.fromEquirectangular(t).texture; A.scene.environmentIntensity = 0.32; pm.dispose(); setTimeout(warmUp, 300); } catch (e) { console.warn("env", e); } });
  }

  /* ---------- public API ---------- */
  window.ECFX = {
    get flip() { return flipped; },
    get settings() { return Object.assign({}, S); },
    presets: PRESETS,
    pixelRatio,
    zoom: t => t < 1.2 ? 0.95 : 0.96,
    _gl: () => A && A.renderer,
    ovDom: () => !(ok && bloomOn()), // no glow pass: let the browser show the 2D effects layer directly (no per-frame texture upload)
    ovRes: () => coarse || !P().bloom ? 1 : Math.min(1.45, devicePixelRatio || 1),
    init(api) {
      A = api; T = api.T;
      ok = !!api.renderer.isWebGLRenderer;
      if (!ok) return;
      raw = api.renderer.render.bind(api.renderer);
      tmp = new T.Vector3(); tmp2 = new T.Vector3(); tmp3 = new T.Vector3(); tmp4 = new T.Vector3();
      cam.pos = new T.Vector3(); cam.aim = new T.Vector3(); cam.lp = new T.Vector3(); cam.la = new T.Vector3();
      api.renderer.shadowMap.autoUpdate = false;
      api.scene.traverse(o => { if (o.isDirectionalLight && o.castShadow) o.shadow.mapSize.set(coarse ? 1536 : 3072, coarse ? 1536 : 3072); });
      ADD = system(coarse ? 1100 : 2600, 2); SMK = system(400, 1);
      rim = new T.Mesh(new T.PlaneGeometry(12.5, 12.5), new T.ShaderMaterial({ uniforms: { uTime, uBoost, tN: noiseU, uI: { value: 1 }, uCol: { value: C(0xff3d0c).clone() }, uHot: { value: C(0xffb347).clone() } },
        vertexShader: RIM_V, fragmentShader: RIM_F, transparent: true, depthWrite: false, blending: 2, premultipliedAlpha: true }));
      rim.rotation.x = -Math.PI / 2; rim.position.y = -0.41; rim.visible = true; rim.renderOrder = 5; api.scene.add(rim);
      sel = rune(0xffc861); chk = rune(0xff2a1a);
      const lavaMat = new T.ShaderMaterial({ uniforms: { uTime, uBoost, tN: noiseU }, vertexShader: LAVA_V, fragmentShader: LAVA_F, transparent: true, depthWrite: false, premultipliedAlpha: true });
      const sea = new T.Mesh(new T.PlaneGeometry(64, 64), lavaMat); sea.rotation.x = -Math.PI / 2; sea.position.y = LAVA_Y; sea.renderOrder = 1; api.scene.add(sea);
      fl.light = new T.PointLight(0xffaa55, 0, 6, 2); api.scene.add(fl.light);
      if (!coarse) try { // reflections: an environment of lava glow below, eclipse corona above, cool fill on the side
        const es = new T.Scene(), basic = (c) => new T.Basic({ color: c, side: 2 });
        es.add(new T.Mesh(new T.Box(30, 30, 30), new T.Basic({ color: 0x14060a, side: 1 })));
        const pl = (w, h, x, y, z, c, rx = 0, ry = 0) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), basic(c)); m.position.set(x, y, z); m.rotation.set(rx, ry, 0); es.add(m); };
        pl(30, 30, 0, -8, 0, 0xff4a10, -Math.PI / 2); pl(9, 9, 0, 9, -9, 0xffd27a, 0.6); pl(14, 4, 0, 2, -13, 0xff6a1a); pl(6, 6, -12, 5, 6, 0x5a6cff, 0, Math.PI / 2); pl(6, 6, 12, 6, 2, 0xffe2b0, 0, -Math.PI / 2);
        const pm = new T.PMREM(api.renderer); api.scene.environment = pm.fromScene(es, 0.04).texture; api.scene.environmentIntensity = 0.45; pm.dispose();
      } catch (e) { console.warn("env", e); }
      if (!coarse) { lava = new T.PointLight(0xff5a14, 5, 11, 1.6); lava.position.set(0, 0.2, 6.6); api.scene.add(lava);
      lava2 = new T.PointLight(0xff3d0c, 3, 11, 1.6); lava2.position.set(0, 0.2, -6.6); api.scene.add(lava2); }
      api.scene.traverse(o => { if (!o.isDirectionalLight) return; const warm = o.color.equals(C(0xff713d)); if (warm || o.color.equals(C(0xb0caff))) lights.push({ o, base: o.intensity, amp: warm ? 0.09 : 0.03, ph: Math.random() * 6 }); });
      setupPost();
      dressBoard();
      setTimeout(warmUp, 1200);
      wake();
    },
    render() { dirty = true; if (!A) return; if (!ok) { A.renderer.render(A.scene, A.camera); return; } wake(); },
    raf(f) { if (!A || !ok) { requestAnimationFrame(f); return; } queue.push(f); wake(); },
    move(mv, x, g, foe, cap, dest, type, capture) {
      if (!ok || !g) return;
      const f = mv.__fx || (mv.__fx = { foot: 0, last: null, landed: false, boom: false });
      if (x < 0.02) { f.landed = false; f.boom = false; }
      const p = g.position;
      if (!f.tilt && !capture && type !== "n" && g.position.distanceTo(dest) > 2.6) { f.jet = { g, from: g.position.clone(), to: dest.clone(), x: 0, done: false, lastFx: 0 }; jets.push(f.jet); }
      if (f.jet) f.jet.x = x;
      if (!f.tilt) { f.tilt = true; f.start = g.position.clone(); arc(g.position, dest, type); const d = dest.clone().sub(g.position); const L = d.length() || 1; flt.gx = -d.z / L * 0.09; flt.gz = d.x / L * 0.09; }
      if (!f.last || f.last.distanceToSquared(p) > 0.004) { trail(p, type); (f.last ||= p.clone()).copy(p); }
      if (capture && !f.boom && Math.random() < 0.7) { const [c1, c2] = PAL[type] || PAL.p, th = Math.random() * 6.2832, r = rnd(0.2, 0.45);
        emit(ADD, { x: p.x + Math.cos(th) * r, y: rnd(0.1, 0.7), z: p.z + Math.sin(th) * r, vx: -Math.cos(th) * 0.5, vy: rnd(0.3, 0.9), vz: -Math.sin(th) * 0.5, life: rnd(0.5, 0.9), c: C(Math.random() < 0.5 ? c1 : c2), s0: rnd(0.08, 0.14), s1: 0.01, drag: 1.5, k: 4 }); }
      const rt = g.rig?.root;
      if (rt) { const bs = rt.userData.fx0 ??= { x: rt.scale.x, y: rt.scale.y }; const q = x > 0.82 ? Math.sin(Math.min(1, (x - 0.82) / 0.18) * Math.PI) : 0, st2 = x < 0.12 ? Math.sin(x / 0.12 * Math.PI) : 0;
        rt.scale.set(bs.x * (1 + 0.16 * q - 0.06 * st2), bs.y * (1 - 0.2 * q + 0.12 * st2), bs.x * (1 + 0.16 * q - 0.06 * st2)); }
      if (g.footfall && g.footfall !== f.foot) { f.foot = g.footfall; dust(p.x, p.z, qty(3), 0xc9a27c, 0.09, 0.35); }
      if (capture && foe && !f.boom && (foe.breakup || !foe.visible || foe.scale.x < 0.55)) { f.boom = true; captureBurst(cap || dest, type, foe.userData?.t); signature(type, p, cap || dest); shatter(cap || dest, foe.userData?.c); fatality(type, p, cap || dest, foe.userData?.t, foe.userData?.c); }
      if (x >= 1 && !f.landed) {
        f.landed = true;
        if (capture && !f.boom) { f.boom = true; captureBurst(cap || dest, type, foe?.userData?.t); signature(type, f.start || p, cap || dest); shatter(cap || dest, foe?.userData?.c); fatality(type, f.start || p, cap || dest, foe?.userData?.t, foe?.userData?.c); }
        else { land(dest, type, "rqk".includes(type)); if ("rqk".includes(type)) { shockAt(dest.x, dest.z, 0.5); splash(dest.x, dest.z, (PAL[type] || PAL.p)[0], qty(12)); scorch(dest.x, dest.z, rnd(0.55, 0.75), 0.5); debris(dest.x, dest.z, 5, 0.6); } }
        flt.vx += (Math.random() - 0.5) * 0.7; flt.vz += (Math.random() - 0.5) * 0.7;
      }
      wake();
    },
    board(selSq, moves, chess) {
      if (flipped && window.ECGAME && ECGAME.kt.mode() !== "online") window.ECFX.setFlip(false);
      if (!ok) return;
      st.sel = selSq || null;
      const hv = chess.history({ verbose: true }), lastM = hv.at(-1);
      if (!window.ECGAME?.busy?.()) try { trays(chess); } catch (e) { console.warn("trays", e); }
      if (hv.length !== st.annPly) {
        if (hv.length > (st.annPly || 0) && lastM && !(window.ECGAME?.busy?.())) {
          st.streak ||= { w: 0, b: 0 };
          if (hv.length === 1) st.streak = { w: 0, b: 0 }, st.first = false;
          const c = lastM.color, nm = c === "w" ? "White" : "Black";
          if (lastM.captured) { st.streak[c]++; const k = st.streak[c];
            if (chess.isCheckmate()) {} else if (!st.first) { st.first = true; announce("First blood!", false, "#ff7a5a"); }
            else if (k === 2) announce("Double capture!", false, "#ffb347"); else if (k === 3) announce("Triple capture!", true, "#ff8a2a"); else if (k >= 4) announce("RAMPAGE!", true, "#ff3d1f");
          } else st.streak[c] = 0;
          if (chess.isCheckmate()) setTimeout(() => announce("CHECKMATE!", true, "#ffd27a"), 400);
          else if (chess.inCheck()) announce("Check!", false, "#ff5a4a");
        }
        st.annPly = hv.length;
      }
      const ply = chess.history().length; if (ply === 0 && (decals.length || rubble.length)) clearDamage(); else if (ply < (st.ply || 0)) clearDamage(ply); st.ply = ply;
      let k = null;
      if (chess.inCheck()) for (const row of chess.board()) for (const c of row) if (c && c.type === "k" && c.color === chess.turn()) k = c.square;
      st.check = k;
      if (chess.isCheckmate()) {
        const key = chess.fen();
        if (st.mateKey !== key) {
          st.mateKey = key;
          let win = null;
          for (const row of chess.board()) for (const c of row) if (c && c.type === "k" && c.color !== chess.turn()) win = c.square;
          setTimeout(() => celebrate(win, k), 120);
        }
      }
      wake();
    },
    celebrate(winSq, loseSq) { if (ok) celebrate(winSq, loseSq); },
    burst(sq, type = "q", victim = "p") { if (ok) { const v = A.sq(sq); captureBurst(v, type, victim); signature(type, v.clone().add(new T.Vector3(-2, 0, 1)), v); fatality(type, v, v, victim, "b"); wake(); } },
    shake(a) { shake(a); wake(); },
    attract(on) {
      if (attract === !!on) return;
      attract = !!on;
      if (attract && A && ok) { const v = tmp.copy(A.camera.position).sub(A.aim); cam.att = Math.atan2(v.x, v.z); attractA = 0; }
      document.body.classList.toggle("attract", attract);
      wake();
    },
    setFlip(on) {
      if (flipped === !!on) return;
      flipped = !!on;
      document.body.classList.toggle("flipped", flipped);
      A?.board?.traverse(o => { if (o.isMesh && o.geometry?.parameters?.width === 0.194) o.rotation.z = flipped ? Math.PI : 0; });
      A?.relayout?.(); dirty = true; wake();
    },
    speed: () => Math.min(1.4, Math.max(0.4, +S.anim || 0.62)),
    set(key, val) {
      S[key] = val;
      try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {}
      if (key === "quality") { bloomOff = false; dyn = 1; deltas.length = 0; if (B) { for (const t of B.all) t.dispose(); B = null; } resize(); }
      if (key === "fps") { deltas.length = 0; lastFrame = 0; }
      if (key === "quality" || key === "motion") for (const g of A?.group?.children || []) { const r = g.rig?.root, b = r?.userData.fx; if (b) { r.scale.set(b.sx, b.sy, b.sx); r.position.y = b.py; } }
      wake();
    },
    stats: () => ({ hz, dyn, bloom: bloomOn(), quality: S.quality, running }),
    step(sec, n = 6) {
      if (!ok) return;
      frozen = true;
      for (let i = 0; i < n; i++) {
        const dt = sec / n; now += dt; uTime.value = now; busyNow = A.busy();
        ambient(dt); idle(dt); camera(dt); fadeRune(sel, st.sel, dt); fadeRune(chk, st.check, dt);
        if (fl.t < 1) { fl.t = Math.min(1, fl.t + dt / fl.dur); fl.light.intensity = fl.peak * (1 - fl.t) ** 2; } else fl.light.intensity = 0;
        shakeAmt = Math.max(0, shakeAmt - dt * 1.7); if (sh.t < 0.6) sh.t += dt; physics(dt); flush(ADD); flush(SMK);
      }
      A.renderer.shadowMap.needsUpdate = true; draw();
    },
    resume() { frozen = false; wake(); },
    screen(sq) { if (!A) return null; const v = A.sq(sq).project(A.camera); return [(v.x + 1) * innerWidth / 2, (1 - v.y) * innerHeight / 2]; }
  };
})();
