export const SITE_NAME = 'Best AI For'
export const SITE_URL = import.meta.env.VITE_SITE_URL || 'https://best-ai-for.netlify.app'
export const SITE_DESCRIPTION =
  'We run the same prompt through multiple AI tools and show you the results. Pick a scenario (coding, writing, or math) and see which assistant actually fits your task.'
export const SITE_KEYWORDS =
  'best ai for coding, best ai for writing, best ai for math, ai tool comparison, ai compare'
export const CONTACT_EMAIL = 'zhuhuafan@gmail.com'

export function absoluteUrl(path: string): string {
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`
}
