import { getEntry } from 'astro:content';
import { url, type Lang } from './i18n';

const REPO = 'https://github.com/Keyneswu/keynes-skills/blob/main/';

/** 把仓库里的相对链接换成网站链接；网站上没有的指向 GitHub。 */
export function rewrite(href: string, lang: Lang) {
  if (/^(https?:|#|mailto:)/.test(href)) return href;
  const skill = href.match(/^skills\/[^/]+\/([^/]+)\//);
  if (skill) return url(lang, `/skills/#${skill[1]}`);
  if (/^workflow(\.en)?\.md$/.test(href)) return url(lang);
  const tool = href.match(/^(?:tools\/)?([a-z][\w-]*)(\.en)?\.md$/);
  return tool ? url(lang, `/tools/${tool[1]}/`) : REPO + href;
}

export async function getDoc(name: string, lang: Lang) {
  // README 默认是英文，中文版是 README.zh.md；其他文档默认是中文，英文版是 .en.md
  const id = name === 'README' ? (lang === 'en' ? name : `${name}.zh`) : lang === 'en' ? `${name}.en` : name;
  const entry = await getEntry('docs', id);
  if (!entry?.rendered) throw new Error(`读不到 ${id}.md`);
  const html = entry.rendered.html.replace(/href="([^"]+)"/g, (_, h) => `href="${rewrite(h, lang)}"`);
  const headings = (entry.rendered.metadata?.headings ?? []) as { depth: number; slug: string; text: string }[];
  return { html, headings, title: headings.find((h) => h.depth === 1)?.text ?? id };
}

/** 取某个二级标题下面的内容，不含标题。 */
export function section(html: string, title: string) {
  const part = html.split(/<h2[^>]*>/).find((p) => p.startsWith(`${title}</h2>`));
  if (!part) throw new Error(`README 里找不到“${title}”`);
  return part.slice(part.indexOf('</h2>') + 5);
}
