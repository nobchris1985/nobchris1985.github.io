/* ═══════════════════════════════════════════════
   pages.js — shared script for all inner pages
═══════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  // ── Mobile nav ──────────────────────────────
  const hamburger = document.getElementById('hamburger');
  const mainNav   = document.getElementById('mainNav');

  if (hamburger && mainNav) {
    const backdrop = document.createElement('div');
    backdrop.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:499;display:none;';
    document.body.appendChild(backdrop);

    const closeBtn = document.createElement('button');
    closeBtn.innerHTML = '&times;';
    closeBtn.style.cssText = 'font-size:1.8rem;line-height:1;color:var(--ug-blue,#153D6F);margin-bottom:1rem;padding:.2rem .4rem;display:none;';
    mainNav.prepend(closeBtn);

    let open = false;
    const openNav = () => {
      mainNav.classList.add('mobile-open');
      backdrop.style.display = 'block';
      closeBtn.style.display = 'block';
      document.body.style.overflow = 'hidden';
      open = true;
    };
    const closeNav = () => {
      mainNav.classList.remove('mobile-open');
      backdrop.style.display = 'none';
      closeBtn.style.display = 'none';
      document.body.style.overflow = '';
      open = false;
    };

    hamburger.addEventListener('click', () => open ? closeNav() : openNav());
    closeBtn.addEventListener('click', closeNav);
    backdrop.addEventListener('click', closeNav);
    mainNav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { if (open) closeNav(); }));
  }

  // ── Sticky header shadow ─────────────────────
  const hdr = document.getElementById('siteHeader');
  if (hdr) {
    window.addEventListener('scroll', () => hdr.classList.toggle('scrolled', window.scrollY > 8));
  }

  // ── Smooth scroll ────────────────────────────
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href');
      if (id === '#') return;
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        const offset = hdr ? hdr.offsetHeight : 0;
        window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - offset - 12, behavior: 'smooth' });
      }
    });
  });

  // ── FAQ accordion ────────────────────────────
  document.querySelectorAll('.faq-item').forEach(item => {
    const btn = item.querySelector('.faq-q');
    if (btn) btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });

  // ── Forms search (forms-documents.html) ─────
  window.filterForms = function () {
    const q = (document.getElementById('formsSearch')?.value || '').toLowerCase().trim();
    document.querySelectorAll('.form-item').forEach(item => {
      const name = (item.dataset.name || '') + ' ' + (item.querySelector('h4')?.textContent || '');
      item.classList.toggle('form-item--hidden', q !== '' && !name.toLowerCase().includes(q));
    });
    // show/hide section headers if all items hidden
    document.querySelectorAll('.page-section').forEach(sec => {
      const items = sec.querySelectorAll('.form-item');
      if (!items.length) return;
      const anyVisible = [...items].some(i => !i.classList.contains('form-item--hidden'));
      sec.style.display = q !== '' && !anyVisible ? 'none' : '';
    });
  };

  // ── IT ticket form ───────────────────────────
  window.handleTicketSubmit = function (e) {
    e.preventDefault();
    const btn = e.target.querySelector('button[type="submit"]');
    btn.textContent = 'Submitting…';
    btn.disabled = true;
    setTimeout(() => {
      document.getElementById('ticketSuccess').style.display = 'block';
      e.target.reset();
      btn.textContent = 'Submit Ticket';
      btn.disabled = false;
    }, 1400);
  };

  // ── Entrance animations ──────────────────────
  const style = document.createElement('style');
  style.textContent = `
    .link-card, .form-item, .email-login-card, .news-item, .faq-item {
      opacity: 0; transform: translateY(14px);
      transition: opacity .45s ease, transform .45s ease;
    }
    .link-card.vis, .form-item.vis, .email-login-card.vis, .news-item.vis, .faq-item.vis {
      opacity: 1; transform: translateY(0);
    }
  `;
  document.head.appendChild(style);

  const obs = new IntersectionObserver(entries => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add('vis'), i * 45);
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.07 });

  document.querySelectorAll('.link-card, .form-item, .email-login-card, .faq-item').forEach(el => obs.observe(el));
});
