import { INITIALS, MEDIALS, FINALS, TONE_EXAMPLES, KEY_ROWS } from './data'

function SymbolTable({ rows, head }) {
  return (
    <table className="cp-table">
      <thead><tr><th>{head[0]}</th><th>{head[1]}</th></tr></thead>
      <tbody>{rows.map(([z, p]) => <tr key={z}><td className="cp-zy">{z}</td><td>{p}</td></tr>)}</tbody>
    </table>
  )
}

function WhatIs() {
  return (
    <>
      <p>
        <strong>ボポモフォ</strong>は、台湾で使われている中国語(台湾華語)の発音記号<strong>「注音符号」</strong>の通称です。
        英語では Bopomofo、または Zhuyin(注音)と呼ばれます。名前は、並び順の最初の4文字
        <strong>ㄅ(bo)・ㄆ(po)・ㄇ(mo)・ㄈ(fo)</strong>の読みをつなげたものです。
      </p>
      <h2>基本情報</h2>
      <ul>
        <li>文字数は<strong>37文字</strong>(声母21・介音3・韻母13)と、声調記号4つです。</li>
        <li>1910年代に中国で制定され、現在は主に<strong>台湾</strong>で使われています。台湾の小学校では最初に習います。</li>
        <li>台湾では辞書、絵本、教科書のふりがなとして使われるほか、パソコンやスマホの文字入力にも使われます。</li>
        <li>中国大陸ではローマ字の「ピンイン」が主流です。</li>
      </ul>
      <h2>ピンインとの違い</h2>
      <p>
        ピンインはアルファベットで発音を表し、注音符号は専用の記号で表します。どちらも同じ音を書くための仕組みで、
        <a href="/zhuyin-list/">注音符号一覧表</a>で対応を確認できます。
        台湾で暮らす・留学する・台湾の教材で学ぶなら、注音を読めると便利です。
      </p>
      <h2>日本人にとっての覚え方のコツ</h2>
      <ol>
        <li>最初から37文字を暗記せず、<strong>ㄅㄆㄇㄈ</strong>のように4〜5文字ずつ区切って覚える。</li>
        <li>文字単体ではなく、「ㄇㄚ(ま)」のように<strong>音節で声に出して</strong>覚える。</li>
        <li><a href="/tones/">声調</a>は後回しにせず、最初から色や記号と一緒に確認する。</li>
        <li>実際の文章に注音を付けて読む。漢字を入力するだけで注音が付く<a href="/">注音符号 学習アプリ</a>が使えます。</li>
      </ol>
    </>
  )
}

function ZhuyinList() {
  return (
    <>
      <p>
        注音符号は全37文字で、<strong>声母(頭の子音)</strong>、<strong>介音(間に入る音)</strong>、<strong>韻母(残りの母音・鼻音)</strong>の3つに分かれます。
        表のピンインは一般的な対応です。ピンインの綴りには、単独で使うときに変わる表記があります。
      </p>
      <h2>声母(21文字)</h2>
      <SymbolTable rows={INITIALS} head={['注音', 'ピンイン']} />
      <p className="cp-note">ㄓㄔㄕㄖㄗㄘㄙ は、単独で音節になるときに母音を付けずに書けます(例:ㄓ = zhi)。</p>
      <h2>介音(3文字)</h2>
      <SymbolTable rows={MEDIALS} head={['注音', 'ピンイン']} />
      <h2>韻母(13文字)</h2>
      <SymbolTable rows={FINALS} head={['注音', 'ピンイン']} />
      <h2>組み合わせの例</h2>
      <ul>
        <li>ㄋㄧˇ ㄏㄠˇ = nǐ hǎo(你好)</li>
        <li>ㄒㄧㄝˋ ˙ㄒㄧㄝ = xiè xie(謝謝)</li>
        <li>ㄨㄛˇ = wǒ(我)</li>
      </ul>
      <p>漢字を入れて実際の注音を見たいときは、<a href="/">変換アプリ</a>を使ってください。声調は<a href="/tones/">こちら</a>で解説しています。</p>
    </>
  )
}

function Tones() {
  return (
    <>
      <p>
        台湾華語には<strong>4つの声調</strong>と、軽く発音する<strong>軽声</strong>があります。同じ「ma」でも声調が違うと別の語になります。
        注音では、声調を音節の右上に付ける記号で示します(第一声は記号なし、軽声は音節の前に ˙)。
      </p>
      <table className="cp-table">
        <thead><tr><th>声調</th><th>記号</th><th>注音</th><th>ピンイン</th><th>例</th><th>音の特徴</th></tr></thead>
        <tbody>
          {TONE_EXAMPLES.map(t => (
            <tr key={t.name}>
              <td style={{ color: t.color, fontWeight: 700 }}>{t.name}</td>
              <td className="cp-zy">{t.mark}</td>
              <td className="cp-zy">{t.zhuyin}</td>
              <td>{t.pinyin}</td>
              <td>{t.han}</td>
              <td>{t.note}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <h2>覚え方のコツ</h2>
      <ul>
        <li>声調の記号は、声の高さの動きに近い形です(ˊ は上がる、ˋ は下がる)。</li>
        <li>第三声は、単語の途中では低く抑えるだけで終わらせることが多く、文末で下がってから上がります。</li>
        <li>最初は声調を色分けして目で覚えると定着しやすいです。このサイトの<a href="/">学習アプリ</a>では、声調ごとに色分けして表示し、音声も再生できます。</li>
      </ul>
      <p>文字の一覧は<a href="/zhuyin-list/">注音符号一覧表</a>を確認してください。</p>
    </>
  )
}

function InputMethod() {
  return (
    <>
      <p>台湾華語の学習では、注音で文字を入力できると、発音と漢字を結びつけやすくなります。設定は数分で終わります。</p>
      <h2>Mac</h2>
      <ol>
        <li>システム設定 → キーボード → 入力ソースの「編集…」を開く</li>
        <li>「+」から「中国語(繁体字)」→「注音」を追加</li>
        <li>メニューバーの入力メニューで切り替える</li>
      </ol>
      <h2>Windows</h2>
      <ol>
        <li>設定 → 時刻と言語 → 言語と地域 →「言語を追加」で「中国語(繁体字、台湾)」を追加</li>
        <li>オプションからキーボードで「Microsoft Bopomofo」を追加</li>
        <li>タスクバーの言語表示、または Windows+スペースで切り替える</li>
      </ol>
      <h2>iPhone / Android</h2>
      <p>キーボードの追加から「中国語(繁体字)- 注音」を選びます。iPhoneは「設定 → 一般 → キーボード」、Androidは Gboard の言語設定から追加できます。</p>
      <h2>標準配列のキー対応表</h2>
      <p>最も一般的な標準配列(大千式)です。スペースキーが第一声になります。</p>
      <div className="cp-keys">
        {KEY_ROWS.map((row, i) => (
          <div className="cp-keyrow" key={i} style={{ paddingLeft: i * 14 }}>
            {row.map(([k, z]) => (
              <span className="cp-key" key={k}><small>{k}</small><b>{z}</b></span>
            ))}
          </div>
        ))}
      </div>
      <p>入力を試す前に<a href="/zhuyin-list/">注音符号一覧表</a>で文字を確認すると、配列を覚えやすくなります。</p>
    </>
  )
}

const BODY = {
  '/what-is-bopomofo/': WhatIs,
  '/zhuyin-list/': ZhuyinList,
  '/tones/': Tones,
  '/input-method/': InputMethod,
}

export function ContentPage({ meta, allMeta }) {
  const Body = BODY[meta.path]
  return (
    <div className="cp">
      <header className="cp-header">
        <div className="cp-inner">
          <a className="cp-brand" href="/">ㄅㄆㄇㄈ 注音符號 学習アプリ</a>
          <a className="cp-cta" href="/">アプリで試す →</a>
        </div>
      </header>
      <main className="cp-inner cp-main">
        <h1>{meta.h1}</h1>
        <Body />
        <aside className="cp-box">
          <strong>漢字・写真・日本語から注音に変換できます</strong>
          <p>入力した文章に声調の色分けと音声を付けて練習できる、無料のWebアプリです。</p>
          <a className="cp-cta" href="/">注音符号 学習アプリを開く</a>
        </aside>
        <nav className="cp-related" aria-label="関連ページ">
          <strong>関連ページ</strong>
          <ul>
            {allMeta.filter(m => m.path !== meta.path).map(m => (
              <li key={m.path}><a href={m.path}>{m.h1}</a></li>
            ))}
          </ul>
        </nav>
      </main>
    </div>
  )
}
