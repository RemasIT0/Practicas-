/* =====================================================================
   CONEXIÓN CON EL BACKEND / BASE DE DATOS
   ---------------------------------------------------------------------
   Este es el ÚNICO archivo que hace falta modificar para conectar el
   sistema con la base de datos. El resto de la página solo llama a las
   funciones de `api` y espera la respuesta.

   Hoy trabajan con DATOS DE PRUEBA en memoria (no se guarda nada).
   Para conectarlas:
     1. Completar CONFIG.urlApi con la dirección del backend.
     2. Reemplazar el cuerpo de cada función por la llamada real
        (hay un ejemplo con fetch comentado en cada una).
     3. Mantener lo que devuelve cada función (está documentado).

   Todas son async. Si algo falla deben lanzar un Error: la página ya
   muestra un mensaje en ese caso.

   SEGURIDAD: la validación del DNI, la disponibilidad de horarios y la
   contraseña del área privada deben controlarse en el servidor; lo que
   se valida en el navegador puede ser salteado por cualquiera.
   ===================================================================== */
import { MEDICOS_POR_ESPECIALIDAD } from '../datos/medicos';

export const CONFIG = {
  // Dirección base del backend. Ej: "https://api.centromedicopalacio.com"
  urlApi: '',
  // WhatsApp para pacientes sin registrar (sin "+" ni espacios).
  // A CONFIRMAR: mientras esté vacío no se muestra el botón de WhatsApp.
  whatsappContacto: '',
  // Página a la que lleva el "Área privada" después de la contraseña.
  urlPanelAdmin: '../Administrador Palacios (Practicas)/practicas3/index.html',
  // Días hacia adelante en los que se buscan fechas, y máximo de fechas disponibles
  diasABuscar: 21,
  maxDiasMostrados: 8,
  // Duración de cada turno en minutos (si el médico no tiene "duracionMin")
  duracionTurnoMin: 30,
};

// ---------------------------------------------------------------------
// DATOS DE PRUEBA — NO USAR EN PRODUCCIÓN (borrar al conectar la base)
// ---------------------------------------------------------------------
const PACIENTES_DE_PRUEBA = [
  { dni: '12345678', nombre: 'Paciente', apellido: 'de Prueba Uno' },
  { dni: '87654321', nombre: 'Paciente', apellido: 'de Prueba Dos' },
  { dni: '40111222', nombre: 'Paciente', apellido: 'de Prueba Tres' },
];
const turnosDePrueba = []; // { dni, medicoId, especialidad, fecha, hora }
const CLAVE_DE_PRUEBA = 'palacio2026';
// Donde el panel de administración guarda las indicaciones de prueba
const CLAVE_INDICACIONES_PRUEBA = 'cmp_indicaciones_medicos';

export const api = {
  /** Busca un paciente por DNI. Devuelve { dni, nombre, apellido } o null si no está registrado. */
  async obtenerPaciente(dni) {
    // const res = await fetch(`${CONFIG.urlApi}/pacientes/${dni}`);
    // if (res.status === 404) return null;
    // if (!res.ok) throw new Error('Error al buscar el paciente');
    // const p = await res.json();
    // return { dni: p.dni, nombre: p.nombre, apellido: p.apellido };
    return PACIENTES_DE_PRUEBA.find((p) => p.dni === dni) || null;
  },

  /** Horarios YA RESERVADOS de un médico en una fecha ("AAAA-MM-DD"). Ej: ["16:00", "17:30"] */
  async obtenerTurnosOcupados(medicoId, fecha) {
    // const res = await fetch(`${CONFIG.urlApi}/turnos?medico=${medicoId}&fecha=${fecha}`);
    // if (!res.ok) throw new Error('Error al consultar turnos');
    // return (await res.json()).map((t) => t.hora);
    return turnosDePrueba.filter((t) => t.medicoId === medicoId && t.fecha === fecha).map((t) => t.hora);
  },

  /** Guarda un turno { dni, especialidad, medicoId, medicoNombre, fecha, hora }.
      Debe lanzar Error si no se pudo (por ejemplo, si otro paciente tomó el horario). */
  async guardarTurno(turno) {
    // const res = await fetch(`${CONFIG.urlApi}/turnos`, {
    //   method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(turno),
    // });
    // if (res.status === 409) throw new Error('Ese horario ya fue reservado. Elegí otro.');
    // if (!res.ok) throw new Error('No se pudo guardar el turno');
    turnosDePrueba.push({ dni: turno.dni, medicoId: turno.medicoId, especialidad: turno.especialidad, fecha: turno.fecha, hora: turno.hora });
  },

  /** Indicaciones del médico para sus pacientes (se escriben en "ADM Médicos" del panel). "" si no hay. */
  async obtenerIndicaciones(medicoId) {
    // const res = await fetch(`${CONFIG.urlApi}/medicos/${medicoId}/indicaciones`);
    // if (res.status === 404) return '';
    // if (!res.ok) throw new Error('Error al consultar las indicaciones');
    // return (await res.json()).texto || '';

    // Prueba: primero lo guardado desde el panel en este navegador; si no, el texto de medicos.js
    try {
      const guardadas = JSON.parse(localStorage.getItem(CLAVE_INDICACIONES_PRUEBA) || '{}');
      if (typeof guardadas[medicoId] === 'string') return guardadas[medicoId];
    } catch { /* sin acceso al almacenamiento: se usa el texto inicial */ }
    const medico = Object.values(MEDICOS_POR_ESPECIALIDAD).flat().find((m) => m.id === medicoId);
    return medico?.indicaciones || '';
  },

  /** Verifica la contraseña del área privada. Devuelve { ok, rol }.
      IMPORTANTE: hoy es DE PRUEBA y visible en este archivo; NO protege nada
      hasta conectarla con el login del servidor. */
  async iniciarSesion(clave) {
    // const res = await fetch(`${CONFIG.urlApi}/login`, {
    //   method: 'POST', headers: { 'Content-Type': 'application/json' },
    //   credentials: 'include', body: JSON.stringify({ clave }),
    // });
    // if (res.status === 401) return { ok: false };
    // if (!res.ok) throw new Error('No se pudo iniciar sesión');
    // return { ok: true, rol: (await res.json()).rol };
    return clave === CLAVE_DE_PRUEBA ? { ok: true, rol: 'administrador' } : { ok: false };
  },
};
