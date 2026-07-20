import { writeFileSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const siteUrl = process.env.VITE_SITE_URL || 'https://best-ai-for.netlify.app'

const hiddenScenarios = new Set(['image'])

const routes = [
  '/',
  '/scene/coding',
  '/scene/writing',
  '/scene/math',
  '/compare/coding',
  '/compare/writing',
  '/compare/math',
  '/how-to/ai-coding-guide',
  '/how-to/ai-writing-guide',
  '/how-to/ai-math-guide',
].filter((path) => {
  for (const id of hiddenScenarios) {
    if (path.includes(id)) return false
  }
  return true
})

const today = new Date().toISOString().split('T')[0]

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(
    (path) => `  <url>
    <loc>${siteUrl}${path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${path === '/' ? 'weekly' : 'monthly'}</changefreq>
    <priority>${path === '/' ? '1.0' : path.startsWith('/scene') ? '0.9' : '0.8'}</priority>
  </url>`,
  )
  .join('\n')}
</urlset>
`

const outPath = resolve(__dirname, '../public/sitemap.xml')
writeFileSync(outPath, sitemap)
console.log(`Sitemap generated: ${outPath} (${routes.length} URLs)`)
