/* global process */
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'node:fs'
import path from 'node:path'
import { CONTENT_META } from './src/content/meta.js'

// Canonical site URL: set VITE_SITE_URL, or rely on Vercel's production URL.
function resolveSiteUrl(env) {
  const explicit = env.VITE_SITE_URL || process.env.VITE_SITE_URL
  if (explicit) return explicit.replace(/\/$/, '')
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL
  return vercel ? `https://${vercel}` : ''
}

function seoPlugin(siteUrl) {
  return {
    name: 'seo-site-url',
    transformIndexHtml: html => html.replaceAll('__SITE_URL__', siteUrl),
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n${siteUrl ? `\nSitemap: ${siteUrl}/sitemap.xml\n` : ''}`,
      })
      if (siteUrl) {
        this.emitFile({
          type: 'asset',
          fileName: 'sitemap.xml',
          source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${['/', ...CONTENT_META.map(m => m.path)].map(p => `  <url><loc>${siteUrl}${p}</loc></url>\n`).join('')}</urlset>\n`,
        })
      }
    },
  }
}

const escapeAttr = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;')

// Renders each content page to static HTML at build time so crawlers see real text.
function prerenderPlugin(siteUrl) {
  let outDir = 'dist'
  let root = process.cwd()
  return {
    name: 'prerender-content',
    apply: 'build',
    configResolved(cfg) { outDir = path.resolve(cfg.root, cfg.build.outDir); root = cfg.root },
    async closeBundle() {
      const { createServer } = await import('vite')
      const server = await createServer({ root, appType: 'custom', server: { middlewareMode: true }, logLevel: 'error', configFile: false, plugins: [react()] })
      try {
        const { ContentPage } = await server.ssrLoadModule('/src/content/pages.jsx')
        const { renderToString } = await import('react-dom/server')
        const { createElement } = await import('react')
        const template = fs.readFileSync(path.join(outDir, 'index.html'), 'utf8')
        for (const meta of CONTENT_META) {
          const url = `${siteUrl}${meta.path}`
          const body = renderToString(createElement(ContentPage, { meta, allMeta: CONTENT_META }))
          let html = template
            .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeAttr(meta.title)}</title>`)
            .replace(/(<meta name="description" content=")[^"]*(")/, `$1${escapeAttr(meta.description)}$2`)
            .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`)
            .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`)
            .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${escapeAttr(meta.title)}$2`)
            .replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${escapeAttr(meta.description)}$2`)
            .replace(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${escapeAttr(meta.title)}$2`)
            .replace(/(<meta name="twitter:description" content=")[^"]*(")/, `$1${escapeAttr(meta.description)}$2`)
            .replace('<div id="root"></div>', `<div id="root">${body}</div>`)
          const dir = path.join(outDir, meta.path)
          fs.mkdirSync(dir, { recursive: true })
          fs.writeFileSync(path.join(dir, 'index.html'), html)
        }
      } finally {
        await server.close()
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const siteUrl = resolveSiteUrl(loadEnv(mode, process.cwd(), ''))
  return { plugins: [react(), seoPlugin(siteUrl), prerenderPlugin(siteUrl)] }
})
