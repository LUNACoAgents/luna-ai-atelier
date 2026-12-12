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


/* Contact: copy the address, and send the consultation form.
   With a Web3Forms key in assets/form-config.js the form is sent directly (Web3Forms mails it on).
   Without a key it builds a mail draft instead. Nothing is stored on this site.
   Without JavaScript the plain mail link stays. */
(() => {
  const address = 'atelier@lunaaiagents.com';
  const key = String(window.ATELIER_FORM_KEY || '').trim();
  const direct = key.length > 0;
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
  const submit = form.querySelector('button[type=submit]');
  const emailField = form.querySelector('#c-email-field');
  const email = form.querySelector('#c-email');

  if (direct) {
    if (emailField) emailField.hidden = false;
    if (email) email.required = true;
    const lead = form.querySelector('.consult-lead');
    if (lead) lead.textContent = '分かるところだけで大丈夫です。送信すると、LUNA AI ATELIERに直接届きます。';
    if (submit) submit.textContent = 'この内容で送信する';
    const note = form.querySelector('.consult-note');
    if (note) note.innerHTML = '入力内容は、フォーム送信サービス「Web3Forms」を通じて運営者のメールに届きます。このサイトには保存されません。くわしくは<a href="privacy.html">プライバシーポリシー</a>をご覧ください。';
  }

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
    return { subject: `ご相談${shop ? `（${shop}）` : ''}`, body: lines.join('\n'), value, wants, shop };
  };

  const invalid = (input, message) => {
    error.textContent = message;
    input.setAttribute('aria-invalid', 'true');
    input.focus();
  };

  const openMailDraft = () => {
    const { subject, body } = draft();
    window.location.href = `mailto:${address}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    say('メールアプリで下書きを開きました。開かない場合は「相談内容ごとコピー」を使ってください。');
  };

  const showDone = () => {
    const done = document.createElement('div');
    done.className = 'consult-done';
    done.setAttribute('role', 'status');
    done.tabIndex = -1;
    done.innerHTML = '<b>送信しました。ありがとうございます。</b><p>内容を確認して、ご入力いただいたメールアドレスにご連絡します。</p>';
    form.replaceWith(done);
    copyDraft?.setAttribute('hidden', '');
    done.focus();
  };

  const send = async () => {
    const { subject, value, wants, shop } = draft();
    const payload = {
      access_key: key,
      subject: `【ルナアトリエ】${subject}`,
      from_name: 'LUNA AI ATELIER サイト',
      botcheck: form.querySelector('[name=botcheck]')?.checked || false,
      name: value('name'),
      email: value('email'),
      'お店の名前・業種': shop || '（未記入）',
      '作りたいもの': wants || '（未記入）',
      'ご希望の時期': value('when') || '（未記入）',
      'いまのサイト・SNS': value('url') || 'なし',
      'ご相談内容': value('msg') || '（未記入）'
    };
    const label = submit ? submit.textContent : '';
    if (submit) { submit.disabled = true; submit.textContent = '送信しています…'; }
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload)
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || !result.success) throw new Error('send failed');
      showDone();
    } catch {
      error.textContent = '送信できませんでした。お手数ですが、「相談内容ごとコピー」を押して、上のアドレスへメールでお送りください。';
      if (submit) { submit.disabled = false; submit.textContent = label; }
    }
  };

  form.addEventListener('submit', event => {
    event.preventDefault();
    const name = form.querySelector('#c-name');
    form.querySelectorAll('[aria-invalid]').forEach(input => input.removeAttribute('aria-invalid'));
    error.textContent = '';
    if (!name.value.trim()) { invalid(name, 'お名前を入力してください。'); return; }
    if (direct && email) {
      if (!email.value.trim()) { invalid(email, 'お返事をお送りするメールアドレスを入力してください。'); return; }
      if (!email.checkValidity()) { invalid(email, 'メールアドレスの形を確かめてください（例：〇〇@example.com）。'); return; }
    }
    if (direct) send(); else openMailDraft();
  });

  document.querySelectorAll('[data-monitor]').forEach(link => link.addEventListener('click', () => {
    const box = form.querySelector('input[value="モニターに応募"]');
    if (box) box.checked = true;
  }));

  copyDraft?.addEventListener('click', () => {
    const { body } = draft();
    const from = email && email.value.trim() ? `\nメールアドレス：${email.value.trim()}` : '';
    copyText(`宛先：${address}\n\n${body}${from}`, '相談内容をコピーしました。メールの本文に貼り付けて、上のアドレスへ送ってください。');
  });
})();
