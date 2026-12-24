/**
 * Friseurteam Melanie (Warstein) — Interactive Enhancements v2
 * - Sticky header backdrop blur state on scroll
 * - Accessible mobile navigation drawer
 * - Live opening hours status & current-day highlight (Europe/Berlin timezone)
 * - Active nav link highlight on scroll
 * - Accessible Full Price List modal + Print/PDF support
 * - Filterable Style Gallery + Accessible Lightbox modal
 */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Sticky Header Scroll State
     ------------------------------------------------------------------------ */
  const header = document.querySelector('.site-header');

  const updateHeaderState = () => {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 12);
  };

  updateHeaderState();
  window.addEventListener('scroll', updateHeaderState, { passive: true });

  /* ------------------------------------------------------------------------
     2. Accessible Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const menuToggle = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');

  if (menuToggle && mobileNav) {
    const mobileLinks = mobileNav.querySelectorAll('a');

    const setMenuOpen = (isOpen) => {
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      menuToggle.setAttribute(
        'aria-label',
        isOpen ? 'Menü schließen' : 'Menü öffnen'
      );
      mobileNav.classList.toggle('is-open', isOpen);
      mobileNav.setAttribute('aria-hidden', String(!isOpen));
      document.body.classList.toggle('modal-open', isOpen);
    };

    menuToggle.addEventListener('click', () => {
      const currentlyOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!currentlyOpen);
    });

    mobileLinks.forEach((link) => {
      link.addEventListener('click', () => {
        setMenuOpen(false);
      });
    });

    document.addEventListener('keydown', (event) => {
      if (
        event.key === 'Escape' &&
        menuToggle.getAttribute('aria-expanded') === 'true'
      ) {
        setMenuOpen(false);
        menuToggle.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (
        window.innerWidth >= 980 &&
        menuToggle.getAttribute('aria-expanded') === 'true'
      ) {
        setMenuOpen(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. Opening Hours Highlight & Live Status (Europe/Berlin)
     ------------------------------------------------------------------------ */
  const SCHEDULE = {
    0: null, // Sonntag
    1: null, // Montag
    2: { open: 8 * 60 + 30, close: 17 * 60, label: '08:30 – 17:00 Uhr' },
    3: { open: 8 * 60 + 30, close: 18 * 60, label: '08:30 – 18:00 Uhr' },
    4: { open: 8 * 60 + 30, close: 17 * 60, label: '08:30 – 17:00 Uhr' },
    5: { open: 8 * 60 + 30, close: 18 * 60, label: '08:30 – 18:00 Uhr' },
    6: { open: 8 * 60, close: 13 * 60, label: '08:00 – 13:00 Uhr' },
  };

  const getBerlinTime = () => {
    const now = new Date();
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Berlin',
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).formatToParts(now);

    const map = {};
    parts.forEach((p) => {
      map[p.type] = p.value;
    });

    const weekdayIndex = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    return {
      day: weekdayIndex[map.weekday] ?? now.getDay(),
      minutes: Number(map.hour) * 60 + Number(map.minute),
    };
  };

  const updateOpeningStatus = () => {
    const { day, minutes } = getBerlinTime();

    document.querySelectorAll('[data-day]').forEach((el) => {
      const elDay = Number(el.getAttribute('data-day'));
      el.classList.toggle('is-today', elDay === day);
    });

    const statusPill = document.getElementById('live-status');
    const statusText = document.getElementById('live-status-text');
    if (!statusPill || !statusText) return;

    const todayHours = SCHEDULE[day];
    if (todayHours && minutes >= todayHours.open && minutes < todayHours.close) {
      statusPill.classList.add('is-open');
      statusPill.classList.remove('is-closed');
      statusText.textContent = `Jetzt geöffnet · Heute ${todayHours.label}`;
    } else if (todayHours && minutes < todayHours.open) {
      statusPill.classList.add('is-closed');
      statusPill.classList.remove('is-open');
      statusText.textContent = `Heute ab ${todayHours.label.split(' – ')[0]} Uhr geöffnet`;
    } else {
      statusPill.classList.add('is-closed');
      statusPill.classList.remove('is-open');
      statusText.textContent = 'Aktuell geschlossen · Online-Buchung 24/7';
    }
  };

  updateOpeningStatus();

  /* ------------------------------------------------------------------------
     4. Active Section Navigation Highlight
     ------------------------------------------------------------------------ */
  const navLinks = Array.from(
    document.querySelectorAll('.desktop-nav .nav-link[href^="#"]')
  );
  const observedSections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window && observedSections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
          });
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    observedSections.forEach((section) => observer.observe(section));
  }

  /* ------------------------------------------------------------------------
     5. Accessible Full Price List Modal + Print Support
     ------------------------------------------------------------------------ */
  const priceModal = document.getElementById('price-modal');
  const priceModalTriggers = document.querySelectorAll('[data-open-price-modal]');
  const priceModalClose = document.getElementById('price-modal-close');
  const printPricesBtn = document.getElementById('print-prices-btn');
  let lastFocusedTrigger = null;

  const openPriceModal = (triggerEl) => {
    if (!priceModal) return;
    lastFocusedTrigger = triggerEl || document.activeElement;
    priceModal.classList.add('is-open');
    priceModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    if (priceModalClose) priceModalClose.focus();
  };

  const closePriceModal = () => {
    if (!priceModal || !priceModal.classList.contains('is-open')) return;
    priceModal.classList.remove('is-open');
    priceModal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === 'function') {
      lastFocusedTrigger.focus();
    }
  };

  priceModalTriggers.forEach((btn) => {
    btn.addEventListener('click', () => openPriceModal(btn));
  });

  if (priceModalClose) {
    priceModalClose.addEventListener('click', closePriceModal);
  }

  if (priceModal) {
    priceModal.addEventListener('click', (event) => {
      if (event.target === priceModal) closePriceModal();
    });
  }

  if (printPricesBtn) {
    printPricesBtn.addEventListener('click', () => {
      window.print();
    });
  }

  /* ------------------------------------------------------------------------
     6. Style Gallery Filtering & Accessible Lightbox
     ------------------------------------------------------------------------ */
  const filterButtons = Array.from(document.querySelectorAll('[data-gallery-filter]'));
  const galleryCards = Array.from(document.querySelectorAll('.gallery-card'));

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const category = btn.getAttribute('data-gallery-filter');

      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });

      galleryCards.forEach((card) => {
        const cardCat = card.getAttribute('data-category');
        const matches = category === 'all' || cardCat === category;
        card.hidden = !matches;
      });
    });
  });

  // Lightbox
  const lightbox = document.getElementById('gallery-lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxDesc = document.getElementById('lightbox-desc');
  const lightboxCounter = document.getElementById('lightbox-counter');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');

  let activeGalleryIndex = 0;
  let lastGalleryTrigger = null;

  const getVisibleCards = () => galleryCards.filter((card) => !card.hidden);

  const renderLightboxSlide = (index) => {
    const visible = getVisibleCards();
    if (!visible.length || !lightboxImg) return;
    activeGalleryIndex = (index + visible.length) % visible.length;
    const card = visible[activeGalleryIndex];
    const img = card.querySelector('img');
    const title = card.querySelector('.gallery-title');
    const desc = card.querySelector('.gallery-desc');

    lightboxImg.src = img ? img.getAttribute('src') : '';
    lightboxImg.alt = img ? img.getAttribute('alt') : '';
    if (lightboxTitle) lightboxTitle.textContent = title ? title.textContent : '';
    if (lightboxDesc) lightboxDesc.textContent = desc ? desc.textContent : '';
    if (lightboxCounter) {
      lightboxCounter.textContent = `${activeGalleryIndex + 1} / ${visible.length}`;
    }
  };

  const openLightbox = (card, triggerEl) => {
    if (!lightbox) return;
    const visible = getVisibleCards();
    const index = visible.indexOf(card);
    if (index === -1) return;

    lastGalleryTrigger = triggerEl || document.activeElement;
    renderLightboxSlide(index);
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    if (lightboxClose) lightboxClose.focus();
  };

  const closeLightbox = () => {
    if (!lightbox || !lightbox.classList.contains('is-open')) return;
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    if (lastGalleryTrigger && typeof lastGalleryTrigger.focus === 'function') {
      lastGalleryTrigger.focus();
    }
  };

  galleryCards.forEach((card) => {
    const btn = card.querySelector('.gallery-image-btn');
    if (btn) {
      btn.addEventListener('click', () => openLightbox(card, btn));
    }
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxPrev) {
    lightboxPrev.addEventListener('click', () => renderLightboxSlide(activeGalleryIndex - 1));
  }
  if (lightboxNext) {
    lightboxNext.addEventListener('click', () => renderLightboxSlide(activeGalleryIndex + 1));
  }

  if (lightbox) {
    lightbox.addEventListener('click', (event) => {
      if (event.target === lightbox) closeLightbox();
    });
  }

  /* Global Keyboard Handler for Modals */
  document.addEventListener('keydown', (event) => {
    if (priceModal && priceModal.classList.contains('is-open')) {
      if (event.key === 'Escape') closePriceModal();
    } else if (lightbox && lightbox.classList.contains('is-open')) {
      if (event.key === 'Escape') closeLightbox();
      if (event.key === 'ArrowLeft') renderLightboxSlide(activeGalleryIndex - 1);
      if (event.key === 'ArrowRight') renderLightboxSlide(activeGalleryIndex + 1);
    }
  });

  /* ------------------------------------------------------------------------
     7. Dynamic Copyright Year
     ------------------------------------------------------------------------ */
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
