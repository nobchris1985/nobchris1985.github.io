/* ═══════════════════════════════════════════════════
   UG STS — script.js
═══════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  // ── Mobile nav toggle ─────────────────────────
  const hamburger = document.getElementById('hamburger');
  const mainNav   = document.getElementById('mainNav');
  let   navOpen   = false;

  // Inject close button for mobile nav
  const closeBtn = document.createElement('button');
  closeBtn.innerHTML = '&times;';
  closeBtn.style.cssText = 'font-size:1.8rem;line-height:1;color:#003082;margin-bottom:1rem;padding:.2rem .4rem;display:none;';
  closeBtn.setAttribute('aria-label', 'Close menu');
  mainNav.prepend(closeBtn);

  // Backdrop
  const backdrop = document.createElement('div');
  backdrop.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:499;display:none;';
  document.body.appendChild(backdrop);

  function openNav() {
    mainNav.classList.add('mobile-open');
    backdrop.style.display = 'block';
    closeBtn.style.display = 'block';
    document.body.style.overflow = 'hidden';
    navOpen = true;
  }
  function closeNav() {
    mainNav.classList.remove('mobile-open');
    backdrop.style.display = 'none';
    closeBtn.style.display = 'none';
    document.body.style.overflow = '';
    navOpen = false;
  }

  hamburger.addEventListener('click', () => navOpen ? closeNav() : openNav());
  closeBtn.addEventListener('click', closeNav);
  backdrop.addEventListener('click', closeNav);

  // Close on nav link click (mobile)
  mainNav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    if (navOpen) closeNav();
  }));


  // ── Active nav on scroll ──────────────────────
  const sections = document.querySelectorAll('section[id], div[id]');
  const navLinks = document.querySelectorAll('.main-nav__item > a');

  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        navLinks.forEach(l => {
          l.parentElement.classList.toggle(
            'main-nav__item--active',
            l.getAttribute('href') === `#${e.target.id}`
          );
        });
      }
    });
  }, { rootMargin: '-35% 0px -60% 0px' });

  sections.forEach(s => sectionObserver.observe(s));


  // ── Service tabs ──────────────────────────────
  const svcTabs   = document.querySelectorAll('.svc-tab');
  const svcPanels = document.querySelectorAll('.svc-panel');

  svcTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      svcTabs.forEach(t => t.classList.remove('svc-tab--active'));
      svcPanels.forEach(p => p.classList.remove('svc-panel--active'));

      tab.classList.add('svc-tab--active');
      const panel = document.getElementById(`panel-${tab.dataset.panel}`);
      if (panel) panel.classList.add('svc-panel--active');
    });
  });


  // ── FAQ accordion ─────────────────────────────
  document.querySelectorAll('.faq-item').forEach(item => {
    item.querySelector('.faq-q').addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });


  // ── Animated counters ─────────────────────────
  function animateCount(el) {
    const target = +el.dataset.target;
    const dur = 1800;
    const start = performance.now();
    function tick(now) {
      const p = Math.min((now - start) / dur, 1);
      const v = Math.round((1 - Math.pow(1 - p, 3)) * target);
      el.textContent = v.toLocaleString();
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { animateCount(e.target); counterObs.unobserve(e.target); }
    });
  }, { threshold: 0.6 });

  // Use a named reference
  const counterObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { animateCount(e.target); counterObs.unobserve(e.target); }
    });
  }, { threshold: 0.6 });

  document.querySelectorAll('.stat-item__num[data-target]').forEach(el => counterObs.observe(el));


  // ── Smooth scroll ─────────────────────────────
  const siteHeader = document.getElementById('siteHeader');
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href');
      if (id === '#') return;
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        const offset = siteHeader ? siteHeader.offsetHeight : 0;
        window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - offset - 8, behavior: 'smooth' });
      }
    });
  });


  // ── Contact form ──────────────────────────────
  window.handleContactSubmit = function(e) {
    e.preventDefault();
    const btn = e.target.querySelector('button[type="submit"]');
    const orig = btn.textContent;
    btn.textContent = 'Submitting…';
    btn.disabled = true;
    setTimeout(() => {
      document.getElementById('formSuccess').style.display = 'block';
      e.target.reset();
      btn.textContent = orig;
      btn.disabled = false;
    }, 1400);
  };


  // ── Entrance animations ───────────────────────
  const style = document.createElement('style');
  style.textContent = `
    .portal-card, .svc-card, .news-featured, .news-item, .faq-item {
      opacity: 0;
      transform: translateY(18px);
      transition: opacity .5s ease, transform .5s ease;
    }
    .portal-card.vis, .svc-card.vis, .news-featured.vis, .news-item.vis, .faq-item.vis {
      opacity: 1; transform: translateY(0);
    }
  `;
  document.head.appendChild(style);

  const visObs = new IntersectionObserver(entries => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add('vis'), i * 55);
        visObs.unobserve(e.target);
      }
    });
  }, { threshold: 0.08 });

  document.querySelectorAll('.portal-card, .svc-card, .news-featured, .news-item, .faq-item')
    .forEach(el => visObs.observe(el));

});
