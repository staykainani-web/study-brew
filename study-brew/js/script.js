// ===== 1. SELECT ELEMENTS =====
const navbar = document.getElementById('navbar');
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');
const toTop = document.getElementById('to-top');

// ===== 2. NAVBAR + BACK-TO-TOP ON SCROLL =====
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50 || navLinks.classList.contains('active'));
  toTop.classList.toggle('show', window.scrollY > 600);
  highlightLink();
});
toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// ===== 3. MOBILE MENU =====
menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
  navbar.classList.add('scrolled');
});
navLinks.querySelectorAll('a').forEach(link =>
  link.addEventListener('click', () => navLinks.classList.remove('active'))
);

// ===== 4. HIGHLIGHT CURRENT SECTION IN NAV =====
const sections = document.querySelectorAll('main section[id]');
function highlightLink() {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
  });
  navLinks.querySelectorAll('a').forEach(a =>
    a.classList.toggle('current', a.getAttribute('href') === '#' + current)
  );
}

// ===== 5. MENU FILTER TABS =====
const tabs = document.querySelectorAll('.tab');
const items = document.querySelectorAll('.menu-item');
tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    const filter = tab.dataset.filter;
    items.forEach(item => {
      item.classList.toggle('hide', filter !== 'all' && item.dataset.cat !== filter);
    });
  });
});

// ===== 6. GALLERY LIGHTBOX =====
const lightbox = document.getElementById('lightbox');
const lightboxImg = lightbox.querySelector('img');
document.querySelectorAll('#masonry img').forEach(img => {
  img.addEventListener('click', () => {
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightbox.classList.add('open');
  });
});
lightbox.addEventListener('click', e => {
  if (e.target !== lightboxImg) lightbox.classList.remove('open');
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') lightbox.classList.remove('open');
});

// ===== 7. TESTIMONIAL SLIDER =====
const slides = document.querySelectorAll('.slide');
const dotsBox = document.getElementById('dots');
let index = 0;
slides.forEach((_, i) => {
  const dot = document.createElement('button');
  dot.className = 'dot';
  dot.setAttribute('aria-label', 'Show review ' + (i + 1));
  dot.addEventListener('click', () => showSlide(i));
  dotsBox.appendChild(dot);
});
function showSlide(n) {
  index = (n + slides.length) % slides.length;
  slides.forEach((s, i) => s.classList.toggle('active', i === index));
  dotsBox.querySelectorAll('.dot').forEach((d, i) => d.classList.toggle('active', i === index));
}
document.getElementById('next').addEventListener('click', () => showSlide(index + 1));
document.getElementById('prev').addEventListener('click', () => showSlide(index - 1));
showSlide(0);
setInterval(() => showSlide(index + 1), 7000);

// ===== 8. CONTACT FORM VALIDATION =====
const form = document.getElementById('contact-form');
const msg = document.getElementById('form-msg');
form.addEventListener('submit', e => {
  e.preventDefault();
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const text = form.message.value.trim();
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (!name || !email || !text) {
    msg.textContent = 'Please fill in your name, email and message.';
    msg.className = 'form-msg error';
  } else if (!emailOk) {
    msg.textContent = 'Please enter a valid email address.';
    msg.className = 'form-msg error';
  } else {
    msg.textContent = 'Thanks ' + name + '! We got your message and will reply soon.';
    msg.className = 'form-msg success';
    form.reset();
  }
});

// ===== 9. FOOTER YEAR =====
document.getElementById('year').textContent = new Date().getFullYear();
