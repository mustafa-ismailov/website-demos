/**
 * BeautyRoom by Kathi — Main JavaScript
 * Handles navigation, mobile menu, scroll reveal, category filters,
 * gallery lightbox, and mailto appointment inquiry helper.
 */

document.addEventListener('DOMContentLoaded', () => {
  initHeaderScroll();
  initMobileMenu();
  initScrollReveal();
  initCategoryFilter();
  initLightbox();
  initInquiryForm();
});

/* --------------------------------------------------------------------------
   Header Scroll State
   -------------------------------------------------------------------------- */
function initHeaderScroll() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  const onScroll = () => {
    if (window.scrollY > 20) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* --------------------------------------------------------------------------
   Mobile Navigation Drawer
   -------------------------------------------------------------------------- */
function initMobileMenu() {
  const toggleBtn = document.querySelector('.nav-toggle');
  const mobileMenu = document.querySelector('.mobile-menu');
  if (!toggleBtn || !mobileMenu) return;

  const closeMenu = () => {
    mobileMenu.classList.remove('is-open');
    toggleBtn.setAttribute('aria-expanded', 'false');
  };

  toggleBtn.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('is-open');
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
  });

  mobileMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileMenu.classList.contains('is-open')) {
      closeMenu();
      toggleBtn.focus();
    }
  });
}

/* --------------------------------------------------------------------------
   IntersectionObserver Scroll Reveal
   -------------------------------------------------------------------------- */
function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  elements.forEach((el) => observer.observe(el));
}

/* --------------------------------------------------------------------------
   Category Filter (Behandlungen & Galerie)
   -------------------------------------------------------------------------- */
function initCategoryFilter() {
  const filterBars = document.querySelectorAll('[data-filter-group]');
  if (!filterBars.length) return;

  filterBars.forEach((bar) => {
    const targetSelector = bar.getAttribute('data-filter-group');
    const items = document.querySelectorAll(targetSelector);
    const buttons = bar.querySelectorAll('.filter-btn');

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter');

        buttons.forEach((b) => {
          b.classList.remove('is-active');
          b.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('is-active');
        btn.setAttribute('aria-pressed', 'true');

        items.forEach((item) => {
          const category = item.getAttribute('data-category');
          const matches = filter === 'alle' || category === filter;
          item.style.display = matches ? '' : 'none';
        });
      });
    });
  });
}

/* --------------------------------------------------------------------------
   Gallery Lightbox
   -------------------------------------------------------------------------- */
function initLightbox() {
  const lightbox = document.getElementById('galleryLightbox');
  const galleryItems = document.querySelectorAll('.gallery-item[data-full]');
  if (!lightbox || !galleryItems.length) return;

  const imgEl = lightbox.querySelector('.lightbox__img');
  const titleEl = lightbox.querySelector('.lightbox__title');
  const catEl = lightbox.querySelector('.lightbox__cat');
  const closeBtn = lightbox.querySelector('.lightbox__close');

  const openLightbox = (item) => {
    const src = item.getAttribute('data-full');
    const title = item.getAttribute('data-title') || '';
    const cat = item.getAttribute('data-cat-label') || '';

    imgEl.src = src;
    imgEl.alt = title;
    titleEl.textContent = title;
    catEl.textContent = cat;

    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  };

  const closeLightbox = () => {
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  galleryItems.forEach((item) => {
    item.addEventListener('click', () => openLightbox(item));
    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(item);
      }
    });
  });

  closeBtn.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('is-open')) {
      closeLightbox();
    }
  });
}

/* --------------------------------------------------------------------------
   Appointment Email Helper (opens user's mail client; no fake booking system)
   -------------------------------------------------------------------------- */
function initInquiryForm() {
  const form = document.getElementById('appointmentMailForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = (document.getElementById('inquiryName')?.value || '').trim();
    const phone = (document.getElementById('inquiryPhone')?.value || '').trim();
    const treatment = (document.getElementById('inquiryTreatment')?.value || '').trim();
    const message = (document.getElementById('inquiryMessage')?.value || '').trim();

    const subject = encodeURIComponent(
      `Terminanfrage${treatment ? ' – ' + treatment : ''} | BeautyRoom by Kathi`
    );

    const bodyLines = [
      'Hallo Katharina,',
      '',
      'ich möchte gerne einen Termin bei BeautyRoom by Kathi anfragen.',
      '',
      `Name: ${name || '-'}`,
      `Telefonnummer für Rückfragen: ${phone || '-'}`,
      `Gewünschte Behandlung: ${treatment || 'Noch offen / persönliche Beratung'}`,
      '',
      'Nachricht / Terminwünsche:',
      message || '-',
      '',
      'Vielen Dank und liebe Grüße'
    ];

    const body = encodeURIComponent(bodyLines.join('\n'));
    window.location.href = `mailto:kasia-naildesigner@web.de?subject=${subject}&body=${body}`;
  });
}
