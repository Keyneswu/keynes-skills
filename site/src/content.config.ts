import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';

// 内容都在仓库根目录，网站不另存一份。英文版的文件名以 .en.md 结尾。
export const collections = {
  docs: defineCollection({
    loader: glob({ base: '..', pattern: ['README*.md', 'workflow*.md', 'tools/*.md'], generateId: ({ entry }) => entry.replace(/\.md$/, '') }),
  }),
};
