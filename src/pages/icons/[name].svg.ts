import type { APIRoute, GetStaticPaths } from 'astro'
import { getIconFile, getIconFileSvg } from '@/lib/icon-files'
import { deviconIconSlugs } from '@/lib/technologies'

export const getStaticPaths = (() =>
  deviconIconSlugs
    .filter((name) => getIconFile(name))
    .map((name) => ({ params: { name } }))) satisfies GetStaticPaths

export const GET: APIRoute = ({ params }) => {
  const svg = getIconFileSvg(params.name ?? '')

  if (!svg) return new Response(null, { status: 404 })

  return new Response(svg, {
    headers: { 'Content-Type': 'image/svg+xml; charset=utf-8' },
  })
}
