import { StrictMode, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { LanguageProvider } from './context/LanguageContext'
import './index.css'
import App from './App'

function BootNotifier({ children }) {
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      window.__GOLDTOUR_APP_READY__ = true
      window.dispatchEvent(new Event('goldtour:ready'))
    })
    return () => cancelAnimationFrame(id)
  }, [])

  return children
}

const rootEl = document.getElementById('root')
if (rootEl) {
  // Remove any server-rendered fallback SEO markup right as React mounts
  const ssrSeo = rootEl.querySelector('.gt-ssr-seo')
  if (ssrSeo) ssrSeo.remove()

  createRoot(rootEl).render(
    <StrictMode>
      <LanguageProvider>
        <BootNotifier>
          <App />
        </BootNotifier>
      </LanguageProvider>
    </StrictMode>,
  )
}
