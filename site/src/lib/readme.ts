// 从仓库根目录的 README 表格里取 skill 和工具。中英文两份的结构必须一致。
import zhMd from '../../../README.zh.md?raw';
import enMd from '../../../README.md?raw';
import { rewrite } from './docs';
import type { Lang } from './i18n';

export type Item = { name: string; href: string; by: string; must: boolean; when: string; what: string };
export type Group = { title: string; items: Item[] };

const plain = (s: string) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/[`*]/g, '').trim();
const MINE = /自己写的|my own/, TRIAL = /[，,]?\s*(试用中|on trial)/, MUST = /强推|top pick/;

function parse(md: string, lang: Lang) {
  const featured: Item[] = [], favorites: Item[] = [], trials: Item[] = [], tools: Item[] = [], collected: Group[] = [];
  const authors: Record<string, string> = {};
  let top = 0, costNote = '';
  let group: Group = { title: '', items: [] };

  for (const line of md.split(/\r?\n/)) {
    if (line.startsWith('## ')) top++;
    const heading = line.match(/^### (.+)/);
    if (heading) group = { title: heading[1].trim(), items: [] };
    if (/^arena(、|, )interrogate/.test(line)) costNote = plain(line);

    const credit = line.match(/^- (.+?)(?: ?的 |, )\[[^\]]+\]\([^)]+\)[：:]\s*(.+)[。.]$/);
    if (credit) for (const n of credit[2].split(/、|, /)) authors[n] = credit[1].trim();

    const row = line.match(/^\| \[([^\]]+)\]\(([^)]+)\)([^|]*)\|(.+)\|\s*$/);
    if (!row) continue;
    const [, name, link, rawNote, rest] = row;
    const note = rawNote.replace(/^\s*[（(]|[）)]\s*$/g, '').trim();
    const cells = rest.split(' | ').map(plain);
    const item: Item = { name, href: rewrite(link, lang), by: note.replace(TRIAL, ''), must: MUST.test(note), when: cells[0], what: cells[1] ?? '' };

    if (top === 1) featured.push({ ...item, by: '' }); // 第一个二级标题就是最推荐的
    else if (link.startsWith('skills/')) {
      if (!group.items.length) collected.push(group);
      group.items.push({ ...item, href: `https://github.com/Keyneswu/keynes-skills/blob/main/${link}` });
    } else if (link.startsWith('tools/')) tools.push(item);
    else (TRIAL.test(note) ? trials : favorites).push({ ...item, by: item.by || link.split('/')[3] }); // 没写作者的，用 GitHub 用户名
  }
  for (const i of collected.flatMap((g) => g.items)) {
    if (!MINE.test(i.by)) i.by = authors[i.name];
    if (!i.by) throw new Error(`README（${lang}）没写 ${i.name} 的作者`);
  }
  return { featured, favorites, trials, tools, collected, costNote };
}

export const readme = { zh: parse(zhMd, 'zh'), en: parse(enMd, 'en') };

// 两份 README 漏了哪个 skill，构建时就报错
const names = (r: (typeof readme)['zh']) => [...r.collected.flatMap((g) => g.items), ...r.favorites, ...r.trials].map((i) => i.name).join();
if (names(readme.zh) !== names(readme.en)) throw new Error('README.md 和 README.zh.md 收录的 skill 不一致');
