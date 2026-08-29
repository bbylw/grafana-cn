import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { toLite, sectionOf } from '../data/sections';

/** 全文检索索引:构建期生成静态 JSON,搜索页在客户端拉取 */
export const GET: APIRoute = async () => {
  const docs = await getCollection('docs', ({ data }) => !data.draft);

  const items = docs.map((entry) => {
    const lite = toLite(entry);
    const meta = sectionOf(lite.section);
    const body = (entry.body ?? '')
      .replace(/```[\s\S]*?```/g, ' ') // 去掉代码块
      .replace(/^\s*import\s.+$/gm, ' ')
      .replace(/[#>*`_|!\[\]()]/g, ' ') // 去掉 Markdown 标记
      .replace(/\s+/g, ' ')
      .trim();
    return {
      t: lite.title,
      d: lite.description,
      u: lite.url,
      s: meta.zh,
      n: meta.num,
      b: body,
    };
  });

  return new Response(JSON.stringify(items), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
