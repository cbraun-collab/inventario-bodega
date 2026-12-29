/* Común de conteo.html y contadores.html (29-12-2026). Práctica por defecto; «?real=1» usa la planilla real (el servidor la rechaza hasta que Carlos la abra). */
const TOMA_URL = 'https://script.google.com/macros/s/AKfycbxmAmTT-HohmbczJmtG4GVNn8eCjxnm_LOmfirLcLZ1FhcLibzrfv43a_tj7Uo1dP4-/exec';
const CLIENTE = '72369192874-rgv4vqjl243p39fv0dntkl5a4m13s8k6.apps.googleusercontent.com';
const AMB = new URLSearchParams(location.search).get('real') === '1' ? 'REAL' : 'PRUEBAS';
const $ = id => document.getElementById(id);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const espera = ms => new Promise(r => setTimeout(r, ms));
const K = n => 'toma_' + AMB + '_' + n;
const leer = (n, d) => { try { return JSON.parse(localStorage.getItem(K(n))) ?? d; } catch (e) { return d; } };
const poner = (n, v) => localStorage.setItem(K(n), JSON.stringify(v));
let sesion = leer('sesion', null);
const fechaCL = f => f ? f.split('-').reverse().join('-') : '';
const hora = iso => iso ? new Date(iso).toLocaleString('es-CL', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }) : '';
async function api(accion, datos, intentos, tope) {
  for (let i = 1; ; i++) {
    let j;
    try {
      const r = await fetch(TOMA_URL, { method: 'POST', body: JSON.stringify({ ...(datos || {}), accion, ambiente: AMB, sesion: sesion && sesion.sesion }), signal: AbortSignal.timeout(tope || 30000) });
      j = await r.json();
    } catch (e) { j = { ok: false, error: 'SENAL: Sin conexión con el servidor.' }; }
    if (j.ok) return j.data;
    if (/^(SENAL|OCUPADO)/.test(j.error) && i < (intentos || 3)) { await espera(1500 * i); continue; }
    if (/^ACCESO/.test(j.error) && accion !== 'tomaIngresar') { sesion = null; localStorage.removeItem(K('sesion')); mostrarIngreso(j.error.replace('ACCESO: ', '')); }
    throw new Error(j.error);
  }
}
const limpio = e => String(e.message || e).replace(/^(ACCESO|SENAL|OCUPADO|REPISA): /, '');
function avisar(txt, tipo) { const a = $('aviso'); a.className = 'aviso ' + (tipo || ''); a.textContent = txt; a.hidden = !txt; if (txt) a.scrollIntoView({ block: 'nearest' }); }
function mostrarIngreso(msg) { document.querySelectorAll('main > section').forEach(s => s.hidden = s.id !== 'ingreso'); avisar(msg || '', msg ? 'mal' : ''); }
function prepararGoogle(listo) {
  if (!window.google || !google.accounts) return setTimeout(() => prepararGoogle(listo), 300);
  google.accounts.id.initialize({ client_id: CLIENTE, callback: async r => {
    avisar('Entrando…');
    try { sesion = await api('tomaIngresar', { credencial: r.credential }); poner('sesion', sesion); avisar(''); listo(); } catch (e) { avisar(limpio(e), 'mal'); }
  } });
  google.accounts.id.renderButton($('gbtn'), { theme: 'filled_blue', size: 'large', text: 'signin_with', locale: 'es-419', width: 280 });
}
if (AMB === 'PRUEBAS') document.addEventListener('DOMContentLoaded', () => { $('amb').textContent = 'PRÁCTICA · no afecta el inventario real'; });
