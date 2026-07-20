import { writeFileSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const siteUrl = process.env.VITE_SITE_URL || 'https://best-ai-for.netlify.app'

const baseRoutes = [
  '/',
  '/guides',
  '/about',
  '/contact',
  '/privacy',
  '/scene/coding',
  '/scene/writing',
  '/scene/math',
  '/compare/coding',
  '/compare/writing',
  '/compare/math',
  '/how-to/ai-coding-guide',
  '/how-to/ai-writing-guide',
  '/how-to/ai-math-guide',
]

// Long-tail routes extracted from longtail.ts at build time
const longtailRoutes = [
  // Coding topics
  '/best-ai-for-coding/python', '/best-ai-for-coding/javascript', '/best-ai-for-coding/java',
  '/best-ai-for-coding/react', '/best-ai-for-coding/sql', '/best-ai-for-coding/debugging',
  '/best-ai-for-coding/web-development', '/best-ai-for-coding/typescript',
  '/best-ai-for-coding/api-development', '/best-ai-for-coding/data-science',
  '/best-ai-for-coding/mobile-app', '/best-ai-for-coding/csharp',
  // Writing topics
  '/best-ai-for-writing/essays', '/best-ai-for-writing/emails', '/best-ai-for-writing/blog-posts',
  '/best-ai-for-writing/resume', '/best-ai-for-writing/cover-letter', '/best-ai-for-writing/social-media',
  '/best-ai-for-writing/copywriting', '/best-ai-for-writing/academic-writing',
  '/best-ai-for-writing/creative-writing', '/best-ai-for-writing/grammar',
  // Math topics
  '/best-ai-for-math/homework', '/best-ai-for-math/calculus', '/best-ai-for-math/algebra',
  '/best-ai-for-math/statistics', '/best-ai-for-math/geometry', '/best-ai-for-math/word-problems',
  '/best-ai-for-math/step-by-step', '/best-ai-for-math/high-school',
  // Versus pages
  '/vs/chatgpt-vs-claude', '/vs/chatgpt-vs-gemini', '/vs/claude-vs-gemini',
  '/vs/cursor-vs-copilot', '/vs/chatgpt-vs-copilot', '/vs/wolfram-vs-chatgpt',
  '/vs/photomath-vs-symbolab', '/vs/grammarly-vs-chatgpt', '/vs/claude-vs-chatgpt-writing',
  '/vs/deepseek-vs-chatgpt', '/vs/jasper-vs-chatgpt', '/vs/chatgpt-vs-claude-math',
]

const routes = [...baseRoutes, ...longtailRoutes]
const today = new Date().toISOString().split('T')[0]

function getPriority(path) {
  if (path === '/') return '1.0'
  if (path.startsWith('/scene')) return '0.9'
  if (path.startsWith('/best-ai-for')) return '0.8'
  if (path.startsWith('/vs')) return '0.8'
  if (path === '/guides') return '0.9'
  if (path === '/about' || path === '/contact' || path === '/privacy') return '0.4'
  return '0.7'
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(
    (path) => `  <url>
    <loc>${siteUrl}${path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${path === '/' ? 'weekly' : 'monthly'}</changefreq>
    <priority>${getPriority(path)}</priority>
  </url>`,
  )
  .join('\n')}
</urlset>
`

const outPath = resolve(__dirname, '../public/sitemap.xml')
writeFileSync(outPath, sitemap)
console.log(`Sitemap generated: ${outPath} (${routes.length} URLs)`)
