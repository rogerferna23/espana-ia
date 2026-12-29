// Legal.jsx — Aviso legal, privacidad, cookies, condiciones, desistimiento y reclamaciones.
// Si cambia lo que hace la web (un proveedor, un dato nuevo, analítica…), hay que cambiarlo aquí también.
import React, { useEffect } from 'react'
import { TITULAR as T, FALTAN } from './titular.js'
import './web-energia.css'
import './legal.css'

const Falta = ({ v }) => v || <mark>Pendiente de completar</mark>
const Correo = () => (T.email ? <a href={`mailto:${T.email}`}>{T.email}</a> : <Falta />)
const Tabla = ({ cab, filas }) => (
  <div className="lg-tabla" tabIndex={0}><table><thead><tr>{cab.map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>
    <tbody>{filas.map((f, i) => <tr key={i}>{f.map((c, j) => <td key={j}>{c}</td>)}</tr>)}</tbody></table></div>
)
const Titular = () => (
  <dl className="lg-datos">
    <dt>Titular</dt><dd><Falta v={T.nombre} /></dd>
    <dt>NIF</dt><dd><Falta v={T.nif} /></dd>
    <dt>Domicilio</dt><dd><Falta v={T.domicilio} /></dd>
    <dt>Correo</dt><dd><Correo /></dd>
    {T.telefono && <><dt>Teléfono</dt><dd>{T.telefono}</dd></>}
    {T.registro && <><dt>Registro</dt><dd>{T.registro}</dd></>}
    <dt>Marca y web</dt><dd>{T.marca} · {T.web}</dd>
  </dl>
)
const Ext = ({ a, children }) => <a href={a} target="_blank" rel="noreferrer noopener">{children}</a>

export const PAGINAS = {
  '/aviso-legal': ['Aviso legal', 'Quién está detrás de esta web y qué papel tenemos.', () => <>
    <h2>Quiénes somos</h2>
    <Titular />
    <h2>Qué hacemos</h2>
    <p>{T.marca} revisa facturas de luz y gas y las compara con tarifas de comercializadoras. Si decides cambiarte, tramitamos la contratación con la compañía que elijas.</p>
    <p><b>No somos una comercializadora ni una distribuidora.</b> No suministramos energía, no emitimos tus facturas y no cobramos tus recibos. El contrato lo firmas con la comercializadora, que es la responsable del suministro, del precio y de la facturación.</p>
    <h2>Cómo ganamos dinero</h2>
    <p>La revisión es gratuita. Si contratas a través de nosotros, la comercializadora nos paga una comisión. A ti no te cobramos nada, ni antes ni después.</p>
    <h2>Marcas de terceros</h2>
    <p>Los nombres y marcas de las compañías pertenecen a sus dueños y se usan solo para identificar sus tarifas. Que una compañía aparezca aquí no significa que patrocine o avale esta web.</p>
    <h2>Propiedad intelectual</h2>
    <p>Los textos, el diseño, el código y el personaje Pulso pertenecen al titular de la web o se usan con licencia. No se pueden copiar ni explotar sin permiso, salvo en los casos que permite la ley.</p>
    <h2>Responsabilidad</h2>
    <p>Ponemos cuidado en que la información sea correcta y esté al día. Si ves un error, escríbenos y lo corregimos. Nada de lo que dice esta web limita los derechos que te da la ley como consumidor.</p>
    <h2>Ley aplicable</h2>
    <p>Se aplica la ley española. Si eres consumidor, puedes acudir a los juzgados de tu domicilio.</p>
  </>],

  '/privacidad': ['Política de privacidad', 'Qué datos usamos, para qué y cómo puedes controlarlos.', () => <>
    <Tabla cab={['Lo básico', '']} filas={[
      ['Responsable', <Falta v={T.nombre} />],
      ['Para qué', 'Revisar tu factura, atender lo que nos pidas y tramitar tu contrato si decides cambiarte.'],
      ['Por qué podemos', 'Porque nos lo pides tú y, en su caso, porque lo exige la ley.'],
      ['Quién los recibe', 'La comercializadora que elijas y su gestora, y los proveedores técnicos que hacen funcionar la web.'],
      ['Tus derechos', <>Acceder, corregir, borrar y otros, escribiendo a <Correo />.</>],
    ]} />
    <h2>Responsable de tus datos</h2>
    <Titular />
    <h2>Qué datos usamos</h2>
    <ul>
      <li><b>Tu cuenta.</b> Al registrarte o enviar una solicitud creamos tu panel de cliente con tu nombre y tu correo. La contraseña se guarda cifrada: no podemos verla.</li>
      <li><b>Tu factura.</b> La imagen y lo que contiene: titular, dirección, compañía, potencia, consumo, precios e importe. Una factura también puede mostrar el DNI, el código CUPS o parte de la cuenta bancaria. No los necesitamos para la revisión: puedes taparlos antes de subirla.</li>
      <li><b>Si pides ayuda.</b> Nombre, teléfono, correo si lo das, el trámite y la hora a la que prefieres que te contactemos.</li>
      <li><b>Si decides cambiarte.</b> Además, DNI, NIE o CIF, dirección del suministro y correo. Después te pediremos una copia del DNI y los documentos que exija la compañía.</li>
      <li><b>Datos técnicos.</b> La dirección IP y los registros normales de cualquier servidor. También guardamos el nombre de la campaña si llegas desde un anuncio y nos dejas tus datos.</li>
    </ul>
    <p>No te pedimos la cuenta bancaria en esta web. Se la das directamente a la comercializadora al firmar.</p>
    <p>Si subes la factura de otra persona, necesitas su permiso.</p>
    <h2>Para qué los usamos y con qué base legal</h2>
    <Tabla cab={['Para qué', 'Base legal (RGPD)']} filas={[
      ['Leer tu factura y calcular tu ahorro', 'Lo que nos pides antes de contratar (art. 6.1.b)'],
      ['Contestarte cuando pides ayuda', 'Lo que nos pides antes de contratar (art. 6.1.b)'],
      ['Preparar el contrato y enviar tus datos a la comercializadora que eliges', 'Lo que nos pides antes de contratar (art. 6.1.b), con tu aceptación expresa en el formulario'],
      ['Guardar la prueba de tu solicitud y atender reclamaciones', 'Interés legítimo en poder defendernos y demostrar lo que pediste (art. 6.1.f)'],
      ['Evitar abusos, por ejemplo limitar las facturas por conexión', 'Interés legítimo en proteger el servicio (art. 6.1.f)'],
      ['Cumplir obligaciones fiscales, de consumo o de protección de datos', 'Obligación legal (art. 6.1.c)'],
    ]} />
    <p>No usamos tus datos para enviarte publicidad, no los vendemos y no los pasamos a otras empresas para sus propias campañas. Solo te avisamos de una tarifa mejor si lo pides en tu panel, y lo puedes quitar allí cuando quieras.</p>
    <p><b>Si vienes recomendado</b> y pones un código de referido, quien te lo dio verá en su cuenta tu nombre con la inicial del apellido y si el contrato ha salido adelante, para saber si le corresponde el premio. No verá nada más. Si no quieres que lo vea, deja la casilla vacía.</p>
    <h2>Cuánto tiempo los guardamos</h2>
    <Tabla cab={['Situación', 'Plazo']} filas={[
      ['Solo miras el resultado', 'No guardamos ni la factura ni el estudio'],
      ['Pides ayuda o empiezas un cambio y no contratas', 'Hasta 12 meses desde el último contacto'],
      ['Contratas a través de nosotros', 'Mientras dure la gestión y después, bloqueados, hasta que prescriban las responsabilidades: 5 años con carácter general y 6 para la documentación contable'],
      ['Retiras tu solicitud', 'Los borramos o los bloqueamos si la ley obliga a conservarlos'],
    ]} />
    <h2>Quién recibe tus datos</h2>
    <ul>
      <li><b>La comercializadora que elijas y la gestora que tramita sus contratos.</b> Solo si nos pides el cambio. La comercializadora los trata como responsable, con su propia política de privacidad. Puede consultar datos de tu punto de suministro, pasarlos a tu distribuidora o comprobar tu solvencia según sus condiciones.</li>
      <li><b>Autoridades y juzgados,</b> cuando la ley obligue.</li>
      <li><b>Proveedores técnicos,</b> que trabajan por encargo nuestro y no pueden usar los datos para sus fines:</li>
    </ul>
    <Tabla cab={['Proveedor', 'Qué hace']} filas={[
      ['Vercel', 'Aloja la web'],
      ['Railway', 'Aloja el servidor que calcula y recibe los formularios'],
      ['Supabase', 'Guarda las solicitudes y las facturas de quien nos pide ayuda o el cambio'],
      ['Anthropic (Claude)', 'Lee la imagen de la factura con inteligencia artificial'],
      ['Resend', 'Envía al equipo el aviso de que hay una solicitud nueva, con tu nombre'],
      ['Cartesia', 'Convierte en voz la frase del resultado. Recibe la tarifa y el ahorro, no tu nombre ni tu factura'],
    ]} />
    <h2>Datos fuera de Europa</h2>
    <p>Varios de estos proveedores son de Estados Unidos y pueden tratar datos allí. En ese caso la transferencia debe apoyarse en el Marco de Privacidad de Datos UE-EE. UU. o en las cláusulas tipo de la Comisión Europea. Puedes pedirnos información sobre la garantía de cada proveedor.</p>
    <h2>Inteligencia artificial</h2>
    <p>Una IA lee tu factura para sacar los datos. El ahorro lo calcula después un programa con esos datos y los precios de las tarifas. La IA puede equivocarse, por eso puedes ver y corregir lo que ha leído.</p>
    <p>No tomamos decisiones automáticas que te afecten legalmente. La web te enseña una estimación y decides tú. El proveedor de IA puede conservar la imagen un tiempo limitado por seguridad, según sus condiciones, aunque nosotros no la guardemos.</p>
    <h2>Tus derechos</h2>
    <p>Puedes pedirnos acceder a tus datos, corregirlos, borrarlos, limitar su uso, oponerte o recibirlos en un formato que puedas llevarte. También puedes retirar tu aceptación cuando quieras, sin que afecte a lo ya hecho.</p>
    <p>Escribe a <Correo /> diciendo qué derecho quieres ejercer. Contestamos en un mes como máximo. Es gratis. Solo te pediremos acreditar tu identidad si tenemos dudas razonables.</p>
    <p>Si crees que no lo hemos hecho bien, puedes reclamar ante la <Ext a="https://www.aepd.es">Agencia Española de Protección de Datos</Ext>.</p>
    <h2>Menores</h2>
    <p>Esta web es para mayores de 18 años, que son quienes pueden contratar el suministro.</p>
    <h2>Seguridad y cambios</h2>
    <p>La conexión va cifrada y el acceso a las solicitudes está limitado al equipo que las gestiona. Si cambiamos algo importante de esta política, actualizaremos la fecha y avisaremos a quien tenga una solicitud abierta.</p>
  </>],

  '/cookies': ['Política de cookies', 'Esta web no usa cookies de publicidad ni de seguimiento.', () => <>
    <h2>Qué usamos</h2>
    <p><b>Ninguna cookie.</b> La web no guarda cookies en tu dispositivo. Si inicias sesión en tu panel o envías una solicitud, tu navegador guarda la sesión (hasta 30 días, o hasta que pulses «Salir»), y si llegas con el enlace de alguien que te recomienda, su código mientras dure la visita. Son necesarios para lo que nos pides y no sirven para seguirte. Por eso no ves un aviso pidiendo que las aceptes.</p>
    <p>Tampoco usamos Google Analytics, píxeles de redes sociales ni herramientas parecidas. Las letras, el lector de PDF y el robot se cargan desde nuestra propia web.</p>
    <h2>Enlaces a otras webs</h2>
    <p>Si pulsas un enlace a otra página, por ejemplo la de una compañía o WhatsApp, esa página puede usar sus propias cookies. Consulta allí su política.</p>
    <h2>Si esto cambia</h2>
    <p>Antes de añadir cookies que no sean necesarias, te pediremos permiso con un aviso en el que rechazar será tan fácil como aceptar. En esta página verás cuáles son, para qué sirven y cuánto duran.</p>
    <h2>Cómo borrar cookies</h2>
    <p>Puedes ver y borrar las cookies de cualquier web en los ajustes de privacidad de tu navegador.</p>
  </>],

  '/condiciones': ['Condiciones de uso y cómo comparamos', 'Qué puedes esperar de la revisión y cómo ordenamos las tarifas.', () => <>
    <h2>El servicio</h2>
    <p>Subes una factura o escribes tus datos, y la web estima cuánto pagarías con otras tarifas. Es gratis y no te compromete a nada. Mirar el resultado no inicia ningún contrato.</p>
    <h2 id="orden">Cómo ordenamos las tarifas</h2>
    <ul>
      <li><b>En tu estudio,</b> por el coste estimado del primer año, de menor a mayor, con tu consumo y tu potencia.</li>
      <li><b>En la lista de tarifas,</b> por el coste estimado al mes para la vivienda o el negocio de ejemplo.</li>
      <li><b>La comisión no cambia el orden.</b> Ninguna compañía paga por salir antes.</li>
      <li>No te enseñamos tarifas de la compañía que ya tienes.</li>
    </ul>
    <h2>Qué tarifas comparamos</h2>
    <p><b>No comparamos todo el mercado,</b> solo las tarifas que podemos tramitar. Puede haber otras mejores para ti. El comparador público e independiente es el de la <Ext a="https://comparador.cnmc.gob.es">CNMC</Ext>.</p>
    <h2>Cómo calculamos la estimación</h2>
    <p>Usamos tu consumo, tu potencia, los precios de la tarifa y sus descuentos del primer año. Sumamos el impuesto eléctrico o el de hidrocarburos, el alquiler del contador y el IVA del 21 %. Si a tu suministro se le aplica otro impuesto, por ejemplo en Canarias, Ceuta o Melilla, el importe será distinto.</p>
    <p>Tu factura real puede variar si cambia tu consumo, termina un descuento o la tarifa es indexada. Lo que vale es el contrato y las condiciones que te entrega la comercializadora. Léelas antes de firmar.</p>
    <h2>Bono social</h2>
    <p>Si tienes bono social, cambiarte a una tarifa del mercado libre puede hacer que lo pierdas. Consúltalo antes de decidir.</p>
    <h2>Si decides cambiarte</h2>
    <ol>
      <li>Nos dejas tus datos y aceptas que los usemos para tramitar el cambio.</li>
      <li>La comercializadora te envía el contrato con el precio, la duración, la permanencia y la penalización si la hay.</li>
      <li>Solo hay contrato cuando tú lo aceptas expresamente. Si no contestas, no has contratado nada.</li>
      <li>La comercializadora decide si acepta la contratación según sus condiciones.</li>
    </ol>
    <p>Revisa también si tu contrato actual tiene permanencia: tu compañía podría cobrarte una penalización.</p>
    <h2>Llamadas</h2>
    <p>No hacemos llamadas comerciales. Solo te contactamos si nos lo pides en un formulario, y para lo que hayas pedido. Si alguien te llama en nombre de {T.marca} sin que lo hayas pedido, no le des datos y avísanos.</p>
    <h2>Tu parte</h2>
    <p>Usa datos verdaderos y facturas tuyas o de alguien que te haya dado permiso. No uses la web para automatizar consultas ni para dañar el servicio.</p>
    <h2>Pulso y su voz</h2>
    <p>Pulso es un personaje animado, no una persona. Su voz está generada con inteligencia artificial.</p>
  </>],

  '/desistimiento': ['Cancelar y desistir', 'Cómo echarte atrás antes o después de contratar.', () => <>
    <h2>Antes de firmar</h2>
    <p>Puedes parar el trámite en cualquier momento, sin explicar por qué y sin coste. Escríbenos a <Correo />.</p>
    <h2>Después de firmar: 14 días</h2>
    <p>Si eres consumidor y contratas a distancia, tienes <b>14 días naturales</b> desde que se celebra el contrato para desistir sin dar motivos y sin penalización. Si la compañía no te informó de este derecho, el plazo se amplía 12 meses.</p>
    <p>El contrato es con la comercializadora, así que <b>debes comunicárselo a ella</b> por los canales que indique tu contrato. Guarda una prueba del envío. Si nos escribes a nosotros, te ayudamos a tramitarlo, pero no esperes a nuestra respuesta para avisar a la compañía dentro del plazo.</p>
    <h2>Si el suministro ya había empezado</h2>
    <p>Si pediste que el servicio empezara dentro de esos 14 días, la comercializadora puede cobrarte la parte que ya hayas usado. No puede cobrarte una penalización por desistir.</p>
    <h2>Después de los 14 días</h2>
    <p>Puedes cambiar de compañía cuando quieras. Si tu contrato tiene permanencia, mira la penalización que indica.</p>
    <h2>Devoluciones de dinero</h2>
    <p>Nosotros no te cobramos nada, así que no hay nada que devolverte. Los importes de tus recibos se reclaman a la comercializadora.</p>
    <h2>Empresas y autónomos</h2>
    <p>Este derecho protege a los consumidores. Si contratas para tu actividad profesional, valen las condiciones de tu contrato.</p>
    <h2>Modelo de desistimiento</h2>
    <p>Puedes copiar este texto y enviarlo a la comercializadora. No es obligatorio usar este modelo.</p>
    <blockquote>
      <p>A la atención de: [nombre y dirección o correo de la comercializadora]</p>
      <p>Les comunico que desisto de mi contrato de suministro de [luz / gas].</p>
      <p>Contratado el: [fecha]<br />Número de contrato o CUPS: [número]<br />Nombre del titular: [nombre y apellidos]<br />Dirección del suministro: [dirección]</p>
      <p>Fecha y firma: [firma solo si lo envías en papel]</p>
    </blockquote>
  </>],

  '/reclamaciones': ['Reclamaciones', 'Dónde reclamar según lo que haya pasado.', () => <>
    <h2>Sobre nuestro servicio</h2>
    <p>Escribe a <Correo /> y cuéntanos qué ha pasado. Te contestamos lo antes posible, y siempre en el plazo máximo de un mes. Puedes pedirnos también una hoja de reclamaciones.</p>
    <h2>Sobre tu contrato, tu factura o el suministro</h2>
    <p>Reclama primero al servicio de atención al cliente de tu comercializadora. Si es un corte o una avería, llama a tu distribuidora: su teléfono está en tu factura.</p>
    <h2>Si no se resuelve</h2>
    <ul>
      <li><b>Consumo:</b> la oficina municipal de información al consumidor (OMIC) o el servicio de consumo de tu comunidad autónoma.</li>
      <li><b>Arbitraje de consumo:</b> es gratuito y evita ir a juicio, pero solo se puede usar si la empresa lo acepta. {T.marca} no está adherida por ahora.</li>
      <li><b>Energía:</b> el organismo competente en energía de tu comunidad autónoma. La <Ext a="https://www.cnmc.es">CNMC</Ext> supervisa el mercado.</li>
      <li><b>Tus datos personales:</b> la <Ext a="https://www.aepd.es">Agencia Española de Protección de Datos</Ext>.</li>
    </ul>
    <p>También puedes acudir a los juzgados de tu domicilio.</p>
  </>],
}

export const EnlacesLegales = () => <>{Object.entries(PAGINAS).map(([ruta, [t]]) => <a key={ruta} href={ruta}>{t}</a>)}</>

export default function Legal({ ruta }) {
  const [titulo, resumen, Cuerpo] = PAGINAS[ruta]
  useEffect(() => { document.title = `${titulo} · ${T.marca}` }, [titulo])
  return (
    <div className="lu lg">
      <nav className="lu-nav" aria-label="Principal"><div className="lu-wrap">
        <a className="lu-logo" href="/"><span>Hispan<em>IA</em></span></a>
        <a className="lg-volver" href="/">Volver a la web</a>
      </div></nav>
      <div className="lu-wrap lg-cuerpo">
        <nav className="lg-menu" aria-label="Páginas legales">{Object.entries(PAGINAS).map(([r, [t]]) => <a key={r} href={r} aria-current={r === ruta ? 'page' : undefined}>{t}</a>)}</nav>
        <main>
          {FALTAN.length > 0 && <p className="lg-aviso" role="note"><b>Borrador.</b> Estamos completando los datos del titular de esta web.</p>}
          <h1>{titulo}</h1>
          <p className="lg-lead">{resumen}</p>
          <Cuerpo />
          <p className="lg-fecha">Última actualización: {T.actualizado}</p>
        </main>
      </div>
    </div>
  )
}
