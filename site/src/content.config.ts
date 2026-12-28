import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';

// 内容都在仓库根目录，网站不另存一份。README 默认英文，中文版是 README.zh.md；其他文档的英文版以 .en.md 结尾。
export const collections = {
  docs: defineCollection({
    loader: glob({ base: '..', pattern: ['README*.md', 'workflow*.md', 'tools/*.md'], generateId: ({ entry }) => entry.replace(/\.md$/, '') }),
  }),
};
