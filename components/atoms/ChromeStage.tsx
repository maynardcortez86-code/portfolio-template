"use client";
import { useEffect, useRef } from "react";

// Three chrome objects drawn live. One shared renderer paints every card,
// so the page stays light. Cards show a plain forest green panel if it can't run.

const FRAG = `
precision highp float;
uniform vec2 uR; uniform float uT; uniform float uK; uniform vec2 uM;
float gG; // 1: forest green chrome, 0: light blue chrome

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
float map(vec3 p){
  p.yz*=rot(uM.y*.35+.18);
  p.xz*=rot(uM.x*.55+sin(uT*.45)*.5);
  if(uK<.5){
    p.x+=.14;
    float d=tri(vec2(p.y,p.x),.62);
    vec2 w=vec2(d,abs(p.z)-.16);
    gG=1.;
    return min(max(w.x,w.y),0.)+length(max(w,0.))-.2;
  }
  if(uK<1.5){
    float s=.5-.5*cos(uT*.7);
    float d=min(length(p-vec3(-1.02,0.,0.))-.33,length(p-vec3(1.02,0.,0.))-.33);
    d=smin(d,length(p)-.5,.03);
    d=smin(d,cap(p,vec3(-1.02,0.,0.),vec3(1.02,0.,0.),.085),.05);
    vec3 q=p-vec3(mix(-1.02,1.02,s),0.,0.);
    float ring=length(vec2(length(q.yz)-.60,q.x))-.055;
    gG=ring<d?0.:1.;
    return min(d,ring);
  }
  vec3 q=p-vec3(-.16,.16,0.);
  float d=length(vec2(length(q.xy)-.66,q.z))-.15;
  d=smin(d,cap(q,vec3(.6,-.6,0.),vec3(1.05,-1.05,0.),.17),.05);
  float ball=length(q)-.25;
  gG=ball<d?0.:1.;
  return min(d,ball);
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
  vec3 lo=vec3(.02,.15,.28), hi=vec3(.93,.98,1.);
  vec3 c=mix(lo,hi,v);
  return mix(c,vec3(.52,.82,1.),.55*(1.-abs(2.*clamp(v.g,0.,1.)-1.)));
}
vec3 back(vec2 u){
  float m=u.x*.42+u.y;
  vec3 c=mix(vec3(.06,.16,.11),vec3(.12,.27,.19),smoothstep(-1.2,1.1,m));
  c=mix(c,vec3(.20,.38,.28),.75*smoothstep(.10,.16,m)*smoothstep(.62,.20,m));
  c=mix(c,vec3(.05,.13,.09),.45*smoothstep(-.62,-.56,m)*smoothstep(-.05,-.50,m));
  float s=length((u-vec2(0.,-.86))*vec2(.85,4.6));
  return mix(c,vec3(.30,.55,.70),.5*smoothstep(1.,.0,s));
}
void main(){
  vec2 u=(2.*gl_FragCoord.xy-uR)/min(uR.x,uR.y);
  vec3 col=back(vec2(u.x,(2.*gl_FragCoord.y-uR.y)/uR.y)), ro=vec3(0.,0.,5.2), rd=normalize(vec3(u*vec2(1.),-3.6));
  float px=1.6/(min(uR.x,uR.y)*1.8), t=3.4, near=1., tn=3.4; bool hit=false;
  for(int i=0;i<90;i++){
    float d=map(ro+rd*t);
    if(d/t<near){ near=d/t; tn=t; }
    if(d<.0006){ hit=true; break; }
    t+=d; if(t>7.2) break;
  }
  if(hit || near<px){
    vec3 p=ro+rd*(hit?t:tn); vec2 e=vec2(.002,0.);
    vec3 n=normalize(vec3(map(p+e.xyy)-map(p-e.xyy),map(p+e.yxy)-map(p-e.yxy),map(p+e.yyx)-map(p-e.yyx)));
    vec3 r=reflect(rd,n);
    map(p);
    vec3 c=tint(sky(r,-.032),sky(r,0.),sky(r,.032));
    c=mix(c,c*vec3(.22,.66,.38)+vec3(0.,.03,.01),gG*.85);
    float f=pow(1.-max(dot(-rd,n),0.),3.);
    c=mix(c,vec3(.74,.92,1.),f*.55);
    col=mix(c,col,hit?0.:smoothstep(0.,px,near));
  }
  gl_FragColor=vec4(col,1.);
}`;

type Stage = { el: HTMLCanvasElement; kind: number; mx: number; my: number; visible: boolean };
const stages = new Set<Stage>();
let running = false;

function start() {
  if (running) return;
  const src = document.createElement("canvas");
  const gl = src.getContext("webgl", { preserveDrawingBuffer: true });
  if (!gl) return;
  const program = gl.createProgram()!;
  const add = (type: number, code: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, code);
    gl.compileShader(s);
    gl.attachShader(program, s);
  };
  add(gl.VERTEX_SHADER, "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}");
  add(gl.FRAGMENT_SHADER, FRAG);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.bindAttribLocation(program, 0, "p");
  gl.vertexAttribPointer(gl.getAttribLocation(program, "p"), 2, gl.FLOAT, false, 0, 0);
  const u = (n: string) => gl.getUniformLocation(program, n);
  const uR = u("uR"), uT = u("uT"), uK = u("uK"), uM = u("uM");

  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const pointer = { x: 0, y: 0 };
  const onMove = (e: PointerEvent) => {
    pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
  };
  if (!still) window.addEventListener("pointermove", onMove, { passive: true });

  // Draw at about twice the screen's pixels, then shrink: this keeps edges sharp.
  const sharp = () => Math.min(Math.max((window.devicePixelRatio || 1) * 1.8, 2), 2.6);
  running = true;
  let last = 0, frames = 0, slow = 0, scale = sharp();
  const stop = () => {
    running = false;
    window.removeEventListener("pointermove", onMove);
    gl.getExtension("WEBGL_lose_context")?.loseContext();
  };
  const draw = (now: number) => {
    if (!stages.size) return stop();
    requestAnimationFrame(draw);
    if (now - last < 30) return; // about 30 frames a second is enough here
    const gap = now - last;
    // Long gaps are a hidden tab, not a slow device.
    if (frames > 30 && gap > 60 && gap < 400) slow += 2;
    else if (slow > 0) slow--;
    last = now;
    if (still && frames > 2) return;
    if (slow > 24 && scale > 1.2) {
      scale *= 0.7; // slower device: draw fewer pixels
      slow = 0;
    }
    frames++;
    stages.forEach((s) => {
      if (!s.visible) return;
      const w = Math.round(s.el.clientWidth * scale), h = Math.round(s.el.clientHeight * scale);
      if (!w || !h) return;
      // Grow the shared canvas only when needed: resizing it every frame is slow.
      if (src.width < w || src.height < h) {
        src.width = Math.max(src.width, w);
        src.height = Math.max(src.height, h);
      }
      if (s.el.width !== w || s.el.height !== h) { s.el.width = w; s.el.height = h; }
      s.mx += (pointer.x - s.mx) * 0.08;
      s.my += (pointer.y - s.my) * 0.08;
      gl.viewport(0, 0, w, h);
      gl.uniform2f(uR, w, h);
      gl.uniform1f(uT, still ? 1 : now / 1000);
      gl.uniform1f(uK, s.kind);
      gl.uniform2f(uM, s.mx, s.my);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      s.el.getContext("2d")?.drawImage(src, 0, src.height - h, w, h, 0, 0, w, h);
    });
  };
  requestAnimationFrame(draw);
}

export default function ChromeStage({ kind }: { kind: 0 | 1 | 2 }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    const stage: Stage = { el: ref.current, kind, mx: 0, my: 0, visible: true };
    stages.add(stage);
    const io = new IntersectionObserver(([e]) => { stage.visible = e.isIntersecting; });
    io.observe(stage.el);
    start();
    return () => { io.disconnect(); stages.delete(stage); };
  }, [kind]);
  return <canvas ref={ref} aria-hidden="true" className="block h-full w-full" />;
}
