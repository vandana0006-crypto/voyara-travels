// Voyara Travels - main JS
document.addEventListener('DOMContentLoaded', () => {
  // Mobile nav toggle
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', () => links.classList.toggle('open'));
  }

  // Highlight active link by URL
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href').split('/').pop();
    if (href === path) a.classList.add('active');
  });

  // Fade-in on scroll
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.15 });
  document.querySelectorAll('.fade-in').forEach(el => io.observe(el));

  // Destination filters
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('[data-category]');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.filter;
      cards.forEach(c => {
        const match = cat === 'all' || c.dataset.category.includes(cat);
        c.style.display = match ? '' : 'none';
      });
    });
  });

  // Search bar (home)
  const searchForm = document.querySelector('#search-form');
  if (searchForm) {
    searchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const q = searchForm.querySelector('input').value.trim();
      if (q) window.location.href = `pages/destinations.html?q=${encodeURIComponent(q)}`;
    });
  }

  // Contact form
  const contactForm = document.querySelector('#contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const status = document.querySelector('#form-status');
      status.textContent = 'Thank you! We will contact you within 24 hours.';
      status.style.color = 'var(--teal)';
      contactForm.reset();
    });
  }

  // Book Now
  document.querySelectorAll('.book-btn').forEach(b => {
    b.addEventListener('click', (e) => {
      const dest = e.target.dataset.dest || 'this destination';
      alert(`Great choice! Redirecting you to book ${dest}.`);
    });
  });
});
