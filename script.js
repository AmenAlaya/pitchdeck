document.addEventListener('DOMContentLoaded', () => {

  // --- MOBILE NAV ---
  const hamburger = document.getElementById('hamburger-btn');
  const navList = document.getElementById('nav-links-list');
  hamburger.addEventListener('click', () => {
    navList.classList.toggle('open');
  });

  // --- SCROLL SPY ---
  const navLinks = document.querySelectorAll('.nav-link[data-section]');
  const sections = document.querySelectorAll('section[id]');

  const onScroll = () => {
    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 100) current = sec.id;
    });
    navLinks.forEach(a => {
      a.classList.toggle('active', a.dataset.section === current);
    });

    // Sticky nav shadow
    const nav = document.getElementById('main-nav');
    nav.style.boxShadow = window.scrollY > 10 ? '0 2px 24px rgba(0,0,0,0.6)' : 'none';
  };

  window.addEventListener('scroll', onScroll, { passive: true });

  // --- REVEAL ON SCROLL ---
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  reveals.forEach(el => observer.observe(el));

  // --- FUNDING BAR ANIMATION ---
  const barObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fills = entry.target.querySelectorAll('.funding-fill');
        fills.forEach(fill => {
          const target = fill.style.width;
          fill.style.width = '0%';
          setTimeout(() => { fill.style.transition = 'width 1.2s ease'; fill.style.width = target; }, 200);
        });
        barObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });
  const pitchBlock = document.querySelector('.funding-breakdown');
  if (pitchBlock) barObserver.observe(pitchBlock);

  // --- TITLE GLITCH ---
  const title = document.querySelector('.hero-title');
  if (title) {
    setInterval(() => {
      if (Math.random() < 0.15) {
        title.style.textShadow = '2px 0 #c0392b, -2px 0 #1a4a1a, 0 0 60px rgba(192,57,43,0.5)';
        setTimeout(() => {
          title.style.textShadow = '';
        }, 120);
      }
    }, 3000);
  }

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        navList.classList.remove('open');
        window.scrollTo({ top: target.offsetTop - 64, behavior: 'smooth' });
      }
    });
  });

});
