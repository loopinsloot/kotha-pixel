(function () {
  // Mobile menu toggle
  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');
  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      const open = mainNav.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(open));
    });
    mainNav.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        mainNav.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Work category filter
  const filterChips = document.querySelectorAll('[data-work]');
  const workCards = document.querySelectorAll('[data-work-cat]');
  filterChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      filterChips.forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      const target = chip.dataset.work;
      workCards.forEach((card) => {
        card.classList.toggle('hidden', target !== 'all' && card.dataset.workCat !== target);
      });
    });
  });

  // Pricing toggle (Project-based vs Monthly Retainer 20% off)
  const billingSwitch = document.getElementById('billingSwitch');
  const monthlyLabel = document.getElementById('monthlyLabel');
  const retainerLabel = document.getElementById('retainerLabel');
  const priceSpans = document.querySelectorAll('[data-base]');

  if (billingSwitch) {
    billingSwitch.addEventListener('click', () => {
      const isRetainer = billingSwitch.getAttribute('aria-pressed') !== 'true';
      billingSwitch.setAttribute('aria-pressed', String(isRetainer));
      monthlyLabel.classList.toggle('active-bill', !isRetainer);
      retainerLabel.classList.toggle('active-bill', isRetainer);

      priceSpans.forEach((span) => {
        const base = Number(span.dataset.base);
        const val = isRetainer ? Math.round(base * 0.8) : base;
        span.textContent = `৳${val.toLocaleString('en-BD')}`;
      });
    });
  }

  // Consultation form
  const form = document.getElementById('studioForm');
  const note = document.getElementById('studioFormNote');
  if (form && note) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('clientName').value.trim();
      note.textContent = `Thanks, ${name}! Your redesign inquiry has been scheduled for review.`;
      form.reset();
    });
  }
})();
