/* ========================================
   KOTONOHA FACTORY - Main Script
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {

  // ----------------------------------------
  // Hamburger Menu
  // ----------------------------------------
  const hamburger = document.getElementById('hamburger');
  const navList = document.getElementById('navList');

  if (hamburger && navList) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navList.classList.toggle('open');
    });

    // Close menu when a link is clicked
    navList.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navList.classList.remove('open');
      });
    });
  }

  // ----------------------------------------
  // Scroll Fade-in Animation
  // ----------------------------------------
  const fadeElements = document.querySelectorAll('.fade-in');

  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -60px 0px',
    threshold: 0.1
  };

  const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        fadeObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  fadeElements.forEach(el => fadeObserver.observe(el));

  // ----------------------------------------
  // Works Filter (works.html)
  // ----------------------------------------
  const filterBtns = document.querySelectorAll('.filter-btn');
  const workCards = document.querySelectorAll('.work-card[data-category]');

  if (filterBtns.length > 0 && workCards.length > 0) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        // Update active button
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.dataset.filter;

        workCards.forEach(card => {
          if (filter === 'all' || card.dataset.category === filter) {
            card.style.display = '';
            // Re-trigger fade-in
            requestAnimationFrame(() => {
              card.classList.add('visible');
            });
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }

  // ----------------------------------------
  // Header background on scroll
  // ----------------------------------------
  const header = document.querySelector('.header');

  if (header) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        header.style.background = 'rgba(10, 10, 10, 0.98)';
      } else {
        header.style.background = 'rgba(10, 10, 10, 0.92)';
      }
    }, { passive: true });
  }

});
