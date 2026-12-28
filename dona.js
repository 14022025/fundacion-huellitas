// Aporte en tres pasos: elegir banco, pagar en su app, enviar el comprobante (y dejar la huella).
window.pesos = n => '$' + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
(() => {
  const WA = '573136859730', IG = 'huellitascj';
  // nombre, número, logo, qué hacer en la app, enlace directo (si existe)
  const BANCOS = [
    ['Nequi', '320 633 8459', 'nequi', 'Abre Nequi y envía al número que copiaste.'],
    ['Bre-B', '304 333 1104', 'breb', 'Abre la app de tu banco, entra a Bre-B y pega la llave.'],
    ['DaviPlata', '304 662 7915', 'daviplata', 'Abre DaviPlata y pasa plata al número que copiaste.'],
    ['Bancolombia', '43400002972', 'bancolombia', 'Abre Mi Bancolombia y transfiere a esta cuenta de ahorros.'],
    ['PayPal', 'mayrescata', 'paypal', 'Haz tu aporte en la página de PayPal.', 'https://paypal.me/mayrescata']];
  const PATA = '<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 41C62 41 69 51 78 60C88 70 85 87 70 87C62 87 57 84 50 84C43 84 38 87 30 87C15 87 12 70 22 60C31 51 38 41 50 41Z"/><ellipse cx="14" cy="42" rx="10" ry="14"/><ellipse cx="36" cy="20" rx="11" ry="15"/><ellipse cx="64" cy="20" rx="11" ry="15"/><ellipse cx="86" cy="42" rx="10" ry="14"/></svg>';
  const wa = t => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
  const filas = () => BANCOS.map(([n, v, l, , u], i) => `<button class="banco" data-b="${i}"><img src="img/bancos/${l}.webp" alt="" width="52" height="52"><span>${n}${n === 'Bancolombia' ? ', ahorros' : ''}<b>${v}</b></span><i>${u ? 'Abrir' : 'Copiar'}</i></button>`).join('');
  const copia = async (t, d) => { try { await navigator.clipboard.writeText(t); return true; } catch { const x = document.createElement('textarea'); x.value = t; (d || document.body).append(x); x.select(); const ok = document.execCommand('copy'); x.remove(); return ok; } };
  let A = {}, d;
  // si el celular recarga la página al volver del banco, el aporte sigue donde iba
  const guarda = () => { try { A.paso > 1 && A.paso < 4 ? sessionStorage.setItem('aporte', JSON.stringify(A)) : sessionStorage.removeItem('aporte'); } catch {} };
  const cuanto = () => A.valor ? pesos(A.valor) : 'el valor que quieras';
  const abre = () => { if (!d) { d = document.createElement('dialog'); d.className = 'aporte'; document.body.append(d); d.addEventListener('click', e => { if (e.target === d) d.close(); }); d.addEventListener('close', () => { A.paso = 0; guarda(); }); } if (!d.open) d.showModal(); };
  const elige = async i => { const [, v, , , u] = BANCOS[i]; A.banco = i; if (u) { window.open(u, '_blank', 'noopener'); A.ok = true; } else A.ok = await copia(v.replace(/\s/g, ''), d); A.paso = 2; pinta(); };
  const pinta = () => {
    abre(); guarda();
    const b = BANCOS[A.banco], p = A.paso;
    const cab = `<button class="x" aria-label="Cerrar">×</button>` + (p < 4 ? `<ol class="pasos" aria-label="Paso ${p} de 3">${['Banco', 'Pago', 'Tu huella'].map((t, i) => `<li${i + 1 <= p ? ' class="ya"' : ''}>${t}</li>`).join('')}</ol>` : '');
    if (p === 1) d.innerHTML = cab + `<h2 tabindex="-1">${A.titulo || '¿Desde dónde quieres donar?'}</h2><p>${A.valor ? `Tu aporte: <b>${pesos(A.valor)}</b>${A.detalle ? ' · ' + A.detalle : ''}` : 'Dona el valor que quieras. Elige tu banco:'}</p><div class="bancos">${filas()}</div><p class="cer">Son las mismas cuentas que publicamos en <a target="_blank" rel="noopener" href="https://www.instagram.com/${IG}/">@${IG}</a>. ¿Tienes dudas? <a target="_blank" rel="noopener" href="${wa('Hola, antes de donar quiero confirmar la cuenta')}">Escríbenos</a>.</p>`;
    if (p === 2) d.innerHTML = cab + `<h2 tabindex="-1">${b[4] ? 'Termina en PayPal' : A.ok ? 'Número copiado' : 'Copia este número'}</h2><div class="num"><img src="img/bancos/${b[2]}.webp" alt="" width="52" height="52"><span>${b[0]}<b>${b[1]}</b></span>${b[4] ? `<a target="_blank" rel="noopener" href="${b[4]}">Abrir</a>` : ''}</div><p>${b[3]} Envía <b>${cuanto()}</b> y vuelve aquí con tu&nbsp;comprobante.</p><button class="btn" data-ir="3">Ya hice mi aporte</button><button class="atras" data-ir="1">Elegir otro banco</button>`;
    if (p === 3) { d.innerHTML = cab + `<h2 tabindex="-1">¿Qué nombre lleva tu&nbsp;huella?</h2><div class="quien-es" role="group" aria-label="Nombre de la huella"><button data-q="0">El de quien transfirió</button><button data-q="1">Otro nombre</button></div><div class="previa"></div><label class="nom"><span></span><input maxlength="45" autocomplete="off" enterkeyhint="done"></label><label class="sube"><input type="file" accept="image/*,application/pdf"><span>Subir comprobante</span></label><p class="falta-algo" role="alert"></p><button class="btn" data-pega>Pegar mi huella</button><a class="atras" style="display:grid;place-items:center" target="_blank" rel="noopener" href="${mensaje()}">Prefiero enviarlo por WhatsApp</a>`; paso3(); }
    if (p === 4) d.innerHTML = cab + `<h2 tabindex="-1">Tu huella ya está&nbsp;pegada</h2><p>Falta un paso: envía el comprobante a la fundación. Cuando lo confirme, todos verán tu&nbsp;nombre.</p><a class="btn" target="_blank" rel="noopener" href="${mensaje()}">Enviar por WhatsApp</a><p class="cer">Adjunta la foto en el chat. Nunca publicamos cuánto&nbsp;diste.</p><button class="atras" data-cierra>Listo</button>`;
    d.setAttribute('aria-label', d.querySelector('h2').textContent);
    d.querySelector('.x').onclick = () => d.close();
    const c = d.querySelector('[data-cierra]'); if (c) c.onclick = () => d.close();
    d.querySelectorAll('[data-b]').forEach(x => x.onclick = () => elige(+x.dataset.b));
    d.querySelectorAll('[data-ir]').forEach(x => x.onclick = () => { A.paso = +x.dataset.ir; pinta(); });
    d.scrollTop = 0; d.querySelector('h2').focus({ preventScroll: true });
  };
  // nombre de la huella, vista previa y comprobante (la foto solo se mira en este equipo, no se sube a ningún lado)
  const paso3 = () => { const inp = d.querySelector('.nom input'), rot = d.querySelector('.nom span'), sube = d.querySelector('.sube'), av = d.querySelector('.falta-algo'), Q = [...d.querySelectorAll('[data-q]')], pg = pegatina(''); let foto = null; d.querySelector('.previa').append(pg);
    const ve = () => { pg.querySelector('b').textContent = inp.value.trim() || 'Tu nombre'; cabeNombre(pg); };
    const q = k => { A.otro = k; Q.forEach((b, i) => b.setAttribute('aria-pressed', i === k)); rot.textContent = k ? '¿Cuál nombre ponemos?' : 'Nombre de quien transfirió'; inp.placeholder = k ? 'Tu mascota, tu familia…' : 'Nombre'; };
    Q.forEach((b, i) => b.onclick = () => { q(i); inp.value = A.nombre = ''; ve(); inp.focus(); }); inp.value = A.nombre || ''; inp.oninput = () => { A.nombre = inp.value.trim(); av.textContent = ''; d.querySelector('a.atras').href = mensaje(); guarda(); ve(); }; q(A.otro || 0); ve();
    sube.querySelector('input').onchange = e => { foto = e.target.files[0]; if (!foto) return; av.textContent = ''; sube.classList.add('lista'); sube.querySelector('img')?.remove(); if (foto.type.startsWith('image/')) { const m = new Image(); m.alt = ''; m.src = URL.createObjectURL(foto); sube.prepend(m); } sube.querySelector('span').textContent = 'Comprobante listo'; };
    d.querySelector('[data-pega]').onclick = () => { if (!A.nombre) { av.textContent = 'Escribe el nombre de tu huella.'; return inp.focus(); } if (!foto) { av.textContent = 'Sube la foto del comprobante.'; return; }
      const B = { ...A }; d.close(); pegaMia(B.nombre).then(() => setTimeout(() => { A = { ...B, paso: 4 }; pinta(); }, 1100)); }; };
  const mensaje = () => wa(`Hola, acabo de ${A.entrega ? 'pagar' : 'donar'}${A.valor ? ' ' + pesos(A.valor) : ''}${A.detalle ? ' (' + A.detalle + ')' : ''}${A.banco != null ? ' por ' + BANCOS[A.banco][0] : ''}. Aquí va mi comprobante.${A.entrega ? '\nQuiero acordar la entrega.' : ''}\nPara mi huella, el nombre es: ${A.nombre || ''}`);
  window.aporta = (o = {}) => { A = { paso: 1, ...o }; pinta(); };
  window.ponBancos = el => { el.innerHTML = filas(); el.querySelectorAll('[data-b]').forEach(x => x.onclick = () => { A = {}; elige(+x.dataset.b); }); };
  window.PATA = PATA;
  addEventListener('DOMContentLoaded', () => { try { const g = JSON.parse(sessionStorage.getItem('aporte')); if (g) { A = g; pinta(); } } catch {} });
})();
