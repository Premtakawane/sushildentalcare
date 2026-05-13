// ─── SIDEBAR TOGGLE ──────────────────────────────────────────────────────────

const hamburger      = document.getElementById('hamburger');
const sidebar        = document.getElementById('sidebar');
const sidebarOverlay = document.getElementById('sidebarOverlay');
const sidebarClose   = document.getElementById('sidebarClose');

function openSidebar() {
  sidebar.classList.add('open');
  sidebarOverlay.classList.add('show');
  document.body.style.overflow = 'hidden';
}

function closeSidebar() {
  sidebar.classList.remove('open');
  sidebarOverlay.classList.remove('show');
  document.body.style.overflow = '';
}

if (hamburger)      hamburger.addEventListener('click', openSidebar);
if (sidebarClose)   sidebarClose.addEventListener('click', closeSidebar);
if (sidebarOverlay) sidebarOverlay.addEventListener('click', closeSidebar);

document.querySelectorAll('.sidebar-links a').forEach(link => {
  link.addEventListener('click', closeSidebar);
});

// ─── NAVBAR HIDE / SHOW ON SCROLL ────────────────────────────────────────────

const navbar = document.querySelector('.navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
  const current = window.scrollY;
  if (current > lastScroll && current > 100) {
    navbar.style.transform = 'translateY(-100%)';
  } else {
    navbar.style.transform = 'translateY(0)';
  }
  lastScroll = current;
});

// ─── SMOOTH SCROLLING ────────────────────────────────────────────────────────

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = navbar.offsetHeight + 10;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ─── ACTIVE NAV LINK ON SCROLL ───────────────────────────────────────────────

const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-links a, .sidebar-links a');

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY + 140;
  sections.forEach(section => {
    const top    = section.offsetTop;
    const height = section.offsetHeight;
    const id     = section.getAttribute('id');
    if (scrollY >= top && scrollY < top + height) {
      navItems.forEach(a => a.classList.remove('active'));
      document.querySelectorAll('a[href="#' + id + '"]').forEach(a => a.classList.add('active'));
    }
  });
});

// ─── REVIEWS SLIDER — duplicate for infinite loop, pause on hover ─────────────

const reviewTrack = document.querySelector('.reviews-track');

if (reviewTrack) {
  // Clone only the original cards (before duplication) for clean infinite loop
  const originalCards = Array.from(reviewTrack.children);
  originalCards.forEach(card => {
    const clone = card.cloneNode(true);
    reviewTrack.appendChild(clone);
  });

  reviewTrack.addEventListener('mouseenter', () => {
    reviewTrack.style.animationPlayState = 'paused';
  });
  reviewTrack.addEventListener('mouseleave', () => {
    reviewTrack.style.animationPlayState = 'running';
  });
}

// ─── SCROLL FADE-IN ANIMATIONS ───────────────────────────────────────────────

const animatedEls = document.querySelectorAll(
  '.service-card, .trust-box, .doctor-card, .contact-card, .about-box, .about-image'
);

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, i * 80);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

animatedEls.forEach(el => {
  el.classList.add('fade-up');
  observer.observe(el);
});

// ─── APPOINTMENT FORM → WHATSAPP ─────────────────────────────────────────────

const apptForm = document.getElementById('apptForm');
if (apptForm) {
  // Set min date to today
  const dateInput = document.getElementById('apptDate');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
  }

  apptForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const name    = document.getElementById('apptName').value.trim();
    const phone   = document.getElementById('apptPhone').value.trim();
    const service = document.getElementById('apptService').value;
    const date    = document.getElementById('apptDate').value;
    const time    = document.getElementById('apptTime').value;
    const message = document.getElementById('apptMessage').value.trim();

    if (!name || !phone || !service) {
      alert('Please fill in Name, Phone, and Service fields.');
      return;
    }

    let msg = `Hello Sushil Dental Clinic! 🦷\n\n`;
    msg += `*New Appointment Request*\n`;
    msg += `───────────────────\n`;
    msg += `👤 *Name:* ${name}\n`;
    msg += `📞 *Phone:* ${phone}\n`;
    msg += `🔬 *Service:* ${service}\n`;
    if (date) msg += `📅 *Date:* ${date}\n`;
    if (time) msg += `⏰ *Time:* ${time}\n`;
    if (message) msg += `💬 *Message:* ${message}\n`;
    msg += `───────────────────\n`;
    msg += `Please confirm my appointment. Thank you!`;

    const encoded = encodeURIComponent(msg);
    window.open(`https://wa.me/918208559651?text=${encoded}`, '_blank');
  });
}

// ─── FAQ ACCORDION ───────────────────────────────────────────────────────────

document.querySelectorAll('.faq-question').forEach(btn => {
  btn.addEventListener('click', function() {
    const item = this.closest('.faq-item');
    const isOpen = item.classList.contains('open');
    // Close all
    document.querySelectorAll('.faq-item.open').forEach(el => el.classList.remove('open'));
    // Toggle clicked
    if (!isOpen) item.classList.add('open');
  });
});

// ─── BEFORE & AFTER TABS ─────────────────────────────────────────────────────

document.querySelectorAll('.ba-tab').forEach(tab => {
  tab.addEventListener('click', function() {
    const caseIndex = this.dataset.case;
    document.querySelectorAll('.ba-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.ba-case').forEach(c => c.classList.remove('active'));
    this.classList.add('active');
    document.querySelector(`.ba-case[data-case="${caseIndex}"]`).classList.add('active');
  });
});
