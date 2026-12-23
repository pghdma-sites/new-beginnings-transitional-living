import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import icon from 'astro-icon';
import { withLastmod } from './scripts/sitemap-lastmod.mjs';

export default defineConfig({
  site: 'https://newbeginningspgh.org',
  output: 'static',
  trailingSlash: 'always',
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  integrations: [
    icon({ include: { lucide: ['*'] } }),
    sitemap({
      serialize: withLastmod,
      filter: (page) => ![
        '/board/',
        '/mens-housing/',
        '/womens-housing/',
        '/transparency/',
      ].includes(new URL(page).pathname),
    }),
  ],
  build: { format: 'directory', assets: '_astro', inlineStylesheets: 'always' },
  vite: { build: { assetsInlineLimit: 0 } }
});
