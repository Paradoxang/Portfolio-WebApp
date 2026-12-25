// DoxDesigns 2.0 · «Atlas del horizonte» · the scroll choreography, the wheel of plate VI, the pages of plate V,
// the route with his ship and Astro. Carried over from the approved mockup (direcciones/f-atlas/atlas.js) and kept
// in plain JavaScript on purpose, so it can still be read side by side with it. Own code: nothing taken from the
// study clones.
//
// What changed for the real page:
//  · it starts when React has put the plates on the page (`iniciar`) and gives back a function that undoes
//    everything it did: listeners, timers, observers, the WebGL contexts and what it wrote into the page.
//  · the two WebGL scenes live in escenas.js and are fetched with import() only when the 3D version runs. If the
//    fetch or WebGL fails, the page falls back to the still version (`sin3d`).
//  · the words it writes (the wheel's voice, Astro's log) come from the content of each language.
//  · his renders and Astro are inked in the browser at the size they are shown (tinta.ts); the study switches
//    ?tinta, ?tipo and ?rm are gone.
import { astros as poses } from '@/data/site';
import { prender } from './llamas';
import { entintar } from './tinta';

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const suave = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
// Three.js r170 draws with WebGL 2 only
function hayWebgl() { try { return !!document.createElement('canvas').getContext('webgl2'); } catch { return false; } }

/**
 * Starts the page. `textos` are the words the engine writes by itself, in the language of the page.
 * Returns the function that stops it.
 */
export function iniciar(textos) {
  const html = document.documentElement;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const main = $('main');
  if (!main) return () => {};
  // the inner pages (Seguridad, Privacidad) have no plates: they run the short version, which inks the renders,
  // answers for Astro and gives the header band the ink of the section under it
  const portada = !!$('#l1');

  /* ---------- everything that has to be undone when the page is left ---------- */
  const corte = new AbortController();
  let vivo = true, cuadroId = 0;
  const relojes = new Set(), observadores = [], deshacer = [];
  const oir = (el, tipo, fn, op) => el.addEventListener(tipo, fn, { ...(op || {}), signal: corte.signal });
  const luego = (fn, ms) => { const id = setTimeout(() => { relojes.delete(id); if (vivo) fn(); }, ms); relojes.add(id); return id; };
  const sinReloj = (id) => { clearTimeout(id); relojes.delete(id); };
  const vigilar = (o) => { observadores.push(o); return o; };

  const RM = html.classList.contains('rm');
  // the script in the document head has already said «no 3D» for phones and reduced motion
  const quiere3d = portada && !html.classList.contains('sin3d') && hayWebgl();
  // the engine's own «no 3D» (no WebGL, or the scenes never came) goes away when it stops; the document's stays
  const sinTresD = () => { if (html.classList.contains('sin3d')) return; html.classList.add('sin3d'); deshacer.push(() => html.classList.remove('sin3d')); };
  if (portada) {
    if (!quiere3d) sinTresD();
    // crossing the phone width changes which version runs: start again in the right one
    oir(matchMedia('(max-width:860px)'), 'change', () => location.reload());
  }

  const est = { t: 0, vel: 0 };
  const tinta = entintar(document);
  deshacer.push(() => tinta.detener());
  // the fire of Nova's head burns while it is on screen (not with reduced motion)
  if (!RM) { const llamas = prender(document); deshacer.push(() => llamas.detener()); }

  /* ---------- layout, measured once per resize instead of every frame ---------- */
  const lam = {}; let vh = innerHeight, tonos = [];
  function medir() {
    vh = innerHeight;
    $$('main > .lamina').forEach((el) => { const r = el.getBoundingClientRect(); lam[el.id] = { top: r.top + scrollY, alto: r.height }; });
    tonos = $$('[data-tono]').filter((e) => e !== document.body).map((el) => { const r = el.getBoundingClientRect(); return [r.top + scrollY, r.bottom + scrollY, el.dataset.tono]; });
  }
  // progress of a pinned plate: 0 when its top reaches the top of the window, 1 when it lets go
  const prog = (id) => clamp((scrollY - lam[id].top) / Math.max(1, lam[id].alto - vh));
  const aLaVista = (id) => scrollY + vh > lam[id].top && scrollY < lam[id].top + lam[id].alto;
  const irA = (id, q) => { const top = lam[id].top + q * (lam[id].alto - vh); tinta.adelantar(top); scrollTo({ top, behavior: RM ? 'auto' : 'smooth' }); };
  // a link to a place on this same page: what will be on screen there is inked while the page travels
  oir(document, 'click', (e) => {
    const a = e.target instanceof Element ? e.target.closest('a[href*="#"]') : null;
    if (!a) return;
    let destino = null;
    try { const u = new URL(a.href, location.href); if (u.pathname === location.pathname && u.hash.length > 1) destino = document.getElementById(decodeURIComponent(u.hash.slice(1))); } catch { destino = null; }
    if (!destino) return;
    const margen = parseFloat(getComputedStyle(destino).scrollMarginTop) || 0, tope = Math.max(0, html.scrollHeight - innerHeight);
    tinta.adelantar(clamp(scrollY + destino.getBoundingClientRect().top - margen, 0, tope));
  });

  /* ---------- the header band takes the ink of the plate under it ---------- */
  let irisLlena = false;
  function tonoNav() {
    const y = scrollY + 60; let t = 'noche';
    for (const [a, b, tono] of tonos) if (a <= y && b > y) { t = tono; break; }
    if (irisLlena && t === 'noche') t = 'uv';
    if (document.body.dataset.tono !== t) document.body.dataset.tono = t;
  }
  deshacer.push(() => { document.body.dataset.tono = 'noche'; });

  /* ---------- plate VI: what can go in a quote, on a star chart that turns ----------
     Twelve names on twelve marks. The wheel steps on its own every few seconds; he can stop it, step it, drag it with the
     mouse or click a name. Wide screens: the names ride around the wheel, upright (CSS places them from --a); narrow ones:
     the plain list of the HTML is shown and its lit line follows the wheel. Built from that list. */
  function carta() {
    const zona = $('.entra'), caja = $('.carta'), items = $$('.entra .lista li');
    const nombres = items.map((li) => li.textContent.trim()), N = nombres.length;
    if (!caja || !N) return;
    const PASO = 360 / N, ROM = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];
    const disco = $('.disco', caja), rueda = $('.rueda', caja), voz = $('.voz', caja), pausa = $('.pausa', caja);
    const RHO = [58, 82, 66, 90, 72, 94, 60, 84, 68, 92, 76, 88];
    const pts = nombres.map((_, i) => { const a = (i * PASO * Math.PI) / 180, r = RHO[i % RHO.length]; return [-Math.cos(a) * r, -Math.sin(a) * r, r]; });
    const f = (v) => v.toFixed(2);
    rueda.innerHTML = `<svg viewBox="-100 -100 200 200"><circle class="aro-fino" r="99.6"/><circle class="marcas" r="96"/><circle class="horas" r="93.5"/>
      <polygon class="figura" points="${pts.map((p) => `${f(p[0])},${f(p[1])}`).join(' ')}"/>
      ${pts.map((p, i) => `<g data-i="${i}"><line class="rayo" x1="${f(p[0])}" y1="${f(p[1])}" x2="${f((p[0] / p[2]) * 89)}" y2="${f((p[1] / p[2]) * 89)}"/><circle class="halo" cx="${f(p[0])}" cy="${f(p[1])}" r="6.4"/><circle class="estrella" cx="${f(p[0])}" cy="${f(p[1])}" r="${2.3 + (i % 3) * 0.7}"/></g>`).join('')}
      <circle class="centro" r="31"/></svg><b class="hub"></b>`;
    const hub = $('.hub', rueda), grupos = $$('g', rueda);
    let pos = 0, idx = 0, libre = 0, reloj = 0, quieto = false, visto = false, descanso = 0, encima = false;
    const traer = (i) => { const d = ((i - idx + N + N / 2) % N) - N / 2; ir(pos + d, true); };
    const radios = nombres.map((t, i) => {
      const s = document.createElement('span'), n = document.createElement('span'), r = document.createElement('i');
      s.className = 'radio'; s.style.setProperty('--i', i); n.textContent = t; r.textContent = ROM[i] || i + 1; s.append(n, r); rueda.append(s);
      oir(s, 'click', () => traer(i));
      return s;
    });
    items.forEach((li, i) => oir(li, 'click', () => traer(i)));
    function pintar(porUsuario) {
      idx = ((pos % N) + N) % N;
      hub.textContent = ROM[idx] || idx + 1;
      // k counts the marks from the index, going up: 3 is the top of the wheel and 9 the bottom. From 3 to 9 the name
      // is above, right of or below the wheel and its number goes first; left of it the number goes last, by the wheel.
      radios.forEach((s, i) => { const k = (i - idx + N) % N; s.classList.toggle('activa', i === idx); s.classList.toggle('der', k >= 3 && k <= 9); });
      items.forEach((li, i) => li.classList.toggle('activa', i === idx));
      grupos.forEach((g, i) => g.classList.toggle('activa', i === idx));
      if (porUsuario) voz.textContent = textos.voz(nombres[idx], idx + 1, N);
    }
    function ir(p, porUsuario) {
      pos = Math.round(p); rueda.style.setProperty('--a', `${(-pos * PASO).toFixed(2)}deg`);
      pintar(porUsuario);
      if (porUsuario) descanso = performance.now() + 6500;   // let him read what he chose before the wheel moves on
      programar();
    }
    function programar() {
      sinReloj(reloj);
      if (quieto || !visto || RM || document.hidden || !vivo) return;
      // it waits while the mouse is on the wheel (a name is a moving target otherwise) and while the keyboard is on the arrows
      reloj = luego(() => { const foco = caja.querySelector(':focus-visible');
        if (!disco.classList.contains('agarra') && !encima && !(foco && foco !== pausa)) ir(pos + 1, false); else programar(); }, Math.max(3200, descanso - performance.now()));
    }
    oir($('.ant', caja), 'click', () => ir(pos - 1, true));
    oir($('.sig', caja), 'click', () => ir(pos + 1, true));
    oir(pausa, 'click', () => {
      quieto = !quieto; pausa.setAttribute('aria-pressed', quieto); pausa.setAttribute('aria-label', quieto ? textos.reanudar : textos.pausar);
      descanso = 0; programar();
    });
    oir(caja, 'keydown', (e) => { if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return; e.preventDefault(); ir(pos + (e.key === 'ArrowRight' ? 1 : -1), true); });
    if (RM) pausa.hidden = true;
    oir(disco, 'pointerenter', (e) => { if (e.pointerType === 'mouse') encima = true; });
    oir(disco, 'pointerleave', () => { encima = false; });
    // the mouse can take the wheel and turn it; it settles on the nearest mark when he lets go
    let a0 = null, movido = 0;
    const angulo = (e) => { const r = disco.getBoundingClientRect(); return (Math.atan2(e.clientY - r.top, e.clientX - r.left) * 180) / Math.PI; };
    const agarre = $('.agarre', caja);
    oir(agarre, 'pointerdown', (e) => { if (e.pointerType !== 'mouse') return; a0 = angulo(e); libre = -pos * PASO; movido = 0; agarre.setPointerCapture(e.pointerId); disco.classList.add('agarra'); });
    oir(agarre, 'pointermove', (e) => {
      if (a0 === null) return;
      let d = angulo(e) - a0; d = ((d + 540) % 360) - 180; a0 += d; libre += d; movido += Math.abs(d);
      rueda.style.setProperty('--a', `${libre.toFixed(2)}deg`);
      const cerca = Math.round(-libre / PASO); if (cerca !== pos) { pos = cerca; pintar(false); }
    });
    const soltar = () => { if (a0 === null) return; a0 = null; disco.classList.remove('agarra'); ir(Math.round(-libre / PASO), movido > 2); };
    oir(agarre, 'pointerup', soltar); oir(agarre, 'pointercancel', soltar);
    vigilar(new IntersectionObserver(([e]) => { visto = e.isIntersecting; programar(); }, { threshold: 0.35 })).observe(caja);
    oir(document, 'visibilitychange', programar);
    caja.hidden = false; zona.classList.add('con-carta');
    ir(0, false);
    deshacer.push(() => {
      caja.hidden = true; zona.classList.remove('con-carta'); disco.classList.remove('agarra');
      rueda.innerHTML = ''; rueda.style.removeProperty('--a'); voz.textContent = '';
      items.forEach((li) => li.classList.remove('activa'));
      pausa.hidden = false; pausa.setAttribute('aria-pressed', 'false'); pausa.setAttribute('aria-label', textos.pausar);
    });
  }
  carta();

  /* ---------- Astro: touch him and he answers; the log counts where you found him ---------- */
  const POSES = ['celebra', 'sorpresa', 'pulgar'];
  const astros = $$('.astro'), hallados = new Set(), bitacora = $('.bitacora');
  let avisoT = 0;
  astros.forEach((b, i) => {
    const img = $('img', b), base = b.dataset.pose;
    const ciclo = [base, ...POSES.filter((p) => p !== base)];
    let k = 0;
    oir(b, 'click', () => {
      k = (k + 1) % ciclo.length;
      img.dataset.bola = poses[ciclo[k]].bola.join(','); tinta.cambiar(img, poses[ciclo[k]].src);
      b.classList.remove('salta'); void b.offsetWidth; b.classList.add('salta');
      hallados.add(i);
      const total = astros.filter((a) => a.offsetParent).length;
      bitacora.textContent = hallados.size >= total ? textos.todas : textos.cuenta(hallados.size, total);
      bitacora.classList.add('ver'); sinReloj(avisoT); avisoT = luego(() => bitacora.classList.remove('ver'), 2600);
    });
    // the next pose is ready before he is touched
    oir(b, 'pointerenter', () => tinta.preparar(img, ciclo.map((p) => poses[p].src)), { once: true });
  });
  deshacer.push(() => { bitacora.textContent = ''; bitacora.classList.remove('ver'); astros.forEach((b) => b.classList.remove('salta')); });

  /* ---------- the HUD line settles out of scrambled type, as on the old site ---------- */
  function revolver(el) {
    const fin = el.textContent, car = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789°′·';
    let f = 0; const total = 30;
    el.setAttribute('aria-label', fin);
    deshacer.push(() => { el.textContent = fin; el.removeAttribute('aria-label'); });
    (function paso() {
      f++;
      el.textContent = [...fin].map((c, i) => (c === ' ' || i < (f / total) * fin.length ? c : car[(Math.random() * car.length) | 0])).join('');
      if (f < total) luego(paso, 36); else el.textContent = fin;
    })();
  }
  if (!RM) $$('[data-revuelto]').forEach((el) => luego(() => revolver(el), 500));

  /* ---------- inner pages: no plates to run, only the header band following the section under it ---------- */
  if (!portada) {
    let pend = false;
    const leer = () => { if (!vivo) return; medir(); tonoNav(); };
    leer();
    oir(window, 'scroll', () => { if (pend) return; pend = true; requestAnimationFrame(() => { pend = false; if (vivo) tonoNav(); }); }, { passive: true });
    oir(window, 'resize', leer); oir(window, 'load', leer);
    document.fonts?.ready.then(leer);
    vigilar(new ResizeObserver(leer)).observe(main);
    return detener;
  }

  /* ---------- II · the list gets struck through while you fall ---------- */
  const tareas = $$('.tareas li'), remate = $('.remate'), hoyo = $('.hoyo');
  function tiempo() {
    const q = clamp((prog('l2') - 0.34) / 0.66);   // the first third of its track runs under the iris of plate I
    tareas.forEach((li, i) => li.classList.toggle('hecho', q > 0.04 + i * 0.12));
    remate.classList.toggle('listo', q > 0.8);
    hoyo.style.setProperty('--q', q.toFixed(3));
  }
  deshacer.push(() => { tareas.forEach((li) => li.classList.remove('hecho')); remate.classList.remove('listo'); hoyo.style.removeProperty('--q'); });

  /* ---------- III · the two bands also answer the scroll ---------- */
  const cintaA = $('.cinta.a'), cintaB = $('.cinta.b');
  function oficios() {
    if (!aLaVista('l3')) return;
    const d = scrollY + vh - lam.l3.top;
    cintaA.style.setProperty('--corr', (-d * 0.2).toFixed(1) + 'px');
    cintaB.style.setProperty('--corr', (-700 + d * 0.2).toFixed(1) + 'px');
  }
  deshacer.push(() => { cintaA.style.removeProperty('--corr'); cintaB.style.removeProperty('--corr'); });

  /* ---------- V · three real jobs and six demos turn on an arc; the tablet in his hands shows the one in front ---------- */
  const aro = $('.aro'), obras = $$('.aro li'), pantalla = $('.pantalla'), ficha = $('.ficha-obra'), cuenta = $('.cuenta');
  const N_OBRAS = obras.length, bAnt = $('.flechas .ant'), bSig = $('.flechas .sig');
  let obraActiva = -1, obraObjetivo = 0, pantallas = [], estrellas = [];
  function irAObra(i) { obraObjetivo = clamp(i, 0, N_OBRAS - 1); irA('l5', (obraObjetivo / (N_OBRAS - 1) + 0.06) / 1.12); }
  function ponerObra(idx) {
    obraActiva = idx;
    obras.forEach((li, i) => li.classList.toggle('activa', i === idx));
    pantallas.forEach((im, i) => { im.style.opacity = i === idx ? 1 : 0; });
    estrellas.forEach((b, i) => b.classList.toggle('activa', i === idx));
    ficha.innerHTML = $('figcaption', obras[idx]).innerHTML;
    cuenta.textContent = `${idx + 1} / ${N_OBRAS}`;
    bAnt.disabled = idx === 0; bSig.disabled = idx === N_OBRAS - 1;
  }
  function montarPaginas() {
    pantalla.innerHTML = obras.map((li) => `<img src="${$('img', li).getAttribute('src').replace('.webp', '-t.webp')}" alt="" style="opacity:0">`).join('');
    pantallas = $$('img', pantalla);
    obras.forEach((li, i) => oir(li, 'click', () => irAObra(i)));
    oir(bAnt, 'click', () => irAObra(obraObjetivo - 1));
    oir(bSig, 'click', () => irAObra(obraObjetivo + 1));
    // the nine pages as a small constellation on the paper: one star each, the lit one is on the tablet
    const P = [[3, 58], [15, 20], [27, 74], [38.5, 28], [50, 86], [61.5, 16], [73, 72], [85, 26], [97, 60]];
    const cielo = document.createElement('div'); cielo.className = 'constelacion';
    const linea = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    linea.setAttribute('viewBox', '0 0 100 100'); linea.setAttribute('preserveAspectRatio', 'none'); linea.setAttribute('aria-hidden', 'true');
    const trazo = document.createElementNS('http://www.w3.org/2000/svg', 'polyline'); trazo.setAttribute('points', P.map((p) => p.join(',')).join(' '));
    linea.append(trazo); cielo.append(linea);
    obras.forEach((li, i) => {
      const b = document.createElement('button'), punto = document.createElement('i'), rotulo = document.createElement('span');
      b.type = 'button'; b.style.left = `${P[i][0]}%`; b.style.top = `${P[i][1]}%`;
      b.setAttribute('aria-label', $('figcaption b', li).textContent); rotulo.textContent = li.dataset.corto;
      b.append(punto, rotulo); cielo.append(b);
    });
    $('.paginas-cab').after(cielo);
    estrellas = $$('button', cielo);
    estrellas.forEach((b, i) => oir(b, 'click', () => irAObra(i)));
    ponerObra(0);   // filled from the start, so a screen reader finds the first page before the plate is scrolled
    deshacer.push(() => {
      cielo.remove(); pantalla.innerHTML = ''; ficha.innerHTML = ''; cuenta.textContent = `1 / ${N_OBRAS}`;
      obras.forEach((li) => li.classList.remove('activa')); bAnt.disabled = bSig.disabled = false; aro.style.removeProperty('--giro');
    });
  }
  function paginas() {
    if (!aLaVista('l5')) return;
    const x = clamp(prog('l5') * 1.12 - 0.06) * (N_OBRAS - 1);
    const k = Math.min(Math.floor(x), N_OBRAS - 2), a = k + suave(0.28, 0.72, x - k);
    aro.style.setProperty('--giro', (a * 24).toFixed(2));
    const idx = Math.round(a);
    if (idx !== obraActiva) { ponerObra(idx); if (Math.abs(est.vel) < 30) obraObjetivo = idx; }
  }

  /* ---------- the route: a dotted line down the margins of the atlas; his ship flies it and leaves the trail.
     It only changes side in the empty band at the top of a plate, so it never runs over the copy. ---------- */
  const ruta = $('.ruta'), rutaSvg = $('svg', ruta), rPuntos = $('.puntos', ruta), rEstela = $('.estela', ruta), nave = $('.nave', ruta), grad = $('#ruta-color'), amarre = $('.amarre');
  let rLargo = 0, rTabla = [], rLista = false, naveL = -1, naveBase = 0, naveLPuesta = -9;
  function trazarRuta() {
    const W = main.clientWidth, H = main.offsetHeight, base = main.getBoundingClientRect().top + scrollY;
    rutaSvg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    const mx = clamp(W * 0.028, 30, 44);
    const secs = $$('main > .lamina'), tops = secs.map((s) => lam[s.id].top - base);
    // the mooring: a short dotted curve from «Empezar el viaje» to the margin. It belongs to the pinned hero, so it stays put.
    const salida = $('#salida'), esc0 = salida.closest('.escena'), s = salida.getBoundingClientRect(), e0 = esc0.getBoundingClientRect();
    const ax = s.right - e0.left + 19.5, ay = s.top - e0.top + s.height / 2 + 1.5, by = Math.min(ay + vh * 0.16, e0.height - 96);
    const mid = ((ay + by) / 2).toFixed(1);
    amarre.setAttribute('viewBox', `0 0 ${e0.width} ${e0.height}`);
    $('path', amarre).setAttribute('d', `M${ax.toFixed(1)} ${ay.toFixed(1)}C${ax.toFixed(1)} ${mid} ${mx} ${mid} ${mx} ${by.toFixed(1)}`);
    const lado = (i) => (i < 2 || i % 2 === 1 ? mx : W - mx);   // plates I and II share the left margin (II sits under I)
    const pts = [{ x: mx, y: by }];
    for (let i = 2; i < secs.length; i++) pts.push({ x: lado(i - 1), y: tops[i] + 8 }, { x: lado(i), y: tops[i] + 92 });
    pts.push({ x: lado(secs.length - 1), y: H - 84 });
    let d = `M${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
    for (let i = 1; i < pts.length; i++) {
      const p = pts[i - 1], q = pts[i], my = ((p.y + q.y) / 2).toFixed(1);
      d += Math.abs(p.x - q.x) < 1 ? `L${q.x.toFixed(1)} ${q.y.toFixed(1)}` : `C${p.x.toFixed(1)} ${my} ${q.x.toFixed(1)} ${my} ${q.x.toFixed(1)} ${q.y.toFixed(1)}`;
    }
    rPuntos.setAttribute('d', d); rEstela.setAttribute('d', d);
    // the dotted line takes the ink that reads on each plate
    grad.setAttribute('y2', H);
    grad.replaceChildren(...secs.flatMap((sec, i) => {
      const c = /noche|uv/.test(sec.dataset.tono) ? '#F4EBDD' : '#120A1F', paso = (k) => (k >= 2 && k < secs.length ? 46 : 0);
      const a = (Math.max(tops[i], i ? tops[i - 1] : 0) + paso(i)) / H, b = (tops[i] + lam[sec.id].alto + paso(i + 1)) / H;
      return [a, b].map((o) => { const st = document.createElementNS('http://www.w3.org/2000/svg', 'stop'); st.setAttribute('offset', o.toFixed(5)); st.setAttribute('stop-color', c); return st; });
    }));
    rLargo = rPuntos.getTotalLength();
    rEstela.style.strokeDasharray = `${rLargo} ${rLargo}`;
    rTabla = [];
    const n = Math.ceil(rLargo / 10);
    for (let i = 0; i <= n; i++) { const L = (i / n) * rLargo, p = rPuntos.getPointAtLength(L); rTabla.push([p.y, L]); }
    rLista = true; naveBase = base; naveLPuesta = -9;
  }
  function volar(dt) {
    if (!rLista) return;
    const yObj = scrollY - naveBase + vh * 0.6;
    let lo = 0, hi = rTabla.length - 1;
    while (hi - lo > 1) { const m = (lo + hi) >> 1; if (rTabla[m][0] < yObj) lo = m; else hi = m; }
    const [y0, L0] = rTabla[lo], [y1, L1] = rTabla[hi];
    const Lobj = yObj <= y0 ? L0 : yObj >= y1 ? L1 : lerp(L0, L1, (yObj - y0) / Math.max(1e-3, y1 - y0));
    // the ship eases to its place, so the dash across a seam is a flight and not a jump
    naveL = naveL < 0 ? Lobj : lerp(naveL, Lobj, 1 - Math.pow(0.0008, dt));
    if (Math.abs(naveL - naveLPuesta) < 0.4) return;
    naveLPuesta = naveL;
    const p = rPuntos.getPointAtLength(naveL), p2 = rPuntos.getPointAtLength(Math.min(rLargo, naveL + 4)), p0 = rPuntos.getPointAtLength(Math.max(0, naveL - 4));
    const ang = Math.atan2(p2.y - p0.y, p2.x - p0.x) || Math.PI / 2;
    const volteo = Math.cos(ang) < -0.02 ? ' scaleY(-1)' : '';
    nave.style.transform = `translate(${p.x.toFixed(1)}px,${p.y.toFixed(1)}px) translate(-50%,-50%) rotate(${ang.toFixed(3)}rad)${volteo}`;
    nave.style.opacity = 1;
    rEstela.style.strokeDashoffset = (rLargo - naveL).toFixed(1);
  }

  /* ---------- arriving at a named place (/#l6, or from one of the retired addresses) ----------
     The page keeps moving under that place while it settles: the wheel is set up, the 3D layout pulls plate II up,
     the fonts come in. Until the reader touches something, the named plate is put back where it belongs each time. */
  let llegada = null;
  try { if (location.hash.length > 1) llegada = document.getElementById(decodeURIComponent(location.hash.slice(1))); } catch { llegada = null; }
  const alLugar = () => { if (vivo && llegada) llegada.scrollIntoView({ behavior: 'instant', block: 'start' }); };
  if (llegada) {
    const yaEsSuyo = () => { llegada = null; };
    ['wheel', 'touchstart', 'pointerdown', 'keydown'].forEach((tipo) => oir(window, tipo, yaEsSuyo, { passive: true }));
    oir(window, 'hashchange', yaEsSuyo);
    luego(yaEsSuyo, 6000);   // time enough for the fonts and the scenes; after that the page is the reader's
    requestAnimationFrame(alLugar);
    oir(window, 'load', alLugar);
    document.fonts?.ready.then(alLugar);
  }

  /* ================= start: with the two scenes, or the still version ================= */
  function arrancar3d(escenas) {
    const { esfera, orbita, soltar } = escenas;
    deshacer.push(soltar);
    // The 3D layout pulls plate II up under the first one, so everything below it moves. What is on screen has to stay
    // put. Browsers with scroll anchoring see to that; Safari has none, so the place is held by hand here.
    const enVista = (el) => { const r = el.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; };
    const fija = llegada || (scrollY > 4 ? $$('.lamina', main).find(enVista) : null);
    const antes = fija ? fija.getBoundingClientRect().top : 0;
    html.style.overflowAnchor = 'none';
    html.classList.add('con3d');
    montarPaginas();
    medir();
    let forzar = true, rt = 0;
    const ajustar = () => { if (!vivo) return; medir(); esfera.ajustar(); orbita.ajustar(); trazarRuta(); forzar = true; };
    ajustar();
    if (fija) { const corr = fija.getBoundingClientRect().top - antes; if (Math.abs(corr) > 1) scrollBy({ top: corr, left: 0, behavior: 'instant' }); }
    html.style.overflowAnchor = '';
    alLugar();
    esfera.paso(0, true); orbita.paso(0, true);   // first frame of both now: shaders and textures are ready before you get there
    oir(window, 'resize', () => { sinReloj(rt); rt = luego(ajustar, 120); });
    oir(window, 'load', ajustar);
    document.fonts?.ready.then(ajustar);
    let altoPrev = main.offsetHeight;
    vigilar(new ResizeObserver(() => { if (Math.abs(main.offsetHeight - altoPrev) > 2) { altoPrev = main.offsetHeight; ajustar(); } })).observe(main);
    let previo = performance.now(), yPrev = scrollY, yDom = -1, desv = 0, desvPuesta = -1;
    const campo1 = $('#l1 .campo'), campo4 = $('#l4 .campo');
    const cuadro = (ahora) => {
      if (!vivo) return;
      const dt = Math.min(0.05, (ahora - previo) / 1000); previo = ahora; est.t += dt;
      const y = scrollY; est.vel = lerp(est.vel, (y - yPrev) / Math.max(dt, 0.001), 0.2); yPrev = y;
      // misregistration as motion: the plates slip apart while you scroll fast and come back into register when you stop
      desv = lerp(desv, clamp(Math.abs(est.vel) * 0.004, 0, 6), 0.14);
      if (Math.abs(desv - desvPuesta) > 0.3) { html.style.setProperty('--desv', desv.toFixed(1) + 'px'); desvPuesta = desv; }
      esfera.paso(dt);
      if (y !== yDom || forzar) {
        yDom = y; forzar = false; tiempo(); oficios(); paginas();
        // the deep field is the slowest layer of the two night plates
        campo1.style.setProperty('--par', (-prog('l1') * vh * 0.07).toFixed(1) + 'px'); campo4.style.setProperty('--par', ((0.5 - prog('l4')) * vh * 0.12).toFixed(1) + 'px');
      }
      tonoNav(); orbita.paso(dt); volar(dt);
      cuadroId = requestAnimationFrame(cuadro);
    };
    cuadroId = requestAnimationFrame(cuadro);
    deshacer.push(() => {
      html.classList.remove('con3d'); html.style.removeProperty('--desv');
      campo1.style.removeProperty('--par'); campo4.style.removeProperty('--par');
      nave.style.transform = ''; nave.style.opacity = ''; rEstela.style.strokeDashoffset = '';
    });
  }

  /* ---------- still version: no WebGL. The header ink still follows the plate, and on phones (not with reduced motion)
     the ship rides the right edge as a scroll mark and the astronaut turns when you swipe him. ---------- */
  function arrancarQuieta() {
    html.classList.remove('con3d'); sinTresD();
    if (RM || !('IntersectionObserver' in window)) tareas.forEach((li) => li.classList.add('hecho'));
    else { // phone: each task is struck when it comes up the screen
      const io = vigilar(new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('hecho'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -38% 0px' }));
      tareas.forEach((li) => io.observe(li));
    }
    // phone: the pages are a strip that slides sideways; say which one is in the middle
    const cuentaM = $('.cuenta-movil'), tira = $('.arco');
    if (cuentaM && tira) {
      let cuadro = 0;
      const leer = () => {
        const c = tira.getBoundingClientRect(), medio = c.left + c.width / 2; let k = 0, d = Infinity;
        obras.forEach((li, i) => { const r = li.getBoundingClientRect(), e = Math.abs(r.left + r.width / 2 - medio); if (e < d) { d = e; k = i; } });
        cuentaM.textContent = `${k + 1} / ${N_OBRAS}`;
      };
      oir(tira, 'scroll', () => { cancelAnimationFrame(cuadro); cuadro = requestAnimationFrame(leer); }, { passive: true });
      deshacer.push(() => { cancelAnimationFrame(cuadro); cuentaM.textContent = `1 / ${N_OBRAS}`; });
    }
    medir(); tonoNav();
    const marca = $('.altimetro i');
    let pend = false;
    const alScroll = () => {
      if (pend || !vivo) return; pend = true;
      requestAnimationFrame(() => {
        pend = false; if (!vivo) return; tonoNav();
        if (marca) marca.style.transform = `translateY(${(clamp(scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)) * (innerHeight - 170)).toFixed(1)}px)`;
      });
    };
    oir(window, 'scroll', alScroll, { passive: true });
    oir(window, 'resize', () => { medir(); alScroll(); });
    oir(window, 'load', () => { medir(); alScroll(); });
    document.fonts?.ready.then(() => { if (vivo) { medir(); alScroll(); } });
    // the page gets taller as his renders and the pages of plate V come in: measure again when it does
    let altoPrev = main.offsetHeight;
    vigilar(new ResizeObserver(() => { if (Math.abs(main.offsetHeight - altoPrev) > 2) { altoPrev = main.offsetHeight; medir(); alScroll(); } })).observe(main);
    deshacer.push(() => { if (marca) marca.style.transform = ''; });
    if (!RM) {
      const quieta = $('.quieta'), foto = $('img', quieta), ANG = ['l90', 'l60', 'l30', '00', 'r30', 'r60', 'r90'];
      let x0 = null, i0 = 3, idx = 3, cargadas = false;
      oir(quieta, 'pointerdown', (e) => { x0 = e.clientX; i0 = idx; if (!cargadas) { cargadas = true; tinta.preparar(foto, ANG.map((a) => `/atlas/nova-giro-${a}.webp`)); } });
      oir(window, 'pointermove', (e) => { if (x0 === null) return; const n = clamp(i0 + Math.round((e.clientX - x0) / 34), 0, 6); if (n !== idx) { idx = n; tinta.cambiar(foto, `/atlas/nova-giro-${ANG[n]}.webp`); } });
      const fin = () => { x0 = null; }; oir(window, 'pointerup', fin); oir(window, 'pointercancel', fin);
    }
  }

  if (quiere3d) {
    import('./escenas.js').then(
      (mod) => {
        if (!vivo) return;
        medir();
        // the scenes listen on their own line: if they break halfway, their listeners go with them
        const corteEscenas = new AbortController();
        deshacer.push(() => corteEscenas.abort());
        const oirEscena = (el, tipo, fn, op) => el.addEventListener(tipo, fn, { ...(op || {}), signal: corteEscenas.signal });
        let escenas;
        try {
          escenas = mod.crearEscenas({ $, $$, clamp, lerp, suave, prog, aLaVista, irA, est, html, oir: oirEscena, luego, vivo: () => vivo, iris: (v) => { irisLlena = v; } });
        } catch (e) {
          corteEscenas.abort();
          console.warn('[atlas] sin WebGL: versión quieta', e);
          arrancarQuieta();
          return;
        }
        arrancar3d(escenas);
      },
      (e) => { if (!vivo) return; console.warn('[atlas] no llegó el 3D: versión quieta', e); arrancarQuieta(); }
    );
  } else arrancarQuieta();

  function detener() {
    vivo = false;
    corte.abort();
    cancelAnimationFrame(cuadroId);
    relojes.forEach((id) => clearTimeout(id)); relojes.clear();
    observadores.forEach((o) => o.disconnect());
    for (let i = deshacer.length - 1; i >= 0; i--) { try { deshacer[i](); } catch (e) { console.warn('[atlas]', e); } }
  }
  return detener;
}
