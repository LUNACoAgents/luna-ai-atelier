// アクセス解析（Google アナリティクス 4）
// GA_ID が空のあいだは何もしません。測定ID（G-から始まる）を入れると計測が始まります。
(function () {
  'use strict';
  var GA_ID = 'G-849T5JBVHF';
  if (!GA_ID || /^(localhost|127\.)/.test(location.hostname)) return;

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag('js', new Date());
  gtag('config', GA_ID);
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
  document.head.appendChild(s);

  function send(name, params) { gtag('event', name, params || {}); }
  window.lunaTrack = send; // サンプルページ（ジュエリーのカートなど）からも使う

  // 相談につながる行動を「お問い合わせ（generate_lead）」として数える
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a, button');
    if (!a) return;
    var href = a.getAttribute('href') || '';
    if (/^mailto:/.test(href)) send('generate_lead', { method: 'mail_app', place: a.id || 'link' });
    else if (a.id === 'copy-contact') send('generate_lead', { method: 'copy_address' });
    else if (a.id === 'copy-draft') send('generate_lead', { method: 'copy_draft' });
    else if (a.hasAttribute('data-monitor')) send('select_promotion', { promotion_name: 'monitor' });
    else if (/#contact$/.test(href)) send('contact_click', { label: a.textContent.trim().slice(0, 30) });
    else if (a.classList.contains('portfolio-card')) send('select_content', { content_type: 'work', item_id: href });
    else if (/social-plugins\.line\.me|x\.com\/intent/.test(href)) send('share', { method: /line/.test(href) ? 'LINE' : 'X', item_id: location.pathname });
  }, true);
  document.addEventListener('submit', function (e) {
    if (e.target.closest('#contact')) send('generate_lead', { method: 'mail_draft' });
  }, true);
})();
