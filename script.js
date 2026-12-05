const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');

menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
  nav.classList.toggle('open', !isOpen);
});

nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  const destination = link.getAttribute('href')?.slice(1);
  const matchingTab = tabs.find((tab) => tab.getAttribute('aria-controls') === destination);
  if (matchingTab) matchingTab.click();
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open navigation');
}));

const tabs = [...document.querySelectorAll('.course-tab')];
tabs.forEach((tab) => tab.addEventListener('click', () => {
  tabs.forEach((item) => {
    const selected = item === tab;
    item.classList.toggle('active', selected);
    item.setAttribute('aria-selected', String(selected));
    document.getElementById(item.getAttribute('aria-controls')).hidden = !selected;
  });
}));

document.getElementById('inquiry-form').addEventListener('submit', (event) => {
  event.preventDefault();
  if (!event.currentTarget.reportValidity()) return;
  document.getElementById('form-success').hidden = false;
  document.getElementById('form-success').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});

document.getElementById('year').textContent = new Date().getFullYear();
