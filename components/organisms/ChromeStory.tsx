"use client";
import { useEffect, useRef, useState } from "react";

// The opening: one chrome object that changes shape as you scroll.
// Logo, then lead generation, video editing, n8n automation. Change the words in BEATS.
const BEATS = [
  {
    shape: 3,
    title: "I find leads for businesses, edit videos, and automate the work in between.",
    text: "Maynard Cortez, Pasig City. Scroll to see how.",
  },
  {
    shape: 2,
    title: "Lead generation",
    text: "I find the companies that fit your business and hand you one clean, checked list.",
  },
  {
    shape: 0,
    title: "Video editing",
    text: "Scripted, cut and captioned, so people stay until the end.",
  },
  {
    shape: 1,
    title: "n8n automation",
    text: "The next step: put the repetitive work on autopilot.",
  },
];

// Outlines of the N and the C, straight from the logo file.
const N = [
  [[140, 479.3], [197.1, 479.3], [197.1, 365], [140, 307.9]],
  [[339.9, 479.3], [397.1, 479.3], [397.1, 450.7], [197.1, 250.7], [140, 250.7], [140, 279.3]],
  [[454.2, 479.3], [511.3, 479.3], [511.3, 450.7], [311.4, 250.7], [254.3, 250.7], [254.3, 279.3]],
];
const C = [
  [[380.2, 479.3], [637.2, 479.3], [637.2, 450.7], [608.7, 422.1], [437.3, 422.1]],
  [[380.2, 450.7], [437.3, 393.6], [437.3, 336.4], [465.9, 307.9], [608.7, 307.9], [637.2, 279.3], [637.2, 250.7], [437.3, 250.7], [380.2, 307.9]],
];
const UNIT = 2.75 / 497; // logo width in scene units

function distance(x: number, y: number, poly: number[][]) {
  let d = Infinity, inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [ax, ay] = poly[i], [bx, by] = poly[j];
    const ex = bx - ax, ey = by - ay, wx = x - ax, wy = y - ay;
    const t = Math.min(1, Math.max(0, (wx * ex + wy * ey) / (ex * ex + ey * ey)));
    d = Math.min(d, Math.hypot(wx - ex * t, wy - ey * t));
    if (ay > y !== by > y && x < ((bx - ax) * (y - ay)) / (by - ay) + ax) inside = !inside;
  }
  return inside ? -d : d;
}

function logoField(w: number, h: number) {
  const out = new Float32Array(w * h * 4);
  for (let j = 0; j < h; j++) {
    for (let i = 0; i < w; i++) {
      const x = 388.6 + (((i + 0.5) / w - 0.5) * 3.3) / UNIT;
      const y = 365 - (((j + 0.5) / h - 0.5) * 1.65) / UNIT;
      const o = (j * w + i) * 4;
      out[o] = Math.min(...N.map((p) => distance(x, y, p))) * UNIT;
      out[o + 1] = Math.min(...C.map((p) => distance(x, y, p))) * UNIT;
    }
  }
  return out;
}

const FRAG = `#version 300 es
precision highp float;
uniform vec2 uR; uniform float uT; uniform vec2 uM; uniform float uA; uniform float uB; uniform float uF; uniform highp sampler2D uS; out vec4 outColor;
float gBlue;
mat2 rot(float a){ float c=cos(a), s=sin(a); return mat2(c,-s,s,c); }
float smin(float a,float b,float k){ float h=max(k-abs(a-b),0.)/k; return min(a,b)-h*h*k*.25; }
float cap(vec3 p,vec3 a,vec3 b,float r){ vec3 q=p-a,d=b-a; return length(q-d*clamp(dot(q,d)/dot(d,d),0.,1.))-r; }
float tri(vec2 p,float r){
  const float k=1.7320508;
  p.x=abs(p.x)-r; p.y=p.y+r/k;
  if(p.x+k*p.y>0.) p=vec2(p.x-k*p.y,-k*p.x-p.y)/2.;
  p.x-=clamp(p.x,-2.*r,0.);
  return -length(p)*sign(p.y);
}
vec2 logo(vec2 p){
  vec2 q=p/vec2(3.3,1.65)+.5;                 // the texture covers 3.3 x 1.65 units
  vec2 c=clamp(q,vec2(.004),vec2(.996));
  vec2 d=textureLod(uS,c,0.).rg;
  return d+length((q-c)*vec2(3.3,1.65));
}
float slab(float d,float z,float h){ vec2 w=vec2(d+.03,abs(z)-h); return min(max(w.x,w.y),0.)+length(max(w,0.))-.03; }
float shape(vec3 p,float k){
  float d;
  if(k>2.5){
    vec2 l=logo(p.xy);
    float n=slab(l.x,p.z+.17,.10), c=slab(l.y,p.z-.17,.10);
    gBlue=c<n?1.:0.;
    d=min(n,c);
  } else if(k<.5){
    vec3 q=p; q.x+=.14;
    vec2 w=vec2(tri(vec2(q.y,q.x),.62),abs(q.z)-.16);
    d=min(max(w.x,w.y),0.)+length(max(w,0.))-.2;
  } else if(k<1.5){
    float s=.5-.5*cos(uT*.7);
    d=min(length(p-vec3(-1.02,0.,0.))-.33,length(p-vec3(1.02,0.,0.))-.33);
    d=smin(d,length(p)-.5,.03);
    d=smin(d,cap(p,vec3(-1.02,0.,0.),vec3(1.02,0.,0.),.085),.05);
    vec3 q=p-vec3(mix(-1.02,1.02,s),0.,0.);
    d=min(d,length(vec2(length(q.yz)-.60,q.x))-.055);
  } else {
    vec3 q=p-vec3(-.16,.16,0.);
    d=length(vec2(length(q.xy)-.66,q.z))-.15;
    d=smin(d,cap(q,vec3(.6,-.6,0.),vec3(1.05,-1.05,0.),.17),.05);
    d=min(d,length(q)-.25);
  }
  return d;
}
float map(vec3 p){
  float spin=uF*6.2831853;
  p.yz*=rot(uM.y*.3+.14);
  p.xz*=rot(uM.x*.5+sin(uT*.45)*.38+spin);
  gBlue=0.;
  float a=0., b=0., ga=0., gb=0.;
  if(uF<.999){ a=shape(p,uA); ga=gBlue; }
  gBlue=0.;
  if(uF>.001){ b=shape(p,uB); gb=gBlue; }
  gBlue=mix(ga,gb,uF);
  float w=sin(p.x*5.+uT*2.)*sin(p.y*5.-uT)*sin(p.z*5.)*.05*sin(uF*3.14159);
  float m=(mix(a,b,uF)+w)*.7;
  return uF<.001?a:(uF>.999?b:m);
}
float sky(vec3 d,float s){
  float y=d.y+s+.10*d.x;
  float v=mix(.62,1.,smoothstep(.02,.55,y));
  v=mix(v,.06,smoothstep(.10,.0,y)*smoothstep(-.42,-.02,y));
  v=mix(v,.78,smoothstep(-.18,-.75,y));
  v+=.5*smoothstep(.07,.0,abs(y-.42));
  return v;
}
vec3 tint(float r,float g,float b){
  vec3 v=clamp(vec3(r,g,b),0.,1.06);
  vec3 lo=vec3(.01,.12,.42), hi=vec3(.93,.975,1.);
  vec3 c=mix(lo,hi,v);
  return mix(c,vec3(.36,.70,1.),.55*(1.-abs(2.*clamp(v.g,0.,1.)-1.)));
}
void main(){
  vec2 u=(2.*gl_FragCoord.xy-uR)/min(uR.x,uR.y);
  vec3 ro=vec3(0.,0.,5.6), rd=normalize(vec3(u,-3.1));
  vec4 o=vec4(0.);
  float s=length((u-vec2(0.,-.80))*vec2(.95,5.));
  o=vec4(vec3(.12,.34,.66),1.)*.34*smoothstep(1.,0.,s);
  float b=dot(ro,rd), h=b*b-dot(ro,ro)+3.1;
  if(h>0.){
    float hs=sqrt(max(h,0.)), t=-b-hs, end=-b+hs, px=1.6/(min(uR.x,uR.y)*1.55), near=1., tn=t; bool hit=false;
    for(int i=0;i<96;i++){
      float d=map(ro+rd*t);
      if(d/t<near){ near=d/t; tn=t; }
      if(d<.0007){ hit=true; break; }
      t+=d; if(t>end) break;
    }
    if(hit||near<px){
      vec3 p=ro+rd*(hit?t:tn); float bl=0.; vec3 n=vec3(0.);
      vec2 e=vec2(1.,-1.);
      n+=e.xyy*map(p+e.xyy*.002); bl=gBlue;
      n+=e.yyx*map(p+e.yyx*.002);
      n+=e.yxy*map(p+e.yxy*.002);
      n+=e.xxx*map(p+e.xxx*.002);
      n=normalize(n);
      vec3 r=reflect(rd,n);
      vec3 c=tint(sky(r,-.032),sky(r,0.),sky(r,.032));
      c=mix(c,c*vec3(.22,.55,1.)+vec3(0.,.02,.06),bl*.85);
      c=mix(c,vec3(.72,.89,1.),pow(1.-max(dot(-rd,n),0.),3.)*.55);
      float al=hit?1.:1.-smoothstep(0.,px,near);
      o=vec4(c,1.)*al+o*(1.-al);
    }
  }
  outColor=o;
}`;

const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

export default function ChromeStory() {
  const track = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [beat, setBeat] = useState(0);

  useEffect(() => {
    const el = canvas.current, box = track.current;
    if (!el || !box) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const progress = () => {
      const room = box.offsetHeight - window.innerHeight;
      const y = -box.getBoundingClientRect().top;
      return Math.min(1, Math.max(0, y / room)) * (BEATS.length - 1);
    };
    const onScroll = () => setBeat(Math.round(progress()));
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const cleanScroll = () => window.removeEventListener("scroll", onScroll);

    const gl = el.getContext("webgl2", { premultipliedAlpha: true, antialias: false });
    if (!gl) return cleanScroll;
    const hasLogo = !!gl.getExtension("OES_texture_float_linear");
    const program = gl.createProgram()!;
    const add = (type: number, code: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, code);
      gl.compileShader(s);
      gl.attachShader(program, s);
    };
    add(gl.VERTEX_SHADER, "#version 300 es\nin vec2 p;void main(){gl_Position=vec4(p,0.,1.);}");
    add(gl.FRAGMENT_SHADER, FRAG);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return cleanScroll;
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const at = gl.getAttribLocation(program, "p");
    gl.enableVertexAttribArray(at);
    gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0);
    if (hasLogo) {
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, 256, 128, 0, gl.RGBA, gl.FLOAT, logoField(256, 128));
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    }
    const u = (n: string) => gl.getUniformLocation(program, n);
    const uR = u("uR"), uT = u("uT"), uM = u("uM"), uA = u("uA"), uB = u("uB"), uF = u("uF");
    const shapeOf = (i: number) => (BEATS[i].shape === 3 && !hasLogo ? 2 : BEATS[i].shape);

    const pointer = { x: 0, y: 0 }, eased = { x: 0, y: 0, p: progress() };
    const onMove = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    let raf = 0, last = 0, slow = 0, frames = 0, visible = true;
    let scale = Math.min((window.devicePixelRatio || 1) * 1.4, 2);
    const draw = (now: number) => {
      raf = visible ? requestAnimationFrame(draw) : 0;
      const gap = now - last;
      if (gap < 15) return;
      last = now;
      if (++frames > 30 && gap > 45 && gap < 400) slow += 2;
      else if (slow > 0) slow--;
      if (slow > 20 && scale > 0.8) { scale *= 0.8; slow = 0; frames = 0; } // slower device: fewer pixels
      const w = Math.round(el.clientWidth * scale), h = Math.round(el.clientHeight * scale);
      if (el.width !== w || el.height !== h) { el.width = w; el.height = h; }
      eased.x += (pointer.x - eased.x) * 0.07;
      eased.y += (pointer.y - eased.y) * 0.07;
      eased.p += (progress() - eased.p) * 0.12;
      const i = Math.min(BEATS.length - 2, Math.floor(eased.p));
      gl.viewport(0, 0, w, h);
      gl.uniform2f(uR, w, h);
      gl.uniform1f(uT, now / 1000);
      gl.uniform2f(uM, eased.x, eased.y);
      gl.uniform1f(uA, shapeOf(i));
      gl.uniform1f(uB, shapeOf(i + 1));
      gl.uniform1f(uF, smooth(0.22, 0.78, eased.p - i));
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) { frames = 0; raf = requestAnimationFrame(draw); }
    });
    io.observe(box);
    return () => {
      cleanScroll();
      window.removeEventListener("pointermove", onMove);
      io.disconnect();
      cancelAnimationFrame(raf);
      visible = false;
    };
  }, []);

  return (
    <div ref={track} id="Services" className="relative h-[420svh] motion-reduce:hidden">
      <div className="sticky top-0 flex h-[100svh] flex-col overflow-hidden lg:block">
        <canvas
          ref={canvas}
          aria-hidden="true"
          className="h-[56svh] w-full lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:w-[62%]"
        />
        <div className="relative flex-1 lg:h-full lg:w-[48%]">
          {BEATS.map((b, i) => {
            const Title = i === 0 ? "h1" : "h2";
            return (
              <div
                key={b.title}
                className={`absolute inset-x-4 top-2 transition-[opacity,transform] duration-500 ease-out lg:top-1/2 lg:-translate-y-1/2 ${
                  i === beat ? "opacity-100" : "pointer-events-none opacity-0"
                }`}
              >
                <Title
                  className={`pb-4 font-tech leading-[1.2] ${
                    i === 0
                      ? "text-[24px] md:text-4xl xl:text-[44px]"
                      : "text-[30px] md:text-5xl xl:text-6xl"
                  }`}
                >
                  {b.title}
                </Title>
                <p className="max-w-md text-lg leading-snug text-muted md:text-xl">{b.text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
