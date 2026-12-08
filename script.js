const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuToggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open'); menuToggle.setAttribute('aria-expanded', 'false');
}));
const language = document.querySelector('.language');
const languageButton = document.querySelector('.lang-current');
languageButton.addEventListener('click', () => {
  const open = language.classList.toggle('open');
  languageButton.setAttribute('aria-expanded', String(open));
});
document.querySelectorAll('.lang-menu button').forEach(button => button.addEventListener('click', () => {
  languageButton.innerHTML = `${button.dataset.lang} <span>⌄</span>`;
  language.classList.remove('open'); languageButton.setAttribute('aria-expanded', 'false');
  // Language selection is a UI placeholder; add approved translations before enabling localization.
  languageButton.setAttribute('aria-label', `Selected language: ${button.textContent}. Translation content is not yet configured.`);
}));
document.addEventListener('click', event => { if (!language.contains(event.target)) { language.classList.remove('open'); languageButton.setAttribute('aria-expanded', 'false'); } });
document.getElementById('year').textContent = new Date().getFullYear();
document.getElementById('inquiryForm').addEventListener('submit', event => {
  event.preventDefault();
  if (!event.currentTarget.reportValidity()) return;
  document.getElementById('formSuccess').classList.add('visible');
  document.getElementById('formSuccess').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  event.currentTarget.reset();
});
