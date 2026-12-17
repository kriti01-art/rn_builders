const $ = s => document.querySelector(s);
const nav = $('#nav'), root = document.documentElement;

$('#menuBtn').onclick = () => nav.classList.toggle(innerWidth > 700 ? 'hide' : 'open');
nav.onclick = () => nav.classList.remove('open');

let theme = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
try { theme = localStorage.getItem('theme') || theme; } catch {}
root.dataset.theme = theme;
$('#themeBtn').onclick = () => {
  theme = root.dataset.theme = theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('theme', theme); } catch {}
};

const search = $('#search');
$('#searchBtn').onclick = () => { search.hidden = !search.hidden; search.querySelector('input').focus(); };
search.onsubmit = e => {
  e.preventDefault();
  const q = search.querySelector('input').value.trim().toLowerCase();
  const hit = q && [...document.querySelectorAll('section[id]')].find(s => (s.id + ' ' + s.textContent).toLowerCase().includes(q));
  search.querySelector('span').textContent = hit ? '' : 'Nothing found. Try "services" or "contact".';
  if (hit) hit.scrollIntoView();
};

const slides = [...document.querySelectorAll('.slide')];
let current = 0, timer;
const dots = slides.map((_, i) => {
  const b = document.createElement('button');
  b.ariaLabel = 'Show slide ' + (i + 1);
  b.onclick = () => show(i);
  $('.dots').append(b);
  return b;
});
function show(i) {
  current = i;
  slides.forEach((s, n) => s.classList.toggle('on', n === i));
  dots.forEach((d, n) => d.classList.toggle('on', n === i));
  clearTimeout(timer);
  timer = setTimeout(() => show((i + 1) % slides.length), 5500);
}
show(0);

root.classList.add('js');
const watcher = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) e.target.classList.add('seen');
}), { threshold: .15 });
document.querySelectorAll('.from-left, .from-right').forEach(el => watcher.observe(el));

$('#year').textContent = new Date().getFullYear();
$('#contactForm').onsubmit = e => {
  e.preventDefault();
  const d = new FormData(e.target);
  const body = `Name: ${d.get('name')}\nContact: ${d.get('contact')}\n\n${d.get('message')}`;
  location.href = 'mailto:r.n.buildersnpl@gmail.com?subject=Website%20enquiry&body=' + encodeURIComponent(body);
};
