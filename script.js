/* ==========================================================
   Maffia18 · configuración (edita aquí)
   ========================================================== */

// Número del local (código de país 51 + celular, sin espacios ni +)
const WHATSAPP_LOCAL = '51993677504';

// REEMPLAZAR: nombres, fotos y WhatsApp reales de cada barbero.
// Si un barbero tiene su propio número, ponlo en `whatsapp` y la cita le llega directo a él.
const BARBEROS = [
  { id: 'max', nombre: 'Max Zelaya Ayala', rol: 'Master Barber', foto: 'img/opt/barbero.jpg', whatsapp: WHATSAPP_LOCAL },
  { id: 'barbero-2', nombre: 'Barbero 2', rol: 'Barber', foto: '', whatsapp: WHATSAPP_LOCAL },
  { id: 'barbero-3', nombre: 'Barbero 3', rol: 'Barber', foto: '', whatsapp: WHATSAPP_LOCAL },
];

const SERVICIOS = [
  { id: 'clasico', nombre: 'Corte clásico', precio: 10 },
  { id: 'degradado', nombre: 'Corte degradado', precio: 15 },
  { id: 'recorte-barba', nombre: 'Recorte de barba o bigote', precio: 20 },
  { id: 'afeitado', nombre: 'Afeitado de barba', precio: 30 },
  { id: 'limpieza', nombre: 'Limpieza facial', precio: 30 },
  { id: 'depilacion', nombre: 'Depilación', precio: 30 },
  { id: 'coloracion', nombre: 'Coloración de barba', precio: 35 },
];

// Horario: 0 = domingo … 6 = sábado. [apertura, cierre] en horas (24h)
const HORARIO = { 0: [9, 20], 1: [9, 20], 2: [9, 20], 3: [9, 20], 4: [9, 20], 5: [9, 20], 6: [9, 20] };
const INTERVALO_MIN = 30;     // cada cuánto hay turno
const ANTICIPACION_MIN = 30;  // no se puede reservar con menos de esto
const DIAS_A_MOSTRAR = 14;
const DIRECCION = 'Av 10 de Junio, Local Stand D';

/* ==========================================================
   Utilidades
   ========================================================== */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
document.documentElement.classList.add('js');
const reducido = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Hora actual en Lima, sin importar la zona del teléfono
function ahoraLima() {
  const p = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Lima', year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', hour12: false,
  }).formatToParts(new Date()).reduce((o, x) => (o[x.type] = x.value, o), {});
  return new Date(+p.year, +p.month - 1, +p.day, +p.hour % 24, +p.minute);
}
const DIAS_SEM = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'];
const DIAS_LARGO = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
const MESES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'set', 'oct', 'nov', 'dic'];
const MESES_LARGO = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'setiembre', 'octubre', 'noviembre', 'diciembre'];
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const desdeIso = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const hora12 = min => {
  const h = Math.floor(min / 60), m = min % 60;
  const suf = h >= 12 ? 'pm' : 'am';
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')} ${suf}`;
};
const fechaLarga = d => `${DIAS_LARGO[d.getDay()]} ${d.getDate()} de ${MESES_LARGO[d.getMonth()]}`;
const esc = s => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ==========================================================
   Precarga: el logo se llena de oro según lo que ya cargó
   ========================================================== */
(function precarga() {
  const el = $('#precarga'), raiz = document.documentElement;
  if (!el) { raiz.classList.remove('cargando'); return; }
  const barra = $('#precarga-barra'), pct = $('#precarga-pct');
  const t0 = performance.now();
  const MIN = reducido ? 300 : 1100;   // que el logo alcance a verse
  const MAX = 7000;                     // nunca bloquear más que esto

  // Lo que hay que esperar: imágenes que no son lazy + fuentes
  const imgs = $$('img').filter(i => i.loading !== 'lazy' && !el.contains(i));
  const total = imgs.length + 1;
  let hechos = 0, listo = false, mostrado = 0, cerrado = false;
  const uno = () => { hechos++; };
  imgs.forEach(i => {
    if (i.complete) uno();
    else { i.addEventListener('load', uno, { once: true }); i.addEventListener('error', uno, { once: true }); }
  });
  (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(uno, uno);

  const terminar = () => { listo = true; };
  if (document.readyState === 'complete') terminar(); else addEventListener('load', terminar, { once: true });
  setTimeout(terminar, MAX);

  const pintar = v => {
    el.style.setProperty('--p', v.toFixed(2) + '%');
    barra.style.setProperty('--k', (v / 100).toFixed(4));
    const n = Math.round(v);
    pct.textContent = n;
    el.setAttribute('aria-valuenow', n);
  };

  const cerrar = () => {
    if (cerrado) return;
    cerrado = true;
    pintar(100);
    el.classList.add('lleno');
    setTimeout(() => {
      el.classList.add('fuera');
      raiz.classList.remove('cargando');
      // Si se entró con un #ancla, ir ahí ahora que se puede hacer scroll
      if (location.hash.length > 1) {
        const destino = document.getElementById(decodeURIComponent(location.hash.slice(1)));
        if (destino) destino.scrollIntoView();
      }
      setTimeout(() => el.remove(), 700);
    }, reducido ? 120 : 480);
  };

  const paso = now => {
    const real = listo ? 100 : (hechos / total) * 92;
    const tope = Math.min(100, ((now - t0) / MIN) * 100);   // no terminar antes de MIN
    const meta = Math.min(real, tope);
    mostrado += (meta - mostrado) * 0.14;
    if (meta - mostrado < 0.4) mostrado = meta;
    pintar(mostrado);
    if (listo && mostrado >= 99.5) cerrar();
    else requestAnimationFrame(paso);
  };
  requestAnimationFrame(paso);
})();

/* ==========================================================
   Franja de avisos, cabecera, menú, año
   ========================================================== */
// Slider de avisos: cambia solo cada SLIDER_MS y también con las flechas
const SLIDER_MS = 3000;
(function franja() {
  const items = $$('.franja__avisos span');
  if (items.length < 2) return;
  let i = 0, timer;
  const ir = dir => {
    const actual = items[i];
    i = (i + dir + items.length) % items.length;
    const sig = items[i];
    items.forEach(el => el.classList.remove('entra-der', 'entra-izq', 'sale-der', 'sale-izq'));
    actual.classList.remove('activo');
    actual.classList.add(dir > 0 ? 'sale-izq' : 'sale-der');
    sig.classList.add('activo', dir > 0 ? 'entra-der' : 'entra-izq');
  };
  const iniciar = () => { clearInterval(timer); timer = setInterval(() => ir(1), SLIDER_MS); };
  $('#franja-next').addEventListener('click', () => { ir(1); iniciar(); });
  $('#franja-prev').addEventListener('click', () => { ir(-1); iniciar(); });
  const franjaEl = $('.franja');
  franjaEl.addEventListener('mouseenter', () => clearInterval(timer));
  franjaEl.addEventListener('mouseleave', iniciar);
  iniciar();
})();

const cabecera = $('#cabecera');
const alScroll = () => cabecera.classList.toggle('solida', window.scrollY > 40);
addEventListener('scroll', alScroll, { passive: true });
alScroll();

const menu = $('#menu'), nav = $('#nav');
menu.addEventListener('click', () => {
  const abierto = menu.getAttribute('aria-expanded') === 'true';
  menu.setAttribute('aria-expanded', String(!abierto));
  menu.setAttribute('aria-label', abierto ? 'Abrir menú' : 'Cerrar menú');
  nav.classList.toggle('abierto', !abierto);
  document.body.style.overflow = abierto ? '' : 'hidden';
});
const menuAbierto = () => menu.getAttribute('aria-expanded') === 'true';
$$('a', nav).forEach(a => a.addEventListener('click', () => { if (menuAbierto()) menu.click(); }));
addEventListener('keydown', e => { if (e.key === 'Escape' && menuAbierto()) { menu.click(); menu.focus(); } });
// Si se gira el celular o se agranda la ventana con el menú abierto, cerrarlo
matchMedia('(min-width: 861px)').addEventListener('change', e => { if (e.matches && menuAbierto()) menu.click(); });

$('#anio').textContent = ahoraLima().getFullYear();

/* Estado abierto/cerrado */
(function estado() {
  const el = $('#estado'), txt = $('.estado__texto', el);
  const n = ahoraLima(), [ap, ci] = HORARIO[n.getDay()] || [];
  const min = n.getHours() * 60 + n.getMinutes();
  if (ap != null && min >= ap * 60 && min < ci * 60) {
    el.classList.add('abierto');
    txt.innerHTML = `<strong>Abierto ahora</strong> · cierra a las ${hora12(ci * 60)}`;
  } else {
    const abre = min < (ap ?? 9) * 60 ? 'hoy' : 'mañana';
    txt.textContent = `Cerrado · abre ${abre} a las ${hora12((ap ?? 9) * 60)}`;
  }
})();

/* ==========================================================
   Equipo
   ========================================================== */
$('#equipo-grid').innerHTML = BARBEROS.map(b => `
  <article class="barbero revela">
    ${b.foto
      ? `<img class="barbero__foto" src="${b.foto}" alt="${esc(b.nombre)}" loading="lazy">`
      : `<div class="barbero__vacio"><span class="tubo barbero__luz" aria-hidden="true"></span><img src="img/opt/logo-400.png" alt="Logo de Maffia18 (foto del barbero próximamente)"></div>`}
    <div class="barbero__info">
      <div>
        <h3 class="barbero__nombre">${esc(b.nombre)}</h3>
        <p class="barbero__rol">${esc(b.rol)}</p>
      </div>
      <a href="#reservar" class="btn btn--oro" data-con="${b.id}">Reservar</a>
    </div>
  </article>`).join('');

/* ==========================================================
   Reserva
   ========================================================== */
const form = $('#reserva');
const estadoReserva = { servicios: new Set(), barbero: 'cualquiera', dia: null, hora: null };

// 1. Servicios
$('#op-servicios').innerHTML = SERVICIOS.map(s => `
  <label class="opcion">
    <input type="checkbox" name="servicio" value="${s.id}">
    <span class="opcion__caja"><span class="opcion__nombre">${s.nombre}</span><span class="opcion__extra">S/${s.precio}</span></span>
  </label>`).join('');

// 2. Barberos
$('#op-barberos').innerHTML = `
  <label class="opcion opcion--barbero">
    <input type="radio" name="barbero" value="cualquiera" checked>
    <span class="opcion__caja"><span class="opcion__icono"><i class="fas fa-users"></i></span><span class="opcion__nombre">Cualquiera disponible</span></span>
  </label>` + BARBEROS.map(b => `
  <label class="opcion opcion--barbero">
    <input type="radio" name="barbero" value="${b.id}">
    <span class="opcion__caja">
      ${b.foto ? `<img class="opcion__foto" src="${b.foto}" alt="" loading="lazy">` : `<span class="opcion__icono opcion__icono--logo"><img src="img/opt/logo-400.png" alt=""></span>`}
      <span class="opcion__nombre">${esc(b.nombre)}</span>
    </span>
  </label>`).join('');

// 3. Días
function pintarDias() {
  const hoy = ahoraLima();
  let html = '';
  for (let i = 0; i < DIAS_A_MOSTRAR; i++) {
    const d = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate() + i);
    if (!HORARIO[d.getDay()]) continue;
    if (i === 0 && horasDisponibles(d).length === 0) continue; // hoy ya cerró
    const etiqueta = i === 0 ? 'Hoy' : i === 1 ? 'Mañana' : DIAS_SEM[d.getDay()];
    html += `
      <label class="opcion dia">
        <input type="radio" name="dia" value="${iso(d)}">
        <span class="opcion__caja"><span class="dia__sem">${etiqueta}</span><span class="dia__num">${d.getDate()}</span><span class="dia__mes">${MESES[d.getMonth()]}</span></span>
      </label>`;
  }
  $('#op-dias').innerHTML = html;
}

function horasDisponibles(fecha) {
  const [ap, ci] = HORARIO[fecha.getDay()] || [];
  if (ap == null) return [];
  const n = ahoraLima();
  const esHoy = iso(fecha) === iso(n);
  const limite = n.getHours() * 60 + n.getMinutes() + ANTICIPACION_MIN;
  const lista = [];
  for (let m = ap * 60; m <= ci * 60 - INTERVALO_MIN; m += INTERVALO_MIN) {
    lista.push({ min: m, libre: !esHoy || m >= limite });
  }
  return esHoy ? lista.filter(h => h.libre).length ? lista : [] : lista;
}

// 4. Horas
function pintarHoras() {
  const cont = $('#op-horas');
  if (!estadoReserva.dia) {
    cont.innerHTML = `<p class="horas__vacio">Primero elige un día.</p>`;
    return;
  }
  const horas = horasDisponibles(desdeIso(estadoReserva.dia));
  const grupos = [
    ['Mañana', h => h.min < 12 * 60],
    ['Tarde', h => h.min >= 12 * 60 && h.min < 17 * 60],
    ['Noche', h => h.min >= 17 * 60],
  ];
  cont.innerHTML = grupos.map(([nombre, f]) => {
    const hs = horas.filter(f);
    if (!hs.length || !hs.some(h => h.libre)) return '';
    return `<div class="horas__grupo"><p class="horas__etiqueta">${nombre}</p><div class="horas__lista">${hs.map((h, i) => `
      <label class="opcion hora" style="--i:${Math.min(i, 10)}">
        <input type="radio" name="hora" value="${h.min}" ${h.libre ? '' : 'disabled'} ${String(h.min) === String(estadoReserva.hora) ? 'checked' : ''}>
        <span class="opcion__caja">${hora12(h.min)}</span>
      </label>`).join('')}</div></div>`;
  }).join('') || `<p class="horas__vacio">No quedan turnos este día. Elige otro.</p>`;
}

// Ticket
function total() { return [...estadoReserva.servicios].reduce((t, id) => t + SERVICIOS.find(s => s.id === id).precio, 0); }
function nombresServicios() { return [...estadoReserva.servicios].map(id => SERVICIOS.find(s => s.id === id).nombre); }
function barberoElegido() { return BARBEROS.find(b => b.id === estadoReserva.barbero); }

let totalMostrado = 0;
function contarTotal(destino) {
  const desde = totalMostrado, t0 = performance.now(), dur = 380;
  totalMostrado = destino;
  if (desde === destino || reducido) { $('#t-total').textContent = $('#b-total').textContent = `S/${destino}`; return; }
  const paso = now => {
    const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3);
    const v = Math.round(desde + (destino - desde) * e);
    $('#t-total').textContent = $('#b-total').textContent = `S/${v}`;
    if (k < 1) requestAnimationFrame(paso);
  };
  requestAnimationFrame(paso);
}
function destella(el) { el.classList.remove('cambia'); void el.offsetWidth; el.classList.add('cambia'); }

function pintarTicket() {
  const set = (id, valor, vacio) => {
    const el = $(id), nuevo = valor || vacio;
    if (el.textContent !== nuevo) { el.textContent = nuevo; if (valor) destella(el); }
    el.classList.toggle('vacio', !valor);
  };
  const servs = nombresServicios();
  set('#t-servicio', servs.join(' + '), 'Sin elegir');
  set('#t-barbero', barberoElegido()?.nombre || 'Cualquiera disponible', '');
  $('#t-barbero').classList.remove('vacio');
  set('#t-dia', estadoReserva.dia ? fechaLarga(desdeIso(estadoReserva.dia)) : '', 'Sin elegir');
  set('#t-hora', estadoReserva.hora != null ? hora12(+estadoReserva.hora) : '', 'Sin elegir');
  contarTotal(total());
  const resumen = [servs.length ? `${servs.length} servicio${servs.length > 1 ? 's' : ''}` : 'Elige un servicio',
    estadoReserva.dia && desdeIso(estadoReserva.dia).getDate() + ' ' + MESES[desdeIso(estadoReserva.dia).getMonth()],
    estadoReserva.hora != null && hora12(+estadoReserva.hora)].filter(Boolean).join(' · ');
  $('#b-resumen').textContent = resumen;

  const marcar = (id, hecho) => {
    const el = $(id), antes = el.classList.contains('hecho');
    el.classList.toggle('hecho', hecho);
    if (hecho && !antes) destella($('.paso__n', el));
  };
  marcar('#paso-servicio', servs.length > 0);
  marcar('#paso-barbero', true);
  marcar('#paso-dia', !!estadoReserva.dia);
  marcar('#paso-hora', estadoReserva.hora != null);
  marcar('#paso-datos', nombreValido() && celularValido());

  // sincronizar el letrero de precios
  $$('.fila[data-servicio]').forEach(f => f.setAttribute('aria-pressed', String(estadoReserva.servicios.has(f.dataset.servicio))));
}

const nombreValido = () => $('#nombre').value.trim().length >= 2;
const celular = () => $('#celular').value.replace(/\D/g, '');
const celularValido = () => /^9\d{8}$/.test(celular());

form.addEventListener('change', e => {
  const t = e.target;
  if (t.name === 'servicio') {
    t.checked ? estadoReserva.servicios.add(t.value) : estadoReserva.servicios.delete(t.value);
    $('#err-servicio').hidden = true;
  }
  if (t.name === 'barbero') estadoReserva.barbero = t.value;
  if (t.name === 'dia') {
    estadoReserva.dia = t.value;
    // conservar la hora si sigue libre ese día
    const sigue = horasDisponibles(desdeIso(t.value)).find(h => String(h.min) === String(estadoReserva.hora) && h.libre);
    if (!sigue) estadoReserva.hora = null;
    $('#err-dia').hidden = true;
    pintarHoras();
  }
  if (t.name === 'hora') { estadoReserva.hora = t.value; $('#err-hora').hidden = true; }
  pintarTicket();
});

// Formato del celular mientras escribe: 987 654 321
$('#celular').addEventListener('input', e => {
  const d = celular().slice(0, 9);
  e.target.value = d.replace(/(\d{3})(\d{0,3})(\d{0,3})/, (_, a, b, c) => [a, b, c].filter(Boolean).join(' '));
  if (celularValido()) { $('#err-celular').hidden = true; e.target.removeAttribute('aria-invalid'); }
  pintarTicket();
});
$('#nombre').addEventListener('input', e => {
  if (nombreValido()) { $('#err-nombre').hidden = true; e.target.removeAttribute('aria-invalid'); }
  pintarTicket();
});

// Letrero de precios → agrega/quita servicio
const aviso = $('#aviso');
let avisoT;
function avisar(texto) {
  $('#aviso-texto').textContent = texto;
  aviso.hidden = false;
  requestAnimationFrame(() => aviso.classList.add('visible'));
  clearTimeout(avisoT);
  avisoT = setTimeout(() => { aviso.classList.remove('visible'); setTimeout(() => (aviso.hidden = true), 300); }, 2800);
}
$$('.fila[data-servicio]').forEach(f => f.addEventListener('click', () => {
  const cb = $(`input[name="servicio"][value="${f.dataset.servicio}"]`);
  cb.checked = !cb.checked;
  cb.dispatchEvent(new Event('change', { bubbles: true }));
  destella(f);
  const nombre = SERVICIOS.find(s => s.id === f.dataset.servicio).nombre;
  avisar(cb.checked ? `${nombre} agregado a tu turno · Total S/${total()}` : `${nombre} quitado de tu turno`);
}));

// Botón "Reservar" de cada barbero → lo preselecciona
document.addEventListener('click', e => {
  const b = e.target.closest('[data-con]');
  if (!b) return;
  const r = $(`input[name="barbero"][value="${b.dataset.con}"]`);
  if (r) { r.checked = true; r.dispatchEvent(new Event('change', { bubbles: true })); }
});

/* Envío */
function mensajeWhatsApp(c) {
  const lineas = [
    `Hola Maffia18, quiero reservar un turno:`,
    ``,
    `*Servicio:* ${c.servicios.join(' + ')}`,
    `*Barbero:* ${c.barbero}`,
    `*Día:* ${c.diaTexto}`,
    `*Hora:* ${c.horaTexto}`,
    `*Total aprox.:* S/${c.total}`,
    ``,
    `*Nombre:* ${c.nombre}`,
    `*Celular:* ${c.celular}`,
  ];
  if (c.nota) lineas.push(`*Nota:* ${c.nota}`);
  lineas.push('', '¿Me confirman, por favor?');
  return lineas.join('\n');
}

function enlaceCalendario(c) {
  const d = desdeIso(c.dia);
  const ini = new Date(d.getFullYear(), d.getMonth(), d.getDate(), 0, +c.hora);
  const fin = new Date(ini.getTime() + 45 * 60000);
  const f = x => `${iso(x).replace(/-/g, '')}T${String(x.getHours()).padStart(2, '0')}${String(x.getMinutes()).padStart(2, '0')}00`;
  const p = new URLSearchParams({
    action: 'TEMPLATE',
    text: `Maffia18 · ${c.servicios.join(' + ')}`,
    dates: `${f(ini)}/${f(fin)}`,
    ctz: 'America/Lima',
    details: `Barbero: ${c.barbero}\nTotal aprox.: S/${c.total}`,
    location: DIRECCION,
  });
  return `https://calendar.google.com/calendar/render?${p}`;
}

form.addEventListener('submit', e => {
  e.preventDefault();
  const fallas = [];
  const marca = (cond, errId, campo) => {
    $(errId).hidden = cond;
    if (campo) cond ? campo.removeAttribute('aria-invalid') : campo.setAttribute('aria-invalid', 'true');
    if (!cond) fallas.push(campo || $(errId).closest('.paso'));
  };
  marca(estadoReserva.servicios.size > 0, '#err-servicio');
  marca(!!estadoReserva.dia, '#err-dia');
  marca(estadoReserva.hora != null, '#err-hora');
  marca(nombreValido(), '#err-nombre', $('#nombre'));
  marca(celularValido(), '#err-celular', $('#celular'));
  if (fallas.length) {
    fallas[0].scrollIntoView({ behavior: 'smooth', block: 'center' });
    if (fallas[0].focus && fallas[0].tagName === 'INPUT') setTimeout(() => fallas[0].focus({ preventScroll: true }), 400);
    return;
  }

  const barbero = barberoElegido();
  const cita = {
    servicios: nombresServicios(),
    barbero: barbero?.nombre || 'Cualquiera disponible',
    dia: estadoReserva.dia,
    hora: estadoReserva.hora,
    diaTexto: fechaLarga(desdeIso(estadoReserva.dia)),
    horaTexto: hora12(+estadoReserva.hora),
    total: total(),
    nombre: $('#nombre').value.trim(),
    celular: celular(),
    nota: $('#nota').value.trim(),
  };
  const numero = barbero?.whatsapp || WHATSAPP_LOCAL;
  const url = `https://wa.me/${numero}?text=${encodeURIComponent(mensajeWhatsApp(cita))}`;
  const cal = enlaceCalendario(cita);

  try { localStorage.setItem('maffia18-cita', JSON.stringify({ ...cita, numero })); } catch (_) {}
  // Recordar datos del cliente para la próxima vez
  try { localStorage.setItem('maffia18-cliente', JSON.stringify({ nombre: cita.nombre, celular: cita.celular })); } catch (_) {}

  window.open(url, '_blank', 'noopener');

  $('#conf-texto').innerHTML = `Tu turno: <strong>${esc(cita.diaTexto)}, ${cita.horaTexto}</strong> con <strong>${esc(cita.barbero)}</strong>.<br>Se abrió WhatsApp con la reserva escrita. Toca <strong>Enviar</strong> para que Maffia18 la reciba y te confirme.`;
  $('#conf-whatsapp').href = url;
  $('#conf-calendario').href = cal;
  form.hidden = true;
  actualizarBarra();
  $('#cita-guardada').hidden = true;
  const conf = $('#confirmacion');
  conf.hidden = false;
  conf.scrollIntoView({ behavior: 'smooth', block: 'center' });
  conf.focus({ preventScroll: true });
});

$('#conf-nueva').addEventListener('click', () => {
  $('#confirmacion').hidden = true;
  form.hidden = false;
  actualizarBarra();
  estadoReserva.hora = null;
  pintarDias(); pintarHoras(); pintarTicket();
  $('#reservar').scrollIntoView({ behavior: 'smooth' });
});

/* Cita guardada (si el cliente vuelve antes de su turno) */
function mostrarCitaGuardada() {
  let c;
  try { c = JSON.parse(localStorage.getItem('maffia18-cita')); } catch (_) {}
  if (!c) return;
  const d = desdeIso(c.dia);
  const cuando = new Date(d.getFullYear(), d.getMonth(), d.getDate(), 0, +c.hora);
  if (cuando < ahoraLima()) { localStorage.removeItem('maffia18-cita'); return; }
  const cambio = encodeURIComponent(`Hola Maffia18, soy ${c.nombre}. Tengo turno el ${c.diaTexto} a las ${c.horaTexto} y necesito cambiarlo o cancelarlo.`);
  const box = $('#cita-guardada');
  box.innerHTML = `
    <p>Tienes un turno el <strong>${esc(c.diaTexto)}</strong> a las <strong>${c.horaTexto}</strong> con ${esc(c.barbero)}.</p>
    <a class="btn btn--linea" href="https://wa.me/${c.numero}?text=${cambio}" target="_blank" rel="noopener">Cambiar o cancelar</a>`;
  box.hidden = false;
}

/* Datos recordados */
try {
  const cli = JSON.parse(localStorage.getItem('maffia18-cliente'));
  if (cli) { $('#nombre').value = cli.nombre || ''; $('#celular').value = cli.celular || ''; $('#celular').dispatchEvent(new Event('input')); }
} catch (_) {}

pintarDias();
pintarHoras();
pintarTicket();
mostrarCitaGuardada();

/* ==========================================================
   WhatsApp flotante: se oculta dentro de la reserva
   ========================================================== */
const wsp = $('#wsp');
new IntersectionObserver(([en]) => wsp.classList.toggle('oculto', en.isIntersecting), { threshold: 0.05 })
  .observe($('#reservar'));

/* Barra fija móvil: sólo mientras se llenan los pasos y el ticket no está a la vista */
const barraMovil = $('#barra-movil');
let pasosEnVista = false, ticketEnVista = false;
function actualizarBarra() {
  barraMovil.classList.toggle('visible', pasosEnVista && !ticketEnVista && !form.hidden);
}
new IntersectionObserver(([en]) => { pasosEnVista = en.isIntersecting; actualizarBarra(); })
  .observe($('.reserva__pasos'));
new IntersectionObserver(([en]) => { ticketEnVista = en.isIntersecting; actualizarBarra(); })
  .observe($('#ticket'));

/* Videos: sólo se reproducen cuando están en pantalla */
const ioVideo = new IntersectionObserver(entries => entries.forEach(en => {
  const v = en.target;
  if (en.isIntersecting) v.play().catch(() => {}); else v.pause();
}), { threshold: 0.2 });
$$('.trabajo video').forEach(v => { v.muted = true; ioVideo.observe(v); });

/* Los tubos de cada título se encienden al entrar en pantalla */
const ioTubo = new IntersectionObserver(entries => entries.forEach(en => {
  if (en.isIntersecting) { en.target.classList.add('encendido'); ioTubo.unobserve(en.target); }
}), { rootMargin: '0px 0px -15% 0px' });
$$('.titulo, .barbero__vacio').forEach(el => { el.classList.add('apagado'); ioTubo.observe(el); });

/* Apariciones */
(function revelar() {
  const els = $$('.revela, .trabajo__videos figure, .precios__letrero, .reservar__cab');
  els.forEach(el => el.classList.add('revela'));
  const io = new IntersectionObserver(entries => entries.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add('visto'); io.unobserve(en.target); }
  }), { rootMargin: '0px 0px -8% 0px' });
  els.forEach(el => io.observe(el));
})();
