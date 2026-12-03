/* スマホ用メニューの開け閉め（JSが動かない環境ではボタンを出さない） */
(() => {
  const header = document.querySelector('header.nav');
  const btn = header && header.querySelector('.menu-btn');
  if (!btn) return;
  const set = (open) => {
    header.classList.toggle('is-open', open);
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'メニューを閉じる' : 'メニューを開く');
  };
  btn.hidden = false;
  header.classList.add('has-menu');
  btn.addEventListener('click', () => set(!header.classList.contains('is-open')));
  header.querySelectorAll('nav a').forEach((a) => a.addEventListener('click', () => set(false)));
  document.addEventListener('click', (e) => {
    if (header.classList.contains('is-open') && !header.contains(e.target)) set(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && header.classList.contains('is-open')) { set(false); btn.focus(); }
  });
  addEventListener('resize', () => {
    if (header.classList.contains('is-open') && getComputedStyle(btn).display === 'none') set(false);
  });
})();
