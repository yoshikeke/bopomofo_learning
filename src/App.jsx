import { useState, useEffect } from 'react'
import InputPanel from './components/InputPanel'
import BopomofoDisplay from './components/BopomofoDisplay'
import PlaybackControls from './components/PlaybackControls'
import KeyboardGuideModal from './components/KeyboardGuideModal'
import PronunciationGuide from './pages/PronunciationGuide'
import { convertToBopomofo } from './utils/toBopomofo'
import { usePlayback } from './hooks/usePlayback'
import { translateToJapanese } from './utils/translate'
import { trackEvent } from './utils/analytics'
import ShareButtons from './components/ShareButtons'
import Intro from './components/Intro'
import { CONTENT_META } from './content/meta'
import { useInstallPrompt } from './hooks/useInstallPrompt'
import './App.css'

export default function App() {
  const [page, setPage] = useState('learn')
  const [items, setItems] = useState([])
  const [interval, setInterval_] = useState(800)
  const [showKbModal, setShowKbModal] = useState(false)
  const [originalText, setOriginalText] = useState('')
  const [japaneseText, setJapaneseText] = useState('')
  const [showPinyin, setShowPinyin] = useState(() => localStorage.getItem('showPinyin') !== 'false')

  const { canInstall, install } = useInstallPrompt()
  const { currentIndex, isPlaying, play, pause, stop, reset, prev, next, jumpTo } = usePlayback(items, interval)

  useEffect(() => {
    localStorage.setItem('showPinyin', showPinyin)
  }, [showPinyin])

  useEffect(() => {
    if (!originalText) return
    let cancelled = false
    translateToJapanese(originalText).then(result => {
      if (!cancelled) setJapaneseText(result)
    }).catch(() => {
      if (!cancelled) setJapaneseText('翻訳に失敗しました')
    })
    return () => { cancelled = true }
  }, [originalText])

  function handleConvert({ text, inputMode }) {
    if (!text.trim()) return
    reset()
    setOriginalText(text)
    setItems(convertToBopomofo(text))
    trackEvent('convert', { input_mode: inputMode || 'text', char_count: text.length })
  }

  const hasItems = items.length > 0
  const shownJapanese = originalText ? japaneseText : ''

  return (
    <div className="app">
      <header className="app-header">
        <div className="app-header-inner">
          <div>
            <h1>ㄅㄆㄇㄈ 注音符號 学習アプリ</h1>
            <p className="app-subtitle">漢字をボポモフォに変換して発音を練習</p>
          </div>
          <nav className="app-nav">
            <button
              className={`nav-btn ${page === 'learn' ? 'nav-btn--active' : ''}`}
              onClick={() => setPage('learn')}
            >
              📚 学習
            </button>
            <button
              className={`nav-btn ${page === 'guide' ? 'nav-btn--active' : ''}`}
              onClick={() => { stop(); setPage('guide'); trackEvent('page_view_guide') }}
            >
              🔤 発音ガイド
            </button>
            <button className="nav-btn" onClick={() => setShowKbModal(true)}>
              ⚙️ 便利な設定
            </button>
            {canInstall && (
              <button className="nav-btn" onClick={install}>
                📲 アプリに追加
              </button>
            )}
          </nav>
        </div>
      </header>

      <main className="app-main">
        {page === 'guide' ? (
          <PronunciationGuide />
        ) : (
          <>
            <section className="section-input">
              <InputPanel onConvert={handleConvert} />
            </section>

            {!hasItems && (
              <Intro onTry={text => handleConvert({ text, inputMode: 'sample' })} />
            )}

            {hasItems && (
              <>
                <section className="section-display">
                  <div className="tone-legend">
                    <span style={{ color: '#2563eb' }}>■ 1声</span>
                    <span style={{ color: '#16a34a' }}>■ 2声</span>
                    <span style={{ color: '#ea580c' }}>■ 3声</span>
                    <span style={{ color: '#dc2626' }}>■ 4声</span>
                    <span style={{ color: '#6b7280' }}>■ 軽声</span>
                    <span className="legend-hint">（文字をクリックで個別再生）</span>
                  </div>
                  <BopomofoDisplay
                    items={items}
                    currentIndex={currentIndex}
                    onClickChar={jumpTo}
                    showPinyin={showPinyin}
                  />
                </section>

                <section className="section-controls">
                  <PlaybackControls
                    isPlaying={isPlaying}
                    onPlay={() => { play(); trackEvent('playback_start') }}
                    onPause={pause}
                    onPrev={prev}
                    onNext={next}
                    interval={interval}
                    onIntervalChange={setInterval_}
                    disabled={!hasItems}
                  />
                </section>

                {shownJapanese && (
                  <section className="section-translation">
                    <div className="translation-box">
                      <span className="translation-label">日本語訳</span>
                      <p className="translation-text">{shownJapanese}</p>
                    </div>
                  </section>
                )}

                <ShareButtons text={originalText} />

                <div className="pinyin-toggle">
                  <label className="toggle-label">
                    <span>ピンイン表示</span>
                    <input type="checkbox" checked={showPinyin} onChange={e => { setShowPinyin(e.target.checked); trackEvent('toggle_pinyin', { enabled: e.target.checked }) }} />
                    <span className="toggle-slider" />
                  </label>
                </div>
              </>
            )}
          </>
        )}
      </main>

      <footer className="app-footer">
        <strong>注音符号を学ぶ</strong>
        <ul>
          {CONTENT_META.map(m => (
            <li key={m.path}><a href={m.path} onClick={() => trackEvent('footer_article_click', { path: m.path })}>{m.h1}</a></li>
          ))}
        </ul>
      </footer>

      {showKbModal && <KeyboardGuideModal onClose={() => setShowKbModal(false)} />}
    </div>
  )
}
