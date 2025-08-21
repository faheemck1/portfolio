// Smooth scroll for in-page links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
  
  // Mobile menu toggle
  const toggle = document.querySelector('.menu-toggle');
  const navLinks = document.getElementById('nav-links');
  if (toggle) {
    toggle.addEventListener('click', () => {
      const expanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!expanded));
      navLinks.classList.toggle('show');
    });
  }
  
  // Footer year update
  document.getElementById('year').textContent = new Date().getFullYear();
  
  // Reveal panels accordion-style: only one open at a time
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      // Hide all panels
      document.querySelectorAll('.panel').forEach(panel => {
        panel.classList.add('hidden');
        panel.classList.remove('visible');
      });
      // Show clicked panel
      const targetId = link.getAttribute('href').replace('#', '');
      const section = document.getElementById(targetId);
      if (section) {
        section.classList.remove('hidden');
        setTimeout(() => section.classList.add('visible'), 100); // animate fade
      }
    });
  });
  
  // Intersection Observer to auto-animate sections on scroll
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        const children = entry.target.querySelectorAll('.stagger-container > *');
        children.forEach((el, i) => {
          setTimeout(() => el.classList.add('visible'), i * 150);
        });
      }
    });
  }, { threshold: 0.2 });
  
  // Observe all panels for scroll animations
  document.querySelectorAll('.panel').forEach(section => observer.observe(section));
  