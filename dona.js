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
    const cab = `<button class="x" aria-label="Cerrar">×</button>` + (p < 4 ? `<ol class="pasos" aria-label="Paso ${p} de 3">${['Banco', 'Pago', 'Comprobante'].map((t, i) => `<li${i + 1 <= p ? ' class="ya"' : ''}>${t}</li>`).join('')}</ol>` : '');
    if (p === 1) d.innerHTML = cab + `<h2 tabindex="-1">¿Desde dónde quieres donar?</h2><p>${A.valor ? `Tu aporte: <b>${pesos(A.valor)}</b>${A.detalle ? ' · ' + A.detalle : ''}` : 'Dona el valor que quieras.'}</p><div class="bancos">${filas()}</div><p class="cer">Son las mismas cuentas que publicamos en <a target="_blank" rel="noopener" href="https://www.instagram.com/${IG}/">@${IG}</a>. ¿Tienes dudas? <a target="_blank" rel="noopener" href="${wa('Hola, antes de donar quiero confirmar la cuenta')}">Escríbenos</a>.</p>`;
    if (p === 2) d.innerHTML = cab + `<h2 tabindex="-1">${b[4] ? 'Termina en PayPal' : A.ok ? 'Número copiado' : 'Copia este número'}</h2><div class="num"><img src="img/bancos/${b[2]}.webp" alt="" width="52" height="52"><span>${b[0]}<b>${b[1]}</b></span>${b[4] ? `<a target="_blank" rel="noopener" href="${b[4]}">Abrir</a>` : ''}</div><p>${b[3]} Envía <b>${cuanto()}</b> y vuelve aquí con tu&nbsp;comprobante.</p><button class="btn" data-ir="3">Ya hice mi aporte</button><button class="atras" data-ir="1">Elegir otro banco</button>`;
    if (p === 3) d.innerHTML = cab + `<h2 tabindex="-1">Gracias. Deja tu huella</h2><p>Escribe tu nombre y saldrá en la página cuando confirmemos el&nbsp;aporte.</p><div class="sello">${PATA}<b></b></div><label class="nom">Tu nombre (opcional)<input maxlength="20" autocomplete="given-name"></label><a class="btn" target="_blank" rel="noopener">Enviar comprobante por WhatsApp</a><p class="cer">Si lo dejas vacío, tu aporte queda anónimo. Nunca publicamos cuánto diste.</p>`;
    if (p === 4) d.innerHTML = cab + `<div class="sello pisa-ya">${PATA}<b></b></div><h2 tabindex="-1">Falta un detalle</h2><p>Adjunta la foto del comprobante en el chat de WhatsApp.${A.entrega ? ' Ahí mismo acordamos la entrega.' : ''}${A.nombre ? ' Tu huella aparece cuando la fundación lo confirme.' : ''}</p><a class="btn" target="_blank" rel="noopener" href="${mensaje()}">Abrir WhatsApp otra vez</a><button class="atras" data-cierra>Listo</button>`;
    d.setAttribute('aria-label', d.querySelector('h2').textContent);
    d.querySelector('.x').onclick = () => d.close();
    const c = d.querySelector('[data-cierra]'); if (c) c.onclick = () => d.close();
    d.querySelectorAll('[data-b]').forEach(x => x.onclick = () => elige(+x.dataset.b));
    d.querySelectorAll('[data-ir]').forEach(x => x.onclick = () => { A.paso = +x.dataset.ir; pinta(); });
    const s = d.querySelector('.sello b'); if (s) s.textContent = A.nombre || (p === 3 ? 'Tu nombre' : 'Gracias');
    const i = d.querySelector('.nom input');
    if (i) { const e = d.querySelector('a.btn'), v = () => { A.nombre = i.value.trim(); s.textContent = A.nombre || 'Tu nombre'; e.href = mensaje(); guarda(); }; i.value = A.nombre || ''; i.oninput = v; v(); e.onclick = () => setTimeout(() => { A.paso = 4; pinta(); }, 60); }
    d.scrollTop = 0; d.querySelector('h2').focus({ preventScroll: true });
  };
  const mensaje = () => wa(`Hola, acabo de ${A.entrega ? 'pagar' : 'donar'}${A.valor ? ' ' + pesos(A.valor) : ''}${A.detalle ? ' (' + A.detalle + ')' : ''}${A.banco != null ? ' por ' + BANCOS[A.banco][0] : ''}. Aquí va mi comprobante.${A.entrega ? '\nQuiero acordar la entrega.' : ''}${A.nombre ? '\nQuiero dejar mi huella en la página como: ' + A.nombre : ''}`);
  window.aporta = (o = {}) => { A = { paso: 1, ...o }; pinta(); };
  window.ponBancos = el => { el.innerHTML = filas(); el.querySelectorAll('[data-b]').forEach(x => x.onclick = () => { A = {}; elige(+x.dataset.b); }); };
  window.PATA = PATA;
  try { const g = JSON.parse(sessionStorage.getItem('aporte')); if (g) { A = g; pinta(); } } catch {}
})();
