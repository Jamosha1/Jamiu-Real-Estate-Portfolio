/* Jamiu Realty - script.js
   Modular, well-commented JS for interactions, theme, animations, forms, AI assistant, map, etc.
*/

/* ========= Utilities ========= */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

/* ========= Theme Toggle (light/dark) ========= */
const root = document.documentElement;
const body = document.body;
const themeToggle = $('#themeToggle');

function applyTheme(theme) {
  if (theme === 'dark') {
    body.classList.add('dark');
    themeToggle.innerHTML = `<i class="fa-solid fa-sun"></i> <span class="d-none d-md-inline">Theme</span>`;
  } else {
    body.classList.remove('dark');
    themeToggle.innerHTML = `<i class="fa-regular fa-moon"></i> <span class="d-none d-md-inline">Theme</span>`;
  }
  localStorage.setItem('jamiu_theme', theme);
}

// init theme
const saved = localStorage.getItem('jamiu_theme') || (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
applyTheme(saved);

themeToggle.addEventListener('click', () => {
  const newTheme = body.classList.contains('dark') ? 'light' : 'dark';
  applyTheme(newTheme);
});

/* ========= Sticky header background on scroll ========= */
const header = $('#header');
const hero = $('#home');
window.addEventListener('scroll', () => {
  const scrolled = window.scrollY > 50;
  header.classList.toggle('scrolled', scrolled);
  // Show scroll-to-top
  const scrollTopBtn = $('#scrollTopBtn');
  if (window.scrollY > 400) scrollTopBtn.classList.remove('hidden'); else scrollTopBtn.classList.add('hidden');
});

/* Smooth anchor scrolling handled by CSS `scroll-behavior: smooth` but add JS for offset */
$$('.nav-scroll').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    const yOffset = header.offsetHeight + 10;
    const y = target.getBoundingClientRect().top + window.pageYOffset - yOffset;
    window.scrollTo({top: y, behavior: 'smooth'});
    // collapse mobile menu if open
    const bsCollapse = bootstrap.Collapse.getInstance(document.getElementById('navMenu'));
    if (bsCollapse && window.getComputedStyle(document.querySelector('.navbar-toggler')).display !== 'none') bsCollapse.hide();
  });
});

/* ========= Parallax Hero Background ========= */
const heroBg = $('#hero-bg');
window.addEventListener('scroll', () => {
  const scrolled = window.scrollY;
  // subtle parallax effect
  heroBg.style.transform = `translate3d(0, ${scrolled * 0.15}px, 0)`;
});

/* ========= Load More cards ========= */
const loadMoreBtn = $('#loadMoreBtn');
const extraCards = $('#extraCards');

loadMoreBtn.addEventListener('click', () => {
  if (extraCards.classList.contains('hidden')) {
    extraCards.classList.remove('hidden');
    loadMoreBtn.textContent = 'Show Less';
    extraCards.classList.add('animate__animated', 'animate__fadeInUp');
  } else {
    extraCards.classList.add('hidden');
    loadMoreBtn.textContent = 'Load More';
  }
});

/* ========= Testimonials Carousel (Bootstrap auto-play is set via data attributes) ========= */
/* No extra JS needed; but expose controls if needed */

/* ========= Intersection Observer for section animations ========= */
const animTargets = $$('.animate__animated');
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animate__fadeInUp');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

animTargets.forEach(t => io.observe(t));

/* ========= Scroll-to-top button ========= */
const scrollTopBtn = $('#scrollTopBtn');
scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ========= Booking Form Validation & Submit ========= */
const bookingForm = $('#bookingForm');
bookingForm.addEventListener('submit', (e) => {
  e.preventDefault();
  // Basic validation
  const name = $('#fullName').value.trim();
  const email = $('#email').value.trim();
  const phone = $('#phone').value.trim();
  const propType = $('#propType').value;
  const date = $('#date').value;

  // email regex
  const emailRE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phoneRE = /^\+?\d{7,15}$/;

  if (!name) return alert('Please enter your full name.');
  if (!emailRE.test(email)) return alert('Please enter a valid email address.');
  if (!phoneRE.test(phone)) return alert('Please enter a valid phone number (include country code).');
  if (!propType) return alert('Please select a property type.');
  if (!date) return alert('Please select a date.');
  const selected = new Date(date);
  if (selected < new Date().setHours(0,0,0,0)) return alert('Please pick a future date.');

  // All good -> show modal success (Bootstrap)
  const successModal = new bootstrap.Modal(document.getElementById('successModal'));
  successModal.show();

  // Reset form (simulate network request)
  bookingForm.reset();
});

/* ========= Newsletter ========= */
const newsletterForm = $('#newsletterForm');
newsletterForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const mail = $('#newsletterEmail').value.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)) return alert('Please enter a valid email.');
  alert('Thanks for subscribing!');
  newsletterForm.reset();
});

/* ========= AI Assistant ========= */
const aiToggle = $('#aiToggle');
const aiWindow = $('#aiWindow');
const aiClose = $('#closeAI');
const aiMinimize = $('#minimizeAI');
const aiForm = $('#aiForm');
const aiMessages = $('#aiMessages');
const aiInput = $('#aiInput');

const aiReplies = [
  "You can view our collections in the 'Collections' section above.",
  "To book a visit, fill the booking form or call +2349034686135.",
  "We have villas, penthouses, houses, and apartments — which are you interested in?",
  "Our team is available Mon-Fri 9am-6pm. We can schedule a viewing at your convenience.",
  "Thank you — we'll connect you with a property specialist shortly."
];

aiToggle.addEventListener('click', () => {
  aiWindow.classList.toggle('hidden');
  // focus input when opened
  if (!aiWindow.classList.contains('hidden')) aiInput.focus();
});

aiClose.addEventListener('click', () => {
  aiWindow.classList.add('hidden');
});

aiMinimize.addEventListener('click', () => {
  aiWindow.classList.toggle('hidden');
});

aiForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const question = aiInput.value.trim();
  if (!question) return;
  // append user message
  const userMsg = document.createElement('div');
  userMsg.className = 'text-end';
  userMsg.innerHTML = `<div class="d-inline-block px-3 py-2 bg-[#1e90ff] text-white rounded-2">${escapeHtml(question)}</div>`;
  aiMessages.appendChild(userMsg);

  aiInput.value = '';
  aiMessages.scrollTop = aiMessages.scrollHeight;

  // Simulate AI response delay
  setTimeout(() => {
    const reply = aiReplies[Math.floor(Math.random() * aiReplies.length)];
    const botMsg = document.createElement('div');
    botMsg.className = 'text-start';
    botMsg.innerHTML = `<div class="d-inline-block px-3 py-2 bg-white rounded-2 shadow-sm">${escapeHtml(reply)}</div>`;
    aiMessages.appendChild(botMsg);
    aiMessages.scrollTop = aiMessages.scrollHeight;
  }, 700);
});

// simple escape to avoid injection
function escapeHtml(str){
  return str.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#039;');
}

/* ========= Auto-update footer year ========= */
const yearEl = $('#year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ========= Ensure no console errors (small helper) ========= */
window.addEventListener('error', (e) => {
  // swallow benign errors (placeholder) but log in dev environment
  // Uncomment below to debug
  // console.warn('Runtime error:', e.message);
});

/* End of script.js */