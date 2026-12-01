/* ==========================================================================
   Madeleine Guillery — main.js
   Handles: nav scroll state, mobile menu, portfolio filtering, scroll reveal,
            contact form submission feedback.
   ========================================================================== */

(function () {
  'use strict';

  /* --------------------------------------------------------------------------
     Nav — add .scrolled class when page scrolls past hero
     -------------------------------------------------------------------------- */
  const nav = document.getElementById('nav');

  function updateNav() {
    if (window.scrollY > 60) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', updateNav, { passive: true });
  updateNav(); // run on load in case page is already scrolled


  /* --------------------------------------------------------------------------
     Mobile menu toggle
     -------------------------------------------------------------------------- */
  const navToggle  = document.getElementById('navToggle');
  const mobileMenu = document.getElementById('mobileMenu');

  function closeMobileMenu() {
    navToggle.classList.remove('open');
    mobileMenu.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    mobileMenu.setAttribute('aria-hidden', 'true');
  }

  navToggle.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('open');
    navToggle.classList.toggle('open', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
    mobileMenu.setAttribute('aria-hidden', String(!isOpen));
  });

  // Close mobile menu when a link is clicked
  mobileMenu.querySelectorAll('.mobile-menu__link').forEach(link => {
    link.addEventListener('click', closeMobileMenu);
  });

  // Close on Escape key
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeMobileMenu();
  });


  /* --------------------------------------------------------------------------
     Portfolio filtering
     -------------------------------------------------------------------------- */
  const filterBtns   = document.querySelectorAll('.filter-btn');
  const portfolioItems = document.querySelectorAll('.portfolio__item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      // Update active button
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      // Show/hide items with a fade-out/in
      portfolioItems.forEach(item => {
        const category = item.dataset.category;
        const show     = filter === 'all' || category === filter;

        if (show) {
          item.style.display = '';
          // Trigger reflow then animate in
          requestAnimationFrame(() => {
            item.style.opacity  = '1';
            item.style.transform = 'translateY(0)';
          });
        } else {
          item.style.opacity  = '0';
          item.style.transform = 'translateY(8px)';
          // After transition ends, hide from layout
          item.addEventListener('transitionend', function handler() {
            if (item.style.opacity === '0') item.style.display = 'none';
            item.removeEventListener('transitionend', handler);
          });
        }
      });
    });
  });

  // Ensure all items start with transitions enabled
  portfolioItems.forEach(item => {
    item.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
  });


  /* --------------------------------------------------------------------------
     Scroll reveal — uses IntersectionObserver for performance
     -------------------------------------------------------------------------- */
  const revealEls = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target); // only animate once
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    revealEls.forEach(el => observer.observe(el));
  } else {
    // Fallback: reveal immediately for browsers without IntersectionObserver
    revealEls.forEach(el => el.classList.add('revealed'));
  }


  /* --------------------------------------------------------------------------
     Smooth-scroll for all anchor links (supplements CSS scroll-behavior
     for browsers that need JS fallback)
     -------------------------------------------------------------------------- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (!target) return;

      e.preventDefault();
      closeMobileMenu();

      const navHeight = parseInt(getComputedStyle(document.documentElement)
        .getPropertyValue('--nav-h'), 10) || 72;

      const top = target.getBoundingClientRect().top + window.scrollY - navHeight;

      window.scrollTo({ top, behavior: 'smooth' });
    });
  });


  /* --------------------------------------------------------------------------
     Contact form — client-side handling
     To wire to a real backend, replace the success block with a fetch() call.
     -------------------------------------------------------------------------- */
  const contactForm = document.getElementById('contactForm');

  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const btn  = contactForm.querySelector('[type="submit"]');
      const name = contactForm.querySelector('#name').value.trim();

      // Basic validation
      if (!name) {
        showFormMessage('Please enter your name.', 'error');
        return;
      }

      const email = contactForm.querySelector('#email').value.trim();
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showFormMessage('Please enter a valid email address.', 'error');
        return;
      }

      const message = contactForm.querySelector('#message').value.trim();
      if (!message) {
        showFormMessage('Please describe your project.', 'error');
        return;
      }

      // Loading state
      btn.textContent = 'Sending…';
      btn.disabled = true;

      /*
        ── INTEGRATION POINT ──────────────────────────────────────────────────
        To send the form, replace this setTimeout with a fetch() call, e.g.:

        fetch('https://formspree.io/f/YOUR_FORM_ID', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(Object.fromEntries(new FormData(contactForm))),
        })
        .then(res => {
          if (res.ok) { showFormSuccess(); }
          else { showFormMessage('Something went wrong. Please try again.', 'error'); }
        })
        .catch(() => showFormMessage('Network error. Please try again.', 'error'))
        .finally(() => { btn.textContent = 'Send Message'; btn.disabled = false; });

        Popular options: Formspree, EmailJS, Netlify Forms, a custom endpoint.
        ───────────────────────────────────────────────────────────────────────
      */
      setTimeout(() => {
        showFormSuccess();
        btn.textContent = 'Send Message';
        btn.disabled = false;
      }, 1200);
    });
  }

  function showFormSuccess() {
    const existing = document.querySelector('.form-feedback');
    if (existing) existing.remove();

    const msg = document.createElement('div');
    msg.className = 'form-feedback form-feedback--success';
    msg.innerHTML = `
      <strong>Message sent!</strong>
      Thank you — I'll be in touch within 2 business days.
    `;
    applyFeedbackStyles(msg, '#3A6E6B', '#D4E9E8');
    contactForm.appendChild(msg);
    contactForm.reset();
  }

  function showFormMessage(text, type) {
    const existing = document.querySelector('.form-feedback');
    if (existing) existing.remove();

    const msg = document.createElement('div');
    msg.className = `form-feedback form-feedback--${type}`;
    msg.textContent = text;

    const isError = type === 'error';
    applyFeedbackStyles(msg, isError ? '#7A3B2E' : '#3A6E6B', isError ? '#F0E0DA' : '#D4E9E8');
    contactForm.appendChild(msg);
  }

  function applyFeedbackStyles(el, color, bg) {
    Object.assign(el.style, {
      marginTop:    '0.75rem',
      padding:      '0.75rem 1rem',
      borderRadius: '4px',
      fontSize:     '0.875rem',
      lineHeight:   '1.5',
      color,
      background:   bg,
      border:       `1px solid ${color}40`,
    });
  }


  /* --------------------------------------------------------------------------
     Active nav link highlight on scroll
     -------------------------------------------------------------------------- */
  const sections = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.nav__link:not(.nav__link--cta)');

  function highlightNav() {
    const navH     = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h'), 10) || 72;
    const scrollY  = window.scrollY + navH + 80;

    sections.forEach(section => {
      const top    = section.offsetTop;
      const bottom = top + section.offsetHeight;
      const id     = section.getAttribute('id');

      if (scrollY >= top && scrollY < bottom) {
        navLinks.forEach(link => {
          link.classList.toggle('nav__link--active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }

  window.addEventListener('scroll', highlightNav, { passive: true });

  /* --------------------------------------------------------------------------
     Hero carousel: one plate per kind of work
     -------------------------------------------------------------------------- */
  const carousel = document.getElementById('heroCarousel');
  if (carousel) {
    const slides     = Array.from(carousel.querySelectorAll('.hero__slide'));
    const dots       = Array.from(carousel.querySelectorAll('.hero__dot'));
    const figEl      = carousel.querySelector('.hero__caption-fig');
    const kindEl     = carousel.querySelector('.hero__caption-kind');
    const pauseBtn   = carousel.querySelector('.hero__pause');
    const plateLabel = document.getElementById('heroPlateLabel');
    const numerals   = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const INTERVAL   = 5000;
    let current = 0;
    let timer   = null;
    let userPaused = reduceMotion;
    let holding    = false; // pointer over it, or keyboard focus inside it

    function show(index) {
      current = (index + slides.length) % slides.length;
      slides.forEach((slide, i) => {
        const active = i === current;
        slide.classList.toggle('is-active', active);
        slide.setAttribute('aria-hidden', active ? 'false' : 'true');
        slide.tabIndex = active ? 0 : -1;
      });
      dots.forEach((dot, i) => {
        dot.classList.toggle('is-active', i === current);
        if (i === current) dot.setAttribute('aria-current', 'true');
        else dot.removeAttribute('aria-current');
      });
      const n = numerals[current] || String(current + 1);
      if (figEl)      figEl.textContent  = `Fig. ${n}`;
      if (kindEl)     kindEl.textContent = slides[current].dataset.kind || '';
      if (plateLabel) plateLabel.textContent = `Plate ${n}`;
    }

    function start() {
      stop();
      if (!userPaused && !holding && slides.length > 1) {
        timer = setInterval(() => show(current + 1), INTERVAL);
      }
    }
    function stop() {
      if (timer) { clearInterval(timer); timer = null; }
    }

    function setPaused(paused) {
      userPaused = paused;
      if (pauseBtn) {
        pauseBtn.textContent = paused ? 'Play' : 'Pause';
        pauseBtn.setAttribute('aria-label', paused ? 'Play slideshow' : 'Pause slideshow');
        pauseBtn.setAttribute('aria-pressed', paused ? 'true' : 'false');
      }
      paused ? stop() : start();
    }

    carousel.querySelectorAll('.hero__arrow').forEach(btn => {
      btn.addEventListener('click', () => {
        show(current + parseInt(btn.dataset.dir, 10));
        start();
      });
    });
    dots.forEach((dot, i) => {
      dot.addEventListener('click', () => { show(i); start(); });
    });
    if (pauseBtn) pauseBtn.addEventListener('click', () => setPaused(!userPaused));

    // Pause while someone is looking closely or using the keyboard inside it
    carousel.addEventListener('mouseenter', () => { holding = true; stop(); });
    carousel.addEventListener('mouseleave', () => {
      holding = carousel.contains(document.activeElement);
      start();
    });
    carousel.addEventListener('focusin', () => { holding = true; stop(); });
    carousel.addEventListener('focusout', e => {
      if (!carousel.contains(e.relatedTarget) && !carousel.matches(':hover')) {
        holding = false;
        start();
      }
    });
    carousel.addEventListener('keydown', e => {
      if (e.key === 'ArrowLeft')  { show(current - 1); }
      if (e.key === 'ArrowRight') { show(current + 1); }
    });
    document.addEventListener('visibilitychange', () => {
      document.hidden ? stop() : start();
    });

    setPaused(userPaused);
    show(0);
  }

  /* --------------------------------------------------------------------------
     Lightbox: click an artwork on a project page to see it large
     -------------------------------------------------------------------------- */
  const zoomables = Array.from(document.querySelectorAll(
    '.project-plate-frame__inner img, .project-plate-grid__item img, .process-board__item img'
  )).filter(img => !img.closest('a'));

  if (zoomables.length) {
    const box = document.createElement('div');
    box.className = 'lightbox';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.setAttribute('aria-label', 'Enlarged image');
    box.hidden = true;
    box.innerHTML =
      '<button type="button" class="lightbox__close" aria-label="Close enlarged image">' +
        '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false">' +
          '<path d="M5 5l14 14M19 5L5 19" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>' +
        '</svg>' +
      '</button>' +
      '<figure class="lightbox__figure">' +
        '<img class="lightbox__img" alt="">' +
        '<figcaption class="lightbox__caption"></figcaption>' +
      '</figure>';
    document.body.appendChild(box);

    const boxImg     = box.querySelector('.lightbox__img');
    const boxCaption = box.querySelector('.lightbox__caption');
    const closeBtn   = box.querySelector('.lightbox__close');
    let opener = null;

    function captionFor(img) {
      const fig = img.closest('figure');
      const cap = fig && fig.querySelector('figcaption');
      if (cap) {
        const copy = cap.cloneNode(true);
        copy.querySelectorAll('.project-plate-grid__num').forEach(n => n.remove());
        return copy.textContent.trim();
      }
      const frame = img.closest('.project-plate-frame');
      const p = frame && frame.querySelector('.project-plate-frame__caption');
      return p ? p.textContent.trim() : '';
    }

    function openLightbox(img) {
      opener = img;
      boxImg.src = img.dataset.full || img.currentSrc || img.src;
      boxImg.alt = img.alt || '';
      const caption = captionFor(img);
      boxCaption.textContent = caption;
      boxCaption.hidden = !caption;
      box.setAttribute('aria-label', caption || img.alt || 'Enlarged image');
      box.hidden = false;
      document.documentElement.classList.add('lightbox-open');
      requestAnimationFrame(() => box.classList.add('is-open'));
      closeBtn.focus();
    }

    function closeLightbox() {
      if (box.hidden) return;
      box.classList.remove('is-open');
      box.hidden = true;
      boxImg.removeAttribute('src');
      document.documentElement.classList.remove('lightbox-open');
      if (opener) opener.focus();
      opener = null;
    }

    zoomables.forEach(img => {
      img.classList.add('zoomable');
      img.tabIndex = 0;
      img.setAttribute('role', 'button');
      img.setAttribute('aria-haspopup', 'dialog');
      img.setAttribute('aria-label', 'Enlarge image: ' + (captionFor(img) || img.alt || 'artwork'));
      img.addEventListener('click', () => openLightbox(img));
      img.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openLightbox(img);
        }
      });
    });

    closeBtn.addEventListener('click', closeLightbox);
    // Clicking anywhere outside the picture itself closes it
    box.addEventListener('click', e => {
      if (e.target !== boxImg) closeLightbox();
    });
    document.addEventListener('keydown', e => {
      if (box.hidden) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        closeLightbox();
      } else if (e.key === 'Tab') {
        // The close button is the only control, so keep focus on it
        e.preventDefault();
        closeBtn.focus();
      }
    });
  }

})();
