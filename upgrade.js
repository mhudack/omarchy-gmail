// Hides the "Upgrade" (Google One / AI plan) button in personal Gmail.
// gmail.css covers it when the button carries an aria-label, tooltip or a
// one.google.com link; this catches the case where it is only a text label.
// Anything inside the mail area (role="main") is left alone, so a link that
// says "Upgrade" in a message is never touched.
(() => {
  const CANDIDATES = 'a, button, [role="button"], [role="link"]';

  const hide = (el) => {
    // Take single-child wrappers with it, so no empty outlined pill is left.
    while (
      el.parentElement &&
      el.parentElement.childElementCount === 1 &&
      !el.parentElement.matches('header, body')
    ) {
      el = el.parentElement;
    }
    el.style.setProperty('display', 'none', 'important');
  };

  const sweep = () => {
    for (const el of document.querySelectorAll(CANDIDATES)) {
      if (el.textContent.trim() !== 'Upgrade') continue;
      if (el.closest('[role="main"]')) continue;
      hide(el);
    }
  };

  let queued = false;
  const schedule = () => {
    if (queued) return;
    queued = true;
    setTimeout(() => {
      queued = false;
      sweep();
    }, 250);
  };

  new MutationObserver(schedule).observe(document.documentElement, {
    childList: true,
    subtree: true,
  });
  schedule();
})();
