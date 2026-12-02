import { StrictMode, startTransition } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { initAnimatedFavicon } from './presentation/utils/animatedFavicon'

// Delay favicon frame decoding past critical hydration/TTI window
window.addEventListener('load', () => {
  window.setTimeout(() => initAnimatedFavicon('/favicon.gif'), 4500)
}, { once: true })

const rootEl = document.getElementById('root')!
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

startTransition(() => {
  if (rootEl.firstElementChild) {
    hydrateRoot(rootEl, app)
  } else {
    createRoot(rootEl).render(app)
  }
})
