'use strict';
const root = document.documentElement;
const themeButton = document.querySelector('.theme-toggle');
function setTheme(theme) {
  root.dataset.theme = theme;
  if (themeButton) {
    themeButton.setAttribute('aria-pressed', String(theme === 'dark'));
    themeButton.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
  }
}
let savedTheme;
try { savedTheme = localStorage.getItem('ming-yang-theme'); } catch (_) { /* Storage is optional. */ }
if (!document.body.classList.contains('poster-page')) setTheme(savedTheme === 'dark' ? 'dark' : 'light');
if (themeButton) themeButton.addEventListener('click', () => {
  const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  setTheme(theme);
  try { localStorage.setItem('ming-yang-theme', theme); } catch (_) { /* Storage is optional. */ }
});
const filterGroup = document.querySelector('.filters');
if (filterGroup) {
  filterGroup.hidden = false;
  document.querySelectorAll('[data-filter]').forEach(button => {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter;
      document.querySelectorAll('[data-filter]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
      let visible = 0;
      document.querySelectorAll('.work-card[data-topic]').forEach(paper => {
        paper.hidden = filter !== 'all' && paper.dataset.topic !== filter;
        if (!paper.hidden) visible++;
      });
      document.querySelector('.filter-status').textContent = `Showing ${visible} research ${visible === 1 ? 'work' : 'works'}${filter === 'all' ? '' : ` in ${button.textContent.trim()}`}.`;
    });
  });
  document.querySelectorAll('a[href^="#work-"]').forEach(link => {
    link.addEventListener('click', () => {
      const target = document.querySelector(link.getAttribute('href'));
      if (target?.hidden) document.querySelector('[data-filter="all"]').click();
    });
  });
}
const figureDialog = document.querySelector('.figure-dialog');
if (figureDialog && typeof figureDialog.showModal === 'function') {
  const dialogImage = figureDialog.querySelector('.dialog-image');
  const caption = document.querySelector('#figure-caption');
  const originalLink = figureDialog.querySelector('.original-figure');
  let activeTrigger;
  document.querySelectorAll('[data-lightbox]').forEach(link => {
    link.addEventListener('click', event => {
      event.preventDefault();
      activeTrigger = link;
      dialogImage.src = link.href;
      dialogImage.alt = link.querySelector('img').alt;
      caption.textContent = link.dataset.caption;
      originalLink.href = link.href;
      figureDialog.showModal();
    });
  });
  figureDialog.querySelector('.dialog-close').addEventListener('click', () => figureDialog.close());
  figureDialog.addEventListener('click', event => {
    const box = figureDialog.getBoundingClientRect();
    if (event.target === figureDialog && (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom)) figureDialog.close();
  });
  figureDialog.addEventListener('close', () => activeTrigger?.focus({preventScroll: true}));
}
const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();
const progress = document.querySelector('.reading-progress');
if (progress) {
  let queued = false;
  const updateProgress = () => {
    const total = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = `${total > 0 ? Math.min(100, window.scrollY / total * 100) : 0}%`;
    queued = false;
  };
  window.addEventListener('scroll', () => {
    if (!queued) { queued = true; requestAnimationFrame(updateProgress); }
  }, {passive: true});
  window.addEventListener('resize', updateProgress);
  updateProgress();
}
