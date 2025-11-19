
document.addEventListener('DOMContentLoaded', () => {
  const links = document.querySelectorAll('nav a');
  const sections = Array.from(links).map(l => document.querySelector(l.getAttribute('href')));

  function onScroll() {
    const scrollPos = window.scrollY + 120;
    sections.forEach((sec, i) => {
      if (!sec) return;
      const top = sec.offsetTop;
      const bottom = top + sec.offsetHeight;
      if (scrollPos >= top && scrollPos < bottom) {
        links.forEach(l => l.classList.remove('active'));
        links[i].classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', onScroll);
  onScroll();
});
