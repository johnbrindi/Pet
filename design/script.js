/* ============================================================
   SHELTIE PAWS OF PROMISE — script.js
   ============================================================ */

(function () {
  'use strict';

  /* ─── DOM REFS ─── */
  const navbar      = document.getElementById('navbar');
  const hamburger   = document.getElementById('hamburger');
  const navLinks    = document.getElementById('navLinks');
  const heroSlider  = document.getElementById('heroSlider');
  const heroDots    = document.getElementById('heroDots');
  const backToTop   = document.getElementById('backToTop');
  const puppiesGrid = document.getElementById('puppiesGrid');
  const filterBtns  = document.querySelectorAll('.filter-btn');
  const contactForm = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');
  const carouselTrack = document.getElementById('carouselTrack');

  /* ================================================================
     1. NAVBAR — scroll + hamburger
  ================================================================ */
  function handleNavScroll() {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    const isOpen = navLinks.classList.contains('open');
    hamburger.setAttribute('aria-expanded', isOpen);
    // Animate hamburger to X
    const spans = hamburger.querySelectorAll('span');
    if (isOpen) {
      spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
    } else {
      spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    }
  });

  // Close nav on link click
  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    });
  });

  // Active link on scroll
  function updateActiveLink() {
    const sections = document.querySelectorAll('section[id]');
    let current = '';
    sections.forEach(sec => {
      const top = sec.getBoundingClientRect().top;
      if (top <= 100) current = sec.id;
    });
    document.querySelectorAll('.nav-link').forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) link.classList.add('active');
    });
  }


  /* ================================================================
     2. HERO SLIDER
  ================================================================ */
  const slides = heroSlider ? heroSlider.querySelectorAll('.hero-slide') : [];
  const dots   = heroDots   ? heroDots.querySelectorAll('.dot')         : [];
  let currentSlide = 0;
  let slideTimer;

  function goToSlide(index) {
    slides[currentSlide].classList.remove('active');
    dots[currentSlide].classList.remove('active');
    currentSlide = (index + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
  }

  function nextSlide() { goToSlide(currentSlide + 1); }

  function startSlider() {
    slideTimer = setInterval(nextSlide, 5000);
  }

  if (slides.length > 0) {
    dots.forEach(dot => {
      dot.addEventListener('click', () => {
        clearInterval(slideTimer);
        goToSlide(parseInt(dot.dataset.index));
        startSlider();
      });
    });
    startSlider();
  }


  /* ================================================================
     3. INFINITE CAROUSEL — duplicate items for seamless loop
  ================================================================ */
  if (carouselTrack) {
    const items = carouselTrack.innerHTML;
    // Duplicate 3× for smooth infinite loop
    carouselTrack.innerHTML = items + items + items;
  }


  /* ================================================================
     4. HERO CONTENT REVEAL on page load
  ================================================================ */
  window.addEventListener('load', () => {
    const reveals = document.querySelectorAll('.hero .reveal');
    reveals.forEach((el, i) => {
      setTimeout(() => el.classList.add('visible'), 300 + i * 180);
    });
  });


  /* ================================================================
     5. SCROLL ANIMATIONS — IntersectionObserver
  ================================================================ */
  const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Stagger sibling cards
        const siblings = entry.target.parentElement.querySelectorAll('.fade-in');
        siblings.forEach((sib, i) => {
          setTimeout(() => sib.classList.add('visible'), i * 100);
        });
        fadeObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.fade-in').forEach(el => fadeObserver.observe(el));


  /* ================================================================
     6. BACK TO TOP BUTTON
  ================================================================ */
  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }


  /* ================================================================
     7. PUPPY FILTER
  ================================================================ */
  if (filterBtns.length > 0 && puppiesGrid) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.dataset.filter;
        const cards = puppiesGrid.querySelectorAll('.puppy-card');
        cards.forEach(card => {
          if (filter === 'all' || card.dataset.status === filter) {
            card.classList.remove('hidden');
            card.style.animation = 'fadeInUp 0.4s ease forwards';
          } else {
            card.classList.add('hidden');
          }
        });
      });
    });
  }


  /* ================================================================
     8. CONTACT FORM
  ================================================================ */
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;
      submitBtn.textContent = 'Sending…';
      submitBtn.disabled = true;

      // Simulate API call
      setTimeout(() => {
        contactForm.style.display = 'none';
        if (formSuccess) formSuccess.style.display = 'block';
      }, 1500);
    });
  }


  /* ================================================================
     9. UNIFIED SCROLL HANDLER
  ================================================================ */
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        handleNavScroll();
        updateActiveLink();
        // Back to top visibility
        if (backToTop) {
          if (window.scrollY > 500) {
            backToTop.classList.add('visible');
          } else {
            backToTop.classList.remove('visible');
          }
        }
        ticking = false;
      });
      ticking = true;
    }
  });

  // Run once on load
  handleNavScroll();
  updateActiveLink();


  /* ================================================================
     10. SMOOTH ANCHOR SCROLLING (already handled by CSS scroll-behavior,
         this adds fallback + offset for fixed nav)
  ================================================================ */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const navHeight = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h'));
        const top = target.getBoundingClientRect().top + window.scrollY - navHeight;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });


  /* ================================================================
     11. LAZY IMAGE LOADING (native + polyfill)
  ================================================================ */
  if ('loading' in HTMLImageElement.prototype) {
    // Browser supports native lazy loading — already set via HTML attr
  } else {
    // Fallback: IntersectionObserver for images
    const lazyImages = document.querySelectorAll('img[loading="lazy"]');
    const imageObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          if (img.dataset.src) img.src = img.dataset.src;
          imageObserver.unobserve(img);
        }
      });
    });
    lazyImages.forEach(img => imageObserver.observe(img));
  }


  /* ================================================================
     12. FEATURE CARDS — subtle parallax tilt on hover
  ================================================================ */
  document.querySelectorAll('.feature-card, .puppy-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top  - rect.height / 2;
      const tiltX = (y / rect.height * 2).toFixed(2);
      const tiltY = (-(x / rect.width * 2)).toFixed(2);
      card.style.transform = `translateY(-8px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  console.log('🐾 Sheltie Paws of Promise — Site loaded with love.');
})();
