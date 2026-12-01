import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// Display: Archivo with its width axis (62–125%) — headings compress with depth.
import '@fontsource-variable/archivo/wdth.css'
// Reading text: a book serif.
import '@fontsource-variable/source-serif-4'
// Instrument readings only (depth gauge, MATE's packet format, chart axes).
import '@fontsource-variable/martian-mono'
import './index.css'
import App from './App'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
