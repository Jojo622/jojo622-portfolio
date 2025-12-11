// script.js
// Simple JS for toggling the mobile nav and setting current year

document.addEventListener('DOMContentLoaded', function () {
  const navToggle = document.getElementById('nav-toggle');
  const nav = document.getElementById('primary-navigation');

  navToggle.addEventListener('click', function () {
    const expanded = this.getAttribute('aria-expanded') === 'true' || false;
    this.setAttribute('aria-expanded', !expanded);
    nav.classList.toggle('open');
  });

  // Close mobile nav when clicking outside
  document.addEventListener('click', function (evt) {
    const target = evt.target;
    if (!nav.contains(target) && !navToggle.contains(target)) {
      nav.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    }
  });

  // Set current year in footer
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});
