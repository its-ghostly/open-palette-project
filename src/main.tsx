import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/open-sauce-one/400.css'
import '@fontsource/open-sauce-one/500.css'
import '@fontsource/open-sauce-one/500-italic.css'
import '@fontsource/open-sauce-one/700.css'
import '@fontsource/open-sauce-one/700-italic.css'
import '@fontsource/open-sauce-one/800.css'
import './styles/global.css'
import App from './App'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
