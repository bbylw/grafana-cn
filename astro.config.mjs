// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://grafana.ndjp.net/',
  vite: {
    plugins: [tailwindcss()],
  },
  markdown: {
    // 明暗双主题代码高亮(亮色走 --shiki-light,暗色由 global.css 切到 --shiki-dark)
    shikiConfig: {
      themes: { light: 'vitesse-light', dark: 'vitesse-dark' },
    },
  },
});
