// Huellas: stickers rosados con el nombre de quien ayudó. Dibujo propio.
(() => {
  // cada pieza: relleno, y una línea a mano que no calca el borde
  const D = [
    ['M37 60C52 58 64 77 65 97C66 114 56 125 43 124C27 123 15 106 15 87C15 72 23 62 37 60Z', 'M39 64C53 64 63 81 64 98C65 113 55 121 45 121C30 120 19 105 19 88C19 74 27 64 39 64Z'],
    ['M88 9C103 8 108 23 109 45C110 69 99 87 83 87C66 87 55 70 57 48C59 28 71 10 88 9Z', 'M90 13C103 12 106 26 107 47C108 69 97 85 84 85C69 85 59 69 61 50C63 31 74 14 90 13Z'],
    ['M131 9C147 7 164 27 166 49C167 70 156 87 141 87C125 87 113 68 113 45C113 24 118 11 131 9Z', 'M129 14C143 9 160 29 163 50C164 70 154 85 140 85C127 85 116 67 116 47C116 28 119 17 129 14Z'],
    ['M185 60C199 61 208 74 207 91C206 109 194 124 179 124C165 124 156 113 157 96C158 78 170 59 185 60Z', 'M184 65C197 65 205 77 204 92C203 108 192 121 179 121C167 121 159 111 160 97C161 81 171 66 184 65Z'],
    ['M110 90C130 89 140 102 149 115C158 128 178 133 183 153C188 175 171 191 149 190C133 189 125 184 110 184C94 184 86 191 70 190C48 189 34 173 38 152C42 132 62 127 72 113C81 100 91 91 110 90Z', 'M112 94C130 93 137 105 146 118C155 130 174 136 179 154C183 172 168 187 149 187C134 186 125 181 111 181C96 181 87 187 72 187C52 186 38 171 42 154C46 136 65 130 75 116C84 103 94 95 112 94Z']];
  const F = D.map(d => `<path d="${d[0]}"/>`).join(''), L = D.map(d => `<path d="${d[1]}"/>`).join(''), R = '<ellipse cx="111" cy="88" rx="62" ry="42"/>';
  const svg = (c, t) => `<svg class="${c}" viewBox="-4 -12 230 222" aria-hidden="true">${t}</svg>`;
  const CARA = svg('fig', `<g fill="#fff" stroke="#fff" stroke-width="24" stroke-linejoin="round">${F}${R}</g><g fill="#ff98bf">${F}</g><g fill="none" stroke="#ff4a8b" stroke-width="3.6" stroke-linejoin="round">${L}</g>`);
  const REVES = svg('reves', `<g fill="#f3eef0" stroke="#f3eef0" stroke-width="24" stroke-linejoin="round">${F}${R}</g>`);
  const HUECO = svg('fig', `<g fill="none" stroke="#e77fa3" stroke-width="3" stroke-dasharray="9 9" stroke-linecap="round">${L}</g>`);
  const quieto = matchMedia('(prefers-reduced-motion:reduce)').matches;
  // --- la lámina: un solo WebGL dibuja el sticker enrollado sobre un cilindro, con su sombra, su canto y su brillo ---
  const AN = 230, AL = 222, MAR = .3; let G = null, LETRA = 0;
  const motor = () => { if (G !== null) return G; const cv = document.createElement('canvas'), gl = cv.getContext('webgl', { premultipliedAlpha: true, preserveDrawingBuffer: true, antialias: false }); if (!gl) return G = false;
    const VS = 'attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}';
    const FS = `precision highp float;varying vec2 v;uniform sampler2D T;uniform vec2 B,D;uniform float M,S,R,H,W,P;const float PI=3.14159265;
vec4 t(vec2 p){vec2 u=(p+.06)/(B+.12);if(u.x<0.||u.y<0.||u.x>1.||u.y>1.)return vec4(0.);return texture2D(T,u);}
float som(vec2 p,float r){float s=0.;for(int i=0;i<20;i++){float f=float(i),a=f*2.39996;s+=t(p+r*sqrt((f+.5)/20.)*vec2(cos(a),sin(a))).a;}return s/20.;}
vec4 enc(vec4 a,vec4 b){return b+a*(1.-b.a);}
vec4 cara(vec2 p){vec4 c=t(p);if(c.a<.01)return vec4(0.);float e=t(p-vec2(.006,.008)).a-t(p+vec2(.006,.008)).a;c.rgb+=c.a*(e<0.?e*.13:e*.05);
 float w=dot(p,normalize(vec2(.8,.6)));float b=smoothstep(.16,0.,abs(w-.30))*.09+smoothstep(.05,0.,abs(w-.47))*.05+smoothstep(.12,0.,abs(w-W*1.7+.2))*.32*step(W,.999);c.rgb=mix(c.rgb,vec3(c.a),b);return c;}
void main(){vec2 p=v*(B+2.*M)-M;p=(p-B*.5)/(1.+H*.16)+B*.5;float u=dot(p,D)-S;vec2 l=vec2(.45,.9);vec4 o=vec4(0.);
 // sombra en el papel de lo ya pegado: pegadita, como un vinilo
 float al=H;if(u<R*1.2){float s=som(p-l*(.007+al*.09),.014+al*.10)*mix(.34,.2,al);float corte=mix(smoothstep(R*1.2,-.02,u),1.,0.);o=enc(o,vec4(vec3(.24,.10,.16)*s,s)*corte);}
 if(u<=0.)o=enc(o,cara(p));
 // sombra que hace la hoja levantada
 vec2 q=p-l*R*.75;float uq=dot(q,D)-S;if(uq<R*1.35){float a=uq<0.?PI*R-uq:R*(PI-asin(min(1.,uq/R)));float s=som(q+D*(a-uq),R*.55+.01)*.36*smoothstep(R*1.35,R*.5,uq);s*=smoothstep(0.,.06,P);o=enc(o,vec4(vec3(.24,.10,.16)*s,s));}
 // parte que sube: se ve la cara
 if(u>0.&&u<R){float a=R*asin(u/R);vec4 c=cara(p+D*(a-u));float n=cos(a/R);c.rgb*=mix(.66,1.,n);o=enc(o,c);}
 // el reverso, ya volteado
 if(u<R){float a=u<0.?PI*R-u:R*(PI-asin(u/R));vec4 c=t(p+D*(a-u));if(c.a>.01){float z=u<0.?1.:cos(asin(u/R));float luz=u<0.?mix(.93,1.,smoothstep(0.,-.35,u)):mix(.62,.93,pow(z,.7));float br=smoothstep(.34,0.,abs(u/R-.42))*.5;vec3 k=vec3(.985,.962,.955)*luz;k=mix(k,vec3(1.),br);
  float e=t(p+D*(a-u)-vec2(.007)).a;k*=mix(.9,1.,e);o=enc(o,vec4(k*c.a,c.a));}}
 gl_FragColor=o;}`;
    const pr = gl.createProgram(); for (const [k, s] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]) { const x = gl.createShader(k); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) { console.warn(gl.getShaderInfoLog(x)); return G = false; } gl.attachShader(pr, x); }
    gl.linkProgram(pr); gl.useProgram(pr); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, 'a'); const la = gl.getAttribLocation(pr, 'a'); gl.enableVertexAttribArray(la); gl.vertexAttribPointer(la, 2, gl.FLOAT, false, 0, 0);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); for (const [a, b] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, a, b); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    const u = {}; for (const n of ['B', 'D', 'M', 'S', 'R', 'H', 'W', 'P']) u[n] = gl.getUniformLocation(pr, n); cv.addEventListener('webglcontextlost', () => { G = false; }); return G = { cv, gl, u, de: null }; };
  // dibujo del sticker con el nombre, plano
  const cara2d = (d, w) => { const n = d.querySelector('b').textContent, llave = n + '|' + w + '|' + LETRA; if (d._llave === llave) return d._tex; const m = w * .06, c = d._tex = document.createElement('canvas'); d._llave = llave; c.width = Math.round(w + 2 * m); c.height = Math.round(w * AL / AN + 2 * m); const x = c.getContext('2d'), e = w / AN; x.setTransform(e, 0, 0, e, m + 4 * e, m + 12 * e); x.lineJoin = 'round';
    const F = D.map(q => new Path2D(q[0])), E = new Path2D(); E.ellipse(111, 88, 62, 42, 0, 0, 7); x.fillStyle = x.strokeStyle = '#fff'; x.lineWidth = 24; [...F, E].forEach(q => { x.fill(q); x.stroke(q); }); x.fillStyle = '#ff98bf'; F.forEach(q => x.fill(q)); x.strokeStyle = '#ff4a8b'; x.lineWidth = 3.6; D.forEach(q => x.stroke(new Path2D(q[1])));
    const P = n.split(/\s+/).filter(Boolean), AM = 108, HM = 74; let t = 19, L; const parte = max => { const R = []; let l = ''; for (const p of P) { const s = l ? l + ' ' + p : p; if (l && x.measureText(s).width > max) { R.push(l); l = p; } else l = s; } if (l) R.push(l); return R; }, ancho = R => Math.max(0, ...R.map(l => x.measureText(l).width));
    for (; t > 7; t -= .5) { x.font = `600 ${t}px Inter,system-ui,sans-serif`; L = parte(AM); if (ancho(L) <= AM && (L.length < 3 || x.measureText(L[0]).width <= 74) && L.length * t * 1.18 <= HM) break; } for (let a = AM; a > 20; a -= 4) { const R = parte(a); if (R.length > L.length || ancho(R) > a) break; L = R; }
    x.fillStyle = '#8a0c38'; x.textAlign = 'center'; x.textBaseline = 'middle'; L.forEach((l, i) => x.fillText(l, 111, 146 + (i - (L.length - 1) / 2) * t * 1.18)); return c; };
  // k: cuánto va pegado (0 a 1) · r: radio de la curva · alto: qué tan lejos está del papel
  const lamina = (d, { k, r, dir, alto, brillo }) => { const g = motor(); if (!g || !d.offsetWidth) return false; const dpr = Math.min(2, devicePixelRatio || 1), w = Math.round(d.offsetWidth * dpr), tx = cara2d(d, w), { gl, u, cv } = g, b = AL / AN; let c = d.querySelector('.lam'); if (!c) { c = document.createElement('canvas'); c.className = 'lam'; c.setAttribute('aria-hidden', 'true'); d.append(c); d.classList.add('gl'); }
    const W = Math.round(w * (1 + 2 * MAR)), H = Math.round(w * (b + 2 * MAR)); if (c.width !== W || c.height !== H) { c.width = W; c.height = H; c.style.cssText = `left:${-MAR * 100}%;top:${-MAR / b * 100}%;width:${(1 + 2 * MAR) * 100}%;height:${(1 + 2 * MAR / b) * 100}%`; } if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; } gl.viewport(0, 0, W, H);
    if (g.de !== tx) { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, tx); g.de = tx; } const L = Math.hypot(...dir), dx = dir[0] / L, dy = dir[1] / L, fin = dx + dy * b, s = -.02 + (fin + .06 + r) * k;
    gl.uniform2f(u.B, 1, b); gl.uniform2f(u.D, dx, dy); gl.uniform1f(u.M, MAR); gl.uniform1f(u.S, k >= 1 ? 9 : s); gl.uniform1f(u.R, r); gl.uniform1f(u.H, alto); gl.uniform1f(u.W, brillo); gl.uniform1f(u.P, 1 - k); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); const x = c.getContext('2d'); x.clearRect(0, 0, W, H); x.drawImage(cv, 0, 0); return true; };
  document.fonts?.load?.('600 16px Inter').then(() => { LETRA = 1; document.querySelectorAll('.peg.gl').forEach(d => d._ocupa || d.classList.contains('espera') || quieta(d)); }).catch(() => {});
  const quieta = d => lamina(d, { k: 1, r: .1, dir: [.6, .8], alto: 0, brillo: 1 });
  // el nombre se achica hasta caber en la almohadilla
  const cabe = el => { const b = el.querySelector('b'); if (!b || !el.offsetWidth) return; let t = Math.min(15, el.offsetWidth * .068); b.style.fontSize = t + 'px'; while (t > 7 && (b.scrollWidth > b.clientWidth + 1 || b.scrollHeight > b.clientHeight + 1)) b.style.fontSize = (t -= .5) + 'px'; quieta(el); };
  const pegatina = n => { const d = document.createElement('div'); d.className = 'peg'; d.innerHTML = `<div class="cara">${CARA}<b></b></div>${REVES}`; d.querySelector('b').textContent = n; return d; };
  // se pega como un sticker de vinilo: toca por una esquina, se va alisando y al final se aprieta
  const pega = (d, ms = 1750) => new Promise(ok => { d.classList.remove('espera'); if (quieto) return ok(); const v = d._v = (d._v || 0) + 1, dir = d._dir ??= [.5 + Math.random() * .3, .8]; let t0;
    const paso = t => { if (d._v !== v) return ok(); t0 ??= t; const q = Math.min(1, (t - t0) / ms), llega = Math.min(1, q / .24), e = Math.max(0, (q - .16) / .84), k = e < .5 ? 2 * e * e : 1 - (2 - 2 * e) ** 2 / 2;
      if (!lamina(d, { k: .16 + .84 * k, r: .17 - .06 * k, dir, alto: (1 - llega) ** 2, brillo: q })) return ok(); d.style.opacity = Math.min(1, q * 9);
      if (q < 1) return requestAnimationFrame(paso); d.style.opacity = ''; quieta(d); d.animate([{ transform: 'scale(1)' }, { transform: 'scale(.965)' }, { transform: 'scale(1)' }], { duration: 240, easing: 'ease-out' }); ok(); };
    requestAnimationFrame(paso); });
  // al acercarse, la esquina se levanta; al tocarlo, se despega y se vuelve a pegar
  const levanta = d => { if (quieto) return; let k = 1, meta = 1, corre = 0; const paso = () => { k += (meta - k) * .14; if (d._ocupa) { corre = 0; k = meta = 1; return; } if (Math.abs(k - meta) < .002) { k = meta; corre = 0; if (k === 1) return quieta(d); } lamina(d, { k, r: .1, dir: [.62, .78], alto: 0, brillo: 1 }); if (corre) requestAnimationFrame(paso); }, ve = m => { meta = m; if (!corre && !d._ocupa) { corre = 1; requestAnimationFrame(paso); } };
    d.addEventListener('pointerenter', e => e.pointerType === 'mouse' && ve(.77)); d.addEventListener('pointerleave', () => ve(1)); d.addEventListener('click', async () => { if (d._ocupa) return; d._ocupa = 1; d._dir = [.62, .78]; await pega(d, 1300); d._ocupa = 0; }); };
  const CLAVE = 'huellitas-mias', mias = () => { try { return JSON.parse(localStorage.getItem(CLAVE)) || []; } catch { return []; } };
  const ul = document.querySelector('#huellas ul');
  // Nombres confirmados por la fundación: uno por línea en huellas.csv, o el enlace CSV de una hoja de Google.
  const HUELLAS = 'huellas.csv', EJEMPLO = 'María Fernanda López'; let conf = [];
  const pone = (n, nota) => { const li = document.createElement('li'), p = pegatina(n); levanta(p); li.append(p); if (nota) { const s = document.createElement('small'); s.textContent = nota; li.append(s); } return li; };
  // siempre cinco: si hay más nombres, se pasan por páginas
  const nav = document.createElement('nav'); nav.className = 'hojas'; nav.setAttribute('aria-label', 'Más huellas'); ul.after(nav); let hoja = 0; const POR = 5;
  const arma = () => { const T = [...mias().reverse().map(n => [n, 'Tu huella']), ...conf.map(n => [n]), ...(conf.length ? [] : [[EJEMPLO, 'Ejemplo']])], n = Math.floor(T.length / POR) + 1; hoja = Math.min(hoja, n - 1);
    ul.replaceChildren(...T.slice(hoja * POR, (hoja + 1) * POR).map(x => pone(...x)));
    for (let i = 0; ul.children.length < POR; i++) { const li = document.createElement('li'); li.className = 'hueco'; li.innerHTML = `<button ${i ? 'aria-label="Dejar mi huella"' : ''}>${HUECO}${i ? '' : '<b>Pon la tuya</b>'}</button>`; li.firstChild.onclick = () => aporta(); ul.append(li); }
    nav.hidden = n < 2; nav.replaceChildren(...(n < 2 ? [] : [...Array(n)].map((_, i) => { const b = document.createElement('button'); b.textContent = i + 1; b.setAttribute('aria-label', 'Página ' + (i + 1)); if (i === hoja) b.setAttribute('aria-current', 'page'); b.onclick = () => { hoja = i; arma(); }; return b; })));
    ul.querySelectorAll('.peg').forEach(cabe); };
  const entra = () => { if (quieto) return; let cola = 0; const o = new IntersectionObserver(es => es.forEach(({ target: x, isIntersecting: v }) => { if (!v) return; o.unobserve(x); setTimeout(() => { cola--; pega(x); }, 260 * cola++); }), { rootMargin: '0px 0px -12% 0px' }); ul.querySelectorAll('.peg').forEach(x => { x.classList.add('espera'); o.observe(x); }); };
  window.pegatina = pegatina; window.cabeNombre = cabe;
  // tras dar el aporte: guarda la huella en este equipo, baja al muro y la pega
  window.pegaMia = async n => { const M = mias(); M.push(n); try { localStorage.setItem(CLAVE, JSON.stringify(M.slice(-20))); } catch {} hoja = 0; arma(); const p = ul.querySelector('.peg'); if (!quieto) p.classList.add('espera'); p.scrollIntoView({ block: 'center', behavior: quieto ? 'auto' : 'smooth' }); await new Promise(r => setTimeout(r, quieto ? 0 : 1100)); await pega(p, 1300); };
  fetch(HUELLAS, { cache: 'no-store' }).then(r => r.ok ? r.text() : '').catch(() => '').then(t => { conf = t.split(/\r?\n/).slice(1).map(l => (l.match(/^\s*"((?:[^"]|"")*)"/)?.[1].replace(/""/g, '"') ?? l.split(',')[0]).trim().slice(0, 45)).filter(Boolean).slice(-60).reverse(); arma(); entra(); document.fonts?.ready.then(() => ul.querySelectorAll('.peg').forEach(cabe)); });
  let w = innerWidth; addEventListener('resize', () => { if (w !== innerWidth) { w = innerWidth; arma(); } });
})();
