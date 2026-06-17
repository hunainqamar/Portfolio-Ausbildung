/* ═══════════════════════════════════════════
   HUNAIN QAMAR — PORTFOLIO JS
   ═══════════════════════════════════════════ */

/* ── THEME TOGGLE ── */
const html        = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const toggleIcon  = document.getElementById('toggleIcon');

// Load saved preference
const savedTheme = localStorage.getItem('hq-theme') || 'dark';
html.setAttribute('data-theme', savedTheme);
toggleIcon.textContent = savedTheme === 'dark' ? '☀️' : '🌙';

themeToggle.addEventListener('click', () => {
  const current = html.getAttribute('data-theme');
  const next    = current === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  toggleIcon.textContent = next === 'dark' ? '☀️' : '🌙';
  localStorage.setItem('hq-theme', next);
});

/* ── NAVBAR SCROLL EFFECT ── */
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  updateActiveNav();
});

/* ── HAMBURGER MENU ── */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  const isOpen = navLinks.classList.contains('open');
  hamburger.setAttribute('aria-expanded', isOpen);
});

// Close menu on link click
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
  });
});

/* ── ACTIVE NAV LINK ON SCROLL ── */
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-link[data-section]');

function updateActiveNav() {
  const scrollY = window.scrollY + 120;

  sections.forEach(section => {
    const sectionTop    = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    const sectionId     = section.getAttribute('id');

    if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
      navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('data-section') === sectionId) {
          item.classList.add('active');
        }
      });
    }
  });
}

/* ── SCROLL REVEAL ── */
const revealElements = document.querySelectorAll(
  '.about-card, .skill-category, .project-card, .timeline-item, .contact-card, .about-text, .about-cards, .lang-card, .vision-box, .hero-content, .hero-visual, .section-header, .edu-right'
);

// Mark all as reveal targets
revealElements.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Staggered delay for grid children
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, getDelay(entry.target));
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);

function getDelay(el) {
  // Stagger siblings in the same grid container
  const parent   = el.parentElement;
  const siblings = Array.from(parent.children).filter(c => c.classList.contains('reveal'));
  const idx      = siblings.indexOf(el);
  return idx * 80;
}

revealElements.forEach(el => observer.observe(el));

/* ── SMOOTH SCROLL FOR NAV LINKS ── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80; // navbar height
      const top    = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

/* ── SKILL BAR ANIMATION ON SCROLL ── */
// Reset animation so bars re-animate when they scroll into view
const skillBars = document.querySelectorAll('.skill-bar-fill, .lang-fill');

const barObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        // Re-trigger CSS animation
        el.style.animation = 'none';
        el.offsetHeight; // reflow
        el.style.animation = '';
        barObserver.unobserve(el);
      }
    });
  },
  { threshold: 0.3 }
);

skillBars.forEach(bar => barObserver.observe(bar));

/* ── TYPING EFFECT on hero subtitle ── */
const subtitle     = document.querySelector('.hero-subtitle');
const subtitleText = subtitle ? subtitle.textContent.trim() : '';

if (subtitle && subtitleText) {
  subtitle.textContent = '';
  subtitle.style.minHeight = '1.7rem';

  let charIdx  = 0;
  let started  = false;

  // Start after a short delay so hero loads first
  setTimeout(() => {
    started = true;
    const interval = setInterval(() => {
      if (charIdx < subtitleText.length) {
        subtitle.textContent += subtitleText[charIdx];
        charIdx++;
      } else {
        clearInterval(interval);
      }
    }, 40);
  }, 600);
}

/* ── FLOATING BADGE PARALLAX on hero ── */
const badges = document.querySelectorAll('.floating-badge');

document.addEventListener('mousemove', (e) => {
  const cx = window.innerWidth  / 2;
  const cy = window.innerHeight / 2;
  const dx = (e.clientX - cx) / cx;
  const dy = (e.clientY - cy) / cy;

  badges.forEach((badge, i) => {
    const depth = (i + 1) * 5;
    badge.style.transform = `translate(${dx * depth}px, ${dy * depth}px)`;
  });
});

/* ── CONSOLE EASTER EGG ── */
console.log(
  '%c👋 Hallo! Ich bin Hunain Qamar.\n%ccoderzcreative@gmail.com | genzmartz.com',
  'color:#22c55e; font-size:16px; font-weight:bold;',
  'color:#3b82f6; font-size:13px;'
);
