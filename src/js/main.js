// ARQTEGA — interactions
// Vanilla JS, no framework. IIFE keeps scope clean.

(() => {
  'use strict';

  /* ---------------- Portafolio: datos ---------------- */
  // Cada vista es una lista: maqueta y plano tienen [planta baja, planta alta].
  // Proyecto 1 usa las imágenes oficiales; 2 y 3 usan marcadores temporales.
  // Carpeta propia: las imágenes del hero y de Nosotros no se tocan.
  const asset = (file) => `/src/brand_assets/portafolio/${file}`;
  // src: 2400 px (galería y pantallas grandes). small: 1280 px (celular).
  const photo = (name, title, desc) => ({ src: asset(`${name}.jpeg`), small: asset(`${name}-1280.jpeg`), title, desc });
  const temp = (label) => `https://placehold.co/1600x1000/2A2520/D4A574?text=${label}&font=playfair`;
  const slide = (src, title, desc) => ({ src, title, desc });

  const PROJECTS = [
    {
      name: 'Casa Regional Mexicana',
      views: {
        exterior: [
          photo('proyecto1-render', 'Render exterior', 'Vista exterior principal. Torre de piedra en el acceso y cubiertas inclinadas.'),
        ],
        interior: [
          photo('proyecto1-render-int', 'Render interior', 'Interior de la sala-comedor con doble altura, viguería de madera y bóveda catalana. Luz cálida controlada.'),
        ],
        maqueta: [
          photo('proyecto1-maqueta-pb', 'Maqueta digital · Planta Baja', 'Axonométrica de planta baja. Vestíbulo, sala-comedor, cocina y baño de visitas.'),
          photo('proyecto1-maqueta-pa', 'Maqueta digital · Planta Alta', 'Axonométrica de planta alta. Tres recámaras, dos baños y sala de TV.'),
        ],
        plano: [
          photo('proyecto1-plano-pb', 'Plano ejecutivo · Planta Baja', 'Plano 2D de planta baja con distribución y cotas.'),
          photo('proyecto1-plano-pa', 'Plano ejecutivo · Planta Alta', 'Plano 2D de planta alta con cotas, niveles y referencias estructurales.'),
        ],
      },
    },
    {
      name: 'Residencia Minimalista',
      views: {
        exterior: [slide(temp('Proyecto+02'), 'Render exterior', 'Composición de volúmenes puros con paleta monocromática y planos de luz cenital.')],
        interior: [slide(temp('Render+02-2'), 'Render interior', 'Sala con doble altura, materiales cálidos y control lumínico estricto.')],
        maqueta: [
          slide(temp('Maqueta+02-PB'), 'Maqueta digital · Planta Baja', 'Axonométrica de planta baja. Espacios sociales integrados a jardín.'),
          slide(temp('Maqueta+02-PA'), 'Maqueta digital · Planta Alta', 'Axonométrica de planta alta. Recámara principal con vestidor y terraza privada.'),
        ],
        plano: [
          slide(temp('Plano+02-PB'), 'Plano ejecutivo · Planta Baja', 'Plano 2D de planta baja con ejes estructurales y niveles.'),
          slide(temp('Plano+02-PA'), 'Plano ejecutivo · Planta Alta', 'Plano 2D de planta alta con cotas y cuadro de áreas.'),
        ],
      },
    },
    {
      name: 'Local Comercial',
      views: {
        exterior: [slide(temp('Proyecto+03'), 'Render exterior', 'Fachada activa con doble altura y criterios de eficiencia energética.')],
        interior: [slide(temp('Render+03-2'), 'Render interior', 'Planta libre flexible con mezzanine y núcleo de servicios.')],
        maqueta: [
          slide(temp('Maqueta+03-PB'), 'Maqueta digital · Planta Baja', 'Axonométrica de planta baja con acceso principal y área de venta.'),
          slide(temp('Maqueta+03-PA'), 'Maqueta digital · Planta Alta', 'Axonométrica de mezzanine con zona de exposición y oficinas.'),
        ],
        plano: [
          slide(temp('Plano+03-PB'), 'Plano ejecutivo · Planta Baja', 'Plano 2D de planta baja con layout, instalaciones y acabados.'),
          slide(temp('Plano+03-PA'), 'Plano ejecutivo · Planta Alta', 'Plano 2D de mezzanine con instalación eléctrica y datos.'),
        ],
      },
    },
  ];

  /* ---------------- Mobile menu ---------------- */
  const menuBtn = document.getElementById('menu-toggle');
  const menuCloseBtn = document.getElementById('menu-close');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuBackdrop = document.getElementById('menu-backdrop');
  const iconOpen = document.getElementById('icon-open');
  const iconClose = document.getElementById('icon-close');
  const mobileLinks = mobileMenu ? mobileMenu.querySelectorAll('[data-menu-link]') : [];
  const menuCloseTriggers = mobileMenu ? mobileMenu.querySelectorAll('[data-menu-close]') : [];
  let lastFocus = null;

  function isOpen() {
    return mobileMenu && mobileMenu.getAttribute('data-state') === 'open';
  }

  function focusableInPanel() {
    if (!mobileMenu) return [];
    return Array.from(mobileMenu.querySelectorAll(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
    ));
  }

  function openMenu() {
    if (!mobileMenu || isOpen()) return;
    lastFocus = document.activeElement;
    mobileMenu.setAttribute('data-state', 'open');
    mobileMenu.setAttribute('aria-hidden', 'false');
    if (menuBackdrop) {
      menuBackdrop.setAttribute('data-state', 'open');
      menuBackdrop.setAttribute('aria-hidden', 'false');
    }
    menuBtn.setAttribute('aria-expanded', 'true');
    menuBtn.setAttribute('aria-label', 'Cerrar menú');
    iconOpen.classList.add('hidden');
    iconClose.classList.remove('hidden');
    document.body.classList.add('no-scroll');
    // Wait a tick so the panel finishes its slide-in before stealing focus
    requestAnimationFrame(() => {
      const items = focusableInPanel();
      if (items.length) items[0].focus();
    });
  }

  function closeMenu() {
    if (!mobileMenu || !isOpen()) return;
    mobileMenu.setAttribute('data-state', 'closed');
    mobileMenu.setAttribute('aria-hidden', 'true');
    if (menuBackdrop) {
      menuBackdrop.setAttribute('data-state', 'closed');
      menuBackdrop.setAttribute('aria-hidden', 'true');
    }
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.setAttribute('aria-label', 'Abrir menú');
    iconOpen.classList.remove('hidden');
    iconClose.classList.add('hidden');
    document.body.classList.remove('no-scroll');
    // Return focus to the burger button (or whatever opened the menu)
    if (lastFocus && typeof lastFocus.focus === 'function') {
      lastFocus.focus();
    } else if (menuBtn) {
      menuBtn.focus();
    }
  }

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      if (isOpen()) closeMenu();
      else openMenu();
    });
    if (menuCloseBtn) menuCloseBtn.addEventListener('click', closeMenu);
    if (menuBackdrop) menuBackdrop.addEventListener('click', closeMenu);
    menuCloseTriggers.forEach((el) => el.addEventListener('click', closeMenu));
    mobileLinks.forEach((a) => a.addEventListener('click', closeMenu));

    document.addEventListener('keydown', (e) => {
      if (!isOpen()) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        closeMenu();
        return;
      }
      // Light focus trap: wrap Tab between first and last focusable items
      if (e.key === 'Tab') {
        const items = focusableInPanel();
        if (!items.length) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });

    // Auto-close when the viewport grows past the mobile breakpoint
    const mql = window.matchMedia('(min-width: 768px)');
    const onMqlChange = (ev) => { if (ev.matches && isOpen()) closeMenu(); };
    if (mql.addEventListener) mql.addEventListener('change', onMqlChange);
    else if (mql.addListener) mql.addListener(onMqlChange); // legacy fallback
  }

  /* ---------------- Active-section indicator on the drawer ---------------- */
  // Toggle aria-current="page" on the matching menu link as the user scrolls.
  // One observer covers all six sections; we pick the one closest to the top.
  if (mobileLinks.length && 'IntersectionObserver' in window) {
    const linkBySection = new Map();
    mobileLinks.forEach((a) => linkBySection.set(a.getAttribute('data-section'), a));

    const sectionEls = Array.from(linkBySection.keys())
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (sectionEls.length) {
      const visibility = new Map(); // id -> ratio
      sectionEls.forEach((s) => visibility.set(s.id, 0));

      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => visibility.set(entry.target.id, entry.intersectionRatio));
        // Pick the section with the highest visible ratio
        let topId = null;
        let topRatio = 0;
        visibility.forEach((ratio, id) => {
          if (ratio > topRatio) { topRatio = ratio; topId = id; }
        });
        linkBySection.forEach((link, id) => {
          if (id === topId && topRatio > 0) link.setAttribute('aria-current', 'page');
          else link.removeAttribute('aria-current');
        });
      }, { threshold: [0, 0.25, 0.5, 0.75, 1], rootMargin: '-80px 0px -45% 0px' });

      sectionEls.forEach((el) => io.observe(el));
    }
  }

  /* ---------------- Nav scroll state (transparent → solid) ---------------- */
  const nav = document.getElementById('nav');
  function updateNav() {
    if (!nav) return;
    if (window.scrollY > 80) {
      nav.classList.add('bg-bg/90', 'backdrop-blur-md', 'border-b', 'border-line');
      nav.classList.remove('bg-transparent');
    } else {
      nav.classList.remove('bg-bg/90', 'backdrop-blur-md', 'border-b', 'border-line');
      nav.classList.add('bg-transparent');
    }
  }
  updateNav();
  window.addEventListener('scroll', updateNav, { passive: true });

  /* ---------------- Scroll-reveal ---------------- */
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if ('IntersectionObserver' in window && !reduceMotion) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    document.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el));
  } else {
    document.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('is-visible'));
  }

  /* ---------------- Portafolio: proyecto en primer plano ---------------- */
  const pf = document.querySelector('[data-pf]');
  const pfProjects = pf ? Array.from(pf.querySelectorAll('[data-project]')) : [];
  // view/level: lo que pidió el usuario. shown: lo que realmente está en pantalla.
  const viewState = { view: 'exterior', level: 0, request: 0, shown: ['exterior', 0] };

  // Ancho al que se pinta la imagen; el navegador elige 1280 o 2400 px.
  const PF_SIZES = '(min-width: 80rem) 1216px, calc(100vw - 2.5rem)';

  const idOf = (el) => Number(el.getAttribute('data-project'));
  const activeProject = () => pfProjects.find((el) => el.classList.contains('is-active'));

  function setPressed(project, view, level) {
    project.querySelectorAll('[data-pf-view]').forEach((b) => {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-pf-view') === view));
    });
    project.querySelectorAll('[data-pf-level]').forEach((b) => {
      b.setAttribute('aria-pressed', String(Number(b.getAttribute('data-pf-level')) === level));
    });
    const levels = project.querySelector('.pf-levels');
    levels.hidden = PROJECTS[idOf(project)].views[view].length < 2;
  }

  function buildImage(project, view, level) {
    const data = PROJECTS[idOf(project)];
    const item = data.views[view][level];
    const img = document.createElement('img');
    img.className = 'pf-img';
    if (view === 'maqueta' || view === 'plano') img.classList.add('is-drawing');
    img.alt = `${data.name}, ${item.title}`;
    img.decoding = 'async';
    if (item.small) {
      img.sizes = PF_SIZES;
      img.srcset = `${item.small} 1280w, ${item.src} 2400w`;
    }
    img.src = item.small || item.src;
    return img;
  }

  function showViewError(project) {
    const media = project.querySelector('.pf-media');
    const note = document.createElement('p');
    note.className = 'pf-status';
    note.setAttribute('role', 'status');
    media.appendChild(note);
    note.textContent = 'No se pudo cargar esa imagen.';
    setTimeout(() => note.remove(), 4000);
  }

  // Cambia la imagen de la vista solo cuando ya está descargada, con fundido.
  function showView(view, level) {
    const project = activeProject();
    viewState.view = view;
    viewState.level = level;
    const request = ++viewState.request;
    setPressed(project, view, level);

    const img = buildImage(project, view, level);
    img.onerror = () => {
      if (request !== viewState.request) return;
      // Se conserva la imagen anterior y el selector vuelve a lo que se ve.
      [viewState.view, viewState.level] = viewState.shown;
      setPressed(project, viewState.view, viewState.level);
      showViewError(project);
    };
    img.onload = () => {
      if (request !== viewState.request) return;
      viewState.shown = [view, level];
      const media = project.querySelector('.pf-media');
      const previous = media.querySelectorAll('.pf-img');
      media.insertBefore(img, media.querySelector('.pf-open'));
      const removePrevious = () => previous.forEach((el) => el.remove());
      if (reduceMotion || !img.animate) { removePrevious(); return; }
      img.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 420, easing: 'ease-out' })
        .finished.then(removePrevious, removePrevious);
    };
  }

  function resetToCover(project) {
    const media = project.querySelector('.pf-media');
    const cover = buildImage(project, 'exterior', 0);
    media.querySelectorAll('.pf-img').forEach((el) => el.remove());
    media.insertBefore(cover, media.querySelector('.pf-open'));
    setPressed(project, 'exterior', 0);
  }

  let morphTurn = 0;

  function promote(project) {
    if (project === activeProject()) return;

    const update = () => {
      // Se consulta al aplicar el cambio: puede haber otra seleccion en curso.
      const current = activeProject();
      if (project === current) return;
      viewState.request += 1; // descarta descargas pendientes
      viewState.view = 'exterior';
      viewState.level = 0;
      viewState.shown = ['exterior', 0];
      resetToCover(current);
      current.classList.remove('is-active');
      resetToCover(project);
      project.classList.add('is-active', 'is-visible');
      // El orden del DOM sigue al orden visual: primero el activo, luego por número.
      const rest = pfProjects.filter((el) => el !== project).sort((a, b) => idOf(a) - idOf(b));
      [project, ...rest].forEach((el) => pf.appendChild(el));
      project.scrollIntoView({ block: 'start', behavior: 'instant' });
      // El foco queda al inicio del proyecto para que Tab siga el orden visual.
      project.querySelector('.pf-open').focus({ preventScroll: true });
    };

    if (!document.startViewTransition || reduceMotion) { update(); return; }

    // Los nombres existen solo durante la transición, para no afectar al resto del sitio.
    const named = pfProjects.map((el) => [el.querySelector('.pf-media'), `pf-media-${idOf(el)}`]);
    named.push([document.getElementById('nav'), 'pf-nav']);
    named.push([document.querySelector('.wa-float-container'), 'pf-wa']);
    named.forEach(([el, name]) => { if (el) el.style.viewTransitionName = name; });
    const turn = ++morphTurn;
    // Si llega otra selección a media transición, solo la última limpia los nombres.
    const clear = () => {
      if (turn !== morphTurn) return;
      named.forEach(([el]) => { if (el) el.style.viewTransitionName = ''; });
    };
    const transition = document.startViewTransition(update);
    transition.ready.catch(() => {}); // una transicion reemplazada no es un error
    transition.finished.then(clear, clear);
  }

  /* ---------------- Portafolio: galería ---------------- */
  const dlg = document.getElementById('lightbox');
  const lbImage = document.getElementById('lb-image');
  const lbProject = document.getElementById('lb-project');
  const lbTitle = document.getElementById('lb-title');
  const lbDesc = document.getElementById('lb-desc');
  const lbCounter = document.getElementById('lb-counter');
  const lbStage = dlg && dlg.querySelector('[data-lb-stage]');
  const VIEW_ORDER = ['exterior', 'interior', 'maqueta', 'plano'];

  let lbSlides = [];
  let lbIndex = 0;
  let lbOpener = null;
  let swipeStart = null;
  let swiped = false;
  let lbLoadingTimer = 0;
  const lbStatus = document.getElementById('lb-status');
  const isZoomed = () => Boolean(window.visualViewport) && window.visualViewport.scale > 1.01;

  function renderSlide() {
    const item = lbSlides[lbIndex];
    const name = lbProject.textContent;
    // La imagen anterior se oculta de inmediato: nunca queda bajo el texto nuevo.
    clearTimeout(lbLoadingTimer);
    lbStatus.textContent = '';
    lbImage.classList.add('is-loading');
    lbLoadingTimer = setTimeout(() => { lbStatus.textContent = 'Cargando imagen...'; }, 300);
    lbImage.onload = () => {
      clearTimeout(lbLoadingTimer);
      lbStatus.textContent = '';
      lbImage.classList.remove('is-loading');
    };
    lbImage.onerror = () => {
      clearTimeout(lbLoadingTimer);
      lbStatus.textContent = 'No se pudo cargar la imagen.';
    };
    lbImage.src = item.src;
    lbImage.alt = `${name}, ${item.title}`;
    lbTitle.textContent = item.title;
    lbDesc.textContent = item.desc;
    lbCounter.textContent = `${lbIndex + 1} de ${lbSlides.length}`;
    // Precarga las vecinas para que las flechas respondan sin espera
    [1, -1].forEach((step) => {
      new Image().src = lbSlides[(lbIndex + step + lbSlides.length) % lbSlides.length].src;
    });
  }

  function step(delta) {
    lbIndex = (lbIndex + delta + lbSlides.length) % lbSlides.length;
    renderSlide();
  }

  function openGallery(project, opener) {
    if (!dlg || typeof dlg.showModal !== 'function') return;
    const data = PROJECTS[idOf(project)];
    lbSlides = VIEW_ORDER.flatMap((view) => data.views[view]);
    const before = VIEW_ORDER.slice(0, VIEW_ORDER.indexOf(viewState.view))
      .reduce((total, view) => total + data.views[view].length, 0);
    lbIndex = before + viewState.level;
    lbProject.textContent = data.name;
    lbOpener = opener;
    renderSlide();
    dlg.showModal();
    document.body.classList.add('no-scroll');
    dlg.querySelector('[data-lb-close]').focus();
  }

  if (pf) {
    pf.addEventListener('click', (e) => {
      const button = e.target.closest('button');
      if (!button) return;
      const project = button.closest('[data-project]');
      if (button.hasAttribute('data-pf-select')) promote(project);
      else if (button.hasAttribute('data-pf-open')) openGallery(project, button);
      else if (button.hasAttribute('data-pf-view')) showView(button.getAttribute('data-pf-view'), 0);
      else if (button.hasAttribute('data-pf-level')) showView(viewState.view, Number(button.getAttribute('data-pf-level')));
    });
  }

  if (dlg) {
    dlg.querySelector('[data-lb-close]').addEventListener('click', () => dlg.close());
    dlg.querySelector('[data-lb-prev]').addEventListener('click', () => step(-1));
    dlg.querySelector('[data-lb-next]').addEventListener('click', () => step(1));

    // Escape lo maneja <dialog>; este evento cubre todas las formas de cerrar.
    dlg.addEventListener('close', () => {
      document.body.classList.remove('no-scroll');
      if (lbOpener) lbOpener.focus({ preventScroll: true });
    });
    dlg.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
    });

    // Deslizar para cambiar de imagen; tocar fuera de la imagen para cerrar.
    lbStage.addEventListener('pointerdown', (e) => {
      swiped = false;
      swipeStart = e.isPrimary ? { x: e.clientX, y: e.clientY } : null;
    });
    lbStage.addEventListener('pointercancel', () => { swipeStart = null; });
    lbStage.addEventListener('pointerup', (e) => {
      if (!swipeStart || !e.isPrimary) return;
      const dx = e.clientX - swipeStart.x;
      const dy = e.clientY - swipeStart.y;
      swipeStart = null;
      // Con zoom, arrastrar sirve para recorrer el plano, no para cambiar de imagen.
      if (isZoomed()) return;
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) {
        swiped = true;
        step(dx < 0 ? 1 : -1);
      }
    });
    lbStage.addEventListener('click', (e) => {
      if (e.target === lbStage && !swiped) dlg.close();
    });

    if (window.visualViewport) {
      window.visualViewport.addEventListener('resize', () => {
        lbStage.classList.toggle('is-zoomed', isZoomed());
      });
    }
  }
})();