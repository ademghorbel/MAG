/**
 * MAG FX: fluid splash cursor (WebGL2), dot grid with click shock,
 * starfield with click warp, grain + vignette overlays. No dependencies.
 *
 *  <canvas data-fx="dots"></canvas>   inside a positioned section
 *  <canvas data-fx="stars"></canvas>  inside a positioned box
 *
 * Effects pause off screen and are skipped for reduced motion;
 * the splash cursor only runs with a mouse (pointer: fine).
 */
(function () {
  "use strict";
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer  = matchMedia("(pointer: fine)").matches;
  const BLUE   = [0.24, 0.45, 1.0];
  const ORANGE = [1.0, 0.48, 0.16];
  const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);

  /* ─── GRAIN + VIGNETTE ───────────────────── */
  function overlays() {
    const v = document.createElement("div"); v.className = "fx-vignette"; v.setAttribute("aria-hidden", "true");
    const g = document.createElement("div"); g.className = "fx-grain";    g.setAttribute("aria-hidden", "true");
    document.body.append(v, g);
  }

  /* ─── RUN ONLY WHILE ON SCREEN ───────────── */
  function whenVisible(el, start, stop) {
    new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()), { rootMargin: "100px" }).observe(el);
  }

  /* ─── FLUID SPLASH CURSOR ────────────────── */
  function splashCursor() {
    const canvas = document.createElement("canvas");
    canvas.className = "fx-splash";
    canvas.setAttribute("aria-hidden", "true");
    document.body.appendChild(canvas);
    const gl = canvas.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false });
    if (!gl || !gl.getExtension("EXT_color_buffer_float")) { canvas.remove(); return; }

    const SIM = 128, DYE = 512, PRESSURE_IT = 20, CURL = 24;
    const VEL_DISS = 0.25, DYE_DISS = 3.2, SPLAT_R = 0.0022, FORCE = 5200;

    const VS = `#version 300 es
in vec2 aPos; uniform vec2 texel; out vec2 vUv,vL,vR,vT,vB;
void main(){vUv=aPos*.5+.5;vL=vUv-vec2(texel.x,0.);vR=vUv+vec2(texel.x,0.);vT=vUv+vec2(0.,texel.y);vB=vUv-vec2(0.,texel.y);gl_Position=vec4(aPos,0.,1.);}`;
    const H = `#version 300 es
precision highp float;precision highp sampler2D;in vec2 vUv,vL,vR,vT,vB;out vec4 o;`;
    const FS = {
      splat: H + `uniform sampler2D uTarget;uniform float aspect,radius;uniform vec3 color;uniform vec2 point;
void main(){vec2 p=vUv-point;p.x*=aspect;o=vec4(texture(uTarget,vUv).xyz+exp(-dot(p,p)/radius)*color,1.);}`,
      advect: H + `uniform sampler2D uVel,uSrc;uniform vec2 texel;uniform float dt,diss;
void main(){vec2 c=vUv-dt*texture(uVel,vUv).xy*texel;o=texture(uSrc,c)/(1.+diss*dt);}`,
      divergence: H + `uniform sampler2D uVel;
void main(){float L=texture(uVel,vL).x,R=texture(uVel,vR).x,T=texture(uVel,vT).y,B=texture(uVel,vB).y;vec2 C=texture(uVel,vUv).xy;
if(vL.x<0.)L=-C.x;if(vR.x>1.)R=-C.x;if(vT.y>1.)T=-C.y;if(vB.y<0.)B=-C.y;o=vec4(.5*(R-L+T-B),0.,0.,1.);}`,
      curl: H + `uniform sampler2D uVel;
void main(){float L=texture(uVel,vL).y,R=texture(uVel,vR).y,T=texture(uVel,vT).x,B=texture(uVel,vB).x;o=vec4(.5*(R-L-T+B),0.,0.,1.);}`,
      vorticity: H + `uniform sampler2D uVel,uCurl;uniform float curl,dt;
void main(){float L=texture(uCurl,vL).x,R=texture(uCurl,vR).x,T=texture(uCurl,vT).x,B=texture(uCurl,vB).x,C=texture(uCurl,vUv).x;
vec2 f=.5*vec2(abs(T)-abs(B),abs(R)-abs(L));f/=length(f)+.0001;f*=curl*C;f.y*=-1.;
o=vec4(clamp(texture(uVel,vUv).xy+f*dt,-1000.,1000.),0.,1.);}`,
      pressure: H + `uniform sampler2D uP,uDiv;
void main(){float L=texture(uP,vL).x,R=texture(uP,vR).x,T=texture(uP,vT).x,B=texture(uP,vB).x;o=vec4((L+R+B+T-texture(uDiv,vUv).x)*.25,0.,0.,1.);}`,
      gradient: H + `uniform sampler2D uP,uVel;
void main(){float L=texture(uP,vL).x,R=texture(uP,vR).x,T=texture(uP,vT).x,B=texture(uP,vB).x;o=vec4(texture(uVel,vUv).xy-vec2(R-L,T-B),0.,1.);}`,
      clear: H + `uniform sampler2D uT;uniform float val;void main(){o=val*texture(uT,vUv);}`,
      display: H + `uniform sampler2D uT;
void main(){vec3 c=texture(uT,vUv).rgb;float a=clamp(max(c.r,max(c.g,c.b)),0.,1.);o=vec4(min(c,vec3(a)),a);}`,
    };

    const compile = (type, src) => {
      const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
      return s;
    };
    const vs = compile(gl.VERTEX_SHADER, VS);
    const P = {};
    try {
      for (const k in FS) {
        const p = gl.createProgram();
        gl.attachShader(p, vs); gl.attachShader(p, compile(gl.FRAGMENT_SHADER, FS[k]));
        gl.bindAttribLocation(p, 0, "aPos"); gl.linkProgram(p);
        if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
        const u = {};
        for (let i = 0, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i < n; i++) {
          const name = gl.getActiveUniform(p, i).name; u[name] = gl.getUniformLocation(p, name);
        }
        P[k] = { p, u };
      }
    } catch (err) { console.warn("[fx] splash cursor off:", err); canvas.remove(); return; }

    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, -1, 1, 1, 1, 1, -1]), gl.STATIC_DRAW);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array([0, 1, 2, 0, 2, 3]), gl.STATIC_DRAW);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.enableVertexAttribArray(0);

    const fbo = (w, h) => {
      const tex = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, w, h, 0, gl.RGBA, gl.HALF_FLOAT, null);
      const fb = gl.createFramebuffer();
      gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
      gl.viewport(0, 0, w, h); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
      return { tex, fb, w, h };
    };
    const double = (w, h) => {
      const d = { read: fbo(w, h), write: fbo(w, h), swap() { [this.read, this.write] = [this.write, this.read]; } };
      return d;
    };
    const res = (r) => {
      let a = gl.drawingBufferWidth / gl.drawingBufferHeight; const wide = a >= 1; if (!wide) a = 1 / a;
      const big = Math.round(r * a);
      return wide ? [big, r] : [r, big];
    };

    let vel, dye, pressure, div, curlT;
    const resize = () => {
      canvas.width = innerWidth; canvas.height = innerHeight;
      const [sw, sh] = res(SIM), [dw, dh] = res(DYE);
      vel = double(sw, sh); dye = double(dw, dh); pressure = double(sw, sh);
      div = fbo(sw, sh); curlT = fbo(sw, sh);
    };
    resize();
    addEventListener("resize", resize);

    let unit = 0;
    const use = (prog, target, texel) => {
      gl.useProgram(prog.p); unit = 0;
      if (prog.u.texel) gl.uniform2f(prog.u.texel, 1 / (texel || target).w, 1 / (texel || target).h);
      return prog;
    };
    const bindTex = (prog, name, f) => {
      gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, f.tex);
      gl.uniform1i(prog.u[name], unit++);
    };
    const draw = (target) => {
      if (target) { gl.bindFramebuffer(gl.FRAMEBUFFER, target.fb); gl.viewport(0, 0, target.w, target.h); }
      else { gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight); }
      gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0);
    };

    const splat = (x, y, dx, dy, color, radius = SPLAT_R) => {
      const aspect = canvas.width / canvas.height;
      const r = aspect > 1 ? radius * aspect : radius;
      let s = use(P.splat, vel.write);
      bindTex(s, "uTarget", vel.read);
      gl.uniform1f(s.u.aspect, aspect); gl.uniform1f(s.u.radius, r);
      gl.uniform2f(s.u.point, x, y); gl.uniform3f(s.u.color, dx, dy, 0);
      draw(vel.write); vel.swap();
      s = use(P.splat, dye.write);
      bindTex(s, "uTarget", dye.read);
      gl.uniform1f(s.u.aspect, aspect); gl.uniform1f(s.u.radius, r);
      gl.uniform2f(s.u.point, x, y); gl.uniform3f(s.u.color, ...color);
      draw(dye.write); dye.swap();
    };

    const step = (dt) => {
      let s = use(P.curl, curlT); bindTex(s, "uVel", vel.read); draw(curlT);
      s = use(P.vorticity, vel.write); bindTex(s, "uVel", vel.read); bindTex(s, "uCurl", curlT);
      gl.uniform1f(s.u.curl, CURL); gl.uniform1f(s.u.dt, dt); draw(vel.write); vel.swap();
      s = use(P.divergence, div); bindTex(s, "uVel", vel.read); draw(div);
      s = use(P.clear, pressure.write); bindTex(s, "uT", pressure.read); gl.uniform1f(s.u.val, 0.8); draw(pressure.write); pressure.swap();
      for (let i = 0; i < PRESSURE_IT; i++) {
        s = use(P.pressure, pressure.write); bindTex(s, "uP", pressure.read); bindTex(s, "uDiv", div);
        draw(pressure.write); pressure.swap();
      }
      s = use(P.gradient, vel.write); bindTex(s, "uP", pressure.read); bindTex(s, "uVel", vel.read); draw(vel.write); vel.swap();
      s = use(P.advect, vel.write, vel.read); bindTex(s, "uVel", vel.read); bindTex(s, "uSrc", vel.read);
      gl.uniform1f(s.u.dt, dt); gl.uniform1f(s.u.diss, VEL_DISS); draw(vel.write); vel.swap();
      s = use(P.advect, dye.write, vel.read); bindTex(s, "uVel", vel.read); bindTex(s, "uSrc", dye.read);
      gl.uniform1f(s.u.dt, dt); gl.uniform1f(s.u.diss, DYE_DISS); draw(dye.write); dye.swap();
    };

    // Brand colour drifts slowly between blue and orange
    const brand = (t, k) => mix(BLUE, ORANGE, 0.5 + 0.5 * Math.sin(t * 0.0006)).map(v => v * k);

    let px = -1, py = -1, lastInput = 0, idle = true;
    const moves = [], clicks = [];
    // No trail over the home hero (the photo section): it starts below it
    const offLimits = (e) => e.target instanceof Element && e.target.closest(".hero-section");
    addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      if (offLimits(e)) { px = py = -1; return; }
      const x = e.clientX / innerWidth, y = 1 - e.clientY / innerHeight;
      const cap = (d) => Math.max(-0.04, Math.min(0.04, d));   // a fast flick should not smear the screen
      if (px >= 0) moves.push([x, y, cap(x - px) * FORCE, cap(y - py) * FORCE]);
      px = x; py = y; lastInput = performance.now();
    }, { passive: true });
    addEventListener("pointerdown", (e) => {
      if (e.pointerType !== "mouse" || offLimits(e)) return;
      clicks.push([e.clientX / innerWidth, 1 - e.clientY / innerHeight]); lastInput = performance.now();
    }, { passive: true });

    let last = performance.now();
    const frame = (now) => {
      requestAnimationFrame(frame);
      const dt = Math.min((now - last) / 1000, 0.016); last = now;
      if (document.hidden) return;
      if (now - lastInput > 5000) {               // nothing left to show: rest
        if (!idle) { gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); idle = true; }
        return;
      }
      idle = false;
      for (const [x, y, dx, dy] of moves.splice(0)) {
        if (Math.abs(dx) + Math.abs(dy) > 0.5) splat(x, y, dx, dy, brand(now, 0.03), SPLAT_R * 0.5);
      }
      for (const [x, y] of clicks.splice(0)) {   // splash: a ring of bursts
        for (let i = 0; i < 8; i++) {
          const a = (i / 8) * Math.PI * 2 + Math.random() * 0.4;
          splat(x + Math.cos(a) * 0.004, y + Math.sin(a) * 0.004, Math.cos(a) * 350, Math.sin(a) * 350,
            brand(now + i * 400, 0.04), SPLAT_R * 0.35);
        }
      }
      step(dt);
      const s = use(P.display, dye.read); bindTex(s, "uT", dye.read); draw(null);
    };
    requestAnimationFrame(frame);
  }

  /* ─── DOT GRID + CLICK SHOCK ─────────────── */
  function dotGrid(canvas) {
    const host = canvas.parentElement, ctx = canvas.getContext("2d");
    const GAP = 30, R = 1.5, PUSH_R = 150, PUSH = 20;
    let dots = [], w = 0, h = 0, dpr = 1, raf = 0, running = false;
    const mouse = { x: -9999, y: -9999 };
    const shocks = [];

    const build = () => {
      dpr = Math.min(devicePixelRatio || 1, 2);
      w = host.clientWidth; h = host.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      dots = [];
      const ox = (w % GAP) / 2, oy = (h % GAP) / 2;
      for (let y = oy; y <= h; y += GAP) for (let x = ox; x <= w; x += GAP) dots.push({ x, y, dx: 0, dy: 0 });
    };
    const local = (e) => { const r = host.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    host.addEventListener("pointermove", (e) => { [mouse.x, mouse.y] = local(e); });
    host.addEventListener("pointerleave", () => { mouse.x = mouse.y = -9999; });
    host.addEventListener("pointerdown", (e) => { const [x, y] = local(e); shocks.push({ x, y, t: performance.now() }); });

    const light = () => document.body.dataset.theme === "light";
    const tick = (now) => {
      raf = requestAnimationFrame(tick);
      ctx.clearRect(0, 0, w, h);
      for (let i = shocks.length - 1; i >= 0; i--) if (now - shocks[i].t > 1400) shocks.splice(i, 1);
      const base = light() ? "rgba(20,24,40,0.16)" : "rgba(255,255,255,0.13)";
      ctx.fillStyle = base;
      ctx.beginPath();
      const hot = [];
      for (const d of dots) {
        let tx = 0, ty = 0, heat = 0;
        const mx = d.x - mouse.x, my = d.y - mouse.y, md = Math.hypot(mx, my);
        if (md < PUSH_R && md > 0.01) {
          const f = (1 - md / PUSH_R) ** 2; tx += (mx / md) * f * PUSH; ty += (my / md) * f * PUSH; heat = f;
        }
        for (const s of shocks) {
          const age = (now - s.t) / 1400, ring = age * 700;
          const sx = d.x - s.x, sy = d.y - s.y, sd = Math.hypot(sx, sy) || 1;
          const band = Math.exp(-(((sd - ring) / 34) ** 2)) * (1 - age);
          if (band > 0.01) { tx += (sx / sd) * band * 26; ty += (sy / sd) * band * 26; heat = Math.max(heat, band); }
        }
        d.dx += (tx - d.dx) * 0.18; d.dy += (ty - d.dy) * 0.18;
        const x = d.x + d.dx, y = d.y + d.dy;
        if (heat > 0.04) hot.push([x, y, heat]);
        else { ctx.moveTo(x + R, y); ctx.arc(x, y, R, 0, Math.PI * 2); }
      }
      ctx.fill();
      for (const [x, y, k] of hot) {
        const c = mix([150, 165, 200], [70, 120, 255], Math.min(1, k * 1.6));
        ctx.fillStyle = `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${0.25 + 0.75 * Math.min(1, k * 1.5)})`;
        ctx.beginPath(); ctx.arc(x, y, R + k * 1.6, 0, Math.PI * 2); ctx.fill();
      }
    };
    build();
    new ResizeObserver(build).observe(host);
    whenVisible(host, () => { if (!running) { running = true; raf = requestAnimationFrame(tick); } },
      () => { running = false; cancelAnimationFrame(raf); });
  }

  /* ─── STARFIELD + CLICK WARP ─────────────── */
  function starfield(canvas) {
    const host = canvas.parentElement, ctx = canvas.getContext("2d");
    const N = 420;
    let w = 0, h = 0, dpr = 1, raf = 0, running = false, warp = 0, last = 0;
    let cx = 0.5, cy = 0.5, tcx = 0.5, tcy = 0.5;
    const stars = Array.from({ length: N }, () => ({
      x: Math.random() * 2 - 1, y: Math.random() * 2 - 1, z: Math.random(),
      c: Math.random() < 0.18 ? [255, 160, 100] : Math.random() < 0.5 ? [140, 175, 255] : [235, 238, 245],
    }));
    const size = () => {
      dpr = Math.min(devicePixelRatio || 1, 2);
      w = host.clientWidth; h = host.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    host.addEventListener("pointerdown", (e) => {
      const r = host.getBoundingClientRect();
      tcx = (e.clientX - r.left) / w; tcy = (e.clientY - r.top) / h; warp = 1;
    });
    host.addEventListener("pointermove", (e) => {
      if (warp > 0.05) return;
      const r = host.getBoundingClientRect();
      tcx = 0.5 + ((e.clientX - r.left) / w - 0.5) * 0.25; tcy = 0.5 + ((e.clientY - r.top) / h - 0.5) * 0.25;
    });
    host.addEventListener("pointerleave", () => { tcx = tcy = 0.5; });

    const tick = (now) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(now - last, 40) / 1000; last = now;
      warp *= Math.pow(0.18, dt);                 // ease back to cruise speed
      cx += (tcx - cx) * 0.06; cy += (tcy - cy) * 0.06;
      const speed = 0.05 + warp * 1.6;
      ctx.clearRect(0, 0, w, h);
      const ox = cx * w, oy = cy * h, scale = Math.max(w, h) * 0.5;
      for (const s of stars) {
        const pz = s.z;
        s.z -= speed * dt;
        if (s.z <= 0.02) { s.x = Math.random() * 2 - 1; s.y = Math.random() * 2 - 1; s.z = 1; continue; }
        const x = ox + (s.x / s.z) * scale * 0.5, y = oy + (s.y / s.z) * scale * 0.5;
        if (x < -20 || x > w + 20 || y < -20 || y > h + 20) { s.z = 1; continue; }
        const a = Math.min(1, (1 - s.z) * 1.3);
        const [r, g, b] = s.c;
        if (warp > 0.08) {                        // streaks while warping
          const px = ox + (s.x / pz) * scale * 0.5, py = oy + (s.y / pz) * scale * 0.5;
          ctx.strokeStyle = `rgba(${r},${g},${b},${a})`; ctx.lineWidth = (1 - s.z) * 2;
          ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(x, y); ctx.stroke();
        } else {
          ctx.fillStyle = `rgba(${r},${g},${b},${a})`;
          const rad = (1 - s.z) * 1.6 + 0.2;
          ctx.fillRect(x - rad / 2, y - rad / 2, rad, rad);
        }
      }
    };
    size();
    new ResizeObserver(size).observe(host);
    whenVisible(host, () => { if (!running) { running = true; last = performance.now(); raf = requestAnimationFrame(tick); } },
      () => { running = false; cancelAnimationFrame(raf); });
  }

  /* ─── BOOT ───────────────────────────────── */
  const boot = () => {
    overlays();
    if (reduceMotion) return;
    if (finePointer) splashCursor();
    document.querySelectorAll('canvas[data-fx="dots"]').forEach(dotGrid);
    document.querySelectorAll('canvas[data-fx="stars"]').forEach(starfield);
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
