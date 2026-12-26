const menu = document.querySelector('#navigation');
const toggle = document.querySelector('#toggle');
const header = document.querySelector('.mast');
const desktop = matchMedia('(min-width: 931px)');

function setMenu(open) {
  menu.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
}
toggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
desktop.addEventListener('change', () => setMenu(false));
document.addEventListener('click', event => {
  if (!toggle.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.classList.contains('open')) {
    setMenu(false);
    toggle.focus();
  }
});
header.addEventListener('focusout', event => {
  if (event.relatedTarget && !header.contains(event.relatedTarget)) setMenu(false);
});
document.documentElement.classList.add('enhanced');

const anchors = [...header.querySelectorAll('nav a, .talk')];
const sections = anchors.map(link => document.querySelector(link.hash));
let currentIndex = -1;
function highlight() {
  const threshold = header.offsetHeight + innerHeight * 0.23;
  const bottom = scrollY + innerHeight >= document.documentElement.scrollHeight - 3;
  let index = 0;
  sections.forEach((section, i) => {
    if (section.getBoundingClientRect().top <= threshold || bottom) index = i;
  });
  if (currentIndex === index) return;
  anchors[currentIndex]?.removeAttribute('aria-current');
  anchors[index].setAttribute('aria-current', 'location');
  currentIndex = index;
}
addEventListener('scroll', highlight, {passive:true});
addEventListener('resize', highlight);
addEventListener('load', highlight);
highlight();

// Preserve direct links shared from the previous site.
function revealDetails() {
  const section = document.getElementById(location.hash.slice(1));
  if (section instanceof HTMLDetailsElement) section.open = true;
}
addEventListener('hashchange', revealDetails);
revealDetails();

const copy = document.querySelector('#copy-email');
const statusText = document.querySelector('#copy-msg');
let clearMessage;
if (navigator.clipboard?.writeText) {
  copy.hidden = false;
  copy.addEventListener('click', async () => {
    const address = document.querySelector('.email a');
    try {
      await navigator.clipboard.writeText(address.textContent.trim());
      statusText.textContent = 'Email copied';
    } catch {
      window.getSelection().selectAllChildren(address);
      statusText.textContent = 'Address selected. Copy to save it.';
    }
    clearTimeout(clearMessage);
    clearMessage = setTimeout(() => { statusText.textContent = ''; }, 2800);
  });
}
