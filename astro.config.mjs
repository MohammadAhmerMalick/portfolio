// @ts-check

import sitemap from '@astrojs/sitemap'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'astro/config'
import icon from 'astro-icon'
import { site } from './src/lib/site.ts'
import { cooliconTechSlugs, deviconIconSlugs } from './src/lib/technologies.ts'

// https://astro.build/config
export default defineConfig({
  integrations: [
    icon({
      include: {
        coolicons: [
          'menu',
          'close',
          'arrow-right',
          'download',
          'chevron-left',
          'chevron-right',
          'chevron-up',
          'whatsapp',
          'phone-call',
          'linkedin',
          'github',
          'mail',
          'chat',
          'copy',
          'check',
          'sun',
          'moon',
          ...cooliconTechSlugs,
        ],
        devicon: [...deviconIconSlugs],
      },
    }),
    sitemap({
      filter: (page) => !new URL(page).pathname.startsWith('/404'),
    }),
  ],
  site: site.url,
  trailingSlash: 'always',

  vite: {
    plugins: [tailwindcss()],
  },
})
