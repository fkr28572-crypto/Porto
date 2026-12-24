/* ======================================================
   FADLI KURNIA RAMADHAN, S.Si. — PORTFOLIO INTERACTIONS
   ====================================================== */
(() => {
  const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* 1. Custom Cursor (Desktop fine pointer only) */
  if (isFinePointer) {
    const curEl = document.getElementById('cur');
    const curIn = document.getElementById('cur-inner');
    const curOut = document.getElementById('cur-outer');
    let mx = -100, my = -100, ox = -100, oy = -100;
    const trails = [];
    for (let i = 0; i < 8; i++) {
      const t = document.createElement('div');
      t.className = 'cur-trail';
      t.style.cssText = `width:${6 - i * 0.5}px;height:${6 - i * 0.5}px;opacity:${0.13 - i * 0.013};left:-100px;top:-100px;`;
      document.body.appendChild(t);
      trails.push(t);
    }
    let tPos = Array(8).fill({ x: -100, y: -100 });
    document.addEventListener('mousemove', e => {
      mx = e.clientX; my = e.clientY;
      curEl.style.left = mx + 'px'; curEl.style.top = my + 'px';
    });
    function animC() {
      ox += (mx - ox) * 0.14; oy += (my - oy) * 0.14;
      curOut.style.left = ox + 'px'; curOut.style.top = oy + 'px';
      tPos = [{ x: mx, y: my }, ...tPos.slice(0, 7)];
      tPos.forEach((p, i) => { trails[i].style.left = p.x + 'px'; trails[i].style.top = p.y + 'px'; });
      requestAnimationFrame(animC);
    }
    animC();
    document.querySelectorAll('a, button, .sk-tag, .ptab, .lead-card, .cert-card, .gi, .cv-page-card').forEach(el => {
      el.addEventListener('mouseenter', () => {
        curOut.style.width = '48px'; curOut.style.height = '48px'; curOut.style.opacity = '.65';
        curIn.style.transform = 'translate(-50%,-50%) scale(1.5)';
      });
      el.addEventListener('mouseleave', () => {
        curOut.style.width = '34px'; curOut.style.height = '34px'; curOut.style.opacity = '.4';
        curIn.style.transform = 'translate(-50%,-50%) scale(1)';
      });
    });
  }

  /* 2. Navigation & Mobile Overlay */
  const mainnav = document.getElementById('mainnav');
  const ham = document.getElementById('ham');
  const mobMenu = document.getElementById('mobMenu');
  const mobClose = document.getElementById('mobClose');

  const updateNav = () => mainnav.classList.toggle('scrolled', window.scrollY > 50);
  window.addEventListener('scroll', updateNav, { passive: true });
  updateNav();

  function setMobMenu(open) {
    mobMenu.classList.toggle('open', open);
    ham.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.style.overflow = open ? 'hidden' : '';
  }
  ham.addEventListener('click', () => setMobMenu(true));
  mobClose.addEventListener('click', () => setMobMenu(false));
  document.querySelectorAll('.mob-link').forEach(l => l.addEventListener('click', () => setMobMenu(false)));

  /* 3. Scroll Reveal (eager & hash-safe so nothing stays hidden) */
  const revealAllVisible = () => {
    const vh = window.innerHeight || 900;
    document.querySelectorAll('.reveal:not(.vis)').forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < vh + 120) el.classList.add('vis');
    });
  };
  const ro = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('vis');
        ro.unobserve(entry.target);
      }
    });
  }, { threshold: 0.01, rootMargin: '120px 0px' });
  document.querySelectorAll('.reveal').forEach(r => ro.observe(r));
  revealAllVisible();
  window.addEventListener('scroll', revealAllVisible, { passive: true });
  window.addEventListener('hashchange', () => setTimeout(revealAllVisible, 80));

  /* 4. Subtle Hero Parallax */
  const heroPhoto = document.querySelector('.hero-photo-img');
  window.addEventListener('scroll', () => {
    if (heroPhoto && window.innerWidth > 1120 && window.scrollY < window.innerHeight) {
      heroPhoto.style.transform = `translateY(${window.scrollY * 0.14}px) scale(1.03)`;
    }
  }, { passive: true });

  /* 6. Project Tabs */
  document.querySelectorAll('.ptab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.ptab').forEach(t => {
        t.classList.remove('on');
        t.setAttribute('aria-selected', 'false');
      });
      document.querySelectorAll('.ppanel').forEach(p => p.classList.remove('on'));
      tab.classList.add('on');
      tab.setAttribute('aria-selected', 'true');
      const target = document.getElementById(tab.dataset.t);
      if (target) target.classList.add('on');
    });
  });

  /* 7. CV Viewer Mode Toggle (HD Pages vs Interactive PDF) */
  const cvPagesGrid = document.getElementById('cvPagesGrid');
  const cvPdfFrame = document.getElementById('cvPdfFrame');
  document.querySelectorAll('.cv-tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.cv-tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const mode = btn.dataset.mode;
      if (mode === 'pdf') {
        cvPagesGrid.classList.add('hidden');
        cvPdfFrame.classList.add('active');
        if (!cvPdfFrame.getAttribute('src')) {
          cvPdfFrame.setAttribute('src', 'CV-Fadli-Kurnia-Ramadhan-2026.pdf#view=FitH');
        }
      } else {
        cvPdfFrame.classList.remove('active');
        cvPagesGrid.classList.remove('hidden');
      }
    });
  });

  /* 8. Full-Screen Lightbox Gallery */
  const lightbox = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxInfo = document.getElementById('lightboxInfo');
  const lightboxClose = document.getElementById('lightboxClose');

  function openLightbox(src, alt) {
    lightboxImg.src = src;
    lightboxImg.alt = alt || 'Preview';
    lightboxInfo.textContent = alt || '';
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
  function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.gallery-img, .cert-clickable, .cert-img img, .hki-img img, .cv-page-card img').forEach(img => {
    img.addEventListener('click', e => {
      e.preventDefault();
      openLightbox(img.src, img.alt);
    });
  });

  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      if (lightbox.classList.contains('active')) closeLightbox();
      if (mobMenu.classList.contains('open')) setMobMenu(false);
    }
  });
})();
