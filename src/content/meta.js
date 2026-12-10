// Plain-JS page metadata, shared by the app, the prerenderer and the sitemap.
export const CONTENT_META = [
  {
    path: '/what-is-bopomofo/',
    title: 'ボポモフォ(注音符号)とは?読み方・歴史・覚え方をやさしく解説',
    description: 'ボポモフォ(注音符号、ㄅㄆㄇㄈ)とは、台湾で使われる中国語の発音記号です。名前の由来、全37文字の構成、ピンインとの違い、日本人向けの覚え方を解説します。',
    h1: 'ボポモフォ(注音符号)とは?',
  },
  {
    path: '/zhuyin-list/',
    title: '注音符号一覧表(ピンイン対応つき)｜ㄅㄆㄇㄈ全37文字',
    description: '注音符号ㄅㄆㄇㄈ全37文字を、声母・介音・韻母に分けてピンインと対応させた一覧表です。台湾華語の発音学習の最初に確認できます。',
    h1: '注音符号一覧表(ピンイン対応)',
  },
  {
    path: '/tones/',
    title: '台湾華語の声調と声調記号(ˊ ˇ ˋ ˙)の読み方・覚え方',
    description: '台湾華語の4つの声調と軽声を、注音の声調記号(ˊ ˇ ˋ ˙)の書き方とピンインの違い、例(媽・麻・馬・罵・嗎)で解説します。',
    h1: '声調と声調記号の読み方',
  },
  {
    path: '/input-method/',
    title: '注音入力のやり方｜Mac・Windows・スマホの設定とキー配列表',
    description: 'パソコンやスマホで注音(ボポモフォ)入力を使えるようにする設定方法と、標準配列のキー対応表をまとめました。台湾華語のタイピング練習に。',
    h1: '注音入力の設定とキー配列',
  },
]

export function findContentMeta(pathname) {
  const p = pathname.endsWith('/') ? pathname : pathname + '/'
  return CONTENT_META.find(m => m.path === p) || null
}
