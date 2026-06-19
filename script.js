/* ============================================
   NAVBAR SCROLL EFFECT
   ============================================ */
const navbar = document.getElementById('navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset;

  if (currentScroll > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  lastScroll = currentScroll;

  // Highlight active nav link based on scroll position
  updateActiveLink();
});

/* ============================================
   MOBILE HAMBURGER MENU
   ============================================ */
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navLinks.classList.toggle('open');
});

// Close mobile menu when a link is clicked
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navLinks.classList.remove('open');
  });
});

/* ============================================
   SMOOTH SCROLL FOR NAV LINKS
   ============================================ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    const target = document.querySelector(targetId);
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  });
});

/* ============================================
   ACTIVE NAV LINK HIGHLIGHTING
   ============================================ */
function updateActiveLink() {
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-link');
  let currentSection = '';

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 150;
    const sectionBottom = sectionTop + section.offsetHeight;
    const scrollY = window.pageYOffset;

    if (scrollY >= sectionTop && scrollY < sectionBottom) {
      currentSection = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${currentSection}`) {
      link.classList.add('active');
    }
  });
}

/* ============================================
   VIDEO MODAL
   ============================================ */
const videoModal = document.getElementById('videoModal');
const modalVideo = document.getElementById('modalVideo');
const modalClose = document.getElementById('modalClose');
const modalBackdrop = document.getElementById('modalBackdrop');
const workCards = document.querySelectorAll('.work-card');

// Open modal on card click
workCards.forEach(card => {
  card.addEventListener('click', () => {
    const videoSrc = card.getAttribute('data-video');
    if (!videoSrc) return;
    modalVideo.src = videoSrc;
    videoModal.classList.add('open');
    document.body.style.overflow = 'hidden';
    modalVideo.load();
    // Auto-play after a small delay for the modal to render
    setTimeout(() => modalVideo.play().catch(() => {}), 300);
  });
});

// Close modal
function closeVideoModal() {
  videoModal.classList.remove('open');
  document.body.style.overflow = '';
  modalVideo.pause();
  modalVideo.src = '';
}

modalClose.addEventListener('click', closeVideoModal);
modalBackdrop.addEventListener('click', closeVideoModal);

// ESC key support
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && videoModal.classList.contains('open')) {
    closeVideoModal();
  }
});

/* ============================================
   SCROLL REVEAL ANIMATIONS
   ============================================ */
const revealElements = document.querySelectorAll(
  '.section-header, .about-content, .skill-card, .service-card, .work-card'
);

function isInViewport(el) {
  const rect = el.getBoundingClientRect();
  return rect.top <= window.innerHeight - 80;
}

function handleReveal() {
  revealElements.forEach(el => {
    // Only add reveal class if not already present
    if (!el.classList.contains('reveal')) {
      el.classList.add('reveal');
    }
    if (isInViewport(el)) {
      el.classList.add('visible');
    }
  });
}

// Run on load and scroll
window.addEventListener('load', handleReveal);
window.addEventListener('scroll', handleReveal);

/* ============================================
   ANIMATED PROGRESS BARS
   ============================================ */
function animateProgressBars() {
  const progressBars = document.querySelectorAll('.progress-bar');

  progressBars.forEach(bar => {
    const rect = bar.getBoundingClientRect();
    const isVisible = rect.top < window.innerHeight - 50;

    if (isVisible && !bar.classList.contains('animated')) {
      const progress = bar.getAttribute('data-progress');
      bar.style.width = progress + '%';
      bar.classList.add('animated');
    }
  });
}

// Run on scroll for progress bars
window.addEventListener('scroll', animateProgressBars);

// Also run after a small delay on load to ensure layout is ready
setTimeout(animateProgressBars, 500);

/* ============================================
   PARALLAX FLOAT ON GLOW ORBS (mouse move)
   ============================================ */
const orbs = document.querySelectorAll('.glow-orb');

document.addEventListener('mousemove', (e) => {
  const x = (e.clientX / window.innerWidth - 0.5) * 20;
  const y = (e.clientY / window.innerHeight - 0.5) * 20;

  orbs.forEach((orb, index) => {
    const factor = (index + 1) * 0.5;
    orb.style.transform = `translate(${x * factor}px, ${y * factor}px)`;
  });
});

/* ============================================
   COUNTER ANIMATION FOR SKILL PERCENTAGES
   (optional subtle effect on skill percent numbers)
   ============================================ */
const skillPercents = document.querySelectorAll('.skill-percent');

function animatePercentages() {
  skillPercents.forEach(percent => {
    const rect = percent.getBoundingClientRect();
    const isVisible = rect.top < window.innerHeight - 50;

    if (isVisible && !percent.classList.contains('counted')) {
      const targetText = percent.textContent; // e.g. "70%"
      const targetNum = parseInt(targetText);
      percent.classList.add('counted');

      // Store original text, we keep it as-is since it's already visible
      // Simple fade-in effect
      percent.style.opacity = '0';
      percent.style.transition = 'opacity 0.6s ease';

      setTimeout(() => {
        percent.style.opacity = '1';
      }, 300);
    }
  });
}

window.addEventListener('scroll', animatePercentages);
setTimeout(animatePercentages, 500);

/* ============================================
   INITIAL ACTIVE LINK ON LOAD
   ============================================ */
updateActiveLink();
