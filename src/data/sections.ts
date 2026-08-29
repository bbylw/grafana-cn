/** 栏目(Section)元数据:驱动侧栏、栏目页与首页栏目栅格。编号用 01~09 阿拉伯数字 */
export interface SectionMeta {
  slug: string;
  zh: string;
  en: string;
  num: string;
  blurb: string;
  order: number;
}

export const sections: SectionMeta[] = [
  { slug: 'intro',        zh: '认识 Grafana',     en: 'Introduction', num: '01', blurb: '它是什么、能做什么、由哪些概念组成。', order: 1 },
  { slug: 'install',      zh: '安装部署',         en: 'Install',      num: '02', blurb: '从 Docker 到发行版包,再到 Kubernetes。', order: 2 },
  { slug: 'setup',        zh: '配置与安全',       en: 'Configure',    num: '03', blurb: 'grafana.ini、环境变量与生产加固。', order: 3 },
  { slug: 'org',          zh: '组织与权限',       en: 'Access',       num: '04', blurb: '组织、用户、团队与角色访问控制。', order: 4 },
  { slug: 'datasources',  zh: '数据源',           en: 'Data Sources', num: '05', blurb: '连接指标、日志、链路与数据库。', order: 5 },
  { slug: 'dashboards',   zh: '仪表盘与可视化',   en: 'Dashboards',   num: '06', blurb: '面板、变量、变换与分享的全部细节。', order: 6 },
  { slug: 'explore',      zh: '数据探索',         en: 'Explore',      num: '07', blurb: '即席查询指标、日志与链路。', order: 7 },
  { slug: 'alerting',     zh: '告警与通知',       en: 'Alerting',     num: '08', blurb: '规则、路由、联系点与静默。', order: 8 },
  { slug: 'advanced',     zh: '进阶与生态',       en: 'Beyond',       num: '09', blurb: '插件、API、迁移与故障排查。', order: 9 },
];

export function sectionOf(slug: string): SectionMeta {
  const hit = sections.find((s) => s.slug === slug);
  if (!hit) throw new Error(`未知栏目: ${slug}`);
  return hit;
}

/** 上一页/下一页链接(文章页与栏目页共用) */
export interface NavLink {
  title: string;
  url: string;
  kicker?: string;
}

export interface DocsEntryLite {
  id: string;
  section: string;
  slug: string;
  title: string;
  description: string;
  order: number;
  url: string;
}

/** 把 content collection 的条目压平成导航友好的结构 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function toLite(entry: any): DocsEntryLite {
  const [section, ...rest] = entry.id.split('/').slice(1); // id: docs/<section>/<slug>
  const slug = rest.join('/');
  return {
    id: entry.id,
    section,
    slug,
    title: entry.data.title,
    description: entry.data.description,
    order: entry.data.order,
    url: `/docs/${section}/${slug}/`,
  };
}

export function sortEntries(entries: DocsEntryLite[]): DocsEntryLite[] {
  return [...entries].sort((a, b) =>
    a.order - b.order ||
    sectionOf(a.section).order - sectionOf(b.section).order ||
    a.slug.localeCompare(b.slug),
  );
}

export function entriesInSection(entries: DocsEntryLite[], section: string): DocsEntryLite[] {
  return sortEntries(entries.filter((e) => e.section === section));
}

/** 全站在侧栏/上一篇下一篇意义上的平铺顺序 */
export function flatOrder(entries: DocsEntryLite[]): DocsEntryLite[] {
  return [...entries].sort((a, b) =>
    sectionOf(a.section).order - sectionOf(b.section).order || a.order - b.order || a.slug.localeCompare(b.slug),
  );
}
