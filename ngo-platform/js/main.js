/* NGO Trust Platform — Main JS */
document.addEventListener('DOMContentLoaded', () => {
  // Header scroll
  const header = document.querySelector('.site-header');
  window.addEventListener('scroll', () => {
    if (header) header.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });

  // Mobile nav
  const hamburger = document.querySelector('.hamburger');
  const mobileNav = document.querySelector('.mobile-nav');
  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      mobileNav.classList.toggle('open');
      document.body.style.overflow = mobileNav.classList.contains('open') ? 'hidden' : '';
    });
    mobileNav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      mobileNav.classList.remove('open'); document.body.style.overflow = '';
    }));
  }

  // Reveal on scroll
  const obs = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
  }), { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => obs.observe(el));

  // Animated counters
  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-target') || '0', 10);
    const suffix = el.getAttribute('data-suffix') || '';
    const prefix = el.getAttribute('data-prefix') || '';
    const duration = 2000; let start = null;
    const step = ts => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      const ease = 1 - Math.pow(1 - p, 3);
      el.textContent = prefix + Math.floor(ease * target).toLocaleString('en-IN') + suffix;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
  const cObs = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { animateCounter(e.target); cObs.unobserve(e.target); }
  }), { threshold: 0.3 });
  document.querySelectorAll('.counter').forEach(c => cObs.observe(c));

  // Progress bars
  const fillObs = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.style.width = e.target.getAttribute('data-width') + '%'; fillObs.unobserve(e.target); }
  }), { threshold: 0.3 });
  document.querySelectorAll('.progress-fill[data-width]').forEach(f => fillObs.observe(f));

  // Amount selector
  document.querySelectorAll('.amount-options').forEach(wrap => {
    wrap.querySelectorAll('.amount-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        wrap.querySelectorAll('.amount-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const inp = document.getElementById('customAmount');
        if (inp) inp.value = btn.getAttribute('data-amount') || '';
      });
    });
  });

  // Tabs
  document.querySelectorAll('.tab-nav [data-tab]').forEach(btn => {
    btn.addEventListener('click', () => {
      const wrap = btn.closest('.tabs-wrapper');
      if (!wrap) return;
      wrap.querySelectorAll('[data-tab]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      wrap.querySelectorAll('.tab-panel').forEach(p =>
        p.classList.toggle('active', p.getAttribute('data-panel') === btn.getAttribute('data-tab')));
    });
  });

  // Forms
  ['donateForm','volunteerForm'].forEach(id => {
    const f = document.getElementById(id);
    if (!f) return;
    f.addEventListener('submit', e => {
      e.preventDefault();
      const s = document.getElementById(id.replace('Form','Success'));
      if (s) { f.style.display = 'none'; s.style.display = 'block'; s.scrollIntoView({ behavior:'smooth' }); }
    });
  });
  const cf = document.getElementById('contactForm');
  if (cf) cf.addEventListener('submit', e => {
    e.preventDefault();
    const btn = cf.querySelector('[type=submit]');
    btn.textContent = '✓ Message Sent! We\'ll reply soon.';
    btn.style.background = 'var(--green-500)'; btn.disabled = true;
  });

  // Active nav
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(l => {
    if (l.getAttribute('href') === page) l.classList.add('active');
  });

  // Map filter
  document.querySelectorAll('.map-filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.map-filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });
});
