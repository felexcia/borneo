/* =========================================================
   Borneo Cultures Museum (BCM) – IMD318 academic project
   Vanilla JavaScript, shared by all pages.
   ---------------------------------------------------------
   EDIT PRICES HERE: BCM_CONFIG is the single central place
   for ticket prices and booking rules.
   ========================================================= */
'use strict';

const BCM_CONFIG = {
  currency: 'RM',
  /* Source: Sarawak Government service catalogue – "Admission Ticket To Museums
     In Sarawak Under Sarawak Museum Department" (sarawak.gov.my). Re-check at
     museum.sarawak.gov.my before any real use. */
  pricesSource: 'Sarawak Government service catalogue (sarawak.gov.my), Borneo Cultures Museum admission table',
  prices: {
    sarawakian:    { adult: 10, child: 0,  student: 5,  senior: 5 },
    malaysian:     { adult: 20, child: 0,  student: 5,  senior: 10 },  // Malaysian, non-Sarawakian
    international: { adult: 50, child: 20, student: 25, senior: 25 }
  },
  ageLabels: {
    adult:   'Adult (18–60 years)',
    child:   'Child (12 years and below)',
    student: 'Student (13–17 years, or student with ID)',
    senior:  'Senior citizen (61 years and above)'
  },
  basisLabels: {
    sarawakian: 'Malaysian (Sarawakian)',
    malaysian: 'Malaysian (non-Sarawakian)',
    international: 'International visitor'
  },
  categoryLabels: {
    local: 'Local Sarawakian visitor',
    other: 'Other Malaysian / international visitor',
    group: 'Group booking'
  },
  /* Group discounts are NOT confirmed on the official site (it only says group
     tickets are advisable at the counter). Group bookings are therefore
     calculated at standard individual prices. If you verify a group rate,
     set enabled:true and fill in per-person prices. */
  groupRates: { enabled: false, perPerson: { sarawakian: null, malaysian: null, international: null } },
  groupMinSize: 10,        // editable placeholder – official wording is "more than 10 pax"; verify
  maxPerType: 50,
  maxDaysAhead: 365,
  specialDatesNote: {      // dates the official page lists separately; verify before visiting
    '2026-10-10': 'The official page lists this date (Birthday of the Governor of Sarawak) separately. Check opening status.',
    '2026-12-25': 'The official page lists Christmas Day separately. Check opening status.'
  }
};

(() => {
  const $  = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.remove('no-js');

  /* ---------- Header: solid on scroll + mobile menu ---------- */
  const header = $('.site-header');
  const toggle = $('.menu-toggle');
  const nav = $('#site-nav');
  const onScroll = () => {
    if (header) header.classList.toggle('is-solid', window.scrollY > 40);
    const top = $('.to-top');
    if (top) top.classList.toggle('show', window.scrollY > 700);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const setMenu = open => {
    header.classList.toggle('menu-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.querySelector('.sr').textContent = open ? 'Close menu' : 'Open menu';
    document.body.style.overflow = open ? 'hidden' : '';
  };
  if (toggle && nav) {
    toggle.addEventListener('click', () => setMenu(!header.classList.contains('menu-open')));
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && header.classList.contains('menu-open')) { setMenu(false); toggle.focus(); }
    });
    $$('a', nav).forEach(a => a.addEventListener('click', () => setMenu(false)));
    window.matchMedia('(min-width: 901px)').addEventListener('change', () => setMenu(false));
  }

  /* ---------- Media placeholders: never show broken images ---------- */
  $$('.media img').forEach(img => {
    const fail = () => { const f = img.closest('.media'); if (f) f.classList.add('is-empty'); img.remove(); };
    img.addEventListener('error', fail);
    if (img.complete && img.naturalWidth === 0 && img.getAttribute('loading') !== 'lazy') fail();
  });
  $$('video').forEach(v => {
    const src = v.querySelector('source');
    const missing = () => {
      const box = v.closest('.video-ph');
      if (box) { box.classList.add('is-missing'); v.remove(); } else { v.remove(); }
    };
    if (src) src.addEventListener('error', missing);
    v.addEventListener('error', missing);
  });
  $$('.video-ph').forEach(box => {
    const btn = $('.vp-play', box);
    btn.addEventListener('click', () => {
      const v = $('video', box);
      if (!v || box.classList.contains('is-missing')) return;
      box.classList.add('is-playing');
      v.controls = true;
      v.play().catch(() => box.classList.remove('is-playing'));
    });
  });

  /* ---------- Smooth anchor scrolling (offset for fixed header) ---------- */
  $$('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href').slice(1);
      const t = id && document.getElementById(id);
      if (!t) return;
      e.preventDefault();
      const y = t.getBoundingClientRect().top + window.scrollY - 70;
      window.scrollTo({ top: y, behavior: reduceMotion ? 'auto' : 'smooth' });
      t.setAttribute('tabindex', '-1'); t.focus({ preventScroll: true });
    });
  });

  /* ---------- Back to top ---------- */
  const topBtn = $('.to-top');
  if (topBtn) topBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }));

  /* ---------- Scroll reveal ---------- */
  const reveals = $$('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { threshold: .12, rootMargin: '0px 0px -6% 0px' });
    reveals.forEach(el => io.observe(el));
  } else { reveals.forEach(el => el.classList.add('in')); }

  /* ---------- FAQ accordion ---------- */
  $$('.acc-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!open));
    });
  });

  /* ---------- Exhibition filter ---------- */
  const filterBar = $('.filter-bar');
  if (filterBar) {
    const items = $$('.exh');
    const count = $('#filter-count');
    $$('.filter-btn', filterBar).forEach(btn => {
      btn.addEventListener('click', () => {
        const f = btn.dataset.filter;
        $$('.filter-btn', filterBar).forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
        let n = 0;
        items.forEach(it => {
          const show = f === 'all' || it.dataset.tags.split(' ').includes(f);
          it.hidden = !show;
          if (show) { n++; it.classList.remove('fade-in'); void it.offsetWidth; it.classList.add('fade-in'); }
        });
        if (count) count.textContent = n === 0 ? 'No exhibitions match this filter.' : `Showing ${n} of ${items.length} galleries.`;
      });
    });
  }

  /* ---------- Generic field validation ---------- */
  const RULES = {
    required: v => v.trim() !== '',
    email: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()),
    phone: v => /^[+()\d][\d\s\-()+]{5,19}$/.test(v.trim()) && (v.match(/\d/g) || []).length >= 7,
    min20: v => v.trim().length >= 20
  };
  const MESSAGES = {
    required: l => `Enter ${l}.`,
    email: () => 'Enter a valid email address, for example name@example.com.',
    phone: () => 'Enter a valid phone number with at least 7 digits, for example +60 12 345 6789.',
    min20: () => 'Write at least 20 characters so the museum can understand your enquiry.'
  };
  function validateField(input) {
    if (input.closest('[hidden]')) { clearError(input); return true; }
    const rules = (input.dataset.rule || '').split(' ').filter(Boolean);
    const label = input.dataset.label || 'this field';
    const val = input.value || '';
    for (const r of rules) {
      if (r !== 'required' && val.trim() === '') continue;     // optional unless required
      if (!RULES[r](val)) { showError(input, MESSAGES[r](label)); return false; }
    }
    clearError(input); return true;
  }
  function showError(input, msg) {
    const err = document.getElementById(input.id + '-err');
    if (err) err.textContent = msg;
    input.setAttribute('aria-invalid', 'true');
    input.setAttribute('aria-describedby', input.id + '-err');
  }
  function clearError(input) {
    const err = document.getElementById(input.id + '-err');
    if (err) err.textContent = '';
    input.removeAttribute('aria-invalid');
  }
  function liveValidate(form) {
    $$('[data-rule]', form).forEach(i => {
      i.addEventListener('blur', () => validateField(i));
      i.addEventListener('input', () => { if (i.getAttribute('aria-invalid')) validateField(i); });
    });
  }

  /* ---------- Contact form (demonstration only) ---------- */
  const cform = $('#contact-form');
  if (cform) {
    liveValidate(cform);
    cform.addEventListener('submit', e => {
      e.preventDefault();
      const fields = $$('[data-rule]', cform);
      const bad = fields.filter(f => !validateField(f));
      const out = $('#contact-result');
      if (bad.length) {
        out.hidden = false; out.className = 'result'; out.style.borderColor = '#9B2C2C';
        out.textContent = `Please fix ${bad.length} field${bad.length > 1 ? 's' : ''} marked below before sending.`;
        bad[0].focus(); return;
      }
      out.style.borderColor = ''; out.hidden = false;
      out.innerHTML = '';
      const h = document.createElement('h3'); h.textContent = 'Demonstration submission complete';
      const p = document.createElement('p');
      p.textContent = `Thank you, ${$('#c-name').value.trim()}. Your details passed validation in the browser. This is an academic demonstration: no email was sent and no message reached Borneo Cultures Museum. For real enquiries, use the official contact details on this page.`;
      out.append(h, p); cform.reset(); out.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
      out.setAttribute('tabindex', '-1'); out.focus({ preventScroll: true });
    });
  }

  /* =========================================================
     BOOKING DEMONSTRATION
     ========================================================= */
  const form = $('#booking-form');
  if (!form) return;

  const money = n => `${BCM_CONFIG.currency} ${n.toFixed(2)}`;
  const TYPES = ['adult', 'child', 'student', 'senior'];
  const state = {
    step: 1, category: '', nationality: '', groupType: '', groupBasis: '',
    date: '', qty: { adult: 0, child: 0, student: 0, senior: 0 }
  };
  const steps = $$('.step', form);
  const crumbs = $$('#progress li');
  const prevBtn = $('#prevBtn'), nextBtn = $('#nextBtn'), confirmBtn = $('#confirmBtn');
  const dateInput = $('#visitDate');
  const radioVal = name => { const r = $(`input[name="${name}"]:checked`, form); return r ? r.value : ''; };

  const basis = () => state.category === 'local' ? 'sarawakian'
    : state.category === 'other' ? state.nationality
    : state.category === 'group' ? state.groupBasis : '';

  function unitPrice(type) {
    const b = basis(); if (!b) return 0;
    const g = BCM_CONFIG.groupRates;
    if (state.category === 'group' && g.enabled && g.perPerson[b] != null) return g.perPerson[b];
    return BCM_CONFIG.prices[b][type];
  }
  const total = () => TYPES.reduce((s, t) => s + state.qty[t] * unitPrice(t), 0);
  const persons = () => TYPES.reduce((s, t) => s + state.qty[t], 0);

  /* Date limits */
  const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const maxD = new Date(today); maxD.setDate(maxD.getDate() + BCM_CONFIG.maxDaysAhead);
  dateInput.min = iso(today); dateInput.max = iso(maxD);

  const fmtDate = s => {
    if (!s) return '';
    const [y, m, d] = s.split('-').map(Number);
    return new Date(y, m - 1, d).toLocaleDateString('en-MY', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  };
  const hoursFor = s => {
    const [y, m, d] = s.split('-').map(Number); const wd = new Date(y, m - 1, d).getDay();
    return (wd === 0 || wd === 6) ? '9:30 am – 4:30 pm (Saturday, Sunday and public holidays)' : '9:00 am – 4:45 pm (Monday to Friday)';
  };

  /* Sub-panels for step 1 */
  function syncSubPanels() {
    $('#sub-other').hidden = state.category !== 'other';
    $('#sub-group').hidden = state.category !== 'group';
    $('#groupNameField').hidden = state.category !== 'group';
    const gm = $('#group-min'); if (gm) gm.hidden = state.category !== 'group';
  }

  function readInputs() {
    state.category = radioVal('category');
    state.nationality = radioVal('nationality');
    state.groupBasis = radioVal('groupBasis');
    state.groupType = $('#groupType').value;
    state.date = dateInput.value;
  }

  /* Quantity rows */
  function renderQty() {
    $$('.qty-row', form).forEach(row => {
      const t = row.dataset.type, v = state.qty[t];
      $('output', row).textContent = v;
      $('[data-act="dec"]', row).disabled = v <= 0;
      $('[data-act="inc"]', row).disabled = v >= BCM_CONFIG.maxPerType;
      const p = unitPrice(t);
      $('.qty-price', row).textContent = basis() ? (p === 0 ? 'Free' : `${money(p)} each`) : 'Select category first';
    });
  }
  $$('.qty-row', form).forEach(row => {
    row.addEventListener('click', e => {
      const b = e.target.closest('button[data-act]'); if (!b) return;
      const t = row.dataset.type;
      state.qty[t] = Math.max(0, Math.min(BCM_CONFIG.maxPerType, state.qty[t] + (b.dataset.act === 'inc' ? 1 : -1)));
      $('#err-3').textContent = '';
      renderQty(); updateSummary();
    });
  });

  /* Summary panel */
  function updateSummary() {
    $('#sum-category').textContent = state.category ? BCM_CONFIG.categoryLabels[state.category] : 'Not selected';
    $('#sum-basis').textContent = basis() ? BCM_CONFIG.basisLabels[basis()] : 'Not selected';
    $('#sum-date').textContent = state.date ? fmtDate(state.date) : 'Not selected';
    const lines = $('#sum-lines'); lines.innerHTML = '';
    TYPES.filter(t => state.qty[t] > 0).forEach(t => {
      const d = document.createElement('div'); d.className = 'sum-line';
      const a = document.createElement('span'); a.textContent = `${state.qty[t]} × ${t.charAt(0).toUpperCase() + t.slice(1)}`;
      const b = document.createElement('span'); b.textContent = money(state.qty[t] * unitPrice(t));
      d.append(a, b); lines.append(d);
    });
    if (!lines.children.length) { const d = document.createElement('div'); d.className = 'sum-line'; d.textContent = 'No tickets selected yet'; lines.append(d); }
    $('#sum-total').textContent = money(total());
  }

  /* Step navigation */
  function goTo(n, silent) {
    state.step = n;
    steps.forEach(s => s.classList.toggle('active', Number(s.dataset.step) === n));
    crumbs.forEach((c, i) => {
      c.classList.toggle('current', i + 1 === n); c.classList.toggle('done', i + 1 < n);
      if (i + 1 === n) c.setAttribute('aria-current', 'step'); else c.removeAttribute('aria-current');
    });
    prevBtn.hidden = n === 1; nextBtn.hidden = n === 6; confirmBtn.hidden = n !== 6;
    if (n === 3) renderQty();
    if (n === 5) renderReview();
    if (silent) return;
    const h = $(`.step[data-step="${n}"] h2`, form);
    if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
    const y = form.getBoundingClientRect().top + window.scrollY - 100;
    window.scrollTo({ top: y, behavior: reduceMotion ? 'auto' : 'smooth' });
  }

  function validateStep(n) {
    readInputs();
    if (n === 1) {
      const err = $('#err-1'); err.textContent = '';
      if (!state.category) { err.textContent = 'Choose a visitor category to continue.'; return false; }
      if (state.category === 'other' && !state.nationality) { err.textContent = 'Choose whether you are Malaysian (other states) or an international visitor.'; return false; }
      if (state.category === 'group') {
        if (!state.groupType) { err.textContent = 'Select the type of group.'; $('#groupType').focus(); return false; }
        if (!state.groupBasis) { err.textContent = 'Select the pricing basis for the group (residency of most visitors).'; return false; }
      }
      return true;
    }
    if (n === 2) {
      const err = $('#visitDate-err'); err.textContent = ''; dateInput.removeAttribute('aria-invalid');
      const bad = m => { err.textContent = m; dateInput.setAttribute('aria-invalid', 'true'); dateInput.setAttribute('aria-describedby', 'visitDate-err'); return false; };
      if (!state.date) return bad('Select your planned visit date.');
      const [y, m, d] = state.date.split('-').map(Number); const dt = new Date(y, m - 1, d);
      if (isNaN(dt)) return bad('Enter a valid date.');
      if (dt < today) return bad('Choose today or a future date.');
      if (dt > maxD) return bad(`Choose a date within the next ${BCM_CONFIG.maxDaysAhead} days.`);
      return true;
    }
    if (n === 3) {
      const err = $('#err-3'); err.textContent = '';
      const n_ = persons();
      if (n_ < 1) { err.textContent = 'Add at least one ticket to continue.'; return false; }
      if (state.category === 'group' && n_ < BCM_CONFIG.groupMinSize) {
        err.textContent = `Group bookings need at least ${BCM_CONFIG.groupMinSize} visitors in this demonstration. You have ${n_}.`; return false;
      }
      if (state.qty.child + state.qty.student > 0 && state.qty.adult + state.qty.senior === 0 && state.category !== 'group') {
        err.textContent = 'Add at least one adult or senior citizen to accompany children and students.'; return false;
      }
      return true;
    }
    if (n === 4) {
      const fields = $$('[data-rule]', $('.step[data-step="4"]', form));
      const bad = fields.filter(f => !validateField(f));
      if (bad.length) { bad[0].focus(); return false; }
      return true;
    }
    return true;
  }

  /* Review (step 5) */
  function renderReview() {
    const box = $('#review'); box.innerHTML = '';
    const block = (title, lines, goto) => {
      const d = document.createElement('div'); d.className = 'review-block';
      const l = document.createElement('div'); const h = document.createElement('h4'); h.textContent = title; l.append(h);
      lines.forEach(t => { const p = document.createElement('p'); p.textContent = t; l.append(p); });
      const b = document.createElement('button'); b.type = 'button'; b.textContent = 'Edit'; b.setAttribute('aria-label', `Edit ${title}`);
      b.addEventListener('click', () => goTo(goto)); d.append(l, b); box.append(d);
    };
    const cat = [BCM_CONFIG.categoryLabels[state.category], `Pricing: ${BCM_CONFIG.basisLabels[basis()]}`];
    if (state.category === 'group') cat.push(`Group type: ${$('#groupType').selectedOptions[0].textContent}`);
    block('Visitor category', cat, 1);
    block('Visit date', [fmtDate(state.date), `Opening hours that day: ${hoursFor(state.date)}`], 2);
    block('Tickets', TYPES.filter(t => state.qty[t] > 0).map(t => `${state.qty[t]} × ${BCM_CONFIG.ageLabels[t]} – ${money(state.qty[t] * unitPrice(t))}`).concat(`Estimated total: ${money(total())}`), 3);
    const c = [];
    if (state.category === 'group') c.push(`Group / institution: ${$('#groupName').value.trim()}`);
    c.push(`Contact person: ${$('#fullName').value.trim()}`, `Email: ${$('#email').value.trim()}`, `Phone: ${$('#phone').value.trim()}`);
    const rq = $('#requests').value.trim(); if (rq) c.push(`Additional requests: ${rq}`);
    block('Contact details', c, 4);
  }

  /* Events */
  nextBtn.addEventListener('click', () => { if (validateStep(state.step)) goTo(state.step + 1); });
  prevBtn.addEventListener('click', () => goTo(Math.max(1, state.step - 1)));
  form.addEventListener('keydown', e => {      // Enter should advance, not submit early
    if (e.key === 'Enter' && e.target.tagName === 'INPUT' && e.target.type !== 'checkbox' && e.target.type !== 'radio') {
      e.preventDefault(); if (state.step < 6) nextBtn.click();
    }
  });
  $$('input[name="category"],input[name="nationality"],input[name="groupBasis"],#groupType', form).forEach(el =>
    el.addEventListener('change', () => { readInputs(); syncSubPanels(); $('#err-1').textContent = ''; renderQty(); updateSummary(); }));
  dateInput.addEventListener('change', () => {
    readInputs(); updateSummary();
    const info = $('#date-info'); info.textContent = '';
    if (state.date) {
      let t = `Museum hours on this day: ${hoursFor(state.date)}.`;
      if (BCM_CONFIG.specialDatesNote[state.date]) t += ' ' + BCM_CONFIG.specialDatesNote[state.date];
      info.textContent = t;
    }
  });
  liveValidate($('.step[data-step="4"]', form));

  form.addEventListener('submit', e => {
    e.preventDefault();
    const ack = $('#ack'), err = $('#err-ack'); err.textContent = '';
    if (!ack.checked) { err.textContent = 'Tick the box to confirm you understand this is a demonstration.'; ack.focus(); return; }
    showConfirmation();
  });

  function reference() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; let s = '';
    for (let i = 0; i < 6; i++) s += chars[Math.floor(Math.random() * chars.length)];
    return `BCM-DEMO-${state.date.replace(/-/g, '')}-${s}`;
  }
  function showConfirmation() {
    const tb = $('#conf-body'); tb.innerHTML = '';
    const row = (k, v) => { const tr = document.createElement('tr'); const th = document.createElement('th'); th.scope = 'row'; th.textContent = k; const td = document.createElement('td'); td.textContent = v; tr.append(th, td); tb.append(tr); };
    $('#conf-ref').textContent = reference();
    row('Visitor category', `${BCM_CONFIG.categoryLabels[state.category]} (${BCM_CONFIG.basisLabels[basis()]})`);
    if (state.category === 'group') row('Group', `${$('#groupName').value.trim()} – ${$('#groupType').selectedOptions[0].textContent}`);
    row('Visit date', fmtDate(state.date));
    TYPES.filter(t => state.qty[t] > 0).forEach(t => row(BCM_CONFIG.ageLabels[t], `${state.qty[t]} × ${unitPrice(t) === 0 ? 'Free' : money(unitPrice(t))} = ${money(state.qty[t] * unitPrice(t))}`));
    row('Total estimated price', money(total()));
    row('Contact person', $('#fullName').value.trim());
    row('Email', $('#email').value.trim());
    row('Phone', $('#phone').value.trim());
    const rq = $('#requests').value.trim(); if (rq) row('Additional requests', rq);
    $('#booking-wrap').hidden = true;
    const c = $('#confirmation'); c.hidden = false;
    const h = $('h2', c); h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true });
    window.scrollTo({ top: c.getBoundingClientRect().top + window.scrollY - 100, behavior: reduceMotion ? 'auto' : 'smooth' });
  }
  $('#printBtn').addEventListener('click', () => window.print());
  $('#newBooking').addEventListener('click', () => {
    form.reset(); Object.assign(state, { category: '', nationality: '', groupType: '', groupBasis: '', date: '' });
    state.qty = { adult: 0, child: 0, student: 0, senior: 0 };
    $$('[aria-invalid]', form).forEach(i => i.removeAttribute('aria-invalid'));
    $$('.error', form).forEach(e => e.textContent = ''); $('#date-info').textContent = '';
    $('#confirmation').hidden = true; $('#booking-wrap').hidden = false;
    syncSubPanels(); renderQty(); updateSummary(); goTo(1);
  });

  syncSubPanels(); renderQty(); updateSummary(); goTo(1, true);
})();
