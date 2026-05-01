/* ================================================================
   OMAR KAMAL — PORTFOLIO  |  script.js
   ================================================================ */

'use strict';

/* ── DOM refs ── */
const navbar     = document.getElementById('navbar');
const hamburger  = document.getElementById('hamburger');
const navLinks   = document.querySelector('.nav-links');
const allNavLinks= document.querySelectorAll('.nav-link[data-section]');
const scrollTop  = document.getElementById('scrollTop');
const filterBtns = document.querySelectorAll('.filter-btn');
const portfolioGrid = document.getElementById('portfolioGrid');
const contactForm   = document.getElementById('contactForm');

/* ================================================================
   NAVBAR — scroll state + active link
   ================================================================ */
function updateNavbar() {
  if (window.scrollY > 40) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}

// Active nav link on scroll using IntersectionObserver
const sections = document.querySelectorAll('section[id]');
const navObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      allNavLinks.forEach(link => {
        link.classList.toggle('active', link.dataset.section === id);
      });
    }
  });
}, { rootMargin: '-40% 0px -50% 0px' });

sections.forEach(s => navObserver.observe(s));

/* ── Hamburger toggle ── */
hamburger.addEventListener('click', () => {
  const isOpen = hamburger.classList.toggle('open');
  navLinks.classList.toggle('open', isOpen);
  hamburger.setAttribute('aria-expanded', isOpen);
});

// Close menu on nav link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

/* ── Smooth scroll for all anchor links ── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const id = anchor.getAttribute('href');
    if (id === '#') return;
    const target = document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h') || '72');
    const top  = target.getBoundingClientRect().top + window.scrollY - navH;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});


/* ================================================================
   SCROLL-TO-TOP BUTTON
   ================================================================ */
function updateScrollTop() {
  scrollTop.classList.toggle('visible', window.scrollY > 400);
}

scrollTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});


/* ================================================================
   SCROLL-REVEAL (IntersectionObserver)
   ================================================================ */
const revealEls = document.querySelectorAll('.reveal-up, .reveal-scale');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealEls.forEach(el => revealObserver.observe(el));


/* ================================================================
   PORTFOLIO FILTER
   ================================================================ */
const allCards = document.querySelectorAll('.pcard');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    // Update active button
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;

    allCards.forEach(card => {
      const cat = card.dataset.category;
      const show = filter === 'all' || cat === filter;

      // Animate out / in
      if (show) {
        card.style.display = '';
        requestAnimationFrame(() => {
          card.style.opacity = '0';
          card.style.transform = 'translateY(20px) scale(0.97)';
          requestAnimationFrame(() => {
            card.style.transition = 'opacity 0.45s ease, transform 0.45s cubic-bezier(0.22,1,0.36,1)';
            card.style.opacity = '1';
            card.style.transform = '';
          });
        });
      } else {
        card.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
        card.style.opacity    = '0';
        card.style.transform  = 'scale(0.95)';
        setTimeout(() => {
          if (btn.classList.contains('active') || filter !== btn.dataset.filter) {
            // re-check: if this card category still doesn't match
            const currentFilter = document.querySelector('.filter-btn.active')?.dataset.filter;
            if (currentFilter !== 'all' && card.dataset.category !== currentFilter) {
              card.style.display = 'none';
            }
          }
          card.style.display = 'none';
        }, 260);
      }
    });
  });
});


/* ================================================================
   CONTACT FORM
   ================================================================ */
contactForm.addEventListener('submit', e => {
  e.preventDefault();
  const btn  = contactForm.querySelector('.form-submit');
  const span = btn.querySelector('span');
  const orig = span.textContent;

  btn.disabled = true;
  span.textContent = 'Sending…';
  btn.style.opacity = '0.7';

  // Simulate send
  setTimeout(() => {
    span.textContent = '✓ Message sent!';
    btn.style.background = '#4caf50';

    setTimeout(() => {
      span.textContent = orig;
      btn.style.background = '';
      btn.style.opacity = '';
      btn.disabled = false;
      contactForm.reset();
    }, 3000);
  }, 1200);
});


/* ================================================================
   CURSOR GLOW  (subtle gold-glow that follows mouse)
   ================================================================ */
const glow = document.createElement('div');
glow.style.cssText = `
  position: fixed;
  pointer-events: none;
  z-index: 9999;
  width: 300px;
  height: 300px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(201,168,76,0.08) 0%, transparent 70%);
  transform: translate(-50%, -50%);
  transition: left 0.15s ease, top 0.15s ease;
  will-change: left, top;
`;
document.body.appendChild(glow);

document.addEventListener('mousemove', e => {
  glow.style.left = e.clientX + 'px';
  glow.style.top  = e.clientY + 'px';
});


/* ================================================================
   CARD TILT EFFECT (subtle 3D on service & why-me cards)
   ================================================================ */
function addTilt(selector, strength = 8) {
  document.querySelectorAll(selector).forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect   = card.getBoundingClientRect();
      const cx     = rect.left + rect.width  / 2;
      const cy     = rect.top  + rect.height / 2;
      const dx     = (e.clientX - cx) / (rect.width  / 2);
      const dy     = (e.clientY - cy) / (rect.height / 2);
      card.style.transform = `perspective(800px) rotateX(${-dy * strength * 0.5}deg) rotateY(${dx * strength * 0.5}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.transition = 'transform 0.5s cubic-bezier(0.22,1,0.36,1), border-color 0.3s, background 0.3s';
    });
    card.addEventListener('mouseenter', () => {
      card.style.transition = 'transform 0.1s, border-color 0.3s, background 0.3s';
    });
  });
}
addTilt('.service-card', 6);
addTilt('.why-card', 5);


/* ================================================================
   ANIMATED NUMBER COUNTER (stats section)
   ================================================================ */
function animateCount(el, target, suffix, duration = 1600) {
  let start = null;
  const step = timestamp => {
    if (!start) start = timestamp;
    const progress = Math.min((timestamp - start) / duration, 1);
    const eased    = 1 - Math.pow(1 - progress, 3); // ease-out cubic
    el.textContent = Math.floor(eased * target) + suffix;
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

const statsObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    // find stat numbers inside entry
    const nums = entry.target.querySelectorAll('.stat-n');
    const targets = [3, 40, 20];
    const suffixes = ['+', '+', '+'];
    nums.forEach((el, i) => {
      animateCount(el, targets[i], suffixes[i]);
    });
    statsObserver.unobserve(entry.target);
  });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) statsObserver.observe(heroStats);


/* ================================================================
   INIT
   ================================================================ */
window.addEventListener('scroll', () => {
  updateNavbar();
  updateScrollTop();
}, { passive: true });

// Run once on load
updateNavbar();
updateScrollTop();

// Stagger reveal for hero children on page load
window.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.hero .reveal-up, .hero .reveal-scale').forEach(el => {
    el.classList.add('revealed');
  });
});
