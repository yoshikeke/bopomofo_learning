import { useState } from 'react'
import { trackEvent } from '../utils/analytics'

export default function ShareButtons({ text }) {
  const [copied, setCopied] = useState(false)
  const url = window.location.origin
  const message = `「${text.slice(0, 40)}」を注音符号に変換して発音練習できました。台湾華語の注音学習アプリ`

  async function handleShare() {
    trackEvent('share', { method: navigator.share ? 'native' : 'copy' })
    if (navigator.share) {
      try { await navigator.share({ title: '注音符号 学習アプリ', text: message, url }) } catch { /* cancelled */ }
      return
    }
    try {
      await navigator.clipboard.writeText(`${message} ${url}`)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch { /* clipboard unavailable */ }
  }

  const xUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(message)}&url=${encodeURIComponent(url)}&hashtags=${encodeURIComponent('注音符号,台湾華語')}`

  return (
    <div className="share-row">
      <button className="share-btn" onClick={handleShare}>
        {copied ? '✅ コピーしました' : '🔗 このアプリをシェア'}
      </button>
      <a className="share-btn" href={xUrl} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent('share', { method: 'x' })}>
        𝕏 でポスト
      </a>
    </div>
  )
}
