export type Lang = 'zh' | 'en';
/** 网站名，两种语言都用这个。仓库、域名和插件仍叫 keynes-skills。 */
export const siteName = 'Wait, What?';
export const langs: Lang[] = ['zh', 'en'];

/** 中文在根路径，英文在 /en/。 */
export const url = (lang: Lang, path = '/') => (lang === 'en' ? `/en${path}` : path);
export const langPaths = () => [{ params: { lang: undefined }, props: { lang: 'zh' as Lang } }, { params: { lang: 'en' }, props: { lang: 'en' as Lang } }];

export const ui = {
  zh: {
    workflow: '工作流', skills: '我用的 skill', skip: '跳到正文', theme: '深色主题', otherLang: 'EN', otherLangLabel: 'Read in English',
    contents: '目录', copy: '复制', copied: '已复制', copyFail: '请手动复制', prompt: '对 AI 说', top: '最推荐的', must: '强推', more: '我还用这些工具',
    home: '我的主页', credit: '大多数 skill 是别人写的，出处标在每张卡片上。',
    skillsLead: 'skill 是一份写好的说明，AI 读了就知道这类事该怎么做。', skillsSee: '它们怎么串起来用，看',
    favorites: '我常用的', favoritesNote: '这些请到原作者那里安装。', trials: '试用中的', trialsNote: '我觉得对路，但还没用够。前三类收在仓库里，可以',
    installAgent: '让 Agent 帮我安装收录的 skill ↓', installAll: '一次装好', elsewhere: '要到原作者那里安装', install: '安装',
    flow: { label: '强模型想清楚并拆活，几个快模型同时做，另一家的模型来查，有问题就退回去修', think: '想', build: '做', check: '查', back: '有问题，退回去修' },
  },
  en: {
    workflow: 'Workflow', skills: 'Skills', skip: 'Skip to content', theme: 'Dark theme', otherLang: '中', otherLangLabel: '阅读中文版',
    contents: 'Contents', copy: 'Copy', copied: 'Copied', copyFail: 'Copy it by hand', prompt: 'say this to the AI', top: 'What I recommend most', must: 'Top pick', more: 'Other tools I use',
    home: 'My site', credit: 'Most of these skills were written by other people. Credits are on each card.',
    skillsLead: 'A skill is a set of written instructions. Once the AI reads it, it knows how to do that kind of thing.', skillsSee: 'To see how they fit together, read',
    favorites: 'The ones I use a lot', favoritesNote: 'Install these from their authors.', trials: 'On trial', trialsNote: "They feel right to me, but I haven't used them enough yet. The first three groups are in this repo, and you can",
    installAgent: 'Install bundled skills with an agent ↓', installAll: 'install them all at once', elsewhere: 'Install from their authors', install: 'Install',
    flow: { label: 'A strong model thinks and splits the work, fast models build in parallel, a model from another company checks, and problems go back to be fixed', think: 'Think', build: 'Build', check: 'Check', back: 'Problems go back' },
  },
};
