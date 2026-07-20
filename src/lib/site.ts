export const SITE_NAME = 'Best AI For'
export const SITE_URL = import.meta.env.VITE_SITE_URL || 'https://best-ai-for.netlify.app'
export const SITE_DESCRIPTION =
  'Compare the best AI tools for coding, writing, math, and image generation. Run side-by-side live tests and find the right AI for your task.'
export const SITE_KEYWORDS =
  'best ai for coding, best ai for writing, best ai for math, best ai for image generation, ai tool comparison, ai compare'

export function absoluteUrl(path: string): string {
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`
}
