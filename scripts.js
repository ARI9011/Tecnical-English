 // Alternate left/right
  const milestones = document.querySelectorAll('.milestone');
  milestones.forEach((m, i) => m.classList.add(i % 2 === 0 ? 'left' : 'right'));

  // Scroll reveal
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });
  milestones.forEach(m => observer.observe(m));

  // Smooth scroll nav
  document.querySelectorAll('.stage-nav a').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      const target = document.querySelector(link.getAttribute('href'));
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });