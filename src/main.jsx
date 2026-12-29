import React from 'react'
import { createRoot } from 'react-dom/client'
import WebEnergia from './WebEnergia.jsx'
import { EMPRESA, TOKEN } from './api.js'
import Cuenta from './Cuenta.jsx'
import Legal, { PAGINAS } from './Legal.jsx'
import '@fontsource-variable/manrope'
import '@fontsource-variable/plus-jakarta-sans'
import '@fontsource-variable/jetbrains-mono'
import './base.css'

const ruta = window.location.pathname.replace(/\/+$/, '')

createRoot(document.getElementById('root')).render(
  ruta === '/mi-cuenta' ? <Cuenta /> : PAGINAS[ruta] ? <Legal ruta={ruta} /> : <WebEnergia empresaId={EMPRESA} token={TOKEN} />,
)
