// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://drawinging.com',
  output: 'static',
  trailingSlash: 'always',
  compressHTML: true,
  build: {
    format: 'directory',
    inlineStylesheets: 'auto',
  },
  integrations: [
    sitemap({
      filter: (page) =>
        !page.includes('/search') &&
        !page.includes('/404') &&
        !page.includes('/dev/') &&
        !['kitten-drawing','husky-drawing','triceratops-drawing','paw-print-drawing','capybara-drawing','panda-drawing-easy','rooster-drawing','corgi-drawing','ferret-drawing','beaver-drawing','cat-paw-drawing','horse-head-drawing','snow-leopard-drawing','leopard-drawing','lamb-drawing','cow-skull-drawing','cobra-drawing','deer-skull-drawing','cartoon-dog-drawing','rhino-drawing','elk-drawing','grizzly-bear-drawing','bobcat-drawing','bearded-dragon-drawing','pitbull-drawing','spinosaurus-drawing','chihuahua-drawing','french-bulldog-drawing','armadillo-drawing','llama-drawing'].some((s) => page.includes('/' + s + '/')),
      changefreq: 'weekly',
      priority: 0.7,
      lastmod: new Date(),
    }),
  ],
  vite: {
    build: {
      cssMinify: true,
    },
  },
});
