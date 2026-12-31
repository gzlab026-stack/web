/* Chat de IA de GZLab (6/12/2026).
   Botón redondo abajo a la derecha con la Z de nodos; al tocarlo se abre la ventanita del chat.
   Mientras la IA piensa, los nodos de la Z se encienden uno tras otro.
   Habla con el panel de GZLab (panel_gzlab/app/src/web.js), que contesta por trozos. Sin librerías.
   CHAT_DESTINO = 'about:blank' → maqueta: respuestas de ejemplo, no se envía nada. */
(() => {
const CHAT_DESTINO = 'https://web.gzlab.cloud/web/chat';
const SALUDO = 'Hola, soy la IA de GZLab. Pregúntame lo que quieras sobre cómo podemos ayudar a tu negocio.';
const SUGERENCIAS = ['¿Qué hacéis?', '¿Cómo trabajáis?', '¿Cuánto se tarda en tenerlo?'];
const TXT = {
  boton: 'Hablar con la IA de GZLab',
  titulo: 'IA de GZLab',
  sub: 'Responde al momento',
  cerrar: 'Cerrar el chat',
  escribe: 'Escribe tu pregunta…',
  enviar: 'Enviar',
  aviso: 'Es una IA: puede equivocarse. Guardamos la conversación unos días para poder responder. <a href="privacidad.html#chat">Privacidad</a>',
  limite: 'Por hoy hemos hablado mucho. Si quieres seguir, déjanos tu contacto en «Me interesa» y te llamamos.',
  error: 'Ahora mismo no puedo responder. Prueba en un rato o déjanos tu contacto en «Me interesa».'
};
const LIMITE = 20;

const Z = (cl) => `<svg class="${cl}" viewBox="0 0 64 64" aria-hidden="true"><path d="M12 14H47M48.3 17.3 15.7 46.7M17 50H52" fill="none" stroke="#111" stroke-width="4.5"/><circle class="n1" cx="12" cy="14" r="6" fill="#111"/><circle class="n2" cx="52" cy="14" r="5" fill="none" stroke="#5B47B8" stroke-width="4"/><circle class="n3" cx="12" cy="50" r="5" fill="none" stroke="#2383E2" stroke-width="4"/><circle class="n4" cx="52" cy="50" r="7" fill="#16A34A"/></svg>`;

const css = `
.gzc,.gzc *{box-sizing:border-box}
.gzc p{margin:0}
.gzc-boton{position:fixed;right:20px;bottom:20px;z-index:40;width:60px;height:60px;border-radius:50%;border:1px solid var(--li,#E9E9E7);background:#fff;box-shadow:0 2px 4px rgba(0,0,0,.06),0 14px 32px -12px rgba(0,0,0,.28);display:grid;place-items:center;cursor:pointer;padding:0;transition:transform .2s,opacity .2s,visibility .2s}
.gzc-boton:hover{transform:translateY(-2px)}
.gzc-boton:focus-visible,.gzc-panel button:focus-visible,.gzc-panel textarea:focus-visible{outline:2px solid var(--pu,#5B47B8);outline-offset:2px}
.gzc-boton .gzc-z{width:32px;height:32px}
.gzc-abierto .gzc-boton{display:none}
.gzc-panel{position:fixed;right:20px;bottom:20px;z-index:41;width:380px;height:min(600px,calc(100dvh - 104px));background:#fff;border:1px solid var(--li,#E9E9E7);border-radius:18px;box-shadow:0 2px 6px rgba(0,0,0,.06),0 24px 60px -20px rgba(0,0,0,.35);display:flex;flex-direction:column;overflow:hidden;font-family:var(--sans,system-ui,sans-serif);color:var(--tx,#191919);opacity:0;transform:translateY(12px) scale(.98);transform-origin:bottom right;visibility:hidden;transition:opacity .2s,transform .2s,visibility 0s .2s}
.gzc-abierto .gzc-panel{opacity:1;transform:none;visibility:visible;transition:opacity .2s,transform .2s}
.gzc-cab{display:flex;align-items:center;gap:10px;padding:12px 10px 12px 16px;border-bottom:1px solid var(--li,#E9E9E7)}
.gzc-cab .gzc-z{width:30px;height:30px;flex:none}
.gzc-cab .tx{flex:1;min-width:0;line-height:1.25}
.gzc-cab strong{display:block;font-size:15px;font-weight:600}
.gzc-cab span{font-size:12.5px;color:var(--mu,#615D59)}
.gzc-x{width:40px;height:40px;border:0;background:transparent;border-radius:10px;cursor:pointer;color:var(--mu,#615D59);font-size:24px;line-height:1}
.gzc-x:hover{background:var(--s2,#F6F5F4)}
.gzc-lista{flex:1;overflow-y:auto;padding:16px;display:flex;flex-direction:column;gap:10px;overscroll-behavior:contain}
.gzc-m{max-width:85%;padding:9px 13px;border-radius:16px;font-size:15px;line-height:1.5;white-space:pre-wrap;overflow-wrap:anywhere}
.gzc-m.gzc-ia{align-self:flex-start;background:var(--s2,#F6F5F4);border-bottom-left-radius:6px}
.gzc-m.gzc-yo{align-self:flex-end;background:var(--tx,#191919);color:#fff;border-bottom-right-radius:6px}
.gzc-m.gzc-aviso{align-self:stretch;max-width:none;background:var(--puBg,#EFECFA);color:var(--pu2,#4A3A9C);font-size:14px;text-align:center}
.gzc-m.gzc-espera{padding:8px 12px}
.gzc-m.gzc-espera .gzc-z{width:26px;height:26px}
.gzc-sug{display:flex;flex-wrap:wrap;gap:8px}
.gzc-sug button{border:1px solid var(--li2,#D3D1CB);background:#fff;border-radius:999px;padding:7px 13px;font:inherit;font-size:14px;color:var(--tx,#191919);cursor:pointer;min-height:36px}
.gzc-sug button:hover{border-color:var(--pu,#5B47B8);color:var(--pu,#5B47B8)}
.gzc-pie{border-top:1px solid var(--li,#E9E9E7);padding:10px 12px 8px}
.gzc-form{display:flex;align-items:flex-end;gap:8px}
.gzc-form textarea{flex:1;resize:none;border:1px solid var(--li2,#D3D1CB);border-radius:12px;padding:10px 12px;font:inherit;font-size:16px;line-height:1.4;max-height:120px;min-height:44px;color:inherit;background:#fff}
.gzc-env{width:44px;height:44px;flex:none;border:0;border-radius:12px;background:var(--tx,#191919);color:#fff;cursor:pointer;display:grid;place-items:center}
.gzc-env:disabled{opacity:.35;cursor:default}
.gzc-env svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
.gzc-legal{margin:6px 2px 0;font-size:12px;line-height:1.4;color:var(--mu,#615D59)}
.gzc-legal a{color:inherit}
/* Pensando: los nodos se encienden en orden (negro → morado → azul → verde) */
.gzc-piensa .n1,.gzc-piensa .n2,.gzc-piensa .n3,.gzc-piensa .n4{animation:gzcNodo 1.6s ease-in-out infinite;transform-box:fill-box;transform-origin:center;opacity:.25}
.gzc-piensa .n2{animation-delay:.4s}.gzc-piensa .n3{animation-delay:.8s}.gzc-piensa .n4{animation-delay:1.2s}
@keyframes gzcNodo{0%,100%{opacity:.25;transform:scale(.85)}25%{opacity:1;transform:scale(1.15)}50%{opacity:1;transform:scale(1)}}
@media (max-width:600px){
  .gzc-boton{right:16px;bottom:16px;width:56px;height:56px}
  .gzc-aparta .gzc-boton{opacity:0;visibility:hidden}
  .gzc-panel{inset:0;width:auto;height:auto;border-radius:0;border:0;padding-bottom:env(safe-area-inset-bottom)}
  .gzc-cab{padding-top:max(12px,env(safe-area-inset-top))}
}
@media (prefers-reduced-motion:reduce){.gzc-panel,.gzc-boton{transition:none}.gzc-piensa .n1,.gzc-piensa .n2,.gzc-piensa .n3,.gzc-piensa .n4{animation:none;opacity:1}}
`;

const raiz = document.createElement('div');
raiz.className = 'gzc';
raiz.innerHTML = `<style>${css}</style>
<button type="button" class="gzc-boton" aria-label="${TXT.boton}" aria-expanded="false">${Z('gzc-z')}</button>
<div class="gzc-panel" role="dialog" aria-label="${TXT.titulo}">
  <div class="gzc-cab">${Z('gzc-z gzc-cara')}<div class="tx"><strong>${TXT.titulo}</strong><span>${TXT.sub}</span></div><button type="button" class="gzc-x" aria-label="${TXT.cerrar}">×</button></div>
  <div class="gzc-lista" aria-live="polite"></div>
  <div class="gzc-pie">
    <form class="gzc-form"><textarea rows="1" maxlength="600" placeholder="${TXT.escribe}" aria-label="${TXT.escribe}"></textarea><button type="submit" class="gzc-env" aria-label="${TXT.enviar}" disabled><svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button></form>
    <p class="gzc-legal">${TXT.aviso}</p>
  </div>
</div>`;
document.body.appendChild(raiz);

const $ = (s) => raiz.querySelector(s);
const boton = $('.gzc-boton'), panel = $('.gzc-panel'), lista = $('.gzc-lista'), form = $('.gzc-form'), caja = $('textarea'), env = $('.gzc-env'), cara = $('.gzc-cara');
const guardar = (k, v) => { try { sessionStorage.setItem(k, v); } catch (e) {} };
const leer = (k) => { try { return sessionStorage.getItem(k); } catch (e) { return null; } };
let sesion = leer('gzcSesion');
if (!sesion) { sesion = (crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random().toString(16).slice(2)); guardar('gzcSesion', sesion); }
let ocupado = false;
const hoy = new Date().toLocaleDateString('sv');
const usados = () => { try { const d = JSON.parse(localStorage.getItem('gzcUso') || '{}'); return d.dia === hoy ? d.n : 0; } catch (e) { return 0; } };
const sumar = () => { try { localStorage.setItem('gzcUso', JSON.stringify({ dia: hoy, n: usados() + 1 })); } catch (e) {} };

const burbuja = (clase, texto) => { const d = document.createElement('div'); d.className = 'gzc-m ' + clase; d.textContent = texto; lista.appendChild(d); lista.scrollTop = lista.scrollHeight; return d; };
const quitarSug = () => { const s = lista.querySelector('.gzc-sug'); if (s) s.remove(); };

function abrir() {
  document.documentElement.classList.add('gzc-abierto');
  boton.setAttribute('aria-expanded', 'true');
  if (!lista.children.length) {
    burbuja('gzc-ia', SALUDO);
    const s = document.createElement('div'); s.className = 'gzc-sug';
    s.innerHTML = SUGERENCIAS.map(t => `<button type="button">${t}</button>`).join('');
    s.addEventListener('click', e => { if (e.target.tagName === 'BUTTON') preguntar(e.target.textContent); });
    lista.appendChild(s);
  }
  setTimeout(() => caja.focus(), 50);
}
function cerrar() { document.documentElement.classList.remove('gzc-abierto'); boton.setAttribute('aria-expanded', 'false'); boton.focus(); }

// En el móvil, el botón se aparta mientras se ve el formulario, para no taparlo.
const formulario = document.getElementById('formulario');
if (formulario) new IntersectionObserver(([x]) => document.documentElement.classList.toggle('gzc-aparta', x.isIntersecting)).observe(formulario);

// Respuesta de ejemplo para la maqueta (no se envía nada)
async function* ejemplo(t) {
  const r = /tarda|tener/i.test(t) ? 'Unas dos semanas. Primero te escuchamos, lo montamos con tus datos reales y lo probamos contigo antes de ponerlo en marcha.'
    : 'Automatizamos el día a día de tu negocio con IA: atender WhatsApp y llamadas, dar citas, recordatorios, una app a tu medida e informes. Lo adaptamos a cómo ya trabajas. ¿A qué se dedica tu negocio?';
  await new Promise(ok => setTimeout(ok, 1400));
  for (const p of r.split(/(?<= )/)) { await new Promise(ok => setTimeout(ok, 35)); yield p; }
}
// Respuesta real: líneas JSON mientras escribe, {"t":"trozo"}; si se corta, {"fallo":true}. 429 = se ha pasado el límite de mensajes
async function* real(t) {
  const r = await fetch(CHAT_DESTINO, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ sesion, texto: t }) });
  if (r.status === 429) return;
  if (!r.ok || !r.body) throw new Error('http ' + r.status);
  const lector = r.body.getReader(), dec = new TextDecoder();
  let resto = '';
  for (;;) {
    const { value, done } = await lector.read();
    if (done) break;
    resto += dec.decode(value, { stream: true });
    const lineas = resto.split('\n'); resto = lineas.pop();
    for (const l of lineas) { if (!l.trim()) continue; let o; try { o = JSON.parse(l); } catch (e) { continue; } if (o.fallo) throw new Error('cortado'); if (o.t) yield o.t; }
  }
}

async function preguntar(texto) {
  texto = texto.trim();
  if (!texto || ocupado) return;
  quitarSug();
  burbuja('gzc-yo', texto);
  caja.value = ''; ajustar();
  if (usados() >= LIMITE) { burbuja('gzc-aviso', TXT.limite); return; }
  sumar();
  ocupado = true; env.disabled = true; cara.classList.add('gzc-piensa');
  const espera = document.createElement('div'); espera.className = 'gzc-m gzc-ia gzc-espera'; espera.innerHTML = Z('gzc-z gzc-piensa'); lista.appendChild(espera); lista.scrollTop = lista.scrollHeight;
  let b = null;
  try {
    for await (const trozo of (CHAT_DESTINO === 'about:blank' ? ejemplo(texto) : real(texto))) {
      if (!b) { espera.remove(); b = burbuja('gzc-ia', ''); }
      b.textContent += trozo; lista.scrollTop = lista.scrollHeight;
    }
    // Sin respuesta = se ha pasado el límite de mensajes
    if (!b) { espera.remove(); burbuja('gzc-aviso', TXT.limite); }
  } catch (e) {
    espera.remove();
    if (b && b.textContent) b.textContent += '…'; else burbuja('gzc-aviso', TXT.error);
  }
  ocupado = false; cara.classList.remove('gzc-piensa'); ajustar();
}

function ajustar() { caja.style.height = 'auto'; caja.style.height = Math.min(caja.scrollHeight, 120) + 'px'; env.disabled = ocupado || !caja.value.trim(); }
boton.addEventListener('click', abrir);
$('.gzc-x').addEventListener('click', cerrar);
document.addEventListener('keydown', e => { if (e.key === 'Escape' && document.documentElement.classList.contains('gzc-abierto')) cerrar(); });
caja.addEventListener('input', ajustar);
caja.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); preguntar(caja.value); } });
form.addEventListener('submit', e => { e.preventDefault(); preguntar(caja.value); });
})();
