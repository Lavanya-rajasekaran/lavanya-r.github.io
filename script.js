script_js = 
(function(){
  const html = document.documentElement;
  const btn = document.getElementById('themeToggle');
  const stored = localStorage.getItem('theme');
  if (stored) html.setAttribute('data-bs-theme', stored);

  const updateBtn = () => {
    const mode = html.getAttribute('data-bs-theme') || 'dark';
    btn.querySelector('span').textContent = mode === 'dark' ? 'Dark Mode' : 'Light Mode';
    btn.querySelector('i').className = mode === 'dark' ? 'bi bi-moon-stars me-1' : 'bi bi-sun me-1';
  };
  updateBtn();

  btn.addEventListener('click', () => {
    const cur = html.getAttribute('data-bs-theme') === 'light' ? 'dark' : 'light';
    html.setAttribute('data-bs-theme', cur);
    localStorage.setItem('theme', cur);
    updateBtn();
  });
})();

// Active nav link on scroll
const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('#sidebar .nav-link');
const onScroll = () => {
  let cur = '';
  sections.forEach(sec => {
    const top = sec.offsetTop - 120;
    if (window.scrollY >= top) cur = sec.getAttribute('id');
  });
  navLinks.forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + cur);
  });
};
window.addEventListener('scroll', onScroll);

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();