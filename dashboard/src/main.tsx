import { StrictMode, useState } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/space-grotesk/500.css'
import '@fontsource/space-grotesk/700.css'
import '@fontsource/jetbrains-mono/500.css'
import '@fontsource/jetbrains-mono/700.css'
import '@fontsource/inter/400.css'
import '@fontsource/inter/600.css'
import '@fontsource/inter/700.css'
import './index.css'
import App from './App.tsx'
import Sar from './Sar.tsx'
import Intro from './Intro.tsx'
import { CALETA } from './geo.ts'

// /bienvenida: globo encima del mapa ya montado; al terminar, fundido y vuelo a la caleta.
// '/' abre la bienvenida (entrada pública); '/mapa' abre el mapa directo (para trabajar y plan B en la demo).
function Bienvenida() {
  const [fin, setFin] = useState(false)
  return (
    <>
      <App inicio={{ centro: [CALETA.lat, CALETA.lon], zoom: 10 }} volar={fin} />
      {!fin && <Intro zoomFinal={10} onFin={() => setFin(true)} />}
    </>
  )
}

// ponytail: rutas a mano (/sar/:id, /mapa y el resto = bienvenida), sin librería de rutas
const ruta = location.pathname
const sar = ruta.match(/^\/sar\/(\d+)/)

createRoot(document.getElementById('root')!).render(
  <StrictMode>{sar ? <Sar id={Number(sar[1])} /> : ruta.startsWith('/mapa') ? <App /> : <Bienvenida />}</StrictMode>,
)
