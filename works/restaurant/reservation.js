(() => {
  const app = document.getElementById('booking-app');
  const form = document.getElementById('reservation-form');
  const date = document.getElementById('visit-date');
  const plan = document.getElementById('meal-plan');
  const options = document.getElementById('visit-times');
  const status = document.getElementById('slot-status');
  const reviewButton = document.getElementById('review-booking');
  const review = document.getElementById('reservation-review');
  const complete = document.getElementById('reservation-complete');
  const steps = app.querySelectorAll('.booking-steps li');

  const meals = {
    lunch: { label: 'ランチ', times: ['11:30', '12:00', '12:30', '13:00', '13:30'], menu: '季節野菜のプレート（1,650円）' },
    dinner: { label: 'ディナー', times: ['17:30', '18:00', '18:30', '19:00', '19:30', '20:00'], menu: '炭火焼きのセット（3,200円）' }
  };
  const isoDate = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Tokyo', year: 'numeric', month: '2-digit', day: '2-digit' });
  const displayDate = new Intl.DateTimeFormat('ja-JP', { timeZone: 'UTC', year: 'numeric', month: 'long', day: 'numeric', weekday: 'short' });
  const dayMs = 24 * 60 * 60 * 1000;
  let booking;

  function dateFrom(value) {
    return new Date(value + 'T00:00:00Z');
  }

  const today = dateFrom(isoDate.format(new Date()));
  const firstDate = new Date(today.getTime() + dayMs);
  const lastDate = new Date(today.getTime() + 30 * dayMs);
  const firstOpenDate = new Date(firstDate.getTime() + (firstDate.getUTCDay() === 2 ? dayMs : 0));
  date.min = firstDate.toISOString().slice(0, 10);
  date.max = lastDate.toISOString().slice(0, 10);
  date.defaultValue = firstOpenDate.toISOString().slice(0, 10);

  function currentMeal() {
    return meals[form.elements.meal.value];
  }

  function renderSlots() {
    options.replaceChildren();
    reviewButton.disabled = true;
    if (!date.validity.valid) {
      status.textContent = '翌日から30日先までの日付をお選びください。';
      return;
    }
    const visit = dateFrom(date.value);
    if (visit.getUTCDay() === 2) {
      status.textContent = '火曜日は定休日です。別の日付をお選びください。';
      return;
    }

    const party = Number(form.elements.guests.value);
    const dateIndex = Math.round((visit - firstDate) / dayMs);
    currentMeal().times.forEach((time, index) => {
      const taken = (dateIndex + index * 2 + party) % 5 === 0 || (party >= 5 && index === 1);
      const label = document.createElement('label');
      label.className = 'option';
      const input = document.createElement('input');
      input.type = 'radio';
      input.name = 'time';
      input.value = time;
      input.required = !taken;
      input.disabled = taken;
      const title = document.createElement('span');
      title.textContent = time;
      if (taken) {
        const marker = document.createElement('small');
        marker.textContent = '満席';
        title.append(marker);
      }
      label.append(input, title);
      options.append(label);
    });
    status.textContent = '空いている時間をお選びください。';
  }

  function renderPlan(choice = 'seat') {
    plan.replaceChildren(new Option('お席のみ', 'seat'), new Option(currentMeal().menu, 'menu'));
    plan.value = choice;
  }

  function showStep(index) {
    [form, review, complete].forEach((panel, panelIndex) => {
      panel.hidden = panelIndex !== index;
      if (panelIndex === index) steps[panelIndex].setAttribute('aria-current', 'step');
      else steps[panelIndex].removeAttribute('aria-current');
    });
  }

  form.addEventListener('change', event => {
    const field = event.target.name;
    if (field === 'meal') renderPlan();
    if (field === 'date' || field === 'guests' || field === 'meal') renderSlots();
    if (field === 'time') reviewButton.disabled = false;
  });

  form.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(form);
    const time = data.get('time');
    if (!form.reportValidity() || !time || reviewButton.disabled) return;

    booking = {
      date: displayDate.format(dateFrom(date.value)),
      people: data.get('guests') + '名',
      time,
      meal: currentMeal().label,
      plan: plan.selectedOptions[0].text,
      allergy: data.has('allergy') ? '食材やアレルギーの相談あり' : '特になし'
    };
    const entries = [
      ['ご来店日', booking.date], ['人数', booking.people],
      ['時間', booking.meal + ' ' + booking.time], ['お料理', booking.plan], ['ご要望', booking.allergy]
    ];
    const summary = document.getElementById('booking-summary');
    summary.replaceChildren();
    entries.forEach(([label, value]) => {
      const row = document.createElement('div');
      const term = document.createElement('dt');
      const detail = document.createElement('dd');
      term.textContent = label;
      detail.textContent = value;
      row.append(term, detail);
      summary.append(row);
    });
    showStep(1);
    document.getElementById('booking-review-title').focus();
  });

  document.getElementById('edit-booking').addEventListener('click', () => {
    showStep(0);
    document.getElementById('booking-select-title').focus();
  });
  document.getElementById('complete-booking').addEventListener('click', () => {
    if (!booking || review.hidden) return;
    document.getElementById('completion-summary').textContent = [booking.date, booking.time, booking.people].join(' ／ ');
    showStep(2);
    document.getElementById('booking-complete-title').focus();
  });
  document.getElementById('restart-booking').addEventListener('click', () => {
    form.reset();
    booking = undefined;
    renderPlan();
    renderSlots();
    showStep(0);
    document.getElementById('booking-select-title').focus();
  });

  document.querySelectorAll('[data-book-meal]').forEach(link => {
    link.addEventListener('click', () => {
      if (!form.hidden && form.elements.meal.value === link.dataset.bookMeal) {
        plan.value = 'menu';
        return;
      }
      showStep(0);
      form.elements.meal.value = link.dataset.bookMeal;
      renderPlan('menu');
      renderSlots();
    });
  });

  renderPlan();
  renderSlots();
  app.hidden = false;
})();
