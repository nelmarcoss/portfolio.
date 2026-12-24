const year = document.querySelector('[data-year]');
if (year) year.textContent = String(new Date().getFullYear());

const gallery = document.querySelector('.gallery');
if (gallery) {
  const projects = [...gallery.querySelectorAll('.project')];
  const headings = gallery.querySelectorAll('.gallery-heading');
  const count = document.querySelector('.toolbar sup');

  function controls(selector, onSelect) {
    const group = document.querySelector(selector);
    const buttons = group.querySelectorAll('button');

    function select(button) {
      for (const option of buttons) {
        option.setAttribute('aria-pressed', String(option === button));
      }
      onSelect(button.dataset);
    }

    for (const button of buttons) {
      button.addEventListener('click', () => select(button));
    }
    group.hidden = false;
    return () => select(buttons[0]);
  }

  const showAll = controls('.filters', ({ filter }) => {
    for (const heading of headings) heading.hidden = filter !== 'all';
    for (const project of projects) {
      project.hidden = filter !== 'all' && project.dataset.group !== filter;
    }
    count.textContent = projects.filter(project => !project.hidden).length;
  });

  controls('.views', ({ view }) => {
    gallery.dataset.view = view;
  });

  // Old bookmarks and links from product sheets should reveal the whole card.
  function revealProject() {
    const project = document.querySelector(':target')?.closest('.project');
    if (!project) return;
    if (project.hidden) showAll();
    project.scrollIntoView({ block: 'start', behavior: 'instant' });
  }

  window.addEventListener('hashchange', revealProject);
  window.addEventListener('pageshow', revealProject);
}
