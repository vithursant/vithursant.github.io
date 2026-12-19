import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import remarkReadingTime from './src/plugins/remark-reading-time.mjs';
import rehypeFigures from './src/plugins/rehype-figures.mjs';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  site: 'https://vithursant.com',
  trailingSlash: 'always',
  // Inline the (small) stylesheets so no CSS request blocks first paint.
  build: { inlineStylesheets: 'always' },
  // Old URLs from the Jekyll site.
  redirects: {
    '/cv/': '/experience/',
    '/blog/': '/writing/',
  },
  markdown: {
    // Token colours come from the --astro-code-* variables in src/styles/global.css.
    shikiConfig: { theme: 'css-variables' },
    processor: unified({
      remarkPlugins: [remarkMath, remarkReadingTime],
      rehypePlugins: [[rehypeKatex, { strict: false }], rehypeFigures],
    }),
  },
});
