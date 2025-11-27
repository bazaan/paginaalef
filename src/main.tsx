import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { ThemeProvider, CssBaseline } from '@mui/material'
import { HelmetProvider } from 'react-helmet-async'
import { theme } from './theme'
import App from './App'
import './index.css'
import './styles/calendar.css'
import './components/debug-patients.js'
// import { initializeStorage } from './services/supabaseStorage'

// Storage deshabilitado temporalmente para usar imagen estática del calendario
// initializeStorage().catch(err => {
//   console.error('Error al inicializar storage:', err)
// })

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <HelmetProvider>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <App />
        </BrowserRouter>
      </ThemeProvider>
    </HelmetProvider>
  </React.StrictMode>,
)