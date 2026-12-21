# grafana-cn 项目说明

「暖纸 · 讯橙」——Grafana 核心文档的中文改写站,中文技术刊物风,明暗双主题。

- 在线:https://grafana.ndjp.net
- 仓库:https://github.com/bbylw/grafana-cn(push main 自动部署)

## 技术栈

| 依赖 | 版本 | 用途 |
| --- | --- | --- |
| [Astro](https://astro.build) | 7.5.2 | 静态站点(内容集合 + 动态路由) |
| TypeScript | 7.1.2 | 组件与脚本类型 |
| Tailwind CSS | 4.3.5(`@tailwindcss/vite`) | 样式 |
| Bun | 1.5.0 | 包管理与运行 |
| Shiki(Astro 内置) | vitesse-light / vitesse-dark | 双主题代码高亮 |
| @fontsource-variable | Newsreader / Inter / JetBrains Mono / Noto Serif SC | 字体自托管 |

## 常用命令

```sh
bun install            # 安装依赖
bun run dev            # 开发服务器(可用 --background 后台模式)
bun run build          # 构建到 dist/
bun run preview        # 预览构建产物
bun run scripts/check-links.ts        # 内链校验
bun run scripts/fix-punct.ts "src/content/docs/**/*.md"  # 中文标点规范化
```

## 结构

```text
src/
├── content.config.ts        # 内容集合(schema: title/description/order/draft)
├── content/docs/<栏目>/<slug>.md   # 全部文章,9 栏目 52 篇
├── data/sections.ts         # 栏目元数据(九讲:01~09)驱动导航 + NavLink 类型
├── layouts/                 # BaseLayout(壳/SEO/增强脚本) / DocLayout(三栏文档页)
├── components/              # Header / Footer / Sidebar / TableOfContents
│                            # MobileNav(移动端抽屉) / Stamp(定制标识)
├── pages/                   # 首页 / search 搜索页 / docs 动态路由 / 404
│   ├── search-index.json.ts # 构建期生成的全文检索索引(零依赖)
│   └── sitemap.xml.ts       # 构建期生成的 sitemap(零依赖)
├── styles/global.css        # 「暖纸·讯橙」token + .doc-prose 排版
public/robots.txt            # 指向 /sitemap.xml
docs-authoring.md            # 写作规范与全站文章清单(新增文章先读它)
```

## 设计要点

- 暖纸底 + 方格纸纹,墨色取 Grafana 深夜蓝,强调色为讯橙 `#F46800`,辅以暮蓝与火羽黄。
- 品牌标识为定制「讯焰印」SVG(墨蓝方印 + 上升信号线 + 火羽点),不使用官方图形商标;favicon 带显式宽高。
- 明暗共用 CSS 变量,`.dark` 整体翻转,前置脚本防闪白;代码高亮随主题切换。
- 栏目编号用 01~09 阿拉伯数字(不用大写数字/罗马数字,避免阅读门槛),配四角括号装饰(corner-marks)与描边数字水印。
- 中文回退字体分两路:标题/正文走衬线(Noto Serif SC),UI 元素走系统无衬线(PingFang / 微软雅黑),避免界面掉进宋体。

## 交互与可用性

- **全站搜索** `/search/`:构建期生成 `search-index.json`,客户端匹配标题/导语/正文并高亮;`/` 聚焦、`↑↓` 选择、`Enter` 打开。
- **响应式导航**:桌面三栏(侧栏 + 正文 + 目录);`lg` 以下侧栏收进抽屉(MobileNav,含 Esc 关闭、滚动锁定、焦点回退),目录改为可折叠 `details`。
- **阅读辅助**:顶部阅读进度条、目录滚动联动高亮、回到顶部、标题锚点、代码块一键复制、宽表格横向滚动、外链新窗口。
- **无障碍/输出**:跳转到主内容链接、统一 `:focus-visible` 焦点环、`aria-current`、`prefers-reduced-motion` 降级、打印样式只留正文。
- **SEO**:canonical、OG/Twitter 卡片、按主题切换的 `theme-color`、`sitemap.xml` 与 `robots.txt`。

## 内容

依据 [grafana.com/docs](https://grafana.com/docs/) 最新结构(Overview/Learn)整理的中文改写,以 Grafana 13.4 为基准;非逐句翻译,内容版权归 Grafana Labs。新增/修订文章请遵循 `docs-authoring.md`。

## 部署

`.github/workflows/deploy.yml`:push main → Bun 1.5.0 + Node 22 构建 → 产物 `dist` 发布到 GitHub Pages;自定义域由 `public/CNAME` 与 Pages 设置维持(https://grafana.ndjp.net,HTTPS 强制)。
