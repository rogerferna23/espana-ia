// titular.js — Datos legales de quien está detrás de la web. Salen en todas las páginas legales.
// La ley obliga a que estén completos (art. 10 de la LSSI y art. 13 del RGPD). Lo que esté vacío
// aparece como «Pendiente de completar»: no publiques la web así.
export const TITULAR = {
  marca: 'HispanIA',
  web: 'www.hispaniaia.com',
  nombre: 'Rentprive SL',      // Nombre y apellidos (autónomo) o razón social
  nif: 'B26573170',         // NIF o CIF
  domicilio: 'Calle Álvarez Garaya, 7, 10 B, 33206 Gijón, Asturias',   // Calle, número, código postal, ciudad y provincia
  email: 'nachoarias@hispaniaia.com',       // Correo para clientes, reclamaciones y derechos de protección de datos
  telefono: '676631270',    // Opcional si el correo funciona de verdad
  representante: 'Ignacio Arias Fernández',
  registro: 'Registro Mercantil de Asturias, Sección 8, Hoja AS66281, Inscripción 1.ª',    // Solo sociedades: Registro Mercantil, tomo, folio y hoja
  actualizado: '30 de diciembre de 2026',
}
export const FALTAN = ['nombre', 'nif', 'domicilio', 'email'].filter((k) => !TITULAR[k])
