import { icons as devicon } from '@iconify-json/devicon'
import { resolveTechnologyIcon } from '@/lib/technologies'

/**
 * Full-colour devicon logos with SVG markup larger than this are served as
 * cached files (`/icons/<name>.svg`) instead of being inlined into every page.
 * So are logos with gradients or masks (`url(#…)`) of any size: inlined, they
 * lose them when the first copy on the page is hidden, as it is on phones.
 * Icons that use `currentColor` always stay inline so they keep inheriting text colour.
 */
const INLINE_LIMIT = 8000

const getDeviconData = (name: string) =>
  Object.hasOwn(devicon.icons, name) ? devicon.icons[name] : undefined

/** Public path of the icon's file, or `undefined` if it should stay inline. */
export const getIconFile = (icon: string) => {
  const [set, name] = resolveTechnologyIcon(icon).split(':')
  if (set !== 'devicon' || !name) return undefined

  const body = getDeviconData(name)?.body
  if (!body || body.includes('currentColor')) return undefined
  if (body.length <= INLINE_LIMIT && !body.includes('url(#')) return undefined

  return `/icons/${name}.svg`
}

/** Standalone SVG document for a devicon icon. */
export const getIconFileSvg = (name: string) => {
  const data = getDeviconData(name)
  if (!data) return undefined

  const left = data.left ?? devicon.left ?? 0
  const top = data.top ?? devicon.top ?? 0
  const width = data.width ?? devicon.width ?? 16
  const height = data.height ?? devicon.height ?? 16

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${left} ${top} ${width} ${height}">${data.body}</svg>`
}

/** Black logos disappear on dark chips, so dark mode inverts them. Add new black logos here. */
const BLACK_LOGOS = [
  'cursor',
  'github',
  'nextjs',
  'oauth',
  'prisma',
  'vercel',
  'wordpress',
]

export const isBlackLogo = (icon: string) => BLACK_LOGOS.includes(icon)
