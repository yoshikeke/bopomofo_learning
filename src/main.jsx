import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { Analytics } from '@vercel/analytics/react'
import './index.css'
import './content/content.css'
import { CONTENT_META, findContentMeta } from './content/meta'

const container = document.getElementById('root')
const contentMeta = findContentMeta(window.location.pathname)

async function start() {
  if (contentMeta) {
    // Static article page (prerendered at build time): load only the light-weight content bundle.
    const { ContentPage } = await import('./content/pages')
    const tree = (
      <StrictMode>
        <ContentPage meta={contentMeta} allMeta={CONTENT_META} />
        <Analytics />
      </StrictMode>
    )
    if (container.hasChildNodes()) hydrateRoot(container, tree)
    else createRoot(container).render(tree)
    return
  }
  const { default: App } = await import('./App.jsx')
  createRoot(container).render(
    <StrictMode>
      <App />
      <Analytics />
    </StrictMode>,
  )
}

start()

if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(() => {}))
}
