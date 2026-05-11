/* =========================================================
   BELOW THE SURFACE — app.js
   - Scroll-triggered reveal animations
   - Smart nav (hides on scroll down, shows on scroll up)
   - Smooth scroll for anchor links
   ========================================================= */

(function () {
  'use strict';

  // ----- 1. Reveal-on-scroll using IntersectionObserver -----
  const revealEls = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target); // animate once, then stop watching
          }
        });
      },
      {
        threshold: 0.12,        // fire when ~12% of element is visible
        rootMargin: '0px 0px -60px 0px'
      }
    );

    revealEls.forEach((el) => observer.observe(el));
  } else {
    // Fallback: show everything immediately
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // ----- 2. Hide nav on scroll-down, show on scroll-up -----
  const nav = document.querySelector('.nav');
  let lastScrollY = window.scrollY;
  let ticking = false;

  function updateNav() {
    const currentY = window.scrollY;

    // Always show near the top of the page
    if (currentY < 80) {
      nav.style.transform = 'translateY(0)';
      nav.style.opacity = '1';
    } else if (currentY > lastScrollY) {
      // Scrolling down — hide
      nav.style.transform = 'translateY(-110%)';
      nav.style.opacity = '0';
    } else {
      // Scrolling up — show
      nav.style.transform = 'translateY(0)';
      nav.style.opacity = '1';
    }

    lastScrollY = currentY;
    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(updateNav);
      ticking = true;
    }
  }, { passive: true });

  // ----- 3. Smooth-scroll for nav links (extra offset for fixed nav) -----
  const navLinks = document.querySelectorAll('a[href^="#"]');

  navLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      if (targetId === '#' || targetId.length < 2) return;

      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();

      const navHeight = nav ? nav.offsetHeight : 0;
      const targetTop =
        target.getBoundingClientRect().top + window.scrollY - navHeight - 20;

      window.scrollTo({
        top: targetTop,
        behavior: 'smooth'
      });
    });
  });

  // ----- 4. Graceful image-load fade-in -----
  const images = document.querySelectorAll('.location__image');

  images.forEach((img) => {
    img.style.opacity = '0';
    img.style.transition = 'opacity 0.7s ease';

    const showImage = () => { img.style.opacity = '1'; };

    if (img.complete && img.naturalWidth > 0) {
      // Already loaded (from cache)
      showImage();
    } else {
      img.addEventListener('load', showImage);
      // If the image fails (missing file), still reveal so the gradient placeholder shows nicely
      img.addEventListener('error', () => {
        img.style.opacity = '0'; // keep the gradient visible
      });
    }
  });
})();
