/**
 * Lady Nail & Lashes — Progressive Enhancement Script
 * Zero dependencies · Accessible navigation, gallery filtering, keyboard lightbox & subtle reveal
 */

(() => {
  "use strict";

  const root = document.documentElement;
  root.classList.add("js-enhanced");

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  /* ------------------------------------------------------------------------
     1. Sticky Header Scroll State
     ------------------------------------------------------------------------ */
  const header = document.getElementById("site-header");
  const updateHeaderState = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 18);
  };
  updateHeaderState();
  window.addEventListener("scroll", updateHeaderState, { passive: true });

  /* ------------------------------------------------------------------------
     2. Accessible Mobile Drawer with Focus Trap
     ------------------------------------------------------------------------ */
  const navToggle = document.getElementById("nav-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const drawerBackdrop = document.getElementById("drawer-backdrop");
  const drawerClose = document.getElementById("drawer-close");

  let lastFocusedBeforeDrawer = null;

  const getFocusableElements = (container) => {
    if (!container) return [];
    return Array.from(
      container.querySelectorAll(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    ).filter((el) => el.offsetParent !== null);
  };

  const openDrawer = () => {
    if (!mobileDrawer || !drawerBackdrop || !navToggle) return;
    lastFocusedBeforeDrawer = document.activeElement;
    mobileDrawer.classList.add("is-open");
    drawerBackdrop.classList.add("is-open");
    mobileDrawer.setAttribute("aria-hidden", "false");
    navToggle.setAttribute("aria-expanded", "true");
    document.body.classList.add("is-locked");

    const focusables = getFocusableElements(mobileDrawer);
    if (focusables.length > 0) {
      focusables[0].focus();
    }
  };

  const closeDrawer = () => {
    if (!mobileDrawer || !drawerBackdrop || !navToggle) return;
    mobileDrawer.classList.remove("is-open");
    drawerBackdrop.classList.remove("is-open");
    mobileDrawer.setAttribute("aria-hidden", "true");
    navToggle.setAttribute("aria-expanded", "false");
    document.body.classList.remove("is-locked");

    if (lastFocusedBeforeDrawer instanceof HTMLElement) {
      lastFocusedBeforeDrawer.focus();
    }
  };

  if (navToggle && mobileDrawer && drawerBackdrop) {
    navToggle.addEventListener("click", openDrawer);
    drawerClose?.addEventListener("click", closeDrawer);
    drawerBackdrop.addEventListener("click", closeDrawer);

    mobileDrawer.querySelectorAll("a[href]").forEach((link) => {
      link.addEventListener("click", closeDrawer);
    });

    mobileDrawer.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeDrawer();
        return;
      }
      if (event.key === "Tab") {
        const focusables = getFocusableElements(mobileDrawer);
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. Active Section Highlighting in Desktop Navigation
     ------------------------------------------------------------------------ */
  const desktopNavLinks = Array.from(
    document.querySelectorAll('.nav-desktop__link[href^="#"]')
  );

  if (desktopNavLinks.length > 0 && "IntersectionObserver" in window) {
    const sections = desktopNavLinks
      .map((link) => {
        const id = link.getAttribute("href")?.slice(1);
        return id ? document.getElementById(id) : null;
      })
      .filter(Boolean);

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const activeId = entry.target.id;
          desktopNavLinks.forEach((link) => {
            const isMatch = link.getAttribute("href") === `#${activeId}`;
            link.classList.toggle("is-active", isMatch);
            if (isMatch) {
              link.setAttribute("aria-current", "location");
            } else {
              link.removeAttribute("aria-current");
            }
          });
        });
      },
      {
        rootMargin: "-35% 0px -55% 0px",
        threshold: 0
      }
    );

    sections.forEach((section) => sectionObserver.observe(section));
  }

  /* ------------------------------------------------------------------------
     4. Subtle Scroll Reveal (Respects prefers-reduced-motion)
     ------------------------------------------------------------------------ */
  const revealElements = Array.from(document.querySelectorAll(".reveal"));
  if (revealElements.length > 0) {
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      revealElements.forEach((el) => el.classList.add("is-visible"));
    } else {
      const revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          });
        },
        {
          rootMargin: "0px 0px -8% 0px",
          threshold: 0.05
        }
      );

      revealElements.forEach((el) => revealObserver.observe(el));
    }
  }

  /* ------------------------------------------------------------------------
     5. Gallery Category Filter
     ------------------------------------------------------------------------ */
  const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));
  const galleryItems = Array.from(document.querySelectorAll(".gallery-item"));
  const galleryStatus = document.getElementById("gallery-status");

  if (filterButtons.length > 0 && galleryItems.length > 0) {
    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const selected = btn.dataset.filter || "all";

        filterButtons.forEach((button) => {
          const isCurrent = button === btn;
          button.classList.toggle("is-active", isCurrent);
          button.setAttribute("aria-pressed", String(isCurrent));
        });

        let visibleCount = 0;
        galleryItems.forEach((item) => {
          const category = item.dataset.category || "";
          const shouldShow = selected === "all" || category === selected;
          item.classList.toggle("is-hidden", !shouldShow);
          if (shouldShow) visibleCount += 1;
        });

        if (galleryStatus) {
          galleryStatus.textContent = `${visibleCount} ${
            visibleCount === 1 ? "Ansicht" : "Ansichten"
          } angezeigt.`;
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     6. Accessible Gallery Lightbox
     ------------------------------------------------------------------------ */
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-image");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxNote = document.getElementById("lightbox-note");
  const lightboxCounter = document.getElementById("lightbox-counter");
  const lightboxPrev = document.getElementById("lightbox-prev");
  const lightboxNext = document.getElementById("lightbox-next");
  const lightboxClose = document.getElementById("lightbox-close");

  let activeLightboxItems = [];
  let currentIndex = 0;
  let lastFocusedBeforeLightbox = null;

  const getVisibleTriggers = () =>
    galleryItems
      .filter((item) => !item.classList.contains("is-hidden"))
      .map((item) => item.querySelector(".gallery-item__trigger"))
      .filter(Boolean);

  const renderLightboxSlide = (index) => {
    if (!lightboxImg || activeLightboxItems.length === 0) return;
    currentIndex =
      (index + activeLightboxItems.length) % activeLightboxItems.length;
    const trigger = activeLightboxItems[currentIndex];
    const img = trigger.querySelector("img");

    lightboxImg.src = trigger.dataset.full || img?.currentSrc || img?.src || "";
    lightboxImg.alt = img?.alt || "";
    if (lightboxTitle) {
      lightboxTitle.textContent = trigger.dataset.title || "";
    }
    if (lightboxNote) {
      lightboxNote.textContent =
        trigger.dataset.note || "Redaktionelles Symbolbild · Demo-Vorschau";
    }
    if (lightboxCounter) {
      lightboxCounter.textContent = `${currentIndex + 1} / ${activeLightboxItems.length}`;
    }
  };

  const openLightbox = (trigger) => {
    if (!lightbox) return;
    activeLightboxItems = getVisibleTriggers();
    const index = activeLightboxItems.indexOf(trigger);
    if (index === -1) return;

    lastFocusedBeforeLightbox = document.activeElement;
    renderLightboxSlide(index);
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("is-locked");
    lightboxClose?.focus();
  };

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.classList.remove("is-locked");
    if (lastFocusedBeforeLightbox instanceof HTMLElement) {
      lastFocusedBeforeLightbox.focus();
    }
  };

  if (lightbox) {
    galleryItems.forEach((item) => {
      const trigger = item.querySelector(".gallery-item__trigger");
      trigger?.addEventListener("click", () => openLightbox(trigger));
    });

    lightboxPrev?.addEventListener("click", () =>
      renderLightboxSlide(currentIndex - 1)
    );
    lightboxNext?.addEventListener("click", () =>
      renderLightboxSlide(currentIndex + 1)
    );
    lightboxClose?.addEventListener("click", closeLightbox);

    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) {
        closeLightbox();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (!lightbox.classList.contains("is-open")) return;
      if (event.key === "Escape") {
        closeLightbox();
      } else if (event.key === "ArrowLeft") {
        renderLightboxSlide(currentIndex - 1);
      } else if (event.key === "ArrowRight") {
        renderLightboxSlide(currentIndex + 1);
      } else if (event.key === "Tab") {
        const focusables = getFocusableElements(lightbox);
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });
  }

  /* ------------------------------------------------------------------------
     7. Copy Address Utility with Polite Toast Notification
     ------------------------------------------------------------------------ */
  const copyAddressBtn = document.getElementById("copy-address-btn");
  const toastEl = document.getElementById("toast");
  let toastTimeout = null;

  const showToast = (message) => {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    window.clearTimeout(toastTimeout);
    toastTimeout = window.setTimeout(() => {
      toastEl.classList.remove("is-visible");
    }, 2800);
  };

  if (copyAddressBtn) {
    const defaultLabel = copyAddressBtn.innerHTML;
    let copyLabelTimeout = null;

    copyAddressBtn.addEventListener("click", async () => {
      const text =
        copyAddressBtn.dataset.copy || "Zeughausstraße 4, 59872 Meschede";
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(text);
        } else {
          const tempInput = document.createElement("textarea");
          tempInput.value = text;
          tempInput.setAttribute("readonly", "");
          tempInput.style.position = "absolute";
          tempInput.style.left = "-9999px";
          document.body.appendChild(tempInput);
          tempInput.select();
          document.execCommand("copy");
          document.body.removeChild(tempInput);
        }
        copyAddressBtn.textContent = "Kopiert ✓";
        window.clearTimeout(copyLabelTimeout);
        copyLabelTimeout = window.setTimeout(() => {
          copyAddressBtn.innerHTML = defaultLabel;
        }, 2200);
        showToast("Adresse in die Zwischenablage kopiert.");
      } catch {
        showToast("Zeughausstraße 4, 59872 Meschede");
      }
    });
  }

  /* ------------------------------------------------------------------------
     8. Footer Year
     ------------------------------------------------------------------------ */
  const yearEl = document.getElementById("footer-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
