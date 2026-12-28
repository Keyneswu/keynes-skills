const root = document.documentElement;
const all = <T extends Element>(s: string, el: ParentNode = document) => [...el.querySelectorAll<T>(s)];
const still = matchMedia('(prefers-reduced-motion: reduce)');
const words = document.body.dataset;

// 主题：默认跟系统，手动选过就记住
const toggle = document.querySelector<HTMLButtonElement>('.theme')!;
const system = matchMedia('(prefers-color-scheme: dark)');
const setTheme = (dark: boolean) => { root.classList.toggle('dark', dark); toggle.setAttribute('aria-checked', String(dark)); };
let chosen: string | null = null;
const readTheme = () => { try { chosen = localStorage.getItem('theme') ?? chosen; } catch { /* 存不了就只在这一页生效 */ } setTheme(chosen ? chosen === 'dark' : system.matches); };
readTheme();
system.addEventListener('change', readTheme);
// 这一页可能是提前加载好的，或是后退回来的，显示前再对一次主题
for (const e of ['pagereveal', 'pageshow']) addEventListener(e, readTheme);
toggle.onclick = () => {
  const dark = !root.classList.contains('dark');
  chosen = dark ? 'dark' : 'light'; setTheme(dark);
  try { localStorage.setItem('theme', chosen); } catch { /* 同上 */ }
};

// 切换语言时停在同一节：两种语言的标题顺序一致，用序号对应
const heads = all<HTMLElement>('main h2');
const jump = location.hash.match(/^#s(\d+)$/);
if (jump) { heads[+jump[1]]?.scrollIntoView({ behavior: 'instant' }); history.replaceState(null, '', location.pathname); }
const langLink = document.querySelector<HTMLAnchorElement>('.lang')!;
langLink.addEventListener('click', () => {
  const i = heads.findLastIndex((h) => h.getBoundingClientRect().top < 160);
  langLink.hash = i >= 0 ? `s${i}` : '';
  try { localStorage.setItem('lang', langLink.hreflang.startsWith('en') ? 'en' : 'zh'); } catch { /* 记不住就下次再按系统语言 */ }
});

// 代码块变成小窗口，带复制按钮，进入视野时逐字打出
async function copy(text: string) {
  try { await navigator.clipboard.writeText(text); return true; } catch {
    const t = document.createElement('textarea'); // http 下没有 clipboard
    t.value = text; t.style.cssText = 'position:fixed;opacity:0';
    document.body.append(t); t.select();
    const ok = document.execCommand('copy'); t.remove(); return ok;
  }
}
all<HTMLElement>('main pre').forEach((pre) => {
  const code = pre.querySelector('code') ?? pre, text = code.textContent!.trim();
  const win = document.createElement('div');
  win.className = 'window say';
  win.innerHTML = '<div class="window-bar"><span class="window-dots" aria-hidden="true"><i></i><i></i><i></i></span><p class="window-label"></p><button class="copy" type="button"></button></div>';
  win.querySelector('.window-label')!.textContent = text.startsWith('/') ? 'claude code' : words.prompt!;
  const btn = win.querySelector<HTMLButtonElement>('.copy')!;
  btn.textContent = words.copy!;
  btn.onclick = async () => { btn.textContent = (await copy(text)) ? words.copied! : words.copyFail!; btn.focus(); setTimeout(() => (btn.textContent = words.copy!), 1600); };
  pre.replaceWith(win); win.append(pre);
  if (still.matches) return;
  // 每个字先占好位置，页面不会跳；读屏软件读完整的原文
  const typed = document.createElement('span'), full = document.createElement('span');
  typed.ariaHidden = 'true'; full.className = 'sr-only'; full.textContent = text;
  for (const c of text) { if (c === '\n') { typed.append(c); continue; } const s = document.createElement('span'); s.className = 'ch'; s.textContent = c; typed.append(s); }
  code.replaceChildren(typed, full);
});
function type(win: Element) {
  const ch = all<HTMLElement>('.ch', win), total = Math.min(1800, 300 + ch.length * 28), start = performance.now();
  let n = 0;
  const tick = (now: number) => {
    const to = Math.min(ch.length, Math.ceil(((now - start) / total) * ch.length));
    ch[n - 1]?.classList.remove('cur');
    while (n < to) ch[n++].classList.add('in');
    if (n < ch.length) { ch[n - 1]?.classList.add('cur'); requestAnimationFrame(tick); }
  };
  requestAnimationFrame(tick);
}
all('main table').forEach((t) => { const d = document.createElement('div'); d.className = 'table'; t.replaceWith(d); d.append(t); });

// 图解：第一次进入视野时播一遍，之后不再重播；切到另一页再回来也不重播
const windows = all<HTMLElement>('.window'), key = `seen:${location.pathname}`, played = new Set<number>();
try { for (const i of JSON.parse(sessionStorage.getItem(key) ?? '[]')) played.add(i); } catch { /* 记不住就重播 */ }
const cards = all<HTMLElement>('.window:not(.say)');
const seen = new IntersectionObserver((es) => es.forEach(({ isIntersecting, target }) => {
  if (!isIntersecting) return;
  seen.unobserve(target);
  played.add(windows.indexOf(target as HTMLElement));
  try { sessionStorage.setItem(key, JSON.stringify([...played])); } catch { /* 同上 */ }
  if (target.classList.contains('say')) type(target);
  else { target.classList.add('in'); const s = target.querySelector('.scene'); if (s) s.classList.add('play'); }
}), { rootMargin: '0px 0px -10% 0px' });
windows.forEach((w, i) => {
  if (played.has(i)) { w.classList.add('done'); all('.ch', w).forEach((c) => c.classList.add('in')); return; }
  if (!w.classList.contains('say')) w.classList.add('reveal');
  seen.observe(w);
});

cards.forEach((card) => {
  card.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    const b = card.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top;
    card.style.setProperty('--mx', `${x}px`); card.style.setProperty('--my', `${y}px`);
    if (still.matches || card.hasAttribute('data-flat')) return;
    card.style.setProperty('--ty', `${(x / b.width - .5) * 5}deg`); card.style.setProperty('--tx', `${(y / b.height - .5) * -5}deg`);
  });
  card.addEventListener('pointerleave', () => { card.style.setProperty('--tx', '0deg'); card.style.setProperty('--ty', '0deg'); });
});
