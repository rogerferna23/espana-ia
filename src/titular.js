// titular.js — Datos legales de quien está detrás de la web. Salen en todas las páginas legales.
// La ley obliga a que estén completos (art. 10 de la LSSI y art. 13 del RGPD). Lo que esté vacío
// aparece como «Pendiente de completar»: no publiques la web así.
export const TITULAR = {
  marca: 'HispanIA',
  web: 'www.hispaniaia.com',
  nombre: '',      // Nombre y apellidos (autónomo) o razón social
  nif: '',         // NIF o CIF
  domicilio: '',   // Calle, número, código postal, ciudad y provincia
  email: '',       // Correo para clientes, reclamaciones y derechos de protección de datos
  telefono: '',    // Opcional si el correo funciona de verdad
  registro: '',    // Solo sociedades: Registro Mercantil, tomo, folio y hoja
  actualizado: '22 de diciembre de 2026',
}
export const FALTAN = ['nombre', 'nif', 'domicilio', 'email'].filter((k) => !TITULAR[k])
