// Donación compartida: abre la ventana con las cuentas y copia los números.
window.pesos = n => '$' + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
window.abreDona = ({ titulo, texto, mensaje, cuentas, wa, ig }) => {
  let d = document.querySelector('dialog'); if (!d) { d = document.createElement('dialog'); document.body.append(d); d.addEventListener('click', e => { if (e.target === d) d.close(); }); }
  d.setAttribute('aria-label', titulo);
  d.innerHTML = `<button class="x" aria-label="Cerrar">×</button><h2>${titulo}</h2><p>${texto}</p>` + filasCuentas(cuentas) + (ig ? `<p class="cer">Son las mismas cuentas que publicamos en Instagram. Compruébalas en <a target="_blank" rel="noopener" href="https://www.instagram.com/${ig}/">@${ig}</a>.</p>` : '') + `<a class="btn" target="_blank" rel="noopener" href="https://wa.me/${wa}?text=${encodeURIComponent(mensaje)}">Avisar por WhatsApp</a>`;
  d.querySelector('.x').onclick = () => d.close();
  copiaCuentas(d);
  d.showModal();
};
// ficha de color por banco (no son los logos oficiales)
const BANCOS = { 'Bre-B': ['B', '#00a88f', '#fff'], 'Nequi': ['N', '#200020', '#ff4f9a'], 'DaviPlata': ['D', '#e1111c', '#fff'], 'Bancolombia, ahorros': ['B', '#fdda24', '#111'], 'PayPal': ['P', '#003087', '#fff'] };
window.filasCuentas = cuentas => cuentas.map(([n, v, u]) => { const [l, f, c] = BANCOS[n] || [n[0], '#eee', '#111']; return `<div class="cta"><span class="ic" aria-hidden="true" style="background:${f};color:${c}">${l}</span><span>${n}</span><b>${v}</b>${u ? `<a class="op" style="display:grid;place-items:center" target="_blank" rel="noopener" href="${u}" aria-label="Donar por ${n}">Donar</a>` : `<button class="op" data-c="${v.replace(/\s/g, '')}" aria-label="Copiar número de ${n}">Copiar</button>`}</div>`; }).join('');
window.copiaCuentas = d => {d.querySelectorAll('[data-c]').forEach(b => b.onclick = async () => { let ok = true; try { await navigator.clipboard.writeText(b.dataset.c); } catch { const t = document.createElement('textarea'); t.value = b.dataset.c; d.append(t); t.select(); ok = document.execCommand('copy'); t.remove(); } b.textContent = ok ? 'Copiado' : 'Cópialo a mano'; setTimeout(() => b.textContent = 'Copiar', 2000); });};
