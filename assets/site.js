/* TOS13 · logo animation and sign-up dialog */
(() => {
  'use strict';

  /* Form endpoint. Leave empty until a form service (e.g. Formspree) is set up;
     submitting then shows a notice instead of sending. */
  const FORM_ENDPOINT = '';
  const CONTACT = 'hello@space13.to';

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------- Wordmark: tiles fall in, click to drop them ---------- */
  const wordmark = document.querySelector('[data-wordmark]');
  const dropButton = document.querySelector('.logo-drop');

  if (wordmark) {
    wordmark.querySelectorAll('.tile, .dot').forEach((el) => {
      el.style.setProperty('--in', `${Math.round(Math.random() * 650)}ms`);
      el.style.setProperty('--out', `${Math.round(Math.random() * 380)}ms`);
    });
  }

  let dropping = false;
  dropButton?.addEventListener('click', () => {
    if (!wordmark || dropping || reducedMotion.matches) return;
    dropping = true;
    wordmark.classList.add('is-out');
    setTimeout(() => wordmark.classList.replace('is-out', 'is-gone'), 1000);
    setTimeout(() => {
      wordmark.classList.remove('is-gone');
      dropping = false;
    }, 3600);
  });

  /* ---------- Sign-up dialog ---------- */
  const dialog = document.getElementById('signup');
  if (!dialog) return;

  const tabs = [...dialog.querySelectorAll('[role="tab"]')];
  const formStep = dialog.querySelector('[data-step="form"]');
  const doneStep = dialog.querySelector('[data-step="done"]');
  const doneText = dialog.querySelector('[data-done-text]');
  const messages = {
    news: 'You are on the list. The next newsletter lands in your inbox at the start of the month.',
    join: 'We have your details and will get back to you within two weeks.',
  };

  function selectTab(name, focus = false) {
    tabs.forEach((tab) => {
      const active = tab.dataset.tab === name;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      document.getElementById(tab.getAttribute('aria-controls')).hidden = !active;
      if (active && focus) tab.focus();
    });
  }

  function openDialog(name) {
    selectTab(name);
    formStep.hidden = false;
    doneStep.hidden = true;
    dialog.querySelectorAll('.form__note').forEach((note) => { note.hidden = true; });
    dialog.showModal();
    dialog.querySelector(`[data-form="${name}"] input`)?.focus();
  }

  document.querySelectorAll('[data-open]').forEach((button) => {
    button.addEventListener('click', () => openDialog(button.dataset.open));
  });
  dialog.querySelectorAll('[data-close]').forEach((button) => {
    button.addEventListener('click', () => dialog.close());
  });

  /* close when clicking the backdrop */
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => selectTab(tab.dataset.tab));
    tab.addEventListener('keydown', (event) => {
      if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
      const next = tabs[(i + (event.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
      selectTab(next.dataset.tab, true);
    });
  });

  /* ---------- Forms ---------- */
  function showNote(form, text) {
    const note = form.querySelector('.form__note');
    note.textContent = text;
    note.hidden = false;
  }

  function validate(form) {
    let firstInvalid = null;
    form.querySelectorAll('[required]').forEach((input) => {
      const ok = input.type === 'checkbox' ? input.checked : input.checkValidity();
      input.setAttribute('aria-invalid', String(!ok));
      if (!ok && !firstInvalid) firstInvalid = input;
    });
    const group = form.querySelector('[data-required-group]');
    const groupOk = !group || group.querySelector('input:checked');
    if (!firstInvalid && !groupOk) firstInvalid = group.querySelector('input');
    if (firstInvalid) {
      firstInvalid.focus();
      return false;
    }
    return true;
  }

  dialog.querySelectorAll('form[data-form]').forEach((form) => {
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      if (!validate(form)) {
        showNote(form, 'Please fill in the fields marked with *.');
        return;
      }
      if (!FORM_ENDPOINT) {
        showNote(form, `This form is not connected yet: no recipient has been set up. Please email ${CONTACT} in the meantime.`);
        return;
      }
      try {
        const response = await fetch(FORM_ENDPOINT, {
          method: 'POST',
          body: new FormData(form),
          headers: { Accept: 'application/json' },
        });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        form.reset();
        doneText.textContent = messages[form.dataset.form];
        formStep.hidden = true;
        doneStep.hidden = false;
        doneStep.querySelector('button')?.focus();
      } catch {
        showNote(form, `Something went wrong while sending. Please try again or email ${CONTACT}.`);
      }
    });
  });
})();
