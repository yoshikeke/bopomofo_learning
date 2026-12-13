import { trackEvent } from '../utils/analytics'

const SAMPLES = [
  { label: '你好嗎？', text: '你好嗎？' },
  { label: '謝謝你', text: '謝謝你' },
  { label: '我想學中文', text: '我想學中文' },
  { label: '今天天氣很好', text: '今天天氣很好' },
]

const STEPS = [
  { icon: '✍️', title: '入力する', body: '漢字を打つ・教科書やメニューの写真を撮る・日本語を入れる、のどれかでOK' },
  { icon: '🔤', title: '注音に変換', body: '声調ごとに色分け。ピンインと日本語訳も一緒に表示' },
  { icon: '🔊', title: '聞いて練習', body: '音声で再生。文字をタップすれば1文字ずつ確認できます' },
]

export default function Intro({ onTry }) {
  return (
    <section className="intro">
      <h2 className="intro-title">台湾華語の注音符号(ㄅㄆㄇㄈ)を、読んで聞いて覚える</h2>
      <ol className="intro-steps">
        {STEPS.map(s => (
          <li key={s.title} className="intro-step">
            <span className="intro-step-icon" aria-hidden="true">{s.icon}</span>
            <strong>{s.title}</strong>
            <span>{s.body}</span>
          </li>
        ))}
      </ol>
      <div className="intro-try">
        <span className="intro-try-label">まずは例文で試す</span>
        <div className="intro-chips">
          {SAMPLES.map(s => (
            <button
              key={s.text}
              className="intro-chip"
              onClick={() => { trackEvent('try_sample', { text: s.text }); onTry(s.text) }}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
