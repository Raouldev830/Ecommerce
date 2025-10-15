// Main interactions: theme toggle, mobile nav, contact form feedback
(function () {
  const THEME_KEY = 'theme';
  const root = document.documentElement;

  function setTheme(theme) {
    if (theme === 'dark') root.classList.add('dark');
    else root.classList.remove('dark');
    try { localStorage.setItem(THEME_KEY, theme); } catch (_) {}
  }

  function initTheme() {
    let theme = null;
    try { theme = localStorage.getItem(THEME_KEY); } catch (_) {}
    if (theme) {
      setTheme(theme);
    } else {
      const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
      setTheme(prefersDark ? 'dark' : 'light');
    }
  }

  function toggleTheme() {
    const nowDark = !root.classList.contains('dark');
    setTheme(nowDark ? 'dark' : 'light');
  }

  function initMobileNav() {
    const menuBtn = document.getElementById('menu-toggle');
    const nav = document.getElementById('primary-navigation');
    if (!menuBtn || !nav) return;
    menuBtn.addEventListener('click', () => {
      const isOpen = nav.getAttribute('data-open') === 'true';
      nav.setAttribute('data-open', String(!isOpen));
      menuBtn.setAttribute('aria-expanded', String(!isOpen));
    });
  }

  function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const success = document.getElementById('form-success');
      if (success) {
        success.textContent = 'Thanks! Your message has been sent.';
        success.hidden = false;
      } else {
        alert('Thanks! Your message has been sent.');
      }
      form.reset();
    });
  }

  function setYear() {
    const el = document.getElementById('year');
    if (el) el.textContent = String(new Date().getFullYear());
  }

  document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    setYear();
    initMobileNav();
    initContactForm();
    const themeBtn = document.getElementById('theme-toggle');
    if (themeBtn) themeBtn.addEventListener('click', toggleTheme);
  });
})();
