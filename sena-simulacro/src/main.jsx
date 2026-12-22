import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './utils/instalacion.js' // escucha desde el inicio el aviso de "se puede instalar"
import App from './App.jsx'
import './styles/Global.css'
import './styles/index.css'
import './styles/Sistema.css'

// Uso sin internet: solo en la versión publicada (en desarrollo estorbaría las recargas)
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => { /* el navegador no lo permite */ })
  })
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
