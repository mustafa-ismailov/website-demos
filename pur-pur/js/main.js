/* Pur Pur – Professional aesthetics | Interactions */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  var header = document.getElementById('header');
  var nav = document.getElementById('nav');
  var toggle = document.getElementById('navToggle');
  var fab = document.querySelector('.fab');
  var hero = document.querySelector('.hero');

  /* Header shrink + translucency + mobile FAB */
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle('is-scrolled', y > 24);
    if (fab && hero) {
      fab.classList.toggle('is-visible', y > hero.offsetHeight * 0.55);
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Mobile navigation */
  function closeNav() {
    if (!nav || !toggle) return;
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Menü öffnen');
  }
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Menü schließen' : 'Menü öffnen');
    });
    nav.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', closeNav); });
    window.addEventListener('resize', function () { if (window.innerWidth >= 860) closeNav(); });
  }

  /* Category filter */
  var filterBtns = document.querySelectorAll('.filter-btn');
  var serviceCards = document.querySelectorAll('.service-card');
  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var filter = btn.getAttribute('data-filter');
      filterBtns.forEach(function (b) {
        var active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      serviceCards.forEach(function (card) {
        var show = filter === 'all' || card.getAttribute('data-category') === filter;
        card.classList.toggle('is-hidden', !show);
        if (show) card.classList.add('is-visible');
      });
    });
  });

  /* Service detail modal ("Mehr erfahren") */
  var serviceDetails = {
    apparativ: {
      category: 'Haut & Apparative Kosmetik',
      title: 'Apparative Kosmetik',
      desc: 'Moderne apparative Verfahren unterstützen die kosmetische Hautpflege dort, wo klassische Pflege an ihre Grenzen stößt. Die Intensität wird stets behutsam auf Ihren Hauttyp abgestimmt.',
      points: [
        'Mikrodermabrasion zur sanften Verfeinerung der Hautoberfläche',
        'Ultraschallbehandlungen zum gezielten Einarbeiten hochwertiger Wirkstoffe',
        'Individuelle Anpassung an Hautbild, Empfindlichkeit und Pflegeziel'
      ],
      waText: 'Hallo, ich interessiere mich für eine apparative Kosmetikbehandlung bei Pur Pur und möchte gerne einen Beratungstermin vereinbaren.'
    },
    hautanalyse: {
      category: 'Haut & Apparative Kosmetik',
      title: 'Computergestützte Hautanalyse',
      desc: 'Eine fundierte Hautanalyse schafft Klarheit über die aktuellen Bedürfnisse Ihrer Haut und bildet die Grundlage für gezielte Behandlungen sowie Ihre tägliche Pflege zu Hause.',
      points: [
        'Detaillierte Betrachtung Ihres individuellen Hautzustands',
        'Gemeinsame Auswertung in ruhiger, persönlicher Atmosphäre',
        'Abgestimmtes Behandlungs- und Pflegekonzept statt Rätselraten'
      ],
      waText: 'Hallo, ich interessiere mich für eine computergestützte Hautanalyse bei Pur Pur und möchte gerne einen Termin anfragen.'
    },
    klassisch: {
      category: 'Haut & Apparative Kosmetik',
      title: 'Klassische Gesichtsbehandlungen',
      desc: 'Unsere klassischen Gesichtsbehandlungen verbinden sorgfältige Fachkosmetik mit wohltuender Entspannung – individuell abgestimmt auf reife, empfindliche, zu Rötungen neigende oder junge Haut.',
      points: [
        'Sanfte Reinigung, Ausreinigung und gezielte Wirkstoffpflege',
        'Spezialpflege für anspruchsvolle oder sensible Hautbilder (z. B. bei Rötungen)',
        'Entspannende Auszeit mit spürbar gepflegtem Hautgefühl'
      ],
      waText: 'Hallo, ich möchte gerne einen Termin für eine klassische Gesichtsbehandlung bei Pur Pur vereinbaren.'
    },
    sugaring: {
      category: 'Ästhetik & Beauty',
      title: 'Sugaring',
      desc: 'Beim Sugaring werden unerwünschte Härchen besonders schonend mit einer natürlichen Zuckerpaste entfernt – ideal auch für empfindliche Hautpartien.',
      points: [
        'Hautschonende Anwendung mit natürlicher Zuckerpaste',
        'Gründliches und langanhaltend glattes Ergebnis',
        'Sorgfältige Nachpflege zur Beruhigung der Haut'
      ],
      waText: 'Hallo, ich interessiere mich für Sugaring bei Pur Pur und möchte gerne einen Termin anfragen.'
    },
    nageldesign: {
      category: 'Ästhetik & Beauty',
      title: 'Nageldesign & Handpflege',
      desc: 'Gepflegte Hände und Nägel unterstreichen Ihr gesamtes Erscheinungsbild. Wir legen Wert auf saubere Verarbeitung, Natürlichkeit und lange Haltbarkeit.',
      points: [
        'Sorgfältige Hand- und Nagelpflege in ruhiger Atmosphäre',
        'Langanhaltendes Nageldesign, unter anderem mit Shellac',
        'Dezente, elegante Looks passend zu Alltag und besonderen Anlässen'
      ],
      waText: 'Hallo, ich interessiere mich für Nageldesign bzw. Handpflege bei Pur Pur und möchte gerne einen Termin vereinbaren.'
    },
    makeup: {
      category: 'Ästhetik & Beauty',
      title: 'Make-up & Schminkberatung',
      desc: 'Ob für einen besonderen Anlass oder für mehr Sicherheit im Alltag: Unser Make-up betont Ihre natürliche Schönheit typgerecht und harmonisch.',
      points: [
        'Professionelles Tages-, Abend- oder Anlass-Make-up',
        'Individuelle Schminkberatung mit praxisnahen Tipps',
        'Abstimmung auf Hauttyp, Farbgebung und persönlichen Stil'
      ],
      waText: 'Hallo, ich interessiere mich für ein Make-up bzw. eine Schminkberatung bei Pur Pur und möchte gerne einen Termin anfragen.'
    }
  };

  var modal = document.getElementById('serviceModal');
  var modalDialog = modal ? modal.querySelector('.modal__dialog') : null;
  var modalCategory = document.getElementById('modalCategory');
  var modalTitle = document.getElementById('modalTitle');
  var modalDesc = document.getElementById('modalDesc');
  var modalList = document.getElementById('modalList');
  var modalWhatsapp = document.getElementById('modalWhatsapp');
  var lastTrigger = null;

  function openModal(key, trigger) {
    var data = serviceDetails[key];
    if (!modal || !data) return;
    lastTrigger = trigger;
    modalCategory.textContent = data.category;
    modalTitle.textContent = data.title;
    modalDesc.textContent = data.desc;
    modalList.innerHTML = '';
    data.points.forEach(function (pt) {
      var li = document.createElement('li');
      li.textContent = pt;
      modalList.appendChild(li);
    });
    modalWhatsapp.href = 'https://wa.me/4916096208752?text=' + encodeURIComponent(data.waText);
    modal.hidden = false;
    document.body.classList.add('modal-open');
    if (modalDialog) modalDialog.focus();
  }

  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove('modal-open');
    if (lastTrigger) lastTrigger.focus();
  }

  document.querySelectorAll('[data-service]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      openModal(btn.getAttribute('data-service'), btn);
    });
  });

  if (modal) {
    modal.querySelectorAll('[data-close-modal]').forEach(function (el) {
      el.addEventListener('click', closeModal);
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeNav();
      closeModal();
    }
  });

  /* Reveal on scroll */
  var reveals = document.querySelectorAll('.reveal');
  var groups = new Map();
  reveals.forEach(function (el) {
    var p = el.parentElement;
    var i = groups.get(p) || 0;
    el.style.setProperty('--delay', Math.min(i * 0.08, 0.32) + 's');
    groups.set(p, i + 1);
  });

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* Active nav link */
  var links = document.querySelectorAll('.nav__link');
  if ('IntersectionObserver' in window && links.length) {
    var sectionIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          links.forEach(function (l) {
            l.classList.toggle('is-active', l.getAttribute('href') === '#' + entry.target.id);
          });
        }
      });
    }, { rootMargin: '-40% 0px -50% 0px' });
    ['philosophie', 'leistungen', 'kontakt'].forEach(function (id) {
      var s = document.getElementById(id);
      if (s) sectionIO.observe(s);
    });
  }

  /* Year */
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
