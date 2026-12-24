/* ==========================================================================
   Elke's Haarmoden — Main JavaScript
   ========================================================================== */

(function () {
  'use strict';

  // ── Helpers ──────────────────────────────────────────────────────────────
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  // ── 1. Sticky Header on Scroll ──────────────────────────────────────────
  const header = $('#site-header');
  if (header) {
    const onScroll = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 40);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // ── 2. Mobile Drawer ────────────────────────────────────────────────────
  const mobileToggle = $('#mobile-toggle');
  const mobileDrawer = $('#mobile-drawer');
  const mobileClose = $('#mobile-close');

  function openDrawer() {
    if (!mobileDrawer) return;
    mobileDrawer.classList.add('is-open');
    mobileDrawer.setAttribute('aria-hidden', 'false');
    mobileToggle?.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    if (!mobileDrawer) return;
    mobileDrawer.classList.remove('is-open');
    mobileDrawer.setAttribute('aria-hidden', 'true');
    mobileToggle?.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  mobileToggle?.addEventListener('click', openDrawer);
  mobileClose?.addEventListener('click', closeDrawer);

  // Close on backdrop click
  mobileDrawer?.addEventListener('click', (e) => {
    if (e.target === mobileDrawer) closeDrawer();
  });

  // Close on nav link click
  $$('.mobile-nav-list a').forEach((link) => {
    link.addEventListener('click', closeDrawer);
  });

  // ── 3. Active Nav Highlight ─────────────────────────────────────────────
  const sections = $$('section[id]');
  const navLinks = $$('.nav-links a');

  function setActiveNav() {
    const scrollY = window.scrollY + 120;
    let current = '';

    sections.forEach((section) => {
      if (section.offsetTop <= scrollY) {
        current = section.id;
      }
    });

    navLinks.forEach((link) => {
      link.classList.toggle(
        'is-active',
        link.getAttribute('href') === `#${current}`
      );
    });
  }

  window.addEventListener('scroll', setActiveNav, { passive: true });
  setActiveNav();

  // ── 4. Opening Hours — Live Status & Today Highlight ────────────────────
  const schedule = {
    // day-of-week (JS getDay()): [openHour, openMin, closeHour, closeMin] or null
    0: null,                // Sonntag
    1: null,                // Montag
    2: [9, 0, 18, 0],      // Dienstag
    3: [9, 0, 18, 0],      // Mittwoch
    4: [9, 0, 18, 0],      // Donnerstag
    5: [9, 0, 18, 0],      // Freitag
    6: [8, 30, 13, 30],    // Samstag
  };

  function updateLiveStatus() {
    const now = new Date();
    // Convert to Germany timezone
    const de = new Date(
      now.toLocaleString('en-US', { timeZone: 'Europe/Berlin' })
    );
    const day = de.getDay();
    const h = de.getHours();
    const m = de.getMinutes();

    const statusPill = $('#hero-status');
    const statusText = statusPill?.querySelector('.status-text');

    if (!statusPill || !statusText) return;

    const todayHours = schedule[day];
    let isOpen = false;

    if (todayHours) {
      const [oh, om, ch, cm] = todayHours;
      const nowMinutes = h * 60 + m;
      const openMinutes = oh * 60 + om;
      const closeMinutes = ch * 60 + cm;
      isOpen = nowMinutes >= openMinutes && nowMinutes < closeMinutes;
    }

    if (isOpen) {
      statusPill.className = 'status-pill is-open';
      statusText.textContent = 'Jetzt geöffnet';
    } else {
      statusPill.className = 'status-pill is-closed';
      statusText.textContent = 'Derzeit geschlossen';
    }

    // Highlight today's row in the hours table
    $$('.hours-row').forEach((row) => {
      const rowDay = parseInt(row.dataset.day, 10);
      row.classList.toggle('is-today', rowDay === day);
      if (todayHours === null && rowDay === day) {
        row.classList.add('is-closed-day');
      }
    });
  }

  updateLiveStatus();
  setInterval(updateLiveStatus, 60000); // Update every minute

  // ── 5. Lightbox Gallery ─────────────────────────────────────────────────
  const lightbox = $('#lightbox');
  const lightboxImg = $('#lightbox-img');
  const lightboxCaption = $('#lightbox-caption');
  const lightboxClose = $('#lightbox-close');
  const lightboxPrev = $('#lightbox-prev');
  const lightboxNext = $('#lightbox-next');
  const galleryItems = $$('[data-lightbox]');

  let currentIndex = 0;

  function openLightbox(index) {
    if (!lightbox || !galleryItems.length) return;
    currentIndex = index;
    const item = galleryItems[currentIndex];
    const img = $('img', item);
    const caption = item.dataset.caption || '';

    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightboxCaption.textContent = caption;
    lightbox.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  function nextImage() {
    currentIndex = (currentIndex + 1) % galleryItems.length;
    openLightbox(currentIndex);
  }

  function prevImage() {
    currentIndex =
      (currentIndex - 1 + galleryItems.length) % galleryItems.length;
    openLightbox(currentIndex);
  }

  galleryItems.forEach((item, i) => {
    item.addEventListener('click', () => openLightbox(i));
    item.setAttribute('tabindex', '0');
    item.setAttribute('role', 'button');
    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(i);
      }
    });
  });

  lightboxClose?.addEventListener('click', closeLightbox);
  lightboxPrev?.addEventListener('click', prevImage);
  lightboxNext?.addEventListener('click', nextImage);

  // Click backdrop to close
  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (!lightbox?.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') prevImage();
    if (e.key === 'ArrowRight') nextImage();
  });

  // ── 6. Scroll Reveal Animation ──────────────────────────────────────────
  const revealElements = $$('.reveal');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    // Fallback: show all
    revealElements.forEach((el) => el.classList.add('is-visible'));
  }

  // ── 7. Footer Year ─────────────────────────────────────────────────────
  const yearEl = $('#footer-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ── 8. Smooth Scroll for anchor links ───────────────────────────────────
  $$('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
})();
