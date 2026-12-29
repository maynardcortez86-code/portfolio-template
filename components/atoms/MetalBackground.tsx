"use client";
import { useEffect, useRef } from "react";

// The page background: a forest green satin plate with the NC logo pressed into it.
// Light slides over it on scroll and mouse movement. It only draws when the light moves.
// If this can't run, the plain metal background in globals.css shows instead.

const FRAG = `
precision highp float;
uniform vec2 uR; uniform vec2 uL; uniform sampler2D uH; uniform float uA;
float h(vec2 p){
  float w=uR.x<uR.y*.9?1.35:.86;              // logo width against the screen width
  vec2 q=(p-.5*uR)/(uR.x*w);
  q=vec2(q.x,q.y*uA)+.5;
  if(q.x<0.||q.x>1.||q.y<0.||q.y>1.) return 0.;
  return texture2D(uH,vec2(q.x,1.-q.y)).r;
}
vec3 metal(float m){
  float f=fract(m);
  vec3 a=vec3(.035,.09,.06), b=vec3(.07,.19,.13), c=vec3(.13,.32,.22);
  vec3 k=mix(a,b,smoothstep(.0,.42,f));
  k=mix(k,c,smoothstep(.40,.78,f));
  k=mix(k,vec3(.40,.62,.78),smoothstep(.80,.815,f));
  return mix(k,a,smoothstep(.83,1.,f));
}
void main(){
  vec2 p=gl_FragCoord.xy; float e=max(1.5,uR.x*.0016);
  vec2 g=vec2(h(p+vec2(e,0.))-h(p-vec2(e,0.)),h(p+vec2(0.,e))-h(p-vec2(0.,e)));
  float in_=h(p);
  float m=dot(p/uR.y,vec2(.93,-.37))*.62+uL.x+dot(g,vec2(.55,-.35));
  vec3 col=metal(m+in_*.13);
  vec2 l=normalize(vec2(-.6,.8)+uL.y*vec2(1.2,0.));
  float s=dot(g,l);
  col+=vec3(.42,.66,.86)*max(s,0.);
  col-=vec3(.03,.06,.04)*max(-s,0.);
  gl_FragColor=vec4(clamp(col,vec3(.02,.06,.04),vec3(.72,.86,.98)),1.);
}`;

export default function MetalBackground() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = ref.current;
    const gl = el?.getContext("webgl", { antialias: false });
    if (!el || !gl) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0, alive = true, ready = false, last = 0;
    const light = { x: still ? 0 : -0.55, y: 0 };
    const pointer = { x: 0, y: 0 };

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
    const at = gl.getAttribLocation(program, "p");
    gl.enableVertexAttribArray(at);
    gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0);
    const u = (n: string) => gl.getUniformLocation(program, n);
    const uR = u("uR"), uL = u("uL"), uA = u("uA");

    const draw = (now: number) => {
      raf = 0;
      if (!alive || !ready) return;
      const k = 1 - Math.exp(-Math.min(now - (last || now - 16), 60) / 260);
      last = now;
      const tx = still ? 0 : window.scrollY / 2600 + pointer.x * 0.16;
      const ty = still ? 0 : pointer.x;
      light.x += (tx - light.x) * k;
      light.y += (ty - light.y) * k;
      gl.viewport(0, 0, el.width, el.height);
      gl.uniform2f(uR, el.width, el.height);
      gl.uniform2f(uL, light.x, light.y);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (Math.abs(tx - light.x) + Math.abs(ty - light.y) > 0.0015) wake();
      else last = 0;
    };
    const wake = () => { if (!raf) raf = requestAnimationFrame(draw); };
    const size = () => {
      const d = Math.min(window.devicePixelRatio || 1, 1.5);
      el.width = Math.round(el.clientWidth * d);
      el.height = Math.round(el.clientHeight * d);
      wake();
    };
    const move = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      wake();
    };

    // Turn the logo into a soft height map, so its edges read as pressed metal.
    const img = new Image();
    img.onload = () => {
      if (!alive) return;
      const w = 1024, ratio = img.naturalWidth / img.naturalHeight || 1.6, hgt = Math.round(w / ratio);
      const c = document.createElement("canvas");
      c.width = w; c.height = hgt;
      const x = c.getContext("2d", { willReadFrequently: true });
      if (!x) return;
      const pad = 24;
      x.drawImage(img, pad, pad / ratio, w - 2 * pad, hgt - (2 * pad) / ratio);
      const d = x.getImageData(0, 0, w, hgt);
      for (let i = 0; i < d.data.length; i += 4) {
        const paper = d.data[i] > 225 && d.data[i + 1] > 225;
        const v = paper ? 0 : d.data[i + 3];
        d.data[i] = d.data[i + 1] = d.data[i + 2] = v;
        d.data[i + 3] = 255;
      }
      // Small box blur, twice, for a rounded edge.
      const r = 4;
      for (let pass = 0; pass < 2; pass++) {
        for (const [step, count, lines, next] of [[4, w, hgt, w * 4], [w * 4, hgt, w, 4]]) {
          for (let l = 0; l < lines; l++) {
            const o = l * next, line = new Float32Array(count);
            for (let i = 0; i < count; i++) line[i] = d.data[o + i * step];
            for (let i = 0; i < count; i++) {
              let sum = 0;
              for (let j = -r; j <= r; j++) sum += line[Math.min(count - 1, Math.max(0, i + j))];
              d.data[o + i * step] = sum / (2 * r + 1);
            }
          }
        }
      }
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, d);
      for (const [k, v] of [
        [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],
        [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE],
        [gl.TEXTURE_MIN_FILTER, gl.LINEAR],
        [gl.TEXTURE_MAG_FILTER, gl.LINEAR],
      ]) gl.texParameteri(gl.TEXTURE_2D, k, v);
      gl.uniform1f(uA, ratio);
      ready = true;
      el.style.opacity = "1";
      size();
    };
    img.src = "/brand/mark-navy.svg";

    window.addEventListener("resize", size);
    if (!still) {
      window.addEventListener("scroll", wake, { passive: true });
      window.addEventListener("pointermove", move, { passive: true });
    }
    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", size);
      window.removeEventListener("scroll", wake);
      window.removeEventListener("pointermove", move);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      style={{ opacity: 0, transition: "opacity 0.6s" }}
      className="pointer-events-none fixed inset-0 -z-[1] h-full w-full"
    />
  );
}
