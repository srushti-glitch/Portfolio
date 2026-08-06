// ── PAGE NAVIGATION ──
function showPage(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-links a').forEach(l => l.classList.remove('active'));
  const pg = document.getElementById(id);
  if (pg) { pg.classList.add('active'); window.scrollTo({ top: 0, behavior: 'smooth' }); }
  const lk = document.querySelector(`.nav-links a[data-page="${id}"]`);
  if (lk) lk.classList.add('active');
  document.querySelector('.nav-links').classList.remove('open');
}

// Nav link clicks
document.querySelectorAll('.nav-links a').forEach(a => {
  a.addEventListener('click', e => { e.preventDefault(); showPage(a.dataset.page); });
});

// Any element with data-goto attribute
document.addEventListener('click', e => {
  const el = e.target.closest('[data-goto]');
  if (el) { e.preventDefault(); showPage(el.dataset.goto); }
});

// Hamburger
document.querySelector('.hamburger').addEventListener('click', () => {
  document.querySelector('.nav-links').classList.toggle('open');
});

// ── TYPING EFFECT ──
const roles = ['Data Analyst', 'ML Enthusiast', 'Python Developer', 'Dashboard Builder', 'Problem Solver'];
let ri = 0, ci = 0, del = false;
const tel = document.getElementById('typed');

function type() {
  if (!tel) return;
  const cur = roles[ri];
  tel.textContent = del ? cur.slice(0, --ci) : cur.slice(0, ++ci);
  if (!del && ci === cur.length) { del = true; setTimeout(type, 1800); return; }
  if (del && ci === 0) { del = false; ri = (ri + 1) % roles.length; }
  setTimeout(type, del ? 55 : 95);
}
type();

// ── SCROLL TOP ──
const stb = document.querySelector('.scroll-top');
window.addEventListener('scroll', () => stb.classList.toggle('visible', scrollY > 300));
stb.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// ── CONTACT FORM ──
const form = document.getElementById('contact-form');
if (form) {
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const btn = form.querySelector('.form-submit');
    btn.textContent = 'Sending...'; btn.disabled = true; btn.style.opacity = '.8';
    try {
      const res = await fetch('https://formspree.io/f/mvzjlwob', {
        method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' }
      });
      if (res.ok) {
        btn.textContent = '✓ Message Sent!'; btn.style.background = '#16a34a'; btn.style.opacity = '1';
        form.reset();
        setTimeout(() => { btn.textContent = 'Send Message'; btn.style.background = ''; btn.disabled = false; }, 4000);
      } else {
        btn.textContent = '✗ Failed. Try again.'; btn.style.background = '#dc2626'; btn.style.opacity = '1'; btn.disabled = false;
        setTimeout(() => { btn.textContent = 'Send Message'; btn.style.background = ''; }, 3000);
      }
    } catch {
      btn.textContent = '✗ Network error.'; btn.style.background = '#dc2626'; btn.style.opacity = '1'; btn.disabled = false;
      setTimeout(() => { btn.textContent = 'Send Message'; btn.style.background = ''; }, 3000);
    }
  });
}

// ── ANIMATE ON SCROLL ──
const obs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.style.opacity = '1'; e.target.style.transform = 'translateY(0)'; }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.feat-card,.skill-card,.proj-card,.cert-card,.ach-card,.tl-card,.contact-item').forEach(el => {
  el.style.opacity = '0'; el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity .5s ease, transform .5s ease';
  obs.observe(el);
});

// ── INIT ──
showPage('home');