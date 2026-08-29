// 中文文档标点规范化:正文中的半角逗号/冒号/分号/问号/叹号/括号在紧邻 CJK 字符时转全角。
// 保护:围栏代码块、行内代码、markdown 链接 URL、裸 URL。
// 用法: bun run scripts/fix-punct.ts "src/content/docs/...glob..."
import { glob } from 'node:fs/promises';
import { readFileSync, writeFileSync } from 'node:fs';

const FULL: Record<string, string> = {
  ',': '，', ':': '：', ';': '；', '?': '？', '!': '！', '(': '（', ')': '）',
};
const isCJK = (ch: string) =>
  !!ch && /[　-〿㐀-豈-﫿＀-￯「」『』]/.test(ch);

function convertSegment(s: string): string {
  return s.replace(/[,;:?!()]/g, (m, i) => {
    const prev = s[i - 1] ?? '';
    const next = s[i + 1] ?? '';
    if (!isCJK(prev) && !isCJK(next)) return m;
    if (m === ':' && /[0-9a-zA-Z]/.test(next) && !isCJK(prev)) return m; // 数字/英文前的冒号保守不动
    if (m === '(' && prev && /[A-Za-z0-9_)\]}]/.test(prev) && !isCJK(next)) return m; // 函数调用式
    if (m === ')' && /[A-Za-z0-9_]/.test(next) && !isCJK(prev)) return m;
    return FULL[m];
  });
}

const PROTECT = /(https?:\/\/[^\s)）|]+|\]\([^)]*\))/g;

function convertOutsideCode(line: string): string {
  return line
    .split(/(`[^`]+`)/) // 行内代码分片,奇数片为代码
    .map((part, i) => {
      if (i % 2 === 1) return part;
      return part
        .split(PROTECT)
        .map((seg, j) => (j % 2 === 1 ? seg : convertSegment(seg)))
        .join('');
    })
    .join('');
}

function convert(text: string): string {
  const lines = text.split('\n');
  let inFence = false;
  return lines
    .map((line) => {
      if (/^\s*(```|~~~)/.test(line)) {
        inFence = !inFence;
        return line;
      }
      if (inFence) return line;
      return convertOutsideCode(line);
    })
    .join('\n');
}

const pattern = process.argv[2];
if (!pattern) {
  console.error('用法: bun run scripts/fix-punct.ts "src/content/docs/**/*.md"');
  process.exit(1);
}
let changed = 0;
for await (const f of glob(pattern)) {
  const src = readFileSync(f, 'utf8');
  const out = convert(src);
  if (out !== src) {
    writeFileSync(f, out);
    changed++;
    console.log('fixed:', f);
  }
}
console.log(`变更 ${changed} 个文件`);
