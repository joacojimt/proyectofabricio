// ===== Guardado de solicitudes en el navegador (localStorage) =====
const CLAVE = 'techcore_solicitudes';

const formulario = document.getElementById('formulario-solicitud');
const mensaje = document.getElementById('mensaje-formulario');
const lista = document.getElementById('lista-solicitudes');
const botonVaciar = document.getElementById('boton-vaciar');

// Lee las solicitudes guardadas (si no hay, devuelve una lista vacía)
function leerSolicitudes() {
  try {
    return JSON.parse(localStorage.getItem(CLAVE)) || [];
  } catch {
    return [];
  }
}

// Guarda la lista completa en el navegador
function guardarSolicitudes(solicitudes) {
  localStorage.setItem(CLAVE, JSON.stringify(solicitudes));
}

// Dibuja la lista en pantalla
function mostrarSolicitudes() {
  const solicitudes = leerSolicitudes();
  lista.innerHTML = '';

  if (solicitudes.length === 0) {
    const vacio = document.createElement('li');
    vacio.className = 'historial__vacio';
    vacio.textContent = 'Aún no hay solicitudes guardadas.';
    lista.appendChild(vacio);
    return;
  }

  solicitudes.forEach((s) => {
    const item = document.createElement('li');
    item.className = 'historial__item';
    item.textContent = `${s.fecha} · ${s.nombre} · ${s.servicio} · ${s.detalle}`;
    lista.appendChild(item);
  });
}

// Al enviar el formulario
formulario.addEventListener('submit', (evento) => {
  evento.preventDefault(); // evita que la página recargue

  const datos = new FormData(formulario);
  const solicitud = {
    id: Date.now(),
    nombre: datos.get('nombre').trim(),
    servicio: datos.get('servicio'),
    detalle: datos.get('detalle').trim(),
    fecha: new Date().toLocaleString('es-BO'),
  };

  const solicitudes = leerSolicitudes();
  solicitudes.push(solicitud);
  guardarSolicitudes(solicitudes);

  formulario.reset();
  mensaje.textContent = '✓ Solicitud guardada correctamente.';
  mostrarSolicitudes();
});

// Botón para borrar todo
botonVaciar.addEventListener('click', () => {
  localStorage.removeItem(CLAVE);
  mensaje.textContent = '';
  mostrarSolicitudes();
});

// Al abrir la página, muestra lo que ya estaba guardado
mostrarSolicitudes();
