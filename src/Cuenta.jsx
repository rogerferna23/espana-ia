// Cuenta.jsx — /mi-cuenta: el cliente inicia sesión o se registra, sube su factura, sigue su contrato, ve el que tiene activo, busca una tarifa mejor
// cuando ya puede cambiarse y recomienda HispanIA con su código. Mismo diseño que la portada.
import React, { useEffect, useRef, useState } from 'react'
import { Fondo, Ico, Marca, Pulso } from './WebEnergia.jsx'
import { EJEMPLO, cuentaApi, sesion } from './cuenta.js'
import { esPrueba, facturaComoImagen } from './api.js'
import { EnlacesLegales } from './Legal.jsx'
import './cuenta.css'

const eur = (n, d = 0) => (n == null ? '—' : `${Number(n).toLocaleString('es-ES', { minimumFractionDigits: d, maximumFractionDigits: d, useGrouping: 'always' })} €`)
const dec = (n) => (n == null ? '—' : Number(n).toLocaleString('es-ES', { minimumFractionDigits: 4, maximumFractionDigits: 4 }))
const fecha = (s) => (s ? new Date(`${s.slice(0, 10)}T12:00:00`).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' }) : '')
const corta = (s) => (s ? new Date(`${s.slice(0, 10)}T12:00:00`).toLocaleDateString('es-ES', { day: 'numeric', month: 'short' }) : '')
const PASOS = ['Solicitud recibida', 'Preparando el contrato', 'Enviado a la compañía', 'Firmado', 'Activo']
const AHORA = [
  'Tenemos tu solicitud. Si falta algún dato, te escribimos.',
  'Estamos preparando tus datos para la compañía.',
  'La compañía te enviará el contrato para que lo revises y lo firmes. Mira también en el correo no deseado.',
  'Contrato firmado. Falta que la compañía active el suministro; no te quedarás sin él mientras tanto.',
  '',
]
/** Lo que llega después de luz y gas. También sale en la portada. */
export const PROXIMAMENTE = [['wifi', 'Fibra', 'Internet en casa'], ['movil', 'Telefonía', 'Líneas de móvil y fijo'], ['tele', 'Televisión', 'Canales y plataformas']]
export function Proximamente() {
  return (
    <div className="lu-pronto">
      <p><b>Próximamente</b> También podrás comparar y contratar:</p>
      <ul>{PROXIMAMENTE.map(([i, t, s]) => <li key={t}><span><Ico n={i} s={22} /></span><div><b>{t}</b><small>{s}</small></div></li>)}</ul>
    </div>
  )
}

export default function Cuenta() {
  const [d, setD] = useState(null)
  const [estado, setEstado] = useState(EJEMPLO || sesion.leer() ? 'cargando' : 'entrar')
  const [error, setError] = useState('')
  const cargar = () => {
    setEstado('cargando'); setError('')
    cuentaApi.datos().then((x) => { setD(x); setEstado('dentro') }).catch((e) => {
      if (e.status === 401) { sesion.poner(''); setEstado('entrar') } else { setError(e.message); setEstado('error') }
    })
  }
  useEffect(() => { document.title = 'Mi panel · HispanIA'; if (estado === 'cargando') cargar() }, []) // eslint-disable-line react-hooks/exhaustive-deps
  const salir = () => { sesion.poner(''); setD(null); setEstado('entrar') }

  return (
    <div className="lu mc">
      <Fondo />
      <nav className="lu-nav" aria-label="Principal"><div className="lu-wrap">
        <a className="lu-logo" href="/"><Pulso /><Marca nombre="HispanIA" /></a>
        <div className="mc-nav">
          {estado === 'dentro' && <><a href="#contratos">Contratos</a><a href="#referidos">Mis referidos</a></>}
          {estado === 'dentro' && !EJEMPLO ? <button onClick={salir}>Salir</button> : <a href="/">Volver a la web</a>}
        </div>
      </div></nav>
      <main className="lu-wrap mc-cuerpo">
        {EJEMPLO && <p className="lu-demo">Cuenta de ejemplo: las personas, las compañías y las cifras son inventadas.</p>}
        {estado === 'cargando' && <p className="lu-lead" role="status">Abriendo tu cuenta…</p>}
        {estado === 'error' && <div className="lu-card mc-solo"><h1>No hemos podido abrir tu cuenta</h1><p className="lu-p">{error}</p><button className="lu-btn" onClick={cargar}>Reintentar</button></div>}
        {estado === 'entrar' && <Entrar listo={cargar} modoInicial={new URLSearchParams(window.location.search).has('registro') ? 'registro' : 'entrar'} />}
        {estado === 'dentro' && d && <Dentro d={d} setD={setD} recargar={cargar} caducada={salir} />}
      </main>
      <footer className="lu-foot mc-foot"><div className="lu-wrap"><nav className="lu-legales" aria-label="Información legal"><EnlacesLegales /></nav></div></footer>
    </div>
  )
}

/* ── Iniciar sesión, registrarse y recuperar la contraseña ───────────────── */
const Clave = ({ v, poner, nueva, etiqueta = 'Contraseña' }) => {
  const [ver, setVer] = useState(false)
  return (
    <label>{etiqueta}
      <span className="mc-clave"><input type={ver ? 'text' : 'password'} value={v} onChange={(x) => poner(x.target.value)} autoComplete={nueva ? 'new-password' : 'current-password'} minLength={nueva ? 8 : undefined} maxLength={200} required />
        <button type="button" onClick={() => setVer(!ver)} aria-pressed={ver}>{ver ? 'Ocultar' : 'Ver'}</button></span>
      {nueva && <small className="mc-pista">8 caracteres como mínimo</small>}
    </label>
  )
}
const MODOS = {
  entrar: ['Iniciar sesión', 'Entra para ver tu contrato, tus precios y tus referidos.', 'Iniciar sesión'],
  registro: ['Crear cuenta', 'Crea tu cuenta y sube tu factura desde dentro. Te mandamos un código para confirmar tu correo.', 'Crear mi cuenta'],
  olvido: ['Nueva contraseña', 'Pon tu correo y la contraseña nueva. Te mandamos un código para confirmar que eres tú.', 'Mandarme el código'],
}
function Entrar({ listo, modoInicial = 'entrar', emailInicial = '' }) {
  const [modo, setModo] = useState(modoInicial)
  const [f, setF] = useState({ nombre: '', email: emailInicial, clave: '', codigo: '' })
  const [pedido, setPedido] = useState(false)
  const [ocupado, setOcupado] = useState(false)
  const [error, setError] = useState('')
  const poner = (k) => (v) => setF((x) => ({ ...x, [k]: v }))
  const ir = (m) => { setModo(m); setPedido(false); setError('') }
  const hacer = async (fn) => { setOcupado(true); setError(''); try { await fn() } catch (e) { setError(e.message) } finally { setOcupado(false) } }
  const pedir = () => hacer(async () => { await cuentaApi.acceso(f.email, modo === 'registro'); setPedido(true); poner('codigo')('') })
  const enviar = (ev) => {
    ev.preventDefault()
    if (modo === 'entrar') return hacer(async () => { await cuentaApi.login(f.email, f.clave); listo() })
    if (!pedido) return pedir()
    return hacer(async () => { await cuentaApi.entrar(f.email, f.codigo, { clave: f.clave || undefined, nombre: f.nombre }); listo() })
  }
  const [titulo, texto, boton] = MODOS[modo]
  return (
    <div className="lu-card lu-card--glow mc-solo">
      {modo !== 'olvido' && <div className="mc-modos">{['entrar', 'registro'].map((m) => <button key={m} aria-pressed={modo === m} onClick={() => ir(m)}>{MODOS[m][0]}</button>)}</div>}
      <h1>{titulo}</h1>
      <form className="lu-datos" onSubmit={enviar}>
        {!pedido ? (
          <>
            <p className="lu-p">{texto}</p>
            {modo === 'registro' && <label>Nombre y apellidos<input value={f.nombre} onChange={(x) => poner('nombre')(x.target.value)} autoComplete="name" maxLength={100} required /></label>}
            <label>Correo<input type="email" value={f.email} onChange={(x) => poner('email')(x.target.value)} autoComplete="email" required /></label>
            <Clave v={f.clave} poner={poner('clave')} nueva={modo !== 'entrar'} etiqueta={modo === 'olvido' ? 'Contraseña nueva' : 'Contraseña'} />
            <button className="lu-btn lu-btn--xl" disabled={ocupado}>{ocupado ? 'Un momento…' : boton}</button>
            {modo === 'entrar' && <button type="button" className="lu-link" onClick={() => ir('olvido')}>He olvidado mi contraseña o aún no tengo</button>}
            {modo === 'olvido' && <button type="button" className="lu-link" onClick={() => ir('entrar')}>Volver a iniciar sesión</button>}
          </>
        ) : (
          <>
            <p className="lu-p">{modo === 'registro' ? <>Hemos mandado un código de 6 cifras a <b>{f.email}</b>.</> : <>Si <b>{f.email}</b> tiene cuenta con nosotros, le acaba de llegar un código de 6 cifras.</>} Caduca en 10 minutos. Mira también en el correo no deseado.</p>
            <CampoCodigo v={f.codigo} poner={poner('codigo')} />
            <button className="lu-btn lu-btn--xl" disabled={ocupado || f.codigo.length < 6}>{ocupado ? 'Entrando…' : 'Entrar en mi panel'}</button>
            <div className="mc-fila"><button type="button" className="lu-link" onClick={() => ir(modo)}>Cambiar los datos</button><button type="button" className="lu-link" disabled={ocupado} onClick={pedir}>Mandar otro código</button></div>
          </>
        )}
        {error && <p className="lu-err" role="alert">{error}</p>}
      </form>
      {modo === 'registro' && !pedido && <p className="lu-note">Usamos tus datos para llevar tu cuenta y tu contrato. <a className="lu-link" href="/privacidad" target="_blank" rel="noopener">Política de privacidad</a></p>}
    </div>
  )
}
const CampoCodigo = ({ v, poner }) => <label>Código<input className="mc-codigo" value={v} onChange={(x) => poner(x.target.value.replace(/\D/g, '').slice(0, 6))} inputMode="numeric" autoComplete="one-time-code" required minLength={6} autoFocus /></label>

/** Tras enviar el formulario (en la portada) o dentro del panel: pone la contraseña de la cuenta que se acaba de crear. */
export function CrearClave({ email, dentro, listo }) {
  const [clave, setClave] = useState('')
  const [estado, setEstado] = useState('')
  const [error, setError] = useState('')
  const guardar = async (ev) => {
    ev.preventDefault(); setEstado('guardando'); setError('')
    try { await cuentaApi.clave(clave); setEstado('ok'); listo?.() } catch (e) { setEstado(e.status === 409 ? 'ok' : ''); if (e.status !== 409) setError(e.message) }
  }
  if (estado === 'ok') return dentro ? null : <div className="mc-crear"><p><b>Contraseña guardada.</b> La próxima vez entra con {email} y tu contraseña.</p><a className="lu-btn" href="/mi-cuenta">Entrar en mi panel <Ico n="arrow" s={18} /></a></div>
  return (
    <form className="mc-crear" onSubmit={guardar}>
      <h4>{dentro ? 'Ponle contraseña a tu cuenta' : 'Tu panel de cliente ya está creado'}</h4>
      <p>{dentro ? 'Así podrás volver a entrar cuando quieras.' : 'Ahí verás cómo va tu contrato. Pon una contraseña para entrar cuando quieras.'}</p>
      <input type="email" value={email || ''} autoComplete="username" readOnly hidden />
      <Clave v={clave} poner={setClave} nueva />
      <div className="mc-fila"><button className="lu-btn" disabled={estado === 'guardando'}>{estado === 'guardando' ? 'Guardando…' : 'Guardar contraseña'}</button>{!dentro && <a className="lu-link" href="/mi-cuenta">Entrar sin ponerla ahora</a>}</div>
      {error && <p className="lu-err" role="alert">{error}</p>}
    </form>
  )
}

/** Confirmar el correo desde una sesión que solo ve su solicitud. */
function ConfirmarCorreo({ email, listo }) {
  const [codigo, setCodigo] = useState(null)
  const [error, setError] = useState('')
  const [ocupado, setOcupado] = useState(false)
  const hacer = (fn) => async (ev) => { ev?.preventDefault(); setOcupado(true); setError(''); try { await fn() } catch (e) { setError(e.message) } finally { setOcupado(false) } }
  const pedir = hacer(async () => { await cuentaApi.acceso(email); setCodigo('') })
  const confirmar = hacer(async () => { await cuentaApi.entrar(email, codigo); listo() })
  return (
    <form className="mc-aviso" onSubmit={confirmar}>
      <p><b>Confirma tu correo.</b> {codigo === null ? <>Te mandamos un código a {email}. Con él ves todos tus contratos, tu código de referido y puedes buscar tarifas mejores.</> : <>Escribe el código de 6 cifras que hemos mandado a {email}.</>}{error && <span className="lu-err" role="alert">{error}</span>}</p>
      {codigo === null ? <button type="button" className="lu-btn lu-btn--sm" disabled={ocupado} onClick={pedir}>{ocupado ? 'Enviando…' : 'Mandarme el código'}</button>
        : <><CampoCodigo v={codigo} poner={setCodigo} /><button className="lu-btn lu-btn--sm" disabled={ocupado || codigo.length < 6}>Confirmar</button></>}
    </form>
  )
}

/* ── Dentro ──────────────────────────────────────────────────────────────── */
function Dentro({ d, setD, recargar, caducada }) {
  const [subiendo, setSubiendo] = useState(false)
  const vivos = d.contratos.filter((c) => c.etapa !== 'baja'), antiguos = d.contratos.filter((c) => c.etapa === 'baja')
  // Un fallo de sesión caducada saca a la pantalla de entrar; el resto se enseña donde ha pasado.
  const pedir = (fn) => fn().catch((e) => { if (e.status === 401) caducada(); throw e })
  return (
    <>
      <header className="mc-hola"><h1>Hola{d.nombre ? `, ${d.nombre}` : ''}</h1><p className="lu-lead">{vivos.some((c) => c.etapa === 'alta') ? 'Tus contratos, sus precios y lo que puedes mejorar.' : vivos.length ? 'Aquí ves en qué punto va tu contrato.' : 'Sube tu factura y te decimos cuánto puedes ahorrar.'}</p></header>
      {!d.conClave && <div className="lu-card mc-suelta"><CrearClave email={d.email} dentro listo={recargar} /></div>}
      {!d.verificado && d.email && <ConfirmarCorreo email={d.email} listo={recargar} />}

      <section id="contratos" className="mc-sec" aria-label="Contratos">
        {vivos.map((c) => <Contrato key={c.id} c={c} d={d} setD={setD} pedir={pedir} />)}
        {!vivos.length || subiendo ? <SubirFactura d={d} pedir={pedir} listo={() => { setSubiendo(false); recargar() }} cerrar={vivos.length ? () => setSubiendo(false) : null} />
          : <button className="lu-btn lu-btn--line mc-otra" onClick={() => setSubiendo(true)}><Ico n="up" s={18} /> Subir otra factura</button>}
        {antiguos.length > 0 && <details className="lu-card mc-antiguos"><summary>Contratos anteriores ({antiguos.length})</summary><ul>{antiguos.map((c) => <li key={c.id}><b>{c.compania}{c.tarifa ? ` · ${c.tarifa.nombre}` : ''}</b> desde el {fecha(c.fechas.activo) || '—'}</li>)}</ul></details>}
      </section>

      {d.verificado && <Referidos r={d.referidos} />}
      <section className="mc-sec" aria-label="Próximamente"><Proximamente /></section>
    </>
  )
}

/* ── Subir la factura desde dentro: leerla → elegir tarifa → datos → enviar ── */
function SubirFactura({ d, pedir, listo, cerrar }) {
  const [fase, setFase] = useState('')
  const [error, setError] = useState('')
  const [encima, setEncima] = useState(false)
  const [imagen, setImagen] = useState('')
  const [res, setRes] = useState(null)
  const [op, setOp] = useState(undefined) // undefined: sin decidir · null: guardar sin elegir tarifa
  const [f, setF] = useState({ ...d.datos, acepta: false })
  const archivo = useRef(null)
  const leer = async (a) => {
    if (!a) return
    if (!/^image\/|application\/pdf/.test(a.type)) { setError('Sube una foto o un PDF de la factura.'); return }
    setFase('leyendo'); setError('')
    try {
      const img = await facturaComoImagen(a)
      const r = await cuentaApi.estudio(img)
      setImagen(img); setRes(r); setOp(undefined)
      setF((x) => ({ ...x, nombre: x.nombre || r.factura?.titular || '', direccion: x.direccion || r.factura?.direccionSuministro || '' }))
    } catch (e) { setError(e.message) } finally { setFase('') }
  }
  const enviar = async (ev) => {
    ev.preventDefault(); setFase('enviando'); setError('')
    // Sin tarifa elegida no se mandan DNI ni dirección: con ellos se entendería que ya quiere cambiarse.
    const { dni, direccion, ...basico } = f
    try { await pedir(() => cuentaApi.enviar({ ...basico, ...(op ? { dni, direccion } : {}), email: d.email, tramite: 'Cambiar de compañía', factura: res.factura, imagen, tarifa: op?.tarifa.id })); listo() } catch (e) { setError(e.message); setFase('') }
  }
  const campo = (k, etiqueta, mas) => <label>{etiqueta}<input value={f[k]} onChange={(x) => setF({ ...f, [k]: x.target.value })} required {...mas} /></label>
  const e = res?.estudio, mejores = e?.ok ? e.opciones.filter((o) => o.ahorro > 0).slice(0, 4) : []
  return (
    <div className="lu-card lu-card--glow mc-subir">
      <div className="mc-cab"><div><h2>{!res ? 'Sube tu factura' : op === undefined ? 'Tu estudio' : op ? `Contratar ${op.tarifa.nombre}` : 'Guardar mi factura'}</h2></div>{cerrar && <button className="lu-link" onClick={cerrar}>Cerrar</button>}</div>
      {!res ? (
        <>
          <input ref={archivo} type="file" accept="image/*,application/pdf" hidden onChange={(x) => { leer(x.target.files[0]); x.target.value = '' }} />
          <div className={`lu-drop${encima ? ' on' : ''}`} role="button" tabIndex={0} aria-label="Subir factura en foto o PDF" aria-busy={fase === 'leyendo'}
            onClick={() => !fase && archivo.current.click()} onKeyDown={(x) => { if (!fase && (x.key === 'Enter' || x.key === ' ')) { x.preventDefault(); archivo.current.click() } }}
            onDragOver={(x) => { x.preventDefault(); setEncima(true) }} onDragLeave={() => setEncima(false)} onDrop={(x) => { x.preventDefault(); setEncima(false); if (!fase) leer(x.dataTransfer.files[0]) }}>
            <span className="lu-drop__ic"><Ico n="up" s={28} /></span>
            <b>{fase === 'leyendo' ? 'Leyendo tu factura…' : 'Arrastra aquí tu factura'}</b>
            <small>{fase === 'leyendo' ? 'Suele tardar entre 15 y 30 segundos' : 'o pulsa para elegirla · foto o PDF, de luz o de gas'}</small>
          </div>
          <p className="lu-note"><Ico n="lock" s={14} /> La lee una IA solo para sacar potencia, consumo e importe. No se guarda hasta que la envíes.</p>
        </>
      ) : op === undefined ? (
        <>
          <p>{mejores.length ? <>Ahora pagas unos <b>{eur(e.actual.total)}</b> al año. Estas te saldrían mejor:</> : e?.ok ? 'Tu tarifa ya es mejor que las que podemos ofrecerte hoy. Guarda tu factura y la tendrás en tu panel.' : e?.motivo || 'No hemos podido comparar esta factura.'}</p>
          {mejores.length > 0 && <Opciones ops={mejores} elegir={setOp} />}
          {mejores.some((o) => esPrueba(o.tarifa)) && <p className="lu-note">Las tarifas marcadas como «Ejemplo» todavía no se pueden contratar.</p>}
          <div className="mc-fila"><button className="lu-btn lu-btn--line" onClick={() => setOp(null)}>Guardar mi factura y que me ayudéis</button><button className="lu-link" onClick={() => setRes(null)}>Subir otra</button></div>
        </>
      ) : (
        <form className="lu-datos" onSubmit={enviar}>
          <p className="lu-p">{op ? `${op.tarifa.compania} te enviará el contrato para que lo revises y lo firmes. No te pedimos la cuenta bancaria.` : 'La guardamos en tu panel y te contactamos.'}</p>
          <div className="lu-dos">{campo('nombre', 'Nombre y apellidos', { autoComplete: 'name' })}{campo('telefono', 'Teléfono', { type: 'tel', inputMode: 'tel', autoComplete: 'tel' })}</div>
          {op && <div className="lu-dos">{campo('dni', 'DNI, NIE o CIF')}{campo('direccion', 'Dirección del suministro', { autoComplete: 'street-address' })}</div>}
          <label className="lu-check"><input type="checkbox" checked={f.acepta} onChange={(x) => setF({ ...f, acepta: x.target.checked })} required /><span>{d.acepto}</span></label>
          <div className="mc-fila"><button className="lu-btn" disabled={!!fase}>{fase ? 'Enviando…' : op ? 'Enviar y contratar' : 'Guardar y pedir ayuda'}</button><button type="button" className="lu-link" onClick={() => setOp(undefined)}>Volver</button></div>
        </form>
      )}
      {error && <p className="lu-err" role="alert">{error}</p>}
    </div>
  )
}
const Opciones = ({ ops, elegir }) => (
  <ul className="mc-ops">{ops.map((o) => (
    <li key={o.tarifa.id}><div><b>{o.tarifa.compania} · {o.tarifa.nombre}</b><small>{dec(o.tarifa.precioEnergia)} €/kWh · {o.tarifa.modalidad === 'indexada' ? 'indexado' : 'precio fijo'} · {o.tarifa.permanenciaMeses ? `${o.tarifa.permanenciaMeses} meses de permanencia` : 'sin permanencia'}</small></div>
      <strong>−{eur(o.ahorro)}<small>al año</small></strong>{esPrueba(o.tarifa) ? <span className="mc-estado">Ejemplo</span> : <button className="lu-btn lu-btn--sm" onClick={() => elegir(o)}>Elegir</button>}</li>
  ))}</ul>
)

function Contrato({ c, d, setD, pedir }) {
  const t = c.tarifa, activo = c.etapa === 'alta'
  const [error, setError] = useState('')
  const ver = async () => {
    setError('')
    try {
      const { archivo, nombre } = await pedir(() => cuentaApi.documento(c.id))
      const a = document.createElement('a')
      const url = URL.createObjectURL(await (await fetch(archivo)).blob())
      a.href = url; a.download = nombre; a.click(); setTimeout(() => URL.revokeObjectURL(url), 5000)
    } catch (e) { setError(e.message) }
  }
  const precios = !t ? [] : [
    ['Energía', t.energiaP ? `${t.energiaP.map(dec).join(' / ')} €/kWh` : `${dec(t.precioEnergia)} €/kWh`],
    t.suministro === 'gas' ? t.fijoDia != null && ['Término fijo', `${dec(t.fijoDia)} €/día`] : t.precioPotenciaP1 != null && ['Potencia', `${(t.potenciaP?.length > 2 ? t.potenciaP : [t.precioPotenciaP1, t.precioPotenciaP2]).map(dec).join(' / ')} €/kW día`],
    t.descuentoPct > 0 && ['Descuento', `${t.descuentoPct} % en la energía${c.finDescuento ? ` hasta el ${fecha(c.finDescuento)}` : t.descuentoMeses ? ` los ${t.descuentoMeses} primeros meses` : ''}`],
  ].filter(Boolean)
  const datos = [
    ['Titular', `${c.titular}${c.documento ? ` · ${c.documento}` : ''}`], c.direccion && ['Dirección', c.direccion], c.cups && ['CUPS', c.cups], c.potenciaKw && ['Potencia', `${String(c.potenciaKw).replace('.', ',')} kW`],
    c.referencia && ['N.º de contrato', c.referencia], activo && ['Activo desde', fecha(c.fechas.activo)],
    ['Permanencia', !c.permanenciaMeses ? 'Sin permanencia' : c.finPermanencia ? `Hasta el ${fecha(c.finPermanencia)}` : `${c.permanenciaMeses} meses desde que se active`],
  ].filter(Boolean)
  return (
    <article className="lu-card mc-contrato">
      <header className="mc-cab">
        <span className="mc-sum"><Ico n={c.suministro === 'gas' ? 'flame' : 'bolt'} s={24} /></span>
        <div><h2>{c.compania || 'Tu solicitud'}</h2><p>{t?.nombre || (c.suministro === 'gas' ? 'Gas' : 'Luz')}</p></div>
        <span className={'mc-estado' + (activo ? ' on' : '')}>{activo ? 'Activo' : 'En trámite'}</span>
      </header>

      {!activo && (
        <>
          <ol className="mc-pasos" style={{ '--p': c.paso / (PASOS.length - 1) }}>
            {PASOS.map((p, i) => <li key={p} className={i < c.paso ? 'hecho' : i === c.paso ? 'ahora' : ''} aria-current={i === c.paso ? 'step' : undefined}><i>{i < c.paso && <Ico n="check" s={14} />}</i><span>{p}</span><small>{corta([c.pedido, '', c.fechas.enviado, c.fechas.firmado, c.fechas.activo][i])}</small></li>)}
          </ol>
          <p className="mc-ahora">{AHORA[c.paso]}</p>
        </>
      )}

      {t && (
        <div className="mc-precio">
          <div><small>Precio del kWh, sin impuestos</small><b>{dec(t.precioEnergia)} €</b></div>
          {c.totalAnual != null && <div><small>Estimación al mes, con impuestos</small><b>{eur(c.totalAnual / 12)}</b></div>}
          <div><small>Tipo de precio</small><b>{t.modalidad === 'indexada' ? 'Indexado' : 'Fijo'}</b></div>
        </div>
      )}

      {activo && c.buscar && d.verificado && <Mejorar c={c} d={d} setD={setD} pedir={pedir} />}

      <details className="mc-datos" open={activo && !c.buscar?.puede}>
        <summary>Datos del contrato</summary>
        <dl>{[...precios, ...datos].map(([k, v]) => <React.Fragment key={k + v}><dt>{k}</dt><dd>{v}</dd></React.Fragment>)}</dl>
        {c.tieneDocumento && d.verificado && <button className="lu-btn lu-btn--line lu-btn--sm" onClick={ver}><Ico n="doc" s={17} /> Descargar el contrato</button>}
        {activo && !c.tieneDocumento && <p className="lu-note">El contrato firmado te lo mandó {c.compania || 'la compañía'} por correo.</p>}
        {error && <p className="lu-err" role="alert">{error}</p>}
      </details>
    </article>
  )
}

/* ── Buscar mejor tarifa ─────────────────────────────────────────────────── */
function Mejorar({ c, d, setD, pedir }) {
  const [res, setRes] = useState(c.oferta ? { ok: true, ...c.oferta } : null)
  const [elegida, setElegida] = useState(null)
  const [acepta, setAcepta] = useState(false)
  const [ocupado, setOcupado] = useState('')
  const [error, setError] = useState('')
  const hacer = async (que, fn) => { setOcupado(que); setError(''); try { return await pedir(fn) } catch (e) { setError(e.message) } finally { setOcupado('') } }
  const buscar = async () => { setElegida(null); const r = await hacer('buscar', () => cuentaApi.buscar(c.id)); if (r) setRes(r) }
  const cambiar = async (ev) => { ev.preventDefault(); const r = await hacer('cambio', () => cuentaApi.cambio(c.id, elegida.tarifa.id)); if (r) { setD(r); setRes(null); document.getElementById('contratos')?.scrollIntoView({ behavior: 'smooth' }) } }
  const avisos = (x) => hacer('avisos', () => cuentaApi.avisos(x.target.checked)).then((r) => r && setD(r))

  if (c.buscar.motivo === 'encurso') return <div className="mc-mejorar"><h3>Tu cambio de tarifa está en marcha</h3><p>Sigues con {c.compania} hasta que se active el contrato nuevo.</p></div>
  return (
    <div className={'mc-mejorar' + (c.buscar.puede ? ' on' : '')}>
      {!c.buscar.puede ? (
        <>
          <h3>Podrás buscar una tarifa mejor desde el {fecha(c.buscar.desde)}</h3>
          <p>{c.buscar.motivo === 'permanencia' ? `Ese día termina tu permanencia con ${c.compania}. Si cambias antes, la compañía te puede cobrar una penalización.` : 'Tu contrato es reciente, y volvemos a revisarlo a partir de esa fecha. Eres libre de cambiar de compañía por tu cuenta cuando quieras.'}</p>
          <button className="lu-btn" disabled><Ico n="lock" s={18} /> Buscar mejor tarifa</button>
        </>
      ) : !res ? (
        <>
          <h3>Ya puedes cambiar sin penalización</h3>
          <p>Comparamos tu contrato con las tarifas de hoy, con tu mismo consumo. Mirar no te compromete a nada.</p>
          <button className="lu-btn lu-btn--xl" onClick={buscar} disabled={!!ocupado}>{ocupado === 'buscar' ? 'Comparando tarifas…' : <>Buscar mejor tarifa <Ico n="arrow" s={18} /></>}</button>
        </>
      ) : !res.ok ? (
        <><h3>Esta la tenemos que mirar nosotros</h3><p>Nos faltan datos para compararla bien. Sube tu última factura y la revisas al momento.</p><p>Usa «Subir otra factura», más abajo.</p></>
      ) : !res.opciones.length ? (
        <><h3>Ya tienes la mejor que podemos ofrecerte</h3><p>Hoy no hay ninguna tarifa que te haga pagar menos. Los precios cambian: vuelve a mirar más adelante.</p></>
      ) : elegida ? (
        <form onSubmit={cambiar}>
          <h3>Cambiar a {elegida.tarifa.compania} · {elegida.tarifa.nombre}</h3>
          <p>Usamos los datos que ya tenemos. {elegida.tarifa.compania} te enviará el contrato para firmar, y hasta que se active sigues con {c.compania}. {elegida.tarifa.permanenciaMeses ? `La tarifa nueva tiene ${elegida.tarifa.permanenciaMeses} meses de permanencia.` : 'La tarifa nueva no tiene permanencia.'}</p>
          <label className="lu-check"><input type="checkbox" checked={acepta} onChange={(x) => setAcepta(x.target.checked)} required /><span>{d.acepto}</span></label>
          <div className="mc-fila"><button className="lu-btn" disabled={!!ocupado}>{ocupado === 'cambio' ? 'Enviando…' : 'Pedir el cambio'}</button><button type="button" className="lu-link" onClick={() => setElegida(null)}>Volver</button></div>
        </form>
      ) : (
        <>
          <h3>Puedes pagar unos {eur(res.opciones[0].ahorro)} menos al año</h3>
          <Opciones ops={res.opciones} elegir={(o) => { setAcepta(false); setElegida(o) }} />
          <p className="lu-note">Estimación con tu consumo, impuestos incluidos. Ahora pagas unos {eur(res.actual)} al año. Solo comparamos las tarifas que podemos tramitar. <button className="lu-link" onClick={buscar} disabled={!!ocupado}>Volver a buscar</button></p>
        </>
      )}
      {error && <p className="lu-err" role="alert">{error}</p>}
      <label className="lu-check mc-avisos"><input type="checkbox" checked={d.avisarMejora} disabled={ocupado === 'avisos'} onChange={avisos} /><span>Avisadme por correo cuando pueda cambiar a una tarifa mejor. Puedo quitarlo cuando quiera.</span></label>
    </div>
  )
}

/* ── Mis referidos ───────────────────────────────────────────────────────── */
const ESTADO = { tramite: 'En trámite', espera: 'Contratado', pagar: 'Listo para cobrar', pagado: 'Pagado', perdido: 'No ha salido' }
function Referidos({ r }) {
  const [copiado, setCopiado] = useState(false)
  const caja = useRef(null)
  const enlace = `${window.location.origin}/?ref=${r.codigo}`
  const mensaje = `Con HispanIA puedes revisar gratis tu factura de luz o gas y ver cuánto ahorrarías. Entra con mi código ${r.codigo}: ${enlace}`
  const copiar = async () => { try { await navigator.clipboard.writeText(enlace) } catch { caja.current?.select(); document.execCommand('copy') } setCopiado(true); setTimeout(() => setCopiado(false), 2500) }
  if (!r.codigo) return null
  return (
    <section id="referidos" className="mc-sec" aria-label="Mis referidos">
      <div className="lu-card mc-ref">
        <div className="mc-ref__izq">
          <h2>Mis referidos</h2>
          <p className="lu-lead">{r.activo ? <>Recomienda HispanIA y gana {r.premio ? <b>{eur(r.premio, Number.isInteger(r.premio) ? 0 : 2)}</b> : 'un premio'} por cada persona que contrate con tu código.</> : 'Este es tu código para recomendarnos. Pronto te contaremos cuánto ganas por cada contrato.'}</p>
          <div className="mc-codigo-caja"><small>Tu código</small><strong>{r.codigo}</strong></div>
          <label>Tu enlace<input ref={caja} readOnly value={enlace} onFocus={(x) => x.target.select()} /></label>
          <div className="mc-fila"><button className="lu-btn" onClick={copiar}>{copiado ? 'Enlace copiado' : 'Copiar el enlace'}</button><a className="lu-btn lu-btn--line" href={`https://wa.me/?text=${encodeURIComponent(mensaje)}`} target="_blank" rel="noreferrer noopener"><Ico n="chat" s={18} /> Enviar por WhatsApp</a></div>
          {r.activo && <p className="lu-note">El premio se puede cobrar cuando el contrato de esa persona queda confirmado, no el día que lo firma. En la lista ves la fecha de cada uno.</p>}
        </div>
        <div className="mc-ref__der">
          <dl className="mc-cifras"><div><dt>Han contratado</dt><dd>{r.conseguidos}</dd></div><div><dt>Por confirmar</dt><dd>{eur(r.espera)}</dd></div><div className="on"><dt>Listo para cobrar</dt><dd>{eur(r.pagar)}</dd></div><div><dt>Ya cobrado</dt><dd>{eur(r.pagado)}</dd></div></dl>
          {r.lista.length ? (
            <ul className="mc-lista">{r.lista.map((x, i) => <li key={i} className={x.estado}><b>{x.nombre}</b><span>{ESTADO[x.estado]}{x.estado === 'espera' ? `, se cobra desde el ${fecha(x.fecha)}` : ''}</span><em>{x.estado === 'perdido' || x.importe == null ? '—' : eur(x.importe, Number.isInteger(x.importe) ? 0 : 2)}</em></li>)}</ul>
          ) : <p className="mc-vacio">Todavía no ha venido nadie con tu código. Cuando alguien lo use, lo verás aquí.</p>}
        </div>
      </div>
    </section>
  )
}
