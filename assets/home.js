/* Content, navigation and FAQ work without JavaScript. */
(() => {
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!motion.matches && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.replace('is-waiting', 'is-visible');
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.08 });
    const elements = document.querySelectorAll('.editorial-head,.work,.problem-copy,.problem-photo,.svc,.why>div,.maker,.two>div,.main-plan,.sp,.steps li,.col-card');
    elements.forEach((element, index) => {
      if (element.getBoundingClientRect().top <= window.innerHeight) return;
      element.classList.add('reveal', 'is-waiting');
      element.style.setProperty('--reveal-delay', (index % 3) * 75 + 'ms');
      observer.observe(element);
    });
    motion.addEventListener('change', event => {
      if (!event.matches) return;
      observer.disconnect();
      elements.forEach(element => element.classList.remove('is-waiting'));
    });
  }
  const bar = document.querySelector('.mobile-contact');
  const hero = document.querySelector('.hero');
  const contact = document.querySelector('#contact');
  if (bar && hero && contact && 'IntersectionObserver' in window) {
    let heroVisible = true, contactVisible = false;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.target === hero) heroVisible = entry.isIntersecting;
        if (entry.target === contact) contactVisible = entry.isIntersecting;
      }
      const visible = !heroVisible && !contactVisible;
      bar.classList.toggle('is-visible', visible);
      bar.inert = !visible;
    });
    observer.observe(hero);
    observer.observe(contact);
  }
})();


/* Contact: copy the address, and turn the consultation form into a mail draft.
   Nothing is sent to or stored on this site. Without JavaScript the plain mail link stays. */
(() => {
  const address = 'atelier@lunaaiagents.com';
  const status = document.querySelector('#copy-contact-status');
  const say = text => { if (status) status.textContent = text; };
  const copyText = async (text, okMessage, node) => {
    try {
      await navigator.clipboard.writeText(text);
      say(okMessage);
    } catch {
      if (!node) { say('コピーできませんでした。お手数ですが手動でコピーしてください。'); return; }
      const range = document.createRange();
      range.selectNodeContents(node);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      say('選択しました。手動でコピーしてください。');
    }
  };

  const copyContact = document.querySelector('#copy-contact');
  const addressNode = document.querySelector('#contact-address');
  if (copyContact && addressNode) {
    copyContact.hidden = false;
    copyContact.addEventListener('click', () => copyText(address, 'メールアドレスをコピーしました。', addressNode));
  }

  const form = document.querySelector('#consult');
  if (!form) return;
  form.hidden = false;
  document.querySelector('#mail-direct')?.setAttribute('hidden', '');
  document.querySelector('#contact-tmpl')?.setAttribute('hidden', '');
  const error = document.querySelector('#consult-error');
  const copyDraft = document.querySelector('#copy-draft');
  if (copyDraft) copyDraft.hidden = false;

  const draft = () => {
    const data = new FormData(form);
    const value = key => String(data.get(key) || '').trim();
    const wants = data.getAll('want').join('・');
    const shop = value('shop');
    const lines = [
      'LUNA AI ATELIER 御中',
      '',
      `お名前：${value('name') || '（未記入）'}`,
      `お店の名前・業種：${shop || '（未記入）'}`,
      `作りたいもの：${wants || '（未記入）'}`,
      `ご希望の時期：${value('when') || '（未記入）'}`,
      `いまのサイト・SNS：${value('url') || 'なし'}`,
      '',
      '【ご相談内容】',
      value('msg') || '（未記入）'
    ];
    return { subject: `ご相談${shop ? `（${shop}）` : ''}`, body: lines.join('\n') };
  };

  form.addEventListener('submit', event => {
    event.preventDefault();
    const name = form.querySelector('#c-name');
    if (!name.value.trim()) {
      error.textContent = 'お名前を入力してください。';
      name.setAttribute('aria-invalid', 'true');
      name.focus();
      return;
    }
    name.removeAttribute('aria-invalid');
    error.textContent = '';
    const { subject, body } = draft();
    window.location.href = `mailto:${address}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    say('メールアプリで下書きを開きました。開かない場合は「相談内容ごとコピー」を使ってください。');
  });

  document.querySelectorAll('[data-monitor]').forEach(link => link.addEventListener('click', () => {
    const box = form.querySelector('input[value="モニターに応募"]');
    if (box) box.checked = true;
  }));

  copyDraft?.addEventListener('click', () => {
    const { body } = draft();
    copyText(`宛先：${address}\n\n${body}`, '相談内容をコピーしました。メールの本文に貼り付けて、上のアドレスへ送ってください。');
  });
})();
