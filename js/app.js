/**
 * ROCK3 BARBER SHOP – WARSTEIN
 * Interactive Frontend Logic
 * 
 * Features:
 * - Dynamic Live Opening Hours Status (CET timezone aware)
 * - Mobile Navigation Drawer
 * - Header Scroll Elevation & Active Nav Spy
 * - Gallery Lightbox Modal with Keyboard Navigation
 * - Legal Modal Handlers (Impressum & Datenschutz Placeholders)
 * - Smooth Anchor Scrolling
 */

document.addEventListener('DOMContentLoaded', () => {
  initLiveHours();
  initNavigation();
  initGalleryLightbox();
  initModals();
  initScrollSpy();
});

/* ==========================================================================
   1. Live Opening Hours & Status System
   ========================================================================== */
/**
 * HINWEIS: Die nachfolgenden Zeiten basieren auf den vorläufigen Angaben.
 * Bitte vor dem finalen Go-Live verbindlich mit Inhaber Ahmad Al Ahmad abstimmen.
 * Format: open / close in 'HH:MM', oder closed: true.
 * Sonntag = 0, Montag = 1, ... Samstag = 6.
 */
const STORE_HOURS = {
  0: { dayName: 'Sonntag', closed: true },
  1: { dayName: 'Montag', open: '08:00', close: '19:00' },
  2: { dayName: 'Dienstag', open: '08:00', close: '19:00' },
  3: { dayName: 'Mittwoch', open: '08:00', close: '19:00' },
  4: { dayName: 'Donnerstag', open: '08:00', close: '20:00' },
  5: { dayName: 'Freitag', open: '08:00', close: '20:00' },
  6: { dayName: 'Samstag', open: '08:00', close: '18:00' }
};

function initLiveHours() {
  // Use Germany Time (Europe/Berlin)
  const now = new Date();
  const berlinDate = new Date(now.toLocaleString('en-US', { timeZone: 'Europe/Berlin' }));
  const dayOfWeek = berlinDate.getDay(); // 0: Sun, 1: Mon, etc.
  const currentHours = berlinDate.getHours();
  const currentMinutes = berlinDate.getMinutes();
  const currentTimeVal = currentHours * 60 + currentMinutes;

  // Highlight today's row in the table
  const todayRow = document.querySelector(`.hours-row[data-day="${dayOfWeek}"]`);
  if (todayRow) {
    todayRow.classList.add('is-today');
    const dayLabel = todayRow.querySelector('.hours-day');
    if (dayLabel && !dayLabel.querySelector('.hours-day-badge')) {
      const badge = document.createElement('span');
      badge.className = 'hours-day-badge';
      badge.textContent = 'Heute';
      dayLabel.appendChild(badge);
    }
  }

  // Determine open/closed status
  const todaySchedule = STORE_HOURS[dayOfWeek];
  let isOpen = false;
  let statusText = '';
  let subText = '';

  if (todaySchedule && !todaySchedule.closed) {
    const [openH, openM] = todaySchedule.open.split(':').map(Number);
    const [closeH, closeM] = todaySchedule.close.split(':').map(Number);
    const openTimeVal = openH * 60 + openM;
    const closeTimeVal = closeH * 60 + closeM;

    if (currentTimeVal >= openTimeVal && currentTimeVal < closeTimeVal) {
      isOpen = true;
      statusText = `Jetzt geöffnet`;
      subText = `Heute bis ${todaySchedule.close} Uhr für Sie da`;
    } else if (currentTimeVal < openTimeVal) {
      isOpen = false;
      statusText = `Derzeit geschlossen`;
      subText = `Öffnet heute um ${todaySchedule.open} Uhr`;
    } else {
      isOpen = false;
      const nextDay = (dayOfWeek + 1) % 7;
      const nextSchedule = STORE_HOURS[nextDay];
      statusText = `Derzeit geschlossen`;
      if (nextSchedule.closed) {
        statusText = `Derzeit geschlossen`;
        subText = `Montag wieder ab 08:00 Uhr geöffnet`;
      } else {
        subText = `Öffnet morgen um ${nextSchedule.open} Uhr`;
      }
    }
  } else {
    // Sunday / Closed today
    isOpen = false;
    statusText = `Heute geschlossen`;
    subText = `Montag wieder ab 08:00 Uhr für Sie geöffnet`;
  }

  // Update Hero & Section status badges
  updateStatusBadges(isOpen, statusText, subText);
}

function updateStatusBadges(isOpen, statusText, subText) {
  // Update Hero Badge
  const heroBadge = document.getElementById('hero-status-pill');
  if (heroBadge) {
    heroBadge.innerHTML = `
      <span class="status-dot ${isOpen ? 'open' : 'closed'}"></span>
      <span>${statusText} · ${subText}</span>
    `;
  }

  // Update Hours Section Badge
  const hoursBadge = document.getElementById('hours-live-status');
  if (hoursBadge) {
    hoursBadge.innerHTML = `
      <span class="status-dot ${isOpen ? 'open' : 'closed'}"></span>
      <span style="color: ${isOpen ? 'var(--status-open)' : 'var(--text-muted)'}">${statusText}</span>
    `;
  }
}

/* ==========================================================================
   2. Mobile Drawer Navigation & Sticky Header
   ========================================================================== */
function initNavigation() {
  const header = document.querySelector('.site-header');
  const toggleBtn = document.getElementById('mobile-toggle');
  const drawer = document.getElementById('mobile-drawer');
  const drawerCloseBtn = document.getElementById('drawer-close');
  const backdrop = document.getElementById('drawer-backdrop');
  const drawerLinks = document.querySelectorAll('.drawer-nav a, .drawer-footer a');

  // Sticky header shadow on scroll
  if (header) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 40) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }, { passive: true });
  }

  // Mobile Drawer Toggle
  function openDrawer() {
    if (!drawer || !toggleBtn || !backdrop) return;
    toggleBtn.classList.add('active');
    toggleBtn.setAttribute('aria-expanded', 'true');
    drawer.classList.add('active');
    backdrop.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    if (!drawer || !toggleBtn || !backdrop) return;
    toggleBtn.classList.remove('active');
    toggleBtn.setAttribute('aria-expanded', 'false');
    drawer.classList.remove('active');
    backdrop.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (toggleBtn && drawer) {
    toggleBtn.addEventListener('click', () => {
      const isOpen = drawer.classList.contains('active');
      if (isOpen) {
        closeDrawer();
      } else {
        openDrawer();
      }
    });
  }

  if (drawerCloseBtn) {
    drawerCloseBtn.addEventListener('click', closeDrawer);
  }

  if (backdrop) {
    backdrop.addEventListener('click', closeDrawer);
  }

  // Close drawer on link click
  drawerLinks.forEach(link => {
    link.addEventListener('click', () => {
      closeDrawer();
    });
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer && drawer.classList.contains('active')) {
      closeDrawer();
    }
  });
}

/* ==========================================================================
   3. Gallery Lightbox Modal
   ========================================================================== */
function initGalleryLightbox() {
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('lightbox-modal');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const closeBtn = document.getElementById('lightbox-close');

  if (!lightbox) return;

  let currentIndex = 0;
  const itemsData = Array.from(galleryItems).map(item => {
    const img = item.querySelector('.gallery-img');
    const caption = item.querySelector('.gallery-caption')?.textContent || 'Rock3 Barber Shop Impression';
    const tag = item.querySelector('.gallery-tag')?.textContent || '';
    return {
      src: img?.getAttribute('data-full') || img?.src,
      title: `${tag} — ${caption}`
    };
  });

  function showImage(index) {
    if (index < 0) index = itemsData.length - 1;
    if (index >= itemsData.length) index = 0;
    currentIndex = index;

    lightboxImg.src = itemsData[currentIndex].src;
    lightboxImg.alt = itemsData[currentIndex].title;
    lightboxCaption.textContent = itemsData[currentIndex].title;
  }

  galleryItems.forEach((item, index) => {
    item.addEventListener('click', () => {
      showImage(index);
      lightbox.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (closeBtn) closeBtn.addEventListener('click', closeLightbox);

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') showImage(currentIndex + 1);
    if (e.key === 'ArrowLeft') showImage(currentIndex - 1);
  });
}

/* ==========================================================================
   4. Modals (Impressum & Datenschutz Placeholders)
   ========================================================================== */
function initModals() {
  const triggers = document.querySelectorAll('[data-modal-target]');
  const closeButtons = document.querySelectorAll('.modal-close-btn, [data-modal-close]');
  const overlays = document.querySelectorAll('.modal-overlay');

  triggers.forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = trigger.getAttribute('data-modal-target');
      const targetModal = document.getElementById(targetId);
      if (targetModal) {
        targetModal.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  closeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const modal = btn.closest('.modal-overlay');
      if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  });

  overlays.forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        overlay.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      overlays.forEach(modal => {
        if (modal.classList.contains('active')) {
          modal.classList.remove('active');
          document.body.style.overflow = '';
        }
      });
    }
  });
}

/* ==========================================================================
   5. Active Scroll Spy
   ========================================================================== */
function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.main-nav .nav-link');

  function updateActiveNav() {
    let current = '';
    const scrollPos = window.scrollY + 120;

    if (window.scrollY < 100 && sections.length > 0) {
      current = sections[0].getAttribute('id');
    } else if ((window.innerHeight + window.scrollY) >= document.documentElement.scrollHeight - 10 && sections.length > 0) {
      current = sections[sections.length - 1].getAttribute('id');
    } else {
      sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
          current = section.getAttribute('id');
        }
      });
    }

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });
  updateActiveNav();
}
