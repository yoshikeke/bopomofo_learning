import { useEffect, useState } from 'react'
import { trackEvent } from '../utils/analytics'

// Captures the PWA install prompt so we can show our own "add to home screen" button.
export function useInstallPrompt() {
  const [deferred, setDeferred] = useState(null)

  useEffect(() => {
    const onPrompt = e => { e.preventDefault(); setDeferred(e) }
    const onInstalled = () => { setDeferred(null); trackEvent('pwa_installed') }
    window.addEventListener('beforeinstallprompt', onPrompt)
    window.addEventListener('appinstalled', onInstalled)
    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt)
      window.removeEventListener('appinstalled', onInstalled)
    }
  }, [])

  async function install() {
    if (!deferred) return
    trackEvent('pwa_install_click')
    deferred.prompt()
    await deferred.userChoice
    setDeferred(null)
  }

  return { canInstall: !!deferred, install }
}
