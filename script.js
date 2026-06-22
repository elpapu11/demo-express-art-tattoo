/**
 * Express Art Tattoo — Microdemo Privada
 * Interacciones: navbar, scroll reveal, smooth scroll
 */

(function() {
  'use strict';

  // ---- Navbar Toggle ----
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', function() {
      this.classList.toggle('active');
      navMenu.classList.toggle('active');
      const expanded = this.getAttribute('aria-expanded') === 'true';
      this.setAttribute('aria-expanded', !expanded);
      document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    });

    // Close menu on link click
    navLinks.forEach(function(link) {
      link.addEventListener('click', function() {
        navToggle.classList.remove('active');
        navMenu.classList.remove('active');
        navToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }

  // ---- Navbar Background on Scroll ----
  const navbar = document.getElementById('navbar');
  let lastScroll = 0;

  function updateNavbar() {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 80) {
      navbar.style.background = 'rgba(5,4,61,0.95)';
      navbar.style.backdropFilter = 'blur(20px)';
    } else {
      navbar.style.background = 'rgba(5,4,61,0.85)';
      navbar.style.backdropFilter = 'blur(16px)';
    }

    lastScroll = currentScroll;
  }

  window.addEventListener('scroll', updateNavbar, { passive: true });

  // ---- Scroll Reveal Animation ----
  const revealElements = document.querySelectorAll(
    '.section-header, .service-card, .gallery-item, .step, .product-card, .faq-item, .ubicacion-card, .banner-cta, .promo-banner, .cta-final-content'
  );

  // Add reveal class
  revealElements.forEach(function(el) {
    el.classList.add('reveal');
  });

  const revealObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach(function(el) {
    revealObserver.observe(el);
  });

  // ---- Smooth Scroll for Anchor Links ----
  document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#') return;

      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const navHeight = navbar ? navbar.offsetHeight : 0;
        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // ---- Parallax Hero Effect (subtle) ----
  const heroImg = document.querySelector('.hero-img');
  if (heroImg) {
    window.addEventListener('scroll', function() {
      const scrolled = window.pageYOffset;
      if (scrolled < window.innerHeight) {
        heroImg.style.transform = 'translateY(' + (scrolled * 0.15) + 'px)';
      }
    }, { passive: true });
  }

  // ---- Active Nav Link on Scroll ----
  const sections = document.querySelectorAll('section[id]');

  function updateActiveLink() {
    const scrollPos = window.pageYOffset + 100;

    sections.forEach(function(section) {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(function(link) {
          link.style.color = '';
          if (link.getAttribute('href') === '#' + id) {
            link.style.color = 'var(--fucsia-intenso)';
          }
        });
      }
    });
  }

  window.addEventListener('scroll', updateActiveLink, { passive: true });

  // ---- Gallery Light Click (WhatsApp redirect on gallery items) ----
  const galleryItems = document.querySelectorAll('.gallery-item');
  galleryItems.forEach(function(item) {
    item.addEventListener('click', function() {
      window.open('https://wa.me/51910823280?text=Hola%20Express%20Art%20Tattoo%2C%20quiero%20cotizar%20un%20tattoo.%20Mi%20idea%20es%3A', '_blank', 'noopener,noreferrer');
    });
  });

})();
