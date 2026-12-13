import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'

// self-hosted fonts, cyrillic + latin subsets
import '@fontsource/playfair-display/cyrillic-400.css'
import '@fontsource/playfair-display/cyrillic-500.css'
import '@fontsource/playfair-display/cyrillic-600.css'
import '@fontsource/playfair-display/cyrillic-700.css'
import '@fontsource/playfair-display/cyrillic-400-italic.css'
import '@fontsource/playfair-display/latin-400.css'
import '@fontsource/playfair-display/latin-500.css'
import '@fontsource/playfair-display/latin-600.css'
import '@fontsource/playfair-display/latin-700.css'
import '@fontsource/playfair-display/latin-400-italic.css'
import '@fontsource/manrope/cyrillic-400.css'
import '@fontsource/manrope/cyrillic-500.css'
import '@fontsource/manrope/cyrillic-600.css'
import '@fontsource/manrope/cyrillic-700.css'
import '@fontsource/manrope/cyrillic-800.css'
import '@fontsource/manrope/latin-400.css'
import '@fontsource/manrope/latin-500.css'
import '@fontsource/manrope/latin-600.css'
import '@fontsource/manrope/latin-700.css'
import '@fontsource/manrope/latin-800.css'
import '@fontsource/caveat/cyrillic-600.css'
import '@fontsource/caveat/latin-600.css'

import './styles/base.css'
import './styles/pages.css'
import './styles/catalog.css'
import './components/mascot.css'
import './components/flight.css'
import './components/intro.css'
import './components/layout.css'

import App from './App'
import { CartProvider } from './lib/cart'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <CartProvider>
        <App />
      </CartProvider>
    </BrowserRouter>
  </StrictMode>,
)
