/* The dots: one field of points that takes the shape of the planet or of a project, over a page that dissolves from white into a galaxy.
   Runs in a worker so it stays smooth while the game is being built. Shapes come from real data: the planet's own 3D model, Tandem's logo, the notebook results of the stock and bear market projects, RapidGlasses' eye tracking step. */
const SIGNS = [[24,[15360,15360,15360,15360,15360,262112,1048572,4194300,8388604,8388604,16727100,16661508,16661504,16661504,16727040,16776192,16776960,8388576,4194296,2097148,524286,65534,16383,14591,15487,15487,8404095,15743231,16760830,16777214,16777212,16777208,2097120,31744,14336,15360,15360,15360,15360,15360]],[27,[31744,31744,31744,31744,31744,31744,262080,1048560,2097144,8388604,8388606,16777215,33520894,33324152,66616368,66616320,133200896,133200896,132152320,132152320,132152320,132152320,133200896,133200896,66616320,66616368,33324152,33520894,16777215,8388606,8388604,2097144,1048560,262080,31744,31744,31744,31744,31744,31744]]], BEARS = [[[89,95,97,93,80,69,61,64,66,69,73,74,74,68,64,60,61,60,56,50,45,42,41,42,45,46,44,39,35,35,35,35,32,27,23,20,18,15,12,13,12,10,6,3,1,0,3,7],[99,94,89,85,82,79,76,73,71,69,67,66,64,63,61,60,58,57,55,54,52,51,49,47,45,43,41,39,37,35,32,30,28,25,23,21,18,16,14,12,10,8,7,5,4,3,2,1]],[[88,90,92,95,96,96,95,93,90,85,82,79,75,72,72,73,74,76,78,77,74,69,61,51,42,34,27,22,18,16,15,15,15,14,15,15,14,9,7,6,4,2,0,0,1,4,7,11],[99,95,92,90,88,87,86,85,85,84,83,82,81,80,78,76,73,71,68,64,61,57,53,49,45,41,37,33,29,25,21,18,15,12,10,8,6,5,4,4,4,4,4,4,5,6,6,6]],[[77,77,77,77,78,79,81,87,93,97,96,95,93,89,85,81,71,57,45,32,19,10,7,6,8,10,11,13,19,22,22,21,22,18,12,8,3,1,0,4,8,14,20,24,25,23,20,18],[60,68,75,82,87,92,95,98,99,99,98,96,93,90,86,81,75,69,63,56,50,43,37,31,25,20,15,11,7,5,3,2,1,1,3,4,7,9,12,15,18,21,23,24,23,21,17,10]],[[61,63,66,67,68,69,70,70,73,77,81,86,89,90,90,88,86,85,83,82,83,84,84,82,79,74,67,57,46,33,22,14,7,3,2,5,9,12,12,12,11,9,7,7,10,14,19,24],[77,69,64,61,61,62,64,68,72,76,81,85,89,92,95,97,99,99,99,97,95,92,89,84,79,73,67,61,54,48,41,34,28,22,16,12,7,4,2,0,0,1,3,6,10,16,22,30]],[[87,89,91,92,93,93,94,95,96,97,99,99,96,93,89,86,85,84,82,79,76,75,72,68,63,59,57,55,53,50,45,37,30,23,15,8,2,0,2,6,8,10,15,20,23,26,30,34],[87,89,91,93,94,95,95,95,95,95,94,94,93,91,90,88,86,84,82,79,76,73,70,67,63,59,55,51,46,42,37,33,29,24,20,17,13,10,8,7,6,7,9,12,17,24,33,44]],[[80,81,83,88,93,98,99,97,96,92,87,84,84,82,86,90,90,87,83,73,67,64,62,62,64,66,68,66,64,60,55,49,47,45,43,43,40,32,22,12,4,0,2,2,7,13,18,24],[75,81,86,90,92,94,96,96,97,96,96,95,94,93,92,91,90,88,86,85,83,81,79,76,74,71,68,65,61,58,54,50,46,41,37,32,28,24,20,16,13,10,9,8,8,10,14,19]],[[83,84,83,85,89,93,98,99,97,95,91,88,86,82,79,75,74,74,73,73,74,77,79,75,67,59,55,53,54,55,53,53,48,45,42,38,34,25,16,7,1,1,2,3,2,1,5,13],[72,81,87,92,95,96,96,95,94,92,90,88,86,84,82,80,78,76,75,74,72,71,70,68,67,65,63,61,59,56,53,50,46,42,37,33,28,23,18,13,9,5,2,0,0,1,5,12]],[[91,93,96,99,93,87,86,84,85,89,93,94,94,92,91,87,86,84,85,79,71,61,55,45,43,44,50,53,54,50,47,40,31,22,18,17,18,22,27,27,22,17,11,6,0,4,13,24],[94,93,92,92,92,92,93,93,94,94,94,93,93,92,90,88,86,84,81,77,74,70,67,62,59,54,51,47,43,39,36,33,30,27,25,23,21,20,19,18,17,16,15,14,13,11,8,5]],[[55,57,58,59,60,59,58,59,61,64,68,70,74,80,86,91,94,96,97,99,98,86,72,58,46,34,20,7,0,2,2,3,4,8,12,15,18,21,23,25,26,27,25,23,21,22,24,25],[81,64,53,47,46,48,52,57,64,71,77,83,88,92,95,96,96,95,92,88,82,76,69,62,54,46,39,31,24,18,13,9,6,5,4,5,7,10,14,19,23,27,31,32,32,28,20,7]],[[94,96,97,95,91,86,81,78,75,75,71,64,56,54,58,62,61,58,54,48,42,37,36,41,44,46,44,43,43,44,42,38,33,27,17,12,8,6,5,4,7,9,10,6,3,1,2,5],[99,98,96,94,91,87,84,80,76,73,69,66,63,60,58,55,54,52,50,49,48,47,46,45,44,43,42,40,38,37,34,32,29,27,24,20,17,14,11,7,5,2,1,0,0,2,6,11]],[[88,91,94,96,97,97,95,93,92,92,95,97,97,95,93,90,86,83,79,75,74,74,75,78,80,79,75,71,67,65,63,62,53,42,31,20,15,14,11,11,8,3,1,1,2,8,12,15],[85,90,93,96,98,99,99,99,98,98,97,96,95,94,93,92,91,90,89,87,86,84,82,80,78,75,72,68,65,61,56,51,46,41,35,30,24,19,13,9,5,2,0,0,2,5,11,21]],[[76,78,81,84,88,93,97,99,98,94,91,89,84,77,71,69,70,70,67,64,59,55,50,41,30,22,16,14,16,18,20,25,27,28,26,21,14,7,1,0,0,3,7,10,12,14,16,18],[69,78,84,89,92,94,94,93,92,89,86,83,80,76,72,68,64,60,56,53,49,46,42,39,36,34,31,28,26,24,21,19,17,15,14,12,11,9,8,7,7,7,7,8,10,12,15,20]]], FEW = 9803;

// how the moving dots move. Used by the front page and by the game
const DOT_MOTION = `float look(){return sin(t*.85)+.18*sin(t*2.3);}
    vec3 lean(vec3 n,vec4 m){if(m.x>3.5&&m.x<4.5){float k=look()*.50;n.xz=mat2(cos(k),-sin(k),sin(k),cos(k))*n.xz;return n;}if(m.x<.5||m.x>1.5)return n;float k=-m.y*t*.22;n.xy=mat2(cos(k),sin(k),-sin(k),cos(k))*n.xy;return n;}
    vec3 move(vec3 p,vec4 m,inout float a){
      if(m.x<.5)return p;
      if(m.x<1.5){float k=-m.y*t*.22;p.xy=mat2(cos(k),sin(k),-sin(k),cos(k))*p.xy;p.x+=m.y*m.z;if(length(p.xy+vec2(m.y*m.z,0.))<m.w-.05)a=0.;return p;}
      if(m.x<2.5){float s=fract(m.y+t*m.z);a*=(1.-s);return p-vec3(0.,s*m.w,0.);}
      if(m.x<3.5){float s=fract(m.y+t*.03),f=s*17.;float q=mix(15.2,11.6,s);a*=smoothstep(0.,.08,s)*smoothstep(1.,.93,s)*(.45+.55*step(.35,fract(s*46.-t*.4)));return p+vec3(sin(f)*q,mix(-11.,14.,s),cos(f)*q);}
      if(m.x<4.5){float k=look()*.50;p-=vec3(m.y,0.,m.z);p.xz=mat2(cos(k),-sin(k),sin(k),cos(k))*p.xz;return p+vec3(m.y,0.,m.z);}
      return p+vec3(look()*13.,sin(t*1.7)*2.2,0.);}`;
/* the projects' shapes: lists of [x, y, z, nx, ny, nz, r, g, b, kind, a, b, c]. kind 0 stays put, the others move (see DOT_MOTION) */
function dotShapes(rnd){
  const TAU = Math.PI * 2, clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a, b, t) => a + (b - a) * t;
  return [null,
    () => {                                                            // Tandem: its logo. A dollar coin and a crypto coin turning opposite ways, joined where they overlap
      const L = [], R1 = 11.4, X = 8.7, H = 1.9, q = .34, C = [[.25, .74, .47], [.34, .60, .95]];
      for (const d of [-1, 1]){ const c = C[d < 0 ? 0 : 1], side = c.map(v => v * .55), lip = c.map(v => Math.min(1, v * 1.18 + .10));
        for (const f of [1, -1]) for (let r = 5.9; r <= R1; r += q){ const n = Math.round(TAU * r / q), edge = r > R1 - .7, ring = r > 9.2 && r < 9.6; for (let i = 0; i < n; i++){ const a = (i + (r * 7 % 1)) / n * TAU; L.push([Math.cos(a) * r, Math.sin(a) * r, f * (H + (edge ? .28 : 0)), 0, 0, f, ...(edge || ring ? lip : c), 1, d, X, R1]); } }
        for (let z = -H; z <= H; z += q) for (let i = 0; i < 210; i++){ const a = i / 210 * TAU; L.push([Math.cos(a) * R1, Math.sin(a) * R1, z, Math.cos(a), Math.sin(a), 0, ...(i % 6 ? side : c), 1, d, X, R1]); }
        // a sign in the middle of each side, which stays upright while the coin turns around it
        const [gw, rows] = SIGNS[d < 0 ? 0 : 1], g = .225, at = (x, y) => { const i = Math.round(x / g + (gw - 1) / 2), j = Math.round((rows.length - 1) / 2 - y / g); return i >= 0 && j >= 0 && i < gw && j < rows.length && (rows[j] >> (gw - 1 - i)) & 1; }, pale = c.map(v => v * .30 + .70), deep = c.map(v => v * .42);
        for (const f of [1, -1]) for (let y = -5.8; y <= 5.8; y += g) for (let x = -5.8; x <= 5.8; x += g){ const r = Math.hypot(x, y); if (r > 5.75) continue; const on = at(x, y), rim = r > 5.42; if (!on && !rim && (Math.round(x / g) + Math.round(y / g)) % 2) continue; L.push([d * X + x * f, y, f * (H + (on ? .5 : rim ? .28 : 0)), 0, 0, f, ...(on ? pale : rim ? lip : deep), 0, 0, 0, 0]); if (on) L.push(L[L.length - 1]); } }
      // where the two overlap: both colours, mixed and darker
      for (const f of [1, -1]) for (let y = -R1; y <= R1; y += .28) for (let x = -(R1 - X); x <= R1 - X; x += .28){ const r = Math.max(Math.hypot(x + X, y), Math.hypot(x - X, y)); if (r > R1) continue; const e = r > R1 - .42; L.push([x, y, f * (H + (e ? .28 : 0)), 0, 0, f, ...(e ? [.40, .86, .84] : [.055, .36, .43]), 0, 0, 0, 0]); if (!e) L.push(L[L.length - 1]); }
      return L;
    },
    () => {                                                            // Stock Portfolio Generator: the 10 picks, wide as their weight and tall as their score; the 25 rejects fall away
      const L = [], W = [15, 15, 15, 13.125, 10.807, 10.738, 9.002, 7.044, 3.995, .29], H = [4.168, 2.307, 2.258, 1.806, 1.537, 1.529, 1.328, 1.102, .748, .319], rej = [.455, .286, .28, .059, .036, -.182, -.2, -.21, -.236, -.807, -.891, -1.291, -1.478, -1.731, -1.738, -1.817, -1.872, -1.999, -2.051, -2.532, -2.72, -2.964, -3.234, -3.336, -4.93];
      const B = -11, S = 5.4, r0 = 3.6, r1 = 10.4, q = .33, c = (y, k = 1) => { const t = clamp((y - B) / 22); return [mix(.05, .80, t * t) * k, mix(.42, .97, t) * k, mix(.27, .55, t * t) * k]; }; let a = -1.2;
      W.forEach((w, i) => { const da = Math.max(.05, w / 100 * (TAU - .5)), top = B + H[i] * S, g = .045, a0 = a + g / 2, a1 = a + da - g / 2; a += da;
        for (let y = B; y <= top; y += q) for (const [r, s] of [[r1, 1], [r0, -1]]) for (let f = a0; f <= a1; f += q / r) L.push([Math.sin(f) * r, y, Math.cos(f) * r, Math.sin(f) * s, 0, Math.cos(f) * s, ...c(y, s > 0 ? 1 : .6), 0, 0, 0, 0]);
        for (let r = r0; r <= r1; r += q){ for (let f = a0; f <= a1; f += q / r) L.push([Math.sin(f) * r, top, Math.cos(f) * r, 0, 1, 0, ...c(top + 3), 0, 0, 0, 0]);
          for (let y = B; y <= top; y += q) for (const [f, s] of [[a0, -1], [a1, 1]]) L.push([Math.sin(f) * r, y, Math.cos(f) * r, Math.cos(f) * s, 0, -Math.sin(f) * s, ...c(y, .75), 0, 0, 0, 0]); } });
      rej.forEach((v, i) => { const f = i / 25 * TAU, r = 17.5, h = .5 + Math.abs(v) * 1.5; for (let k = 0; k < 90 + h * 34; k++){ const e = k % 4, u = (rnd() - .5) * 1.5, x = e < 2 ? u : (e - 2.5) * 1.5, z = e < 2 ? (e - .5) * 1.5 : u; L.push([Math.sin(f) * (r + z) + Math.cos(f) * x, B + 6 - rnd() * h, Math.cos(f) * (r + z) - Math.sin(f) * x, 0, 0, 0, .52, .60, .66, k % 5 ? 0 : 2, rnd(), .12 + rnd() * .1, 9]); } });
      for (let k = 0; k < 2600; k++) L.push([(rnd() - .5) * .22, (rnd() - .5) * .22, (rnd() - .5) * .22, 0, 0, 0, 1, .82, .36, 3, k / 2600, 0, 0]);
      return L;
    },
    () => {                                                            // Bear Market Model: the 12 real crashes, 1929 at the back to 2022 at the front, each with its fitted curve
      const L = [], X = 18.5, at = (v, t) => { const x = t * (v.length - 1), i = Math.min(v.length - 2, x | 0); return mix(v[i], v[i + 1], x - i) / 99 * 9.5; };
      BEARS.forEach(([avg, fit], j) => { const z = (j - 5.5) * 2.55, b = (j - 5.5) * -.75 - 4.5, k = j / 11;
        for (let i = 0; i < 520; i++){ const t = i / 519, x = (t * 2 - 1) * X; L.push([x, b + at(avg, t), z, 0, 0, 0, .56, .78, 1, 0, 0, 0, 0]); if (i % 2) L.push([x, b + at(fit, t) + .1, z + .1, 0, 0, 0, 1, .60, .34, 0, 0, 0, 0]); }
        for (let i = 0; i < 1650; i++){ const t = ((i * .61803) % 1), u = Math.pow((i + .5) / 1650, 1.5), h = at(avg, t) + 1.2, f = 1 - u; L.push([(t * 2 - 1) * X, b + at(avg, t) - u * h, z, 0, 0, 0, mix(.34, .86, f), mix(.07, .22, f), mix(.13, .30, f) + k * .06, 0, 0, 0, 0]); } });
      return L;
    },
    () => {                                                            // RapidGlasses: the glasses, with both eyes following the dot in its eye tracking step
      const L = [], q = .33, frame = [.80, .87, .97], dark = [.42, .52, .70], edge = (a, w, h) => [Math.sign(Math.cos(a)) * Math.pow(Math.abs(Math.cos(a)), .62) * w, Math.sign(Math.sin(a)) * Math.pow(Math.abs(Math.sin(a)), .62) * h], face = x => 7 - .011 * x * x;
      // a round bar along a line of points
      const bar = (P, R, col, loop) => { const n = P.length; for (let i = 0; i < n - (loop ? 0 : 1); i++){ const a = P[i], b = P[(i + 1) % n], d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(...d) || 1; d.forEach((v, k) => d[k] = v / l); const up = Math.abs(d[1]) > .9 ? [0, 0, 1] : [0, 1, 0], u = [up[1] * d[2] - up[2] * d[1], up[2] * d[0] - up[0] * d[2], up[0] * d[1] - up[1] * d[0]], ul = Math.hypot(...u); u.forEach((v, k) => u[k] = v / ul); const v = [d[1] * u[2] - d[2] * u[1], d[2] * u[0] - d[0] * u[2], d[0] * u[1] - d[1] * u[0]], m = Math.max(1, Math.round(l / q));
        for (let s = 0; s < m; s++) for (let j = 0; j < 14; j++){ const f = (j + (s + i) % 2 / 2) / 14 * TAU, c = Math.cos(f), e = Math.sin(f), N = [0, 1, 2].map(k => u[k] * c + v[k] * e); L.push([...N.map((w, k) => a[k] + d[k] * l * s / m + w * R), ...N, ...col, 0, 0, 0, 0]); } } };
      for (const m of [-1, 1]){ const X = m * 9.9, Z = -1.4, R = 5;
        bar(Array.from({ length: 150 }, (_, i) => { const [x, y] = edge(i / 150 * TAU, 8.2, 6.6); return [X + x, y, face(X + x)]; }), .78, frame, true);
        bar([[m * 18.1, 3.2, face(18.1)], [m * 19.3, 3.3, 2.2], [m * 19.5, 3.2, -9], [m * 19.2, 2.4, -14], [m * 18.7, -.6, -18.5]], .66, dark);
        for (let y = -6; y <= 6; y += .42) for (let x = -7.6; x <= 7.6; x += .42){ const k = (x + y * .8 + 20) % 9.5, [ex, ey] = [Math.abs(x) / 7.5, Math.abs(y) / 5.9]; if (Math.pow(ex, 3.2) + Math.pow(ey, 3.2) > 1 || !(k < 1.5 || k > 2.3 && k < 3)) continue; L.push([X + x, y, face(X + x) + .15, 0, 0, 1, .36, .66, .82, 0, 0, 0, 0]); }   // a glint across each lens
        const n = 4200; for (let i = 0; i < n; i++){ const c = 1 - 2 * (i + .5) / n, a = i * 2.39996, w = Math.sqrt(1 - c * c), N = [w * Math.cos(a), w * Math.sin(a), c], g = Math.acos(c), shine = Math.hypot(N[0] + .13, N[1] - .17) < .075 && c > 0; L.push([X + N[0] * R, N[1] * R, Z + N[2] * R, ...N, ...(shine ? [1, 1, 1] : g < .21 ? [.05, .07, .13] : g < .47 ? [.10 + .25 * (g - .2), .62 + .5 * (g - .2), .80] : g < .51 ? [.05, .30, .45] : [.72, .80, .92]), 4, X, Z, 0]); } }
      bar(Array.from({ length: 9 }, (_, i) => { const u = i / 4 - 1; return [u * 2, 2.3 + 1.1 * (1 - u * u), face(0) + .3]; }), .74, frame);
      for (let i = 0; i < 900; i++){ const c = 1 - 2 * (i + .5) / 900, a = i * 2.39996, w = Math.sqrt(1 - c * c), N = [w * Math.cos(a), w * Math.sin(a), c]; L.push([N[0] * 1.25, N[1] * 1.25, 17 + N[2] * 1.25, ...N, .45, 1, .68, 5, 0, 0, 0]); }
      return L;
    }];
}

function dots(cv, send){
  const gl = cv.getContext('webgl', { antialias: false, alpha: true, premultipliedAlpha: true, powerPreference: 'high-performance' }); if (!gl) return null;
  const TAU = Math.PI * 2, clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), ease = t => t * t * t * (t * (t * 6 - 15) + 10), mix = (a, b, t) => a + (b - a) * t;
  let N = 0, planet = null, R = null, sd = 7; const rnd = () => (sd = sd * 16807 % 2147483647) / 2147483647, MAKE = dotShapes(rnd);

  const FACE = [0, -.55, .5, .55, -.45], made = {}, TIP = [.20, .34, .34, .42, .24];
  function shape(k){
    if (made[k]) return made[k]; const p = new Float32Array(N * 3), n = new Float32Array(N * 3), c = new Float32Array(N * 3), m = new Float32Array(N * 4);
    if (k === 0){ for (let i = 0; i < N; i++){ const o = i * 12, q = j => planet.getInt16(o + j * 2, true) / 32767 * 30, a = j => planet.getInt8(o + 6 + j) / 127, b = j => planet.getUint8(o + 9 + j) / 255; p.set([-q(0), q(1), -q(2)], i * 3); n.set([-a(0), a(1), -a(2)], i * 3); c.set([b(0), b(1), b(2)], i * 3); } }
    else { const L = MAKE[k](), id = L.map((_, i) => i); sd = 11; for (let i = L.length - 1; i > 0; i--){ const j = rnd() * (i + 1) | 0, t = id[i]; id[i] = id[j]; id[j] = t; }
      for (let i = 0; i < N; i++){ const q = L[id[i % L.length]]; p.set(q.slice(0, 3), i * 3); n.set(q.slice(3, 6), i * 3); c.set(q.slice(6, 9), i * 3); m.set(q.slice(9, 13), i * 4); } }
    return made[k] = { p, n, c, m, k };
  }

  /* ---------- shaders */
  const prog = (v, f) => { const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]){ const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); gl.attachShader(p, x); } gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) console.error(gl.getProgramInfoLog(p), gl.getShaderInfoLog(gl.getAttachedShaders(p)[0]), gl.getShaderInfoLog(gl.getAttachedShaders(p)[1])); const u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); for (let i = 0; i < n; i++){ const a = gl.getActiveUniform(p, i).name.replace('[0]', ''); u[a] = gl.getUniformLocation(p, a); } return { p, u, a: k => gl.getAttribLocation(p, k) }; };
  const NOISE = `float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
    float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
    float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n(p);p=p*2.03+vec2(17.,9.);a*=.5;}return s;}`;
  // where the page is galaxy (1) and where it's white (0). edge: css px, x on a wide screen and y on a phone
  const MASK = `uniform vec2 size,mid;uniform float edge,top,soft,phone,dark,grow,t,arc;
    float mask(vec2 p){float y=(phone>.5?p.x:p.y)-t*11.,w=n(vec2(y*.0062,t*.018))*2.-1.,w2=n(vec2(phone>.5?p.y:p.x,y)*.016)*2.-1.;float d=phone>.5?edge-p.y+(w*26.+w2*16.)*min(1.,soft/96.):p.x-edge+w*64.+w2*30.;vec2 o=(p-size*.5)/size;d-=arc*(phone>.5?o.x*o.x*size.x*1.9:o.y*o.y*size.y*1.5);float m=smoothstep(0.,soft,d);if(phone>.5)m*=smoothstep(0.,72.,p.y-top+w*12.+w2*8.);m*=dark;float r=length(p-mid);return max(m,smoothstep(0.,1.,(grow*length(size)*1.35-r)/300.));}`;
  const neb = prog('attribute vec2 p;varying vec2 u;void main(){u=p*.5+.5;gl_Position=vec4(p,0.,1.);}', `precision highp float;varying vec2 u;uniform float t,asp;${NOISE}
    void main(){vec2 p=vec2(u.x*asp,u.y)*2.1;vec2 q=vec2(fb(p+t*.012),fb(p+vec2(5.2,1.3)-t*.010));float a=fb(p+q*1.7+vec2(1.7,9.2)),b=fb(p*1.6-q*1.2+vec2(8.3,2.8)+t*.008);
      vec3 c=vec3(.026,.028,.064);c=mix(c,vec3(.100,.150,.420),smoothstep(.34,.66,a));c=mix(c,vec3(.075,.330,.440),smoothstep(.46,.72,b)*.60);c=mix(c,vec3(.480,.180,.500),smoothstep(.44,.66,q.y*.62+a*.40)*.62);c=mix(c,vec3(.86,.52,.62),smoothstep(.58,.74,q.y*.62+a*.40)*.34);c+=vec3(.40,.42,.62)*pow(smoothstep(.50,.80,a),2.)*.42;c*=.55+.75*smoothstep(.30,.62,fb(p*2.7+q));gl_FragColor=vec4(c,1.);}`);
  const page = prog('attribute vec2 p;varying vec2 u;void main(){u=p*.5+.5;gl_Position=vec4(p,0.,1.);}', `precision highp float;varying vec2 u;uniform sampler2D sky;uniform vec2 mouse;uniform float ms,cell,dpr,show,low;${NOISE}${MASK}
    void main(){vec2 p=vec2(u.x,1.-u.y)*size;float ra=phone*.7854;mat2 R=mat2(cos(ra),sin(ra),-sin(ra),cos(ra)),Q=mat2(cos(ra),-sin(ra),sin(ra),cos(ra));vec2 q=R*p,cq=(floor(q/cell)+.5)*cell,c=Q*cq;float m=mask(c),d=length(q-cq),px=1./dpr;vec2 wv=c*.0036+vec2(t*.022,-t*.014);
      float wave=smoothstep(.42,.80,n(wv)*.65+n(wv*2.1+7.)*.35);
      vec2 hv=c-mouse;float hot=exp(-dot(hv,hv)/11000.)*ms;           // on the white, the dots round the pointer come up blue. Small and pale enough to read over
      float r=mix(.55+wave*.40+hot*1.05,cell*.76,smoothstep(.0,.95,m)),k=smoothstep(r+px*.7,r-px*.7,d);if(m>.97)k=1.;
      else if(m>.3){vec2 s=(step(cq,q)*2.-1.)*cell;                    // big dots reach into the cells beside them, so they join up instead of being cut off flat
        for(int i=0;i<3;i++){vec2 o=cq+(i==0?vec2(s.x,0.):i==1?vec2(0.,s.y):s);float B=mix(.75,cell*.76,smoothstep(.0,.95,mask(Q*o)));k=max(k,smoothstep(B+px*.7,B-px*.7,length(q-o)));}}
      vec3 ink=mix(vec3(.905,.916,.920),vec3(.66,.71,.75),wave*.16);ink=mix(ink,vec3(.36,.58,1.),min(1.,hot*1.25));vec3 sk=texture2D(sky,u).rgb;if(phone>.5)sk=mix(vec3(.027,.031,.059),sk,mix(smoothstep(0.,110.,p.y)*smoothstep(0.,130.,low-p.y),1.,min(1.,grow*3.)));vec3 col=mix(ink,sk,smoothstep(.015,.10,m));gl_FragColor=vec4(mix(vec3(1.),col,k),1.)*show;}`);
  const star = prog(`attribute vec4 s;uniform float go,dpr;varying float a;${NOISE.replace('float h(', 'float h(')}${MASK}
    void main(){float z=fract(s.z-go);vec2 q=(s.xy-.5)*size*1.5/(.35+z*1.4);vec2 p=mid+q;a=smoothstep(.25,.85,mask(p))*smoothstep(1.,.8,z)*smoothstep(0.,.12,z)*(.55+.45*sin(t*1.3+s.w*40.));gl_Position=vec4(p.x/size.x*2.-1.,1.-p.y/size.y*2.,0.,1.);gl_PointSize=dpr*(1.1+1.9*s.w*s.w+(1.-z)*.9);}`, 'precision mediump float;uniform float show;varying float a;void main(){float d=length(gl_PointCoord-.5);float k=smoothstep(.5,.12,d)*a*show;gl_FragColor=vec4(vec3(.86,.91,1.)*k,k);}');
  const pts = prog(`attribute vec3 pA,nA,cA,pB,nB,cB;attribute vec4 mA,mB;attribute float r;
    uniform vec2 size,mid,mouse;uniform float veil,top,yawA,yawB,tipA,tipB,oA,oB,w,G,born,out_,t,dpr,unit,D,dot_,ms,wave,lit,solid,fine;varying vec4 c;
    vec3 turn(vec3 v,float y,float x){v=vec3(v.x*cos(y)+v.z*sin(y),v.y,v.z*cos(y)-v.x*sin(y));return vec3(v.x,v.y*cos(x)-v.z*sin(x),v.y*sin(x)+v.z*cos(x));}
    float late(float k){return smoothstep(r*.45,.55+r*.45,k);}
    ${DOT_MOTION}
    float see(vec3 q,vec3 n){if(dot(n,n)<.1)return 1.;return smoothstep(-.02,.26,dot(n,normalize(vec3(0.,0.,D)-q)));}
    float ball(vec3 q,vec3 o){vec3 e=vec3(0.,0.,D),d=q-e;float L=length(d);d/=L;vec3 oc=e-o;float b=dot(oc,d),h=b*b-(dot(oc,oc)-17.*17.);return h>0.&&-b-sqrt(h)<L-1.2?0.:1.;}
    void main(){
      float W=late(w),g=late(G),b=late(born),aA=1.,aB=1.;vec3 LT=normalize(vec3(-.35,.75,.62));
      vec3 qA=turn(move(pA,mA,aA),yawA,tipA),qB=turn(move(pB,mB,aB),yawB,tipB),kA=turn(lean(nA,mA),yawA,tipA),kB=turn(lean(nB,mB),yawB,tipB);
      aA*=see(qA,kA);aB*=see(qB,kB);if(oA>.5)aA*=ball(qA,turn(vec3(0.,-3.,0.),yawA,tipA));if(oB>.5)aB*=ball(qB,turn(vec3(0.,-3.,0.),yawB,tipB));
      vec3 CA=cA*(dot(nA,nA)>.1&&oA<.5?.62+.5*max(0.,dot(kA,LT)):1.),CB=cB*(dot(nB,nB)>.1&&oB<.5?.62+.5*max(0.,dot(kB,LT)):1.);
      float hump=W*(1.-W)*4.;vec3 q=mix(qA,qB,W);float f1=fract(r*13.7),f2=fract(r*57.3),f3=fract(r*191.1);
      q+=hump*vec3(sin(f1*6.28+t)*7.,cos(f2*6.28+t*.8)*7.,sin(f3*6.28)*9.);
      if(f2>.988)q*=1.14+.10*sin(t*.6+f1*40.);                         // a few stray dots hang around it
      float R0=6.+38.*sqrt(f1),an=f2*6.2832+floor(f3*3.)*2.094+R0*.13+t*(9./(R0+6.)+.25);vec3 gx=vec3(cos(an)*R0,(f3-.5)*(9.-R0*.16),sin(an)*R0);float ct=.62;gx=vec3(gx.x,gx.y*cos(ct)-gx.z*sin(ct),gx.y*sin(ct)+gx.z*cos(ct));gx.xy=mat2(.94,.34,-.34,.94)*gx.xy;
      float sw=g*(1.-g)*4.;q=mix(q,gx,g);q.xz=mat2(cos(sw*.9),sin(sw*.9),-sin(sw*.9),cos(sw*.9))*q.xz;
      vec3 far=normalize(q+vec3(sin(r*91.),cos(r*57.),.2))*(34.+40.*f1);q=mix(far,q,b);
      q+=normalize(q+.001)*out_*(8.+46.*f1*f1)+vec3(0.,out_*out_*10.*(f2-.3),0.);
      q+=normalize(q+.001)*2.2*exp(-pow(length(q)-wave*46.,2.)*.05)*step(.001,wave);
      float z=D/max(6.,D-q.z);vec2 p=mid+vec2(q.x,-q.y)*unit*z;vec2 d=p-mouse;float l=dot(d,d);p+=normalize(d+.001)*exp(-l/12000.)*13.*ms;             // dots lean away from the pointer, only just
      gl_Position=vec4(p.x/size.x*2.-1.,1.-p.y/size.y*2.,0.,1.);
      float A=mix(mix(aA,aB,W),.80,g)*b*(1.-smoothstep(0.,1.,out_*(.8+.7*f3)));A*=mix(1.,smoothstep(top-14.,top+34.,p.y),veil);float s=mix(oA>.5&&length(pA)>20.?.82:1.,1.,W);
      gl_PointSize=min(40.,dpr*unit*z*dot_*s*(1.-.35*g))+dpr*exp(-l/12000.)*ms*.35;
      vec3 C=mix(CA,CB,W);float isP=mix(oA,oB,W);C=mix(C,mix(C,pow(C,vec3(.72))*1.12,isP),lit*(1.-solid));C=mix(C*.80,C,lit);C=mix(C,mix(C,vec3(.75,.85,1.),.35)+.12,g);
      c=vec4(C,A);
    }`, 'precision mediump float;varying vec4 c;uniform float dpr;void main(){float d=length(gl_PointCoord-.5);float a=smoothstep(.5,.36,d)*c.a;if(a<.02)discard;gl_FragColor=vec4(c.rgb*a,a);}');

  const buf = (d, use = gl.STATIC_DRAW) => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, d, use); return b; };
  const bind = (P, name, b, n) => { const l = P.a(name); if (l < 0) return; gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, n, gl.FLOAT, false, 0, 0); };
  const quad = buf(new Float32Array([-1, -1, 3, -1, -1, 3])), NS = 900, stars = buf(new Float32Array(NS * 4).map(() => rnd()));
  const tex = gl.createTexture(), fbo = gl.createFramebuffer(), TW = 320, TH = 200; gl.bindTexture(gl.TEXTURE_2D, tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, TW, TH, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
  gl.bindFramebuffer(gl.FRAMEBUFFER, fbo); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0); gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  const slot = () => ({ k: 0, o: 0, p: buf(new Float32Array(3)), n: buf(new Float32Array(3)), c: buf(new Float32Array(3)), m: buf(new Float32Array(4)) });
  let A = null, B = null, rBuf = null; const fill = (s, d) => { s.k = d.k; for (const q of 'pncm'){ gl.bindBuffer(gl.ARRAY_BUFFER, s[q]); gl.bufferData(gl.ARRAY_BUFFER, d[q], gl.STATIC_DRAW); } };

  /* ---------- state */
  let from = null, glideT = 1, glideS = 1; const aim = {}, SLIDE = ['edge', 'top', 'soft', 'cx', 'cy', 'unit'];
  const V = { w: 1, h: 1, dpr: 1, cx: 0, cy: 0, unit: 8, edge: 1e5, top: -400, low: 1e5, soft: 200, phone: 0, dark: 1, few: false }, T_ = { D: 54, unit: 10 };
  let still = false, want = 0, w = 0, t = 0, last = 0, born = 0, yaw = 0, spin = 0, tilt = 0, vt = 0, drag = false, G = 0, grow = 0, warp = 0, mode = 'page', go = 0, land = 0, ready = false, out = 0, show = 1, rip = 0, ms = 0, mx = -1e4, my = -1e4, nx = -1e4, ny = -1e4, mOn = 0, frames = 0, paused = false, C = 0, yaw0 = 0, tip0 = 0;
  function step(dt){
    if (from && !(mode === 'home' && go < .75)){ glideT = Math.min(1, glideT + dt / glideS); const k = ease(glideT); for (const q of SLIDE) V[q] = mix(from[q], aim[q], k); if (glideT >= 1) from = null; }
    t += dt; frames++; born = clamp(born + dt / 2.1); const S = (v, to, sec) => v < to ? Math.min(to, v + dt / sec) : Math.max(to, v - dt / sec);
    if (w > 0 || want !== A.k){ if (w === 0){ fill(B, shape(want)); B.o = FACE[want] - yaw - .1; } w = Math.min(1, w + dt / 1.15); if (w >= 1){ const x = A; A = B; B = x; w = 0; } }
    if (!drag){ spin *= Math.exp(-dt * 1.7); vt *= Math.exp(-dt * 3); tilt *= Math.exp(-dt * .5); } yaw += (.15 + spin) * dt; tilt = clamp(tilt + vt * dt, -1.1, 1.1);
    { const k = 1 - Math.exp(-dt * 16); mx += (nx - mx) * k; my += (ny - my) * k; }
    ms += ((mOn && mode === 'page' ? 1 : 0) - ms) * (1 - Math.exp(-dt * 7)); if (rip > 0){ rip += dt / 1.1; if (rip > 1) rip = 0; }
    if (mode === 'fly'){ go += dt; want = 0; G = S(G, 1, 1.0); C = S(C, 1, 1.1); grow = S(grow, 1, 1.25); warp += (.22 - warp) * dt * 1.6; if (ready && go > 2.3 && A.k === 0 && w === 0){ mode = 'land'; land = 0; yaw += A.o; A.o = 0; yaw = ((yaw % TAU) + TAU + Math.PI) % TAU - Math.PI; yaw0 = yaw; tip0 = TIP[0] + tilt; } }
    else if (mode === 'land'){ G = S(G, 0, 1.5); warp *= Math.exp(-dt * 1.4); if (land < 1){ land = Math.min(1, land + dt / 1.9); if (land >= 1) send('solid'); } }
    else if (mode === 'out'){ show = S(show, 0, .5); if (out < 1){ out = Math.min(1, out + dt / 1.15); if (out >= 1){ paused = true; send('gone'); } } }
    else if (mode === 'home'){ go += dt; if (go > .75){ G = S(G, 0, 1.4); C = S(C, 0, 1.4); } warp *= Math.exp(-dt * 2); if (G + C === 0 && !from) mode = 'page'; }
    else warp += (.0035 - warp) * dt; starGo += warp * dt;
  }
  let starGo = 0;
  function set(P, o){ gl.useProgram(P.p); for (const k in o) if (P.u[k] !== undefined){ const v = o[k]; if (Array.isArray(v)) gl.uniform2f(P.u[k], v[0], v[1]); else gl.uniform1f(P.u[k], v); } }
  function paint(){
    const dpr = Math.min(cap, V.dpr), W = Math.round(V.w * dpr), H = Math.round(V.h * dpr); if (cv.width !== W || cv.height !== H){ cv.width = W; cv.height = H; }
    const c = ease(C), L = ease(mode === 'land' || mode === 'out' ? land : 0), cx = mix(V.cx, V.w / 2, c), cy = mix(V.cy, V.h / 2, c), uf = Math.min(V.w, V.h * 1.5) / 78, unit = mix(mix(V.unit, uf, c), T_.unit, L), D = mix(130, T_.D, L);
    const base = { size: [V.w, V.h], mid: [cx, cy], edge: V.edge, top: V.top, low: V.low, soft: V.soft, phone: V.phone, dark: V.dark, grow, t, arc: from ? Math.sin(Math.min(1, glideT * 1.02) * Math.PI) : 0, dpr, show, mouse: [mx, my], ms };
    for (const i of [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]) if (i < 10) gl.disableVertexAttribArray(i);
    gl.disable(gl.BLEND);
    if (frames % 3 === 1 || frames < 3){ gl.bindFramebuffer(gl.FRAMEBUFFER, fbo); gl.viewport(0, 0, TW, TH); set(neb, { t, asp: V.w / V.h }); bind(neb, 'p', quad, 2); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.bindFramebuffer(gl.FRAMEBUFFER, null); }
    gl.viewport(0, 0, W, H); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    if (show > 0){ set(page, Object.assign({ cell: V.phone ? 7.5 : 9 }, base)); bind(page, 'p', quad, 2); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.disableVertexAttribArray(page.a('p')); set(star, Object.assign({ go: starGo }, base)); bind(star, 's', stars, 4); gl.drawArrays(gl.POINTS, 0, NS); gl.disableVertexAttribArray(star.a('s')); }
    if (!A) return; gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    for (const [s, x] of [[A, 'A'], [B, 'B']]) for (const [q, n] of [['p', 3], ['n', 3], ['c', 3], ['m', 4]]) bind(pts, q + x, s[q], n); bind(pts, 'r', rBuf, 1);
    const few = V.few && mode === 'page', y = mode === 'land' || mode === 'out' ? mix(yaw0 + (yaw - yaw0) * (1 - L), 0, L) : yaw, tip = k => mode === 'land' || mode === 'out' ? mix(tip0, TIP[0], L) : TIP[k] + tilt;
    set(pts, Object.assign({}, base, { yawA: y + A.o, yawB: y + B.o, tipA: tip(A.k), tipB: tip(B.k), oA: A.k === 0 ? 1 : 0, oB: B.k === 0 ? 1 : 0, w, G, born, out_: ease(out), unit, D, dot_: mix(few ? .54 : .285, .66, L * L), wave: rip, lit: Math.max(V.dark, grow), solid: L, veil: V.phone * (1 - Math.max(C, ease(clamp(out)))) }));
    gl.drawArrays(gl.POINTS, 0, few ? Math.min(N, FEW) : N);
  }
  const next = typeof requestAnimationFrame === 'function' ? f => requestAnimationFrame(f) : f => setTimeout(() => f(performance.now()), 16);
  let cap = 3, slow = 0;
  function loop(now){ if (paused) return; const dt = Math.min(.05, Math.max(0, (now - last) / 1000)); last = now; if (cap > 2 && frames > 30){ slow = slow * .96 + (dt > .024 ? .04 : 0); if (slow > .5){ cap = 2; } } if (A) step(dt); paint(); next(loop); }
  const wakeUp = () => { if (paused || !last){ paused = false; last = performance.now(); next(loop); } };
  const once = () => { t = 3; born = 1; frames = 0; if (A && want !== A.k) fill(A, shape(want)); w = 0; paint(); };
  return {
    data(b){ planet = new DataView(b); N = b.byteLength / 12 | 0; R = new Float32Array(N); sd = 99; for (let i = 0; i < N; i++) R[i] = rnd(); rBuf = buf(R); A = slot(); B = slot(); fill(A, shape(0)); fill(B, shape(0)); if (still) once(); },
    size(v){ Object.assign(aim, v); if (from){ for (const q in v) if (!SLIDE.includes(q)) V[q] = v[q]; } else Object.assign(V, v); if (still) once(); }, glide(v, sec){ from = {}; for (const q of SLIDE) from[q] = V[q]; glideT = 0; glideS = sec; Object.assign(aim, v); for (const q in v) if (!SLIDE.includes(q)) V[q] = v[q]; if (still){ from = null; Object.assign(V, v); once(); } }, still(){ still = true; paused = true; },
    shape(k){ if (mode !== 'page') return; want = k; if (still) once(); }, mouse(x, y, on){ if (on){ if (ms < .02){ mx = x; my = y; } nx = x; ny = y; } mOn = on; },
    drag(dx, dy){ drag = true; yaw += dx * .008; spin = dx * .28; tilt = clamp(tilt + dy * .006, -1.1, 1.1); if (still) once(); }, drop(){ drag = false; }, ripple(){ rip = .001; },
    go(){ mode = 'fly'; go = 0; ready = false; show = 1; out = 0; land = 0; wakeUp(); }, ready(D, unit){ T_.D = D; T_.unit = unit; ready = true; }, target(D, unit){ T_.D = D; T_.unit = unit; },
    out(){ mode = 'out'; out = 0; },
    home(){                                                            // back from the game: all galaxy, then it draws off the page in one wide arc
      if (mode !== 'fly'){ G = 1; C = 1; } mode = 'home'; go = 0; out = 0; show = 1; land = 0; warp = .1; grow = 0; w = 0; yaw += A ? A.o : 0; if (A) A.o = 0;
      Object.assign(aim, V); V.edge = V.phone ? V.h + 700 : -600; V.top = -500; from = {}; for (const q of SLIDE) from[q] = V[q]; glideT = 0; glideS = 1.7; wakeUp();
    }, start(){ if (!still) wakeUp(); }, peek(){ return { mode, w, k: A && A.k, G, go, land }; },
    hop(o){ Object.assign(V, o); }
  };
}
if (typeof document === 'undefined'){                                  // in a worker
  let E = null; onmessage = e => { const [k, ...a] = e.data; if (k === 'init'){ E = dots(a[0], m => postMessage(m)); if (!E) postMessage('nogl'); return; } if (E && E[k]) E[k](...a); };
}
