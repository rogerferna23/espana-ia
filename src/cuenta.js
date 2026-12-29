// cuenta.js — Datos de «Mi cuenta»: llamadas al servidor (energia-portal.js en DelegaWork) y la cuenta de ejemplo.
// La sesión es un texto firmado por el servidor. Se guarda en este navegador hasta que el cliente sale o caduca.
import { EMPRESA, TOKEN, webTarifasApi } from './api.js'

export const EJEMPLO = import.meta.env.VITE_DEMO === '1' || new URLSearchParams(window.location.search).has('ejemplo')
const CLAVE = 'hispania-cuenta'
let enMemoria = '' // si el navegador no deja guardar, la sesión dura lo que la página
export const sesion = {
  leer: () => { try { return localStorage.getItem(CLAVE) || enMemoria } catch { return enMemoria } },
  poner: (s) => { enMemoria = s || ''; try { s ? localStorage.setItem(CLAVE, s) : localStorage.removeItem(CLAVE) } catch { /* sin almacenamiento */ } },
}

async function pedir(accion, cuerpo) {
  let r
  const s = sesion.leer()
  try {
    r = await fetch(`/api/energia-portal/${EMPRESA}/${TOKEN}/${accion}`, {
      method: cuerpo ? 'POST' : 'GET', cache: 'no-store',
      headers: { ...(cuerpo ? { 'Content-Type': 'application/json' } : {}), ...(s ? { Authorization: `Bearer ${s}` } : {}) },
      body: cuerpo ? JSON.stringify(cuerpo) : undefined,
    })
  } catch { throw new Error('No hay conexión. Inténtalo de nuevo en un momento.') }
  const d = await r.json().catch(() => ({}))
  if (!r.ok) throw Object.assign(new Error(d.error || `Algo ha fallado (${r.status}). Inténtalo de nuevo.`), { status: r.status })
  return d
}

const guarda = async (p) => { sesion.poner((await p).sesion) }
const real = {
  acceso: (email, alta) => pedir('acceso', { email, alta }),
  entrar: (email, codigo, mas = {}) => guarda(pedir('entrar', { email, codigo, ...mas })),
  login: (email, clave) => guarda(pedir('login', { email, clave })),
  clave: (clave) => guarda(pedir('clave', { clave })),
  // El estudio trae cada tarifa resumida: el precio, la permanencia y si es de prueba salen de la lista.
  estudio: async (imagen) => {
    const [r, { tarifas }] = await Promise.all([webTarifasApi.estudio(EMPRESA, TOKEN, { imagen }), webTarifasApi.cargar(EMPRESA, TOKEN)])
    const opciones = r.estudio?.opciones?.map((o) => ({ ...o, tarifa: { ...o.tarifa, ...tarifas.find((t) => t.id === o.tarifa.id) } }))
    return opciones ? { ...r, estudio: { ...r.estudio, opciones } } : r
  },
  enviar: async (cuerpo) => { const r = await webTarifasApi.contacto(EMPRESA, TOKEN, cuerpo, sesion.leer()); if (r?.acceso) sesion.poner(r.acceso) },
  datos: () => pedir('datos'),
  buscar: (id) => pedir('buscar', { id }),
  cambio: (id, tarifa) => pedir('cambio', { id, tarifa, acepta: true }),
  avisos: (activos) => pedir('avisos', { activos }),
  documento: (id) => pedir(`documento?id=${encodeURIComponent(id)}`),
}

/* ── Cuenta de ejemplo (/mi-cuenta?ejemplo): datos inventados, no llama al servidor ── */
const mes = (n) => { const d = new Date(); d.setMonth(d.getMonth() + n); return d.toISOString().slice(0, 10) }
const tarifa = (compania, nombre, precioEnergia, mas = {}) => ({ id: nombre, compania, nombre, suministro: 'luz', modalidad: 'fija', precioEnergia, energiaP: null, precioPotenciaP1: 0.0849, precioPotenciaP2: 0.0548, potenciaP: null, permanenciaMeses: 12, ...mas })
const comun = { titular: 'Ana García López', documento: '12•••••78Z', direccion: 'Calle de Ejemplo 1, 3.º B, 33201 Gijón', cups: 'ES0000000000000000XX', potenciaKw: 4.6, referencia: '', finPermanencia: '', finDescuento: '', tieneDocumento: false, buscar: null, oferta: null, ahorro: null }
let demo = {
  nombre: 'Ana', email: 'ana@ejemplo.es', verificado: true, conClave: true, avisarMejora: false, datos: { nombre: 'Ana García López', telefono: '', dni: '', direccion: '' },
  acepto: 'Quiero cambiarme de tarifa. Acepto que usen mis datos y mi factura para preparar el contrato (se pasan a la gestora de la comercializadora) y que me contacten por correo, WhatsApp o teléfono solo para completar el cambio.',
  contratos: [
    { ...comun, id: 'a', etapa: 'alta', paso: 4, suministro: 'luz', pedido: mes(-14), fechas: { enviado: mes(-14), firmado: mes(-13), activo: mes(-13) }, compania: 'Compañía A', tarifa: tarifa('Compañía A', 'Plan Hogar', 0.1649), totalAnual: 912, referencia: 'CT-004821', permanenciaMeses: 12, finPermanencia: mes(-1), buscar: { puede: true, desde: mes(-1), motivo: 'permanencia' } },
    { ...comun, id: 'b', etapa: 'gestora', paso: 2, suministro: 'gas', pedido: mes(0), fechas: { enviado: mes(0), firmado: '', activo: '' }, compania: 'Compañía B', tarifa: tarifa('Compañía B', 'Gas RL.1', 0.0712, { suministro: 'gas', fijoDia: 0.2153, precioPotenciaP1: null, precioPotenciaP2: null }), totalAnual: 486, permanenciaMeses: 12, potenciaKw: null },
  ],
  referidos: {
    codigo: 'HANA7K3', activo: true, premio: 20, traidos: 4, conseguidos: 3, espera: 20, pagar: 20, pagado: 20,
    lista: [
      { nombre: 'Luis P.', estado: 'tramite', fecha: '', importe: 20 }, { nombre: 'Marta S.', estado: 'espera', fecha: mes(1), importe: 20 },
      { nombre: 'Javier R.', estado: 'pagar', fecha: mes(0), importe: 20 }, { nombre: 'Elena T.', estado: 'pagado', fecha: mes(-2), importe: 20 },
    ],
  },
}
const espera = (v) => new Promise((ok) => setTimeout(() => ok(v), 700))
const ejemplo = {
  acceso: () => espera({ ok: true }), entrar: () => espera(), login: () => espera(), clave: () => espera(),
  estudio: () => espera({ factura: { suministro: 'luz' }, estudio: { ok: true, actual: { total: 1080 }, opciones: [{ tarifa: tarifa('Compañía C', 'Fija 24 h', 0.139), total: 905, ahorro: 175 }] } }),
  enviar: () => Promise.reject(new Error('Es una cuenta de ejemplo: no se envía nada.')), datos: () => espera(demo),
  buscar: () => espera({ ok: true, actual: 912, opciones: [{ tarifa: tarifa('Compañía C', 'Fija 24 h', 0.139), total: 803, ahorro: 109 }, { tarifa: tarifa('Compañía D', 'Noche', 0.148, { permanenciaMeses: 0 }), total: 846, ahorro: 66 }] }),
  cambio: () => { demo = { ...demo, contratos: [{ ...demo.contratos[0], id: 'c', etapa: 'quiere', paso: 1, pedido: mes(0), fechas: {}, compania: 'Compañía C', tarifa: tarifa('Compañía C', 'Fija 24 h', 0.139), totalAnual: 803, referencia: '', finPermanencia: '', buscar: null }, { ...demo.contratos[0], buscar: { puede: false, desde: mes(-1), motivo: 'encurso' } }, demo.contratos[1]] }; return espera(demo) },
  avisos: (activos) => { demo = { ...demo, avisarMejora: activos }; return espera(demo) },
  documento: () => Promise.reject(new Error('Es una cuenta de ejemplo.')),
}
export const cuentaApi = EJEMPLO ? ejemplo : real
