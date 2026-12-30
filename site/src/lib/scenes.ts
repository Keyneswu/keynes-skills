// 每个 skill 一张小图解，画布 320×150。
// 静止时就是完整的画面；进入视野时按 --i 的先后播放一遍。样式在 styles/scenes.css。
import type { Lang } from './i18n';

const at = (cls: string, i: number) => `class="${cls}" style="--i:${i}"`;
const box = (x: number, y: number, w: number, h: number, cls = '', i = 0, r = 6) => `<rect ${at(cls, i)} x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/>`;
const path = (d: string, cls = 'draw', i = 0) => `<path ${at(cls, i)} pathLength="1" d="${d}"/>`;
const text = (x: number, y: number, s: string, cls = '', i = 0, anchor = 'middle') => `<text ${at(cls, i)} x="${x}" y="${y}" text-anchor="${anchor}">${s}</text>`;
const dot = (x: number, y: number, r = 4, cls = 'solid', i = 0) => `<circle ${at(cls, i)} cx="${x}" cy="${y}" r="${r}"/>`;
const ok = (x: number, y: number, i = 0) => path(`M${x - 5} ${y}l4 4 7-8`, 'draw strong', i);
const no = (x: number, y: number, i = 0) => path(`M${x - 4} ${y - 4}l8 8m0-8l-8 8`, 'draw', i);
/** 用粗线条代表几行字 */
const rows = (x: number, y: number, widths: number[], gap = 13, cls = 'row', i = 0, step = 1) => widths.map((w, k) => path(`M${x} ${y + k * gap}h${w}`, cls, i + k * step)).join('');
const arrow = (x: number, y: number, w: number, i = 0) => path(`M${x} ${y}h${w}m-5 -4l5 4-5 4`, 'draw', i);
const bubble = (x: number, y: number, w: number, h: number, cls = '', i = 0) => box(x, y, w, h, cls, i, 10);

export const scenes: Record<string, (t: (zh: string, en: string) => string) => string> = {
  superpowers: (t) => bubble(30, 14, 178, 34) + text(44, 36, t('你更想要哪一种？', 'Which one do you want?'), '', 0, 'start')
    + ['A', 'B', 'C'].map((l, k) => box(110 + k * 64, 74, 52, 52, k === 1 ? 'pick' : 'in', 2 + k) + text(136 + k * 64, 105, l, k === 1 ? 'on-pick big' : 'in big', 2 + k)).join(''),
  'dispatching-parallel-agents': (t) => box(8, 57, 66, 36, 'chosen') + text(41, 80, t('分工', 'Assign'))
    + [t('对象', 'Reach'), t('设置', 'Setup'), t('维护', 'Upkeep')].map((label, k) => {
      const y = 27 + k * 48;
      return path(`M74 75H92V${y}H114`, 'draw', 1) + box(114, y - 16, 88, 32, 'in', 2 + k)
        + text(158, y + 5, label, 'in', 2 + k) + path(`M202 ${y}H220V75H238`, 'draw', 5);
    }).join('') + box(238, 57, 74, 36, 'pick', 6) + text(275, 80, t('讨论', 'Discuss'), 'on-pick', 6),
  'i-have-adhd': (t) => rows(40, 62, [240, 216, 232, 150], 17, 'row fade', 1, .3) + box(36, 18, 178, 26, 'pick rise', 3) + text(50, 36, t('重点放在最前面', 'The point comes first'), 'on-pick rise', 3, 'start'),
  OpenSpec: (t) => box(24, 26, 92, 98, 'chosen') + text(70, 53, t('规格', 'Spec'), 'big') + rows(40, 72, [60, 46, 54], 16, 'row', 0, .5) + arrow(124, 52, 62, 3) + arrow(124, 98, 62, 3)
    + box(196, 30, 100, 40, 'in', 4) + text(246, 55, t('做的人', 'Builder'), 'in', 4) + box(196, 80, 100, 40, 'in', 4) + text(246, 105, t('查的人', 'Checker'), 'in', 4),
  'humanizer-zh': () => text(160, 52, '综上所述，赋能高效协作', 'dim big', 0) + path('M62 47h196', 'draw strong', 2) + path('M160 66v22m-5-5l5 5 5-5', 'draw', 3) + text(160, 116, '大家一起做，更快', 'in big', 4),
  impeccable: () => box(80, 18, 160, 114) + [[94, 32, 132, 24, -9, 5], [94, 66, 60, 52, 10, -6], [166, 66, 60, 22, -8, -4], [166, 96, 60, 22, 12, 8]].map(([x, y, w, h, dx, dy], k) => `<rect class="snap" style="--i:${1 + k * .5};--dx:${dx}px;--dy:${dy}px" x="${x}" y="${y}" width="${w}" height="${h}" rx="3"/>`).join(''),
  'in-your-own-words': (t) => bubble(20, 34, 116, 66) + text(78, 54, t('我', 'Me')) + rows(38, 70, [80, 56], 14, 'row', 0, .5) + bubble(184, 34, 116, 66, 'in', 3) + text(242, 54, 'AI', 'in', 3) + rows(202, 70, [80, 56], 14, 'row', 4, .6) + path('M148 60h24M148 72h24', 'draw strong', 6) + text(160, 128, t('在同一个频道上', 'On the same page'), 'in', 7),
  reframe: (t) => text(160, 38, t('“老有人忘了交”', '“People keep forgetting”'), 'dim') + path('M160 52v24m-5-5l5 5 5-5', 'draw', 1) + box(22, 88, 276, 36, 'in chosen', 2) + text(160, 111, t('截止前一天，只提醒没交的人', 'Day before: remind only non-submitters'), 'in', 3),
  sharpen: () => rows(40, 30, [120], 0, 'row strongrow') + rows(40, 52, [220, 190, 236, 168], 22, 'row draw', 2, 1.2) + [52, 74, 96, 118].map((y, k) => path(`M22 ${y}h8m-4-4v8`, 'draw strong', 2 + k * 1.2)).join(''),
  grilling: () => [0, 1, 2, 3].map((k) => dot(52 + k * 72, 75, 23, 'node', 0) + text(52 + k * 72, 82, '?', 'big out', 1 + k * 1.5) + ok(51 + k * 72, 75, 2 + k * 1.5) + (k < 3 ? path(`M${77 + k * 72} 75h22`, 'draw', 2.5 + k * 1.5) : '')).join(''),
  'stand-on-shoulders': (t) => [t('项目', 'Repos'), t('论文', 'Papers'), t('工具', 'Tools')].map((label, k) =>
    box(14, 12 + 46 * k, 86, 32, 'in', k) + text(57, 33 + 46 * k, label, 'in', k)
    + path(`M100 ${28 + 46 * k}L151 74`, 'draw', 3 + k * .3)).join('')
    + arrow(151, 74, 33, 4) + box(192, 49, 116, 50, 'chosen', 5) + text(250, 79, t('能复用吗？', 'Reuse?'), 'in', 5),
  'second-look': (t) => text(76, 22, t('各自想', 'Think alone'))
    + ['A', 'B', 'C'].map((label, k) => {
      const x = 12 + k * 46;
      return box(x, 36, 36, 40, 'in', k) + text(x + 18, 61, label, 'in big', k)
        + path(`M${x + 18} 76V90H162V74`, 'draw', 3);
    }).join('')
    + box(44, 105, 96, 32, 'chosen', 4) + text(92, 126, t('原方案', 'Original'), 'in', 4)
    + path('M140 121H162V74', 'draw strong', 5) + arrow(162, 74, 32, 6)
    + box(204, 51, 106, 46, 'pick', 7) + text(257, 79, t('对照评审', 'Compare'), 'on-pick', 7),
  prototype: () => [0, 1, 2].map((k) => { const x = 20 + k * 98, p = k === 1; const c = p ? 'in' : 'in fade-late'; return box(x, 26, 84, 98, p ? 'in chosen' : c, k) + (k === 0 ? box(x + 10, 36, 64, 20, c, k, 2) + box(x + 10, 64, 28, 50, c, k, 2) + box(x + 46, 64, 28, 50, c, k, 2) : k === 1 ? box(x + 10, 36, 20, 78, c, k, 2) + box(x + 38, 36, 36, 34, c, k, 2) + box(x + 38, 78, 36, 36, c, k, 2) : box(x + 10, 36, 64, 46, c, k, 2) + box(x + 10, 90, 64, 24, c, k, 2)); }).join('') + ok(159, 14, 5),
  'learn-by-task': (t) => box(24, 16, 148, 118) + rows(38, 29, [90, 112], 15, 'row') + rows(38, 102, [104, 70], 16, 'row') + box(32, 56, 132, 32, 'in chosen', 2, 4) + rows(42, 66, [96, 78], 13, 'row strongrow') + arrow(176, 72, 24, 3) + text(208, 68, t('只讲这两行', 'Just these'), 'in', 4, 'start') + text(208, 86, t('其他先不管', 'two lines'), 'in', 4, 'start'),
  'openspec-workflow': (t) => [t('写规格', 'Spec'), t('做', 'Build'), t('核对', 'Verify'), t('归档', 'Archive')].map((s, k) => dot(46 + k * 76, 62, 14, 'node') + dot(46 + k * 76, 62, 8, 'solid in', k * 1.5) + text(46 + k * 76, 100, s) + (k < 3 ? path(`M${62 + k * 76} 62h44`, 'draw', .8 + k * 1.5) : '')).join(''),
  'diagnosing-bugs': (t) => [0, 1, 2, 3].map((k) => box(96, 18 + k * 30, 170, 22, k === 3 ? 'chosen' : '', 0, 4) + rows(108, 29 + k * 30, [[92], [70], [104], [82]][k], 0, k === 3 ? 'row strongrow' : 'row') + (k < 3 ? no(284, 29 + k * 30, 2 + k * 1.3) : ok(284, 29 + k * 30, 6.2))).join('') + path('M58 48a27 27 0 1 0 14 24m-9-24h-6v-9', 'draw', 0) + text(48, 122, t('重现', 'Repro')),
  'principle-attack-the-premise': (t) => box(110, 16, 100, 26, 'tilt', 3) + box(110, 46, 100, 26, 'tilt', 3.4) + box(88, 80, 144, 38, 'chosen') + text(160, 104, t('前提对吗？', 'Is this true?')) + path('M60 99h20m-5-4l5 4-5 4M260 99h-20m5-4l-5 4 5 4', 'draw strong', 1),
  arena: () => [54, 82, 40].map((h, k) => `<rect class="${k === 1 ? 'grow pick' : 'grow'}" style="--i:${k * .5}" x="${62 + k * 74}" y="${124 - h}" width="48" height="${h}" rx="4"/>`).join('') + path('M86 60C90 24 130 18 156 34M234 74C232 30 196 16 166 34', 'draw', 4) + path('M30 124h260', '', 0),
  interrogate: () => box(122, 22, 76, 106) + rows(136, 42, [48, 38, 48, 30, 44], 17, 'row') + [[24, 40, 1], [24, 110, 0], [296, 40, 0], [296, 110, 1]].map(([x, y, keep], k) => { const l = x < 160; return dot(x, y, 10, keep ? 'node' : 'node fade-late', 3) + path(`M${l ? x + 14 : x - 14} ${y}H${l ? 116 : 204}`, keep ? 'draw strong' : 'draw fade-late', 1 + k * .5); }).join(''),
  'hold-on': (t) => path('M24 34h272', 'track') + path('M24 34h150', 'draw strong thick', 0) + `<g ${at('in', 3)}><circle class="pick" cx="174" cy="34" r="15"/><path class="on-pick-line" d="M169 28v12m10-12v12"/></g>` + [t('做了什么', 'What it did'), t('为什么做', 'Why'), t('现在到哪了', 'Where we are')].map((s, k) => text(174, 80 + k * 24, s, 'in', 4 + k)).join(''),
  'sleep-time': () => path('M64 34a34 34 0 1 0 36 48a29 29 0 0 1 -36 -48', 'draw moon', 0) + [0, 1, 2, 3].map((k) => box(146, 20 + k * 30, 16, 16, '', 0, 4) + ok(154, 28 + k * 30, 2 + k * 1.4) + rows(176, 28 + k * 30, [[96], [74], [108], [60]][k], 0, 'row')).join(''),
  swarm: () => [0, 1, 2, 3].map((k) => { const y = 21 + k * 36; return path(`M56 75C96 75 96 ${y} 132 ${y}`, 'draw', k * .3) + box(134, y - 11, 52, 22, 'in', 1.5 + k * .3, 5) + path(`M188 ${y}C224 ${y} 224 75 264 75`, 'draw', 3.5 + k * .3); }).join('') + dot(42, 75, 13, 'node') + dot(278, 75, 13, 'pick', 6),
  'agents-md': () => [0, 1, 2].map((k) => box(26 + k * 14, 22 + k * 16, 78, 74, 'sheet', 0, 4)).join('') + rows(68, 74, [50, 36, 44], 14, 'row') + arrow(144, 78, 32, 2) + box(190, 20, 108, 112, 'chosen') + text(244, 42, 'AGENTS.md', 'mono') + rows(206, 62, [76, 56, 68, 44], 17, 'row draw', 3, 1),
  'improve-codebase-architecture': () => [[60, 34], [100, 96], [44, 84], [104, 48], [76, 118], [132, 74]].map(([x, y], k, a) => path(`M${x} ${y}L${a[(k + 2) % 6]}M${x} ${y}L${a[(k + 3) % 6]}`, 'thin') + dot(x, y, 6, 'node')).join('') + arrow(154, 75, 28, 2) + [20, 60, 100].map((y, k) => box(200, y, 96, 30, 'in', 3 + k) + [220, 248, 276].map((x) => dot(x, y + 15, 5, 'solid in', 3.4 + k)).join('')).join('') + path('M248 50v10m0 30v10', 'draw', 6),
};

export const drawScene = (name: string, lang: Lang) => {
  const scene = scenes[name];
  if (!scene) throw new Error(`${name} 还没有图解，请在 src/lib/scenes.ts 里加一张`);
  return scene((zh, en) => (lang === 'en' ? en : zh));
};
