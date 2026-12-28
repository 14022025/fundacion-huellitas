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
  // el nombre se achica hasta caber en la almohadilla
  const cabe = el => { const b = el.querySelector('b'); if (!b || !el.offsetWidth) return; let t = Math.min(15, el.offsetWidth * .068); b.style.fontSize = t + 'px'; while (t > 7 && (b.scrollWidth > b.clientWidth + 1 || b.scrollHeight > b.clientHeight + 1)) b.style.fontSize = (t -= .5) + 'px'; };
  const pegatina = n => { const d = document.createElement('div'); d.className = 'peg'; d.innerHTML = `<div class="cara">${CARA}<b></b></div>${REVES}`; d.querySelector('b').textContent = n; return d; };
  // se pega como un sticker: la hoja se va desdoblando de arriba hacia abajo
  const pega = (d, ms = 950) => new Promise(ok => { const c = d.querySelector('.cara'), r = d.querySelector('.reves'); d.classList.remove('espera'); if (quieto) return ok(); let t0;
    const paso = t => { t0 ??= t; const q = Math.min(1, (t - t0) / ms), k = .3 + .7 * (q < .5 ? 2 * q * q : 1 - (2 - 2 * q) ** 2 / 2), H = d.offsetHeight;
      c.style.clipPath = `inset(-12% -12% ${(1 - k) * 100}% -12%)`; r.style.display = 'block'; r.style.clipPath = `inset(${k * 100}% -12% -12% -12%)`; r.style.transform = `translateY(${(2 * k - 1) * H}px) scaleY(-1)`; d.style.scale = 1 + .1 * (1 - q); d.style.opacity = Math.min(1, q * 6);
      if (q < 1) return requestAnimationFrame(paso); c.style.clipPath = d.style.scale = d.style.opacity = ''; r.style.display = 'none'; d.animate([{ transform: 'scale(1)' }, { transform: 'scale(.95)' }, { transform: 'scale(1)' }], { duration: 260, easing: 'ease-out' }); ok(); };
    requestAnimationFrame(paso); });
  const CLAVE = 'huellitas-mias', mias = () => { try { return JSON.parse(localStorage.getItem(CLAVE)) || []; } catch { return []; } };
  const ul = document.querySelector('#huellas ul');
  // Nombres confirmados por la fundación: uno por línea en huellas.csv, o el enlace CSV de una hoja de Google.
  const HUELLAS = 'huellas.csv', EJEMPLO = 'María Fernanda López'; let conf = [];
  const pone = (n, nota) => { const li = document.createElement('li'), p = pegatina(n); li.append(p); if (nota) { const s = document.createElement('small'); s.textContent = nota; li.append(s); } return li; };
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
