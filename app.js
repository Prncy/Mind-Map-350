const nav = document.getElementById('navigation');
const links = [...nav.querySelectorAll('a')];
const sections = links.map(link => document.querySelector(link.getAttribute('href'))).filter(Boolean);
const menuToggle = document.getElementById('menuToggle');
const sidebar = document.getElementById('sidebar');
menuToggle.addEventListener('click', () => sidebar.classList.toggle('open'));
links.forEach(link => link.addEventListener('click', () => sidebar.classList.remove('open')));
document.getElementById('printBtn').addEventListener('click', () => window.print());
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      links.forEach(link => link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id));
    }
  });
}, { rootMargin: '-20% 0px -65% 0px' });
sections.forEach(section => observer.observe(section));