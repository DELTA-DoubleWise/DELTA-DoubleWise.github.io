const theme = document.querySelector('.theme');
theme.hidden = false;
theme.addEventListener('click', () => {
  const dark = document.documentElement.classList.toggle('dark');
  theme.setAttribute('aria-pressed', dark);
});

const projectIndex = document.querySelector('.project-index');
const tabs = [...projectIndex.querySelectorAll('button')];
const panels = tabs.map(tab => document.getElementById(tab.getAttribute('aria-controls')));

function selectProject(index) {
  tabs.forEach((tab, i) => {
    tab.setAttribute('aria-selected', i === index);
    tab.tabIndex = i === index ? 0 : -1;
    panels[i].hidden = i !== index;
  });
}
tabs.forEach((tab, i) => {
  panels[i].setAttribute('role', 'tabpanel');
  panels[i].setAttribute('aria-labelledby', tab.id);
  tab.addEventListener('click', () => selectProject(i));
  tab.addEventListener('keydown', event => {
    const next = {
      ArrowDown: (i + 1) % tabs.length,
      ArrowUp: (i + tabs.length - 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    selectProject(next);
    tabs[next].focus();
  });
});
selectProject(0);
projectIndex.hidden = false;

const links = [...document.querySelectorAll('nav a')];
const sections = links.map(link => document.querySelector(link.hash));
const header = document.querySelector('header');
function highlightSection() {
  const top = header.offsetHeight;
  const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  let active = sections.findLastIndex(section => section.getBoundingClientRect().top <= top + 30);
  if (atBottom) {
    // On tall screens several section links can lead to the same scroll position.
    const target = links.findIndex(link => link.hash === location.hash);
    active = target >= 0 && sections[target].getBoundingClientRect().top >= top - 2
      ? target : sections.length - 1;
  }
  links.forEach((link, i) => {
    if (i === active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', highlightSection, { passive: true });
window.addEventListener('resize', highlightSection);
window.addEventListener('hashchange', highlightSection);
highlightSection();
