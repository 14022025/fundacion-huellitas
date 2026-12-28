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
  const AN = 230, AL = 222; let LETRA = 0;
  // dibujo del sticker con el nombre, plano
  const cara2d = (d, w) => { const n = d.querySelector('b').textContent, llave = n + '|' + w + '|' + LETRA; if (d._llave === llave) return d._tex; const m = w * .06, c = d._tex = document.createElement('canvas'); d._llave = llave; c.width = Math.round(w + 2 * m); c.height = Math.round(w * AL / AN + 2 * m); const x = c.getContext('2d'), e = w / AN; x.setTransform(e, 0, 0, e, m + 4 * e, m + 12 * e); x.lineJoin = 'round';
    const F = D.map(q => new Path2D(q[0])), E = new Path2D(); E.ellipse(111, 88, 62, 42, 0, 0, 7); x.fillStyle = x.strokeStyle = '#fff'; x.lineWidth = 24; [...F, E].forEach(q => { x.fill(q); x.stroke(q); }); x.fillStyle = '#ff98bf'; F.forEach(q => x.fill(q)); x.strokeStyle = '#ff4a8b'; x.lineWidth = 3.6; D.forEach(q => x.stroke(new Path2D(q[1])));
    const P = n.split(/\s+/).filter(Boolean), AM = 96, HM = 74; let t = 14.5, L; const parte = max => { const R = []; let l = ''; for (const p of P) { const s = l ? l + ' ' + p : p; if (l && x.measureText(s).width > max) { R.push(l); l = p; } else l = s; } if (l) R.push(l); return R; }, ancho = R => Math.max(0, ...R.map(l => x.measureText(l).width));
    for (; t > 7; t -= .5) { x.font = `600 ${t}px Inter,system-ui,sans-serif`; L = parte(AM); if (ancho(L) <= AM && (L.length < 3 || x.measureText(L[0]).width <= 70) && L.length * t * 1.18 <= HM) break; } for (let a = AM; a > 20; a -= 4) { const R = parte(a); if (R.length > L.length || ancho(R) > a) break; L = R; }
    x.fillStyle = '#8a0c38'; x.textAlign = 'center'; x.textBaseline = 'middle'; L.forEach((l, i) => x.fillText(l, 111, 146 + (i - (L.length - 1) / 2) * t * 1.18)); return c; };
  // --- la lámina: canvas 2D (sirve en cualquier celular). La hoja se dibuja en tiras sobre una curva: lo pegado, lo que dobla y lo que sigue en el aire.
  // k: cuánto va pegado (0 a 1) · ang: qué tan parada va la parte suelta · r: radio de la curva · alto: distancia al papel · brillo: 0 a 1 cruza la hoja
  const MAR = .5, tinte = (t, color) => { const c = document.createElement('canvas'); c.width = t.width; c.height = t.height; const x = c.getContext('2d'); x.drawImage(t, 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = color; x.fillRect(0, 0, c.width, c.height); return c; };
  const sombra = document.createElement('canvas');
  const lamina = (d, { k, ang = 0, r = .2, dir, alto = 0, brillo = 1 }) => { try { if (!d.offsetWidth) return false; const dpr = Math.min(2, devicePixelRatio || 1), w = Math.round(d.offsetWidth * dpr), T = cara2d(d, w), al = Math.round(w * AL / AN);
    if (d._de !== T) { d._de = T; d._osc = tinte(T, '#3a1020'); d._rev = tinte(T, '#f6efee'); }
    let c = d.querySelector('.lam'); if (!c) { c = document.createElement('canvas'); c.className = 'lam'; c.setAttribute('aria-hidden', 'true'); d.append(c); }
    const W = Math.round(w * (1 + 2 * MAR)), H = Math.round(al + 2 * MAR * w); if (c.width !== W || c.height !== H) { c.width = W; c.height = H; c.style.cssText = `left:${-MAR * 100}%;top:${-MAR * AN / AL * 100}%;width:${(1 + 2 * MAR) * 100}%;height:${(1 + 2 * MAR * AN / AL) * 100}%`; }
    const x = c.getContext('2d'); if (!x) return false; const n = Math.hypot(...dir), dx = dir[0] / n, dy = dir[1] / n, tita = Math.atan2(dy, dx), E = (Math.abs(dx) * T.width + Math.abs(dy) * T.height) / 2, s = -E + 2 * E * k, R = r * w, A = Math.max(0, ang), LEJOS = w * 3.4;
    // dónde cae cada punto de la hoja
    const pos = a => { if (a <= s || A < .002) return [a, 0, 0]; const b = a - s; if (b < R * A) return [s + R * Math.sin(b / R), R * (1 - Math.cos(b / R)), b / R]; return [s + R * Math.sin(A) + (b - R * A) * Math.cos(A), R * (1 - Math.cos(A)) + (b - R * A) * Math.sin(A), A]; };
    const paso = Math.max(3, E / 26), tiras = []; if (s > -E) tiras.push([-E, Math.min(s, E)]); for (let a = Math.max(-E, s); a < E; a += paso) tiras.push([a, Math.min(E, a + paso)]);
    const pinta = (g, img, a0, a1, u0, u1, p, esc, ox, oy) => { if (Math.abs(u1 - u0) < .15) return; const sx = (u1 - u0) / (a1 - a0), q = .7 / Math.max(.2, Math.abs(sx)); g.setTransform(esc, 0, 0, esc, (W / 2 + ox) * esc, (H / 2 + oy) * esc); g.rotate(tita); g.translate(u0, 0); g.scale(sx, p); g.translate(-a0, 0); g.save(); g.beginPath(); g.rect(a0 - q, -E * 3, a1 - a0 + 2 * q, E * 6); g.clip(); g.rotate(-tita); g.drawImage(img, -img.width / 2, -img.height / 2); g.restore(); };
    const G = tiras.map(([a0, a1]) => { const [u0, z0] = pos(a0), [u1, z1] = pos(a1), f = pos((a0 + a1) / 2)[2], p0 = 1 + (z0 + alto * w) / LEJOS, p1 = 1 + (z1 + alto * w) / LEJOS; return { a0, a1, u0: u0 * p0, u1: u1 * p1, p: (p0 + p1) / 2, z: (z0 + z1) / 2 + alto * w, f, v0: u0, v1: u1 }; });
    x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, W, H);
    // sombra: chiquita y luego ampliada, así queda difusa en todos los navegadores
    for (const [e, fz] of [[.22, .2], [.07, .24]]) { sombra.width = Math.ceil(W * e); sombra.height = Math.ceil(H * e); const g = sombra.getContext('2d'); for (const t of G) { const lejos = t.z / w; g.globalAlpha = e < .1 ? Math.min(1, lejos * 3) : Math.max(0, 1 - lejos * 4); if (g.globalAlpha > .01) pinta(g, d._osc, t.a0, t.a1, t.v0, t.v1, 1, e, w * .008 + t.z * .16, w * .022 + t.z * .34); } x.globalAlpha = fz; x.imageSmoothingEnabled = true; x.imageSmoothingQuality = 'high'; x.drawImage(sombra, 0, 0, W, H); }
    // luz: un degradado a lo largo de la curva, pintado sobre la hoja antes de doblarla
    const tono = (base, atras) => { const o = document.createElement('canvas'); o.width = T.width; o.height = T.height; const g = o.getContext('2d'); g.drawImage(base, 0, 0); g.globalCompositeOperation = 'source-atop'; const cx = T.width / 2, cy = T.height / 2, gr = () => g.createLinearGradient(cx - dx * E, cy - dy * E, cx + dx * E, cy + dy * E), N = 40, os = gr(), cl = gr(), L = E * (-1.3 + 2.6 * brillo);
      for (let i = 0; i <= N; i++) { const a = -E + 2 * E * i / N, F = pos(a)[2], q = atras ? .04 + .3 * Math.max(0, 1 - Math.abs(F - Math.PI / 2) / .5) : .17 * Math.sin(Math.min(F, Math.PI / 2)) ** 1.5; os.addColorStop(i / N, "rgba(58,16,32," + (q.toFixed(3)) + ")");
        const b = (atras ? 0 : .6 * Math.exp(-(((F - .45) / .2) ** 2)) * Math.min(1, A * 2)) + (brillo > 0 && brillo < 1 && a <= s ? .5 * Math.exp(-(((a - L) / (E * .13)) ** 2)) : 0); cl.addColorStop(i / N, "rgba(255,255,255," + (Math.min(.75, b).toFixed(3)) + ")"); }
      for (const z of [os, cl]) { g.fillStyle = z; g.fillRect(0, 0, o.width, o.height); } return o; };
    const plana = A < .002 && (brillo <= 0 || brillo >= 1), frente = plana ? T : tono(T, 0), dorso = A > Math.PI / 2 ? tono(d._rev, 1) : null; x.globalAlpha = 1;
    for (const t of G) pinta(x, t.f > Math.PI / 2 && dorso ? dorso : frente, t.a0, t.a1, t.u0, t.u1, t.p, 1, 0, 0);
    x.globalAlpha = 1; x.setTransform(1, 0, 0, 1, 0, 0); d.classList.add('gl'); return true; } catch (e) { console.warn(e); d.querySelector('.lam')?.remove(); d.classList.remove('gl', 'espera'); d.style.opacity = ''; return false; } };
  document.fonts?.load?.('600 16px Inter').then(() => { LETRA = 1; document.querySelectorAll('.peg.gl').forEach(d => d._ocupa || d.classList.contains('espera') || quieta(d)); }).catch(() => {});
  const quieta = d => lamina(d, { k: 1, dir: [.6, .8] });
  // el nombre se achica hasta caber en la almohadilla
  const cabe = el => { const b = el.querySelector('b'); if (!b || !el.offsetWidth) return; let t = Math.min(14, el.offsetWidth * .063); b.style.fontSize = t + 'px'; while (t > 7 && (b.scrollWidth > b.clientWidth + 1 || b.scrollHeight > b.clientHeight + 1)) b.style.fontSize = (t -= .5) + 'px'; quieta(el); };
  const pegatina = n => { const d = document.createElement('div'); d.className = 'peg'; d.innerHTML = `<div class="cara">${CARA}<b></b></div>${REVES}`; d.querySelector('b').textContent = n; return d; };
  // se pega como un sticker de vinilo: baja sostenido de una punta, toca el papel, se va acostando y el dedo lo alisa
  const suave = t => t * t * (3 - 2 * t), tramo = (q, a, b) => suave(Math.max(0, Math.min(1, (q - a) / (b - a))));
  const pega = (d, ms = 1900) => new Promise(ok => { d.classList.remove('espera'); if (quieto) { quieta(d); return ok(); } const v = d._v = (d._v || 0) + 1, dir = [.55, .84]; let t0;
    const paso = t => { if (d._v !== v) return ok(); t0 ??= t; const q = Math.min(1, (t - t0) / ms), baja = tramo(q, 0, .26), k = .1 + .9 * tramo(q, .2, .76), ang = 1.12 * (1 - tramo(q, .18, .76));
      if (!lamina(d, { k, ang, r: .34, dir, alto: .3 * (1 - baja), brillo: tramo(q, .66, 1) })) return ok(); d.style.opacity = Math.min(1, q * 10);
      if (q < 1) return requestAnimationFrame(paso); d.style.opacity = ''; quieta(d); ok(); };
    requestAnimationFrame(paso); });
  // con el mouse se levanta la punta; al tocarlo, se despega y se vuelve a pegar
  const levanta = d => { if (quieto) return; let k = 0, meta = 0, corre = 0; const paso = () => { if (d._ocupa) { corre = k = meta = 0; return; } k += (meta - k) * .16; if (Math.abs(k - meta) < .004) { k = meta; corre = 0; if (!k) return quieta(d); } lamina(d, { k: 1 - .34 * k, ang: 1.15 * k, r: .3, dir: [.55, .84] }); if (corre) requestAnimationFrame(paso); }, ve = m => { meta = m; if (!corre && !d._ocupa) { corre = 1; requestAnimationFrame(paso); } };
    d.addEventListener('pointerenter', e => e.pointerType === 'mouse' && ve(1)); d.addEventListener('pointerleave', () => ve(0)); d.addEventListener('click', async () => { if (d._ocupa) return; d._ocupa = 1; await pega(d, 1600); d._ocupa = 0; }); };
  const CLAVE = 'huellitas-mias', mias = () => { try { return JSON.parse(localStorage.getItem(CLAVE)) || []; } catch { return []; } };
  const ul = document.querySelector('#huellas ul');
  // Nombres confirmados por la fundación: uno por línea en huellas.csv, o el enlace CSV de una hoja de Google.
  const HUELLAS = 'huellas.csv', EJEMPLO = 'María Fernanda López'; let conf = [];
  // una grande, la escogida, y cinco abajo; si hay más nombres, se pasan por páginas
  const caja = document.createElement('div'), nota = document.createElement('p'); caja.className = 'grande'; nota.className = 'nota'; ul.before(caja, nota);
  const nav = document.createElement('nav'); nav.className = 'hojas'; nav.setAttribute('aria-label', 'Más huellas'); ul.after(nav); let hoja = 0, sel = 0, V = []; const POR = 5;
  const muestra = (anima = 1) => { const it = V[sel]; caja.innerHTML = HUECO; [...ul.children].forEach((li, i) => li.firstChild.setAttribute('aria-pressed', i === sel)); if (it) { const p = pegatina(it[0]); caja.append(p); levanta(p); cabe(p); nota.textContent = it[1] || ''; if (anima && !quieto) { p._ocupa = 1; p.classList.add('espera'); pega(p).then(() => p._ocupa = 0); } return p; }
    const b = document.createElement('button'); b.textContent = 'Pon la tuya'; b.onclick = () => aporta(); caja.append(b); nota.textContent = ''; };
  const arma = () => { const T = [...mias().reverse().map(n => [n, 'Tu huella']), ...conf.map(n => [n]), ...(conf.length ? [] : [[EJEMPLO, 'Ejemplo']])], n = Math.floor(T.length / POR) + 1; hoja = Math.min(hoja, n - 1); V = T.slice(hoja * POR, (hoja + 1) * POR); sel = Math.min(sel, V.length);
    ul.replaceChildren(...[...Array(POR)].map((_, i) => { const li = document.createElement('li'), b = document.createElement('button'); b.innerHTML = V[i] ? CARA : HUECO; b.setAttribute('aria-label', V[i] ? 'Huella de ' + V[i][0] : 'Espacio para tu huella'); if (!V[i]) li.className = 'hueco'; b.onclick = () => { sel = i; muestra(); }; li.append(b); return li; }));
    nav.hidden = n < 2; nav.replaceChildren(...(n < 2 ? [] : [...Array(n)].map((_, i) => { const b = document.createElement('button'); b.textContent = i + 1; b.setAttribute('aria-label', 'Página ' + (i + 1)); if (i === hoja) b.setAttribute('aria-current', 'page'); b.onclick = () => { hoja = i; sel = 0; arma(); }; return b; })));
    return muestra(0); };
  const entra = () => { const p = caja.querySelector('.peg'); if (quieto || !p) return; const o = new IntersectionObserver(([e]) => { if (!e.isIntersecting) return; o.disconnect(); muestra(); }, { threshold: .6 }); o.observe(caja); };
  window.pegatina = pegatina; window.cabeNombre = cabe;
  // tras dar el aporte: guarda la huella en este equipo, baja al muro y la pega
  window.pegaMia = async n => { const M = mias(); M.push(n); try { localStorage.setItem(CLAVE, JSON.stringify(M.slice(-20))); } catch {} hoja = sel = 0; const p = arma(); if (!quieto) p.classList.add('espera'); p.scrollIntoView({ block: 'center', behavior: quieto ? 'auto' : 'smooth' }); await new Promise(r => setTimeout(r, quieto ? 0 : 1100)); await pega(p); };
  fetch(HUELLAS, { cache: 'no-store' }).then(r => r.ok ? r.text() : '').catch(() => '').then(t => { conf = t.split(/\r?\n/).slice(1).map(l => (l.match(/^\s*"((?:[^"]|"")*)"/)?.[1].replace(/""/g, '"') ?? l.split(',')[0]).trim().slice(0, 45)).filter(Boolean).slice(-60).reverse(); arma(); entra(); document.fonts?.ready.then(() => caja.querySelectorAll('.peg').forEach(p => p._ocupa || p.classList.contains('espera') || cabe(p))); });
  let w = innerWidth; addEventListener('resize', () => { if (w !== innerWidth) { w = innerWidth; arma(); } });
})();
