// 内链校验:扫描全站 /docs/<栏目>/<slug>/ 链接,对照实际文章文件报告断链。
// 用法(项目根目录): bun run scripts/check-links.ts
import { Glob } from 'bun';
import { readFileSync } from 'node:fs';

const norm = (p: string) => p.replace(/\\/g, '/');

const pages = new Set<string>();
for (const f of new Glob('src/content/docs/**/*.md').scanSync()) {
  pages.add(`/docs/${norm(f).replace('src/content/docs/', '').replace(/\.md$/, '')}/`);
}

const linkRe = /\/docs\/[a-z0-9-]+\/[a-z0-9-]+\/?/g;
const files = [
  ...Array.from(new Glob('src/content/docs/**/*.md').scanSync()),
  ...Array.from(new Glob('src/pages/**/*.astro').scanSync()),
];
let broken = 0;
for (const f of files) {
  // 先剔除绝对 URL,避免把 https://grafana.com/docs/... 误判为站内链接
  const text = readFileSync(f, 'utf8').replace(/https?:\/\/\S+/g, '');
  for (const m of text.matchAll(linkRe)) {
    const url = m[0].endsWith('/') ? m[0] : `${m[0]}/`;
    if (!pages.has(url)) {
      broken++;
      console.log('断链:', url, '←', norm(f));
    }
  }
}
console.log(`文章 ${pages.size} 篇,断链 ${broken} 处`);
process.exit(broken ? 1 : 0);
