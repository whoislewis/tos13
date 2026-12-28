/* TOS13 landing page: logo drop, smooth anchors and the sign-up card. */
(() => {
  'use strict';

  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Form endpoint. Leave empty until a form service (e.g. Formspree) is set up. */
  const FORM_ENDPOINT = '';

  /* ---------- Logo: click to drop, it falls back in after a moment ---------- */
  const logo = document.querySelector('[data-lw]');
  let logoBusy = false;
  function dropLogo() {
    if (!logo || logoBusy || reducedMotion()) return;
    logoBusy = true;
    logo.className = 'lw out';
    setTimeout(() => { logo.className = 'lw gone'; }, 1000);
    setTimeout(() => { logo.className = 'lw in'; logoBusy = false; }, 3600);
  }

  /* ---------- In-page anchors ---------- */
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute('href').slice(1);
    const target = id ? document.getElementById(id) : null;
    e.preventDefault();
    if (target) target.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth' });
    else window.scrollTo({ top: 0, behavior: reducedMotion() ? 'auto' : 'smooth' });
  });

  /* ---------- Sign-up card (newsletter / join) ---------- */
  const modal = document.querySelector('[data-if="modal"]');
  const overlay = document.querySelector('[data-ov]');
  const state = { tab: 'news', sent: false, opener: null };
  const showIf = (name, on) => $$(`[data-if="${name}"]`, modal).forEach((el) => { el.hidden = !on; });

  function render() {
    showIf('isNews', state.tab === 'news');
    showIf('isJoin', state.tab === 'join');
    showIf('notSent', !state.sent);
    showIf('sent', state.sent);
    $$('[data-sel]', modal).forEach((tab) => {
      const on = (tab.dataset.sel === 'isNews') === (state.tab === 'news');
      tab.setAttribute('aria-selected', String(on));
      tab.style.background = on ? '#FFFFFF' : 'transparent';
    });
    $$('[data-bind="thanksText"]', modal).forEach((el) => {
      el.textContent = state.tab === 'news'
        ? 'You are on the list. The next newsletter lands in your inbox at the start of the month.'
        : 'We have your details and will get back to you within two weeks.';
    });
    $$('.form-note', modal).forEach((n) => n.remove());
  }

  function openModal(tab) {
    state.tab = tab;
    state.sent = false;
    state.opener = document.activeElement;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    render();
    setTimeout(() => {
      const field = modal.querySelector('[data-if="notSent"]:not([hidden]) [data-if]:not([hidden]) input, [data-if="notSent"]:not([hidden]) input');
      (field || modal.querySelector('button')).focus();
    }, 0);
  }

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = '';
    if (state.opener && state.opener.focus) state.opener.focus();
  }

  overlay.addEventListener('click', (e) => { if (e.target === overlay) closeModal(); });
  document.addEventListener('keydown', (e) => {
    if (modal.hidden) return;
    if (e.key === 'Escape') { closeModal(); return; }
    if (e.key !== 'Tab') return;
    const focusable = $$('a[href], button, input, textarea, select', modal).filter((el) => !el.disabled && el.offsetParent !== null);
    if (!focusable.length) return;
    const first = focusable[0], last = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  function note(form, text) {
    $$('.form-note', form).forEach((n) => n.remove());
    const p = document.createElement('p');
    p.className = 'form-note';
    p.setAttribute('role', 'alert');
    p.textContent = text;
    const submit = form.querySelector('[type="submit"]');
    if (submit) submit.insertAdjacentElement('beforebegin', p); else form.appendChild(p);
  }

  $$('form[data-submit]', modal).forEach((form) => form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!FORM_ENDPOINT) {
      note(form, 'This form is not connected yet: no recipient has been set up. Please email hello@space13.to in the meantime.');
      return;
    }
    try {
      const res = await fetch(FORM_ENDPOINT, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error(String(res.status));
      state.sent = true;
      form.reset();
      render();
    } catch {
      note(form, 'Something went wrong while sending. Please try again or email hello@space13.to.');
    }
  }));

  /* ---------- Actions ---------- */
  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-act]');
    if (!el) return;
    switch (el.dataset.act) {
      case 'drop': dropLogo(); break;
      case 'openNews': openModal('news'); break;
      case 'openJoin': openModal('join'); break;
      case 'tabNews': state.tab = 'news'; render(); break;
      case 'tabJoin': state.tab = 'join'; render(); break;
      case 'close': closeModal(); break;
      default: break;
    }
  });
})();
