// Huellas: stickers rosados con el nombre de quien ayudó. Dibujo propio.
(() => {
  const F = '<path d="M100 76C124 76 133 97 153 111C178 128 181 173 147 178C129 180 118 172 100 172C82 172 71 180 53 178C19 173 22 128 47 111C67 97 76 76 100 76Z"/><ellipse cx="33" cy="80" rx="17" ry="24" transform="rotate(-24 33 80)"/><ellipse cx="72" cy="40" rx="19" ry="28" transform="rotate(-9 72 40)"/><ellipse cx="128" cy="40" rx="19" ry="28" transform="rotate(9 128 40)"/><ellipse cx="167" cy="80" rx="17" ry="24" transform="rotate(24 167 80)"/>';
  const svg = (c, t) => `<svg class="${c}" viewBox="-12 -6 224 206" aria-hidden="true">${t}</svg>`;
  const CARA = svg('fig', `<g fill="#fff" stroke="#fff" stroke-width="22" stroke-linejoin="round">${F}<ellipse cx="100" cy="84" rx="58" ry="40"/></g><g fill="#ff9fc3">${F}</g><g fill="none" stroke="#ec2f72" stroke-width="3.400" transform="translate(1.500 2)">${F}</g>`);
  const REVES = svg('reves', `<g fill="#f1e9e4" stroke="#f1e9e4" stroke-width="22" stroke-linejoin="round">${F}<ellipse cx="100" cy="84" rx="58" ry="40"/></g>`);
  const HUECO = svg('fig', `<g fill="#fff" stroke="#e6b3c3" stroke-width="25" stroke-linejoin="round">${F}<ellipse cx="100" cy="84" rx="58" ry="40"/></g><g fill="#fbf8ee" stroke="#fbf8ee" stroke-width="20" stroke-linejoin="round">${F}<ellipse cx="100" cy="84" rx="58" ry="40"/></g>`);
  const quieto = matchMedia('(prefers-reduced-motion:reduce)').matches;
  // el nombre se achica hasta caber en la almohadilla
  const cabe = el => { const b = el.querySelector('b'); if (!b || !el.offsetWidth) return; let t = el.offsetWidth * .125; b.style.fontSize = t + 'px'; while (t > 8 && (b.scrollWidth > b.clientWidth + 1 || b.scrollHeight > b.clientHeight + 1)) b.style.fontSize = (t -= .5) + 'px'; };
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
  const HUELLAS = 'huellas.csv', EJEMPLO = 'Sara'; let conf = [];
  const pone = (n, nota) => { const li = document.createElement('li'), p = pegatina(n); li.append(p); if (nota) { const s = document.createElement('small'); s.textContent = nota; li.append(s); } return li; };
  const arma = () => { const M = mias().reverse(), max = innerWidth < 761 ? 6 : 10; ul.replaceChildren(...M.map(n => pone(n, 'Tu huella')), ...conf.map(n => pone(n)), ...(conf.length ? [] : [pone(EJEMPLO, 'Ejemplo')]));
    const f = Math.max(1, max - ul.children.length); for (let i = 0; i < f; i++) { const li = document.createElement('li'); li.className = 'hueco'; li.innerHTML = `<button ${i ? 'aria-label="Dejar mi huella"' : ''}>${HUECO}${i ? '' : '<b>Pon la tuya</b>'}</button>`; li.firstChild.onclick = () => aporta(); ul.append(li); }
    ul.querySelectorAll('.peg').forEach(cabe); };
  const entra = () => { if (quieto) return; let cola = 0; const o = new IntersectionObserver(es => es.forEach(({ target: x, isIntersecting: v }) => { if (!v) return; o.unobserve(x); setTimeout(() => { cola--; pega(x); }, 260 * cola++); }), { rootMargin: '0px 0px -12% 0px' }); ul.querySelectorAll('.peg').forEach(x => { x.classList.add('espera'); o.observe(x); }); };
  window.pegatina = pegatina; window.cabeNombre = cabe;
  // tras dar el aporte: guarda la huella en este equipo, baja al muro y la pega
  window.pegaMia = async n => { const M = mias(); M.push(n); try { localStorage.setItem(CLAVE, JSON.stringify(M.slice(-20))); } catch {} arma(); const p = ul.querySelector('.peg'); if (!quieto) p.classList.add('espera'); p.scrollIntoView({ block: 'center', behavior: quieto ? 'auto' : 'smooth' }); await new Promise(r => setTimeout(r, quieto ? 0 : 1100)); await pega(p, 1300); };
  fetch(HUELLAS, { cache: 'no-store' }).then(r => r.ok ? r.text() : '').catch(() => '').then(t => { conf = t.split(/\r?\n/).slice(1).map(l => (l.match(/^\s*"((?:[^"]|"")*)"/)?.[1].replace(/""/g, '"') ?? l.split(',')[0]).trim().slice(0, 22)).filter(Boolean).slice(-60).reverse(); arma(); entra(); document.fonts?.ready.then(() => ul.querySelectorAll('.peg').forEach(cabe)); });
  let w = innerWidth; addEventListener('resize', () => { if (w !== innerWidth) { w = innerWidth; arma(); } });
})();
