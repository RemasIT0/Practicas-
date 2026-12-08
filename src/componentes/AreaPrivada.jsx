import { useEffect, useRef, useState } from 'react';
import { api, CONFIG } from '../api/turnos';

/* Ventana para ingresar la contraseña del área privada. Si es correcta lleva
   al panel de administración (CONFIG.urlPanelAdmin).
   NOTA PARA EL INGENIERO: la contraseña se verifica con api.iniciarSesion(),
   que hoy es DE PRUEBA. No es seguridad real hasta conectarla con el servidor. */

// Comprueba que la página del panel exista antes de ir (abriendo archivos locales no se puede)
async function panelDisponible(url) {
  if (window.location.protocol === 'file:') return true;
  try {
    return (await fetch(url, { method: 'HEAD', cache: 'no-store' })).ok;
  } catch {
    return false;
  }
}

export default function AreaPrivada({ abierta, onCerrar }) {
  const [clave, setClave] = useState('');
  const [verClave, setVerClave] = useState(false);
  const [error, setError] = useState('');
  const [estado, setEstado] = useState(''); // '', 'verificando' o 'ingresando'
  const campo = useRef(null);

  // Al abrir: cursor en el campo y Esc para cerrar. Al cerrar: se borra todo.
  useEffect(() => {
    if (!abierta) {
      setClave(''); setVerClave(false); setError(''); setEstado('');
      return;
    }
    campo.current.focus();
    const conEsc = (e) => e.key === 'Escape' && onCerrar();
    document.addEventListener('keydown', conEsc);
    return () => document.removeEventListener('keydown', conEsc);
  }, [abierta, onCerrar]);

  if (!abierta) return null;

  const mostrarError = (mensaje) => {
    setError(mensaje);
    campo.current.select();
  };

  async function ingresar(e) {
    e.preventDefault();
    if (!clave) return mostrarError('Ingresá la contraseña.');

    setEstado('verificando');
    try {
      const respuesta = await api.iniciarSesion(clave);
      if (!respuesta.ok) return mostrarError('Contraseña incorrecta.');
      if (!(await panelDisponible(CONFIG.urlPanelAdmin))) {
        return setError('El panel de administración todavía no está disponible en esta dirección.');
      }
      setEstado('ingresando');
      window.location.href = CONFIG.urlPanelAdmin;
    } catch {
      setError('No pudimos verificar la contraseña. Intentá nuevamente.');
    } finally {
      setEstado((e) => (e === 'ingresando' ? e : ''));
    }
  }

  return (
    <div className="fixed inset-0 z-[1055] flex items-center justify-center bg-black/50 p-4" onClick={onCerrar}>
      <form noValidate onSubmit={ingresar} onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-labelledby="ap-titulo"
        className="relative w-full max-w-[420px] rounded-[20px] bg-white px-[30px] pt-[34px] pb-[26px] text-center shadow-[0_20px_50px_rgba(0,58,135,0.25)] animate-aparecer">
        <button type="button" onClick={onCerrar} aria-label="Cerrar" className="absolute top-3 right-4 text-2xl text-gray-500 hover:text-black">
          <i className="bi bi-x-lg" />
        </button>
        <div className="mx-auto mb-3.5 flex size-16 items-center justify-center rounded-full bg-gradient-to-br from-azul to-acento text-[28px] text-white shadow-[0_8px_20px_rgba(0,58,135,0.25)]">
          <i className="bi bi-shield-lock-fill" />
        </div>
        <h2 id="ap-titulo" className="text-[22px] font-bold text-azul mb-1.5">Área privada</h2>
        <p className="text-sm text-gris mb-[22px]">Acceso exclusivo para médicos y administración del Centro Médico Palacio</p>

        <label htmlFor="ap-clave" className="block text-left text-sm font-semibold text-tinta mb-1.5">Contraseña</label>
        <div className="relative">
          <input ref={campo} id="ap-clave" type={verClave ? 'text' : 'password'} value={clave} autoComplete="current-password"
            placeholder="Ingresá tu contraseña" onChange={(e) => { setClave(e.target.value); setError(''); }}
            className={`w-full rounded-xl border-2 py-[13px] pr-12 pl-4 text-base outline-none transition focus:border-acento focus:shadow-[0_0_0_4px_rgba(42,124,199,0.15)] ${error ? 'border-[#dc3545] animate-sacudir' : 'border-[#e0e6ed]'}`} />
          <button type="button" onClick={() => setVerClave(!verClave)} aria-label={verClave ? 'Ocultar contraseña' : 'Mostrar contraseña'}
            className="absolute right-2 top-1/2 -translate-y-1/2 px-2 py-1.5 text-lg text-gris hover:text-azul">
            <i className={`bi ${verClave ? 'bi-eye-slash' : 'bi-eye'}`} />
          </button>
        </div>
        <p className="min-h-[18px] mt-1.5 mb-2.5 text-left text-[13px] text-[#dc3545]" aria-live="polite">{error}</p>

        <button type="submit" disabled={!!estado}
          className="w-full rounded-xl bg-gradient-to-br from-azul to-acento py-[13px] font-semibold text-white transition hover:-translate-y-0.5 hover:shadow-[0_8px_22px_rgba(0,58,135,0.3)] disabled:cursor-wait disabled:opacity-75 disabled:translate-y-0 disabled:shadow-none">
          {estado === 'verificando' && <><i className="bi bi-hourglass-split" /> Verificando...</>}
          {estado === 'ingresando' && <><i className="bi bi-check2-circle" /> Ingresando...</>}
          {!estado && <><i className="bi bi-box-arrow-in-right" /> Ingresar</>}
        </button>
        <p className="mt-4 mb-0 text-[13px] text-gris"><i className="bi bi-info-circle" /> Si sos paciente, sacá tu turno desde el botón <strong>Turnos</strong>.</p>
      </form>
    </div>
  );
}
