/* ============================================================
   CREO MEDIA — SHARED JS
   ============================================================ */

// ── Cursor ─────────────────────────────────────────────────
(function() {
  const dot = document.querySelector('.cursor');
  const ring = document.querySelector('.cursor-ring');
  if (!dot) return;
  let mx = 0, my = 0, rx = 0, ry = 0;

  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    dot.style.left = mx + 'px';
    dot.style.top  = my + 'px';
  });

  function animRing() {
    rx += (mx - rx) * 0.12;
    ry += (my - ry) * 0.12;
    if (ring) { ring.style.left = rx + 'px'; ring.style.top = ry + 'px'; }
    requestAnimationFrame(animRing);
  }
  animRing();

  document.querySelectorAll('a,button,[data-cursor]').forEach(el => {
    el.addEventListener('mouseenter', () => dot.classList.add('expand'));
    el.addEventListener('mouseleave', () => dot.classList.remove('expand'));
  });
})();

// ── Loader ─────────────────────────────────────────────────
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.querySelector('.loader');
    if (loader) loader.classList.add('done');
  }, 1800);
});

// ── Nav Scroll ─────────────────────────────────────────────
(function() {
  const nav = document.querySelector('nav');
  if (!nav) return;
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });
})();

// ── Active Nav Link ─────────────────────────────────────────
(function() {
  const links = document.querySelectorAll('.nav-links a');
  const path = window.location.pathname.split('/').pop() || 'index.html';
  links.forEach(a => {
    if (a.getAttribute('href') === path) a.classList.add('active');
  });
})();

// ── Hamburger ──────────────────────────────────────────────
(function() {
  const btn = document.querySelector('.hamburger');
  const menu = document.querySelector('.mobile-menu');
  if (!btn || !menu) return;
  btn.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    btn.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });
  menu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      menu.classList.remove('open');
      btn.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      menu.classList.remove('open');
      btn.classList.remove('open');
      document.body.style.overflow = '';
    }
  });
})();

// ── Scroll Reveal ──────────────────────────────────────────
(function() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
  }, { threshold: 0.08 });
  els.forEach(el => io.observe(el));
})();

// ── Back to Top ────────────────────────────────────────────
(function() {
  const btn = document.querySelector('.back-top');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 300);
  }, { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
})();

// ── Cookie Bar ─────────────────────────────────────────────
(function() {
  if (!localStorage.getItem('creo_cookies')) {
    setTimeout(() => {
      const bar = document.getElementById('cookieBar');
      if (bar) bar.classList.add('show');
    }, 3500);
  }
})();

function acceptCookies() {
  localStorage.setItem('creo_cookies', 'accepted');
  const bar = document.getElementById('cookieBar');
  if (bar) bar.classList.remove('show');
}
function dismissCookies() {
  localStorage.setItem('creo_cookies', 'dismissed');
  const bar = document.getElementById('cookieBar');
  if (bar) bar.classList.remove('show');
}


// ── Showreel Modal ───────────────────────────────────────────
function showShowreel() {
  // Create modal
  const modal = document.createElement('div');
  modal.style.cssText = `
    position: fixed; inset: 0; background: rgba(0,0,0,0.9); z-index: 10000;
    display: flex; align-items: center; justify-content: center;
    opacity: 0; transition: opacity 0.3s;
  `;
  
  modal.innerHTML = `
    <div style="position: relative; max-width: 90%; max-height: 90%;">
      <button onclick="this.parentElement.parentElement.remove()" style="
        position: absolute; top: -40px; right: 0; background: none; 
        border: none; color: white; font-size: 32px; cursor: pointer;
      ">×</button>
      <div style="
        background: var(--ink); color: white; padding: 60px 40px;
        text-align: center; border-radius: 8px;
      ">
        <h3 style="font-family: 'Bebas Neue'; font-size: 36px; margin-bottom: 20px;">
          CREO SHOWREEL
        </h3>
        <p style="margin-bottom: 30px; color: var(--dust);">
          See how we've transformed Namibian brands with compelling content and strategic digital management.
        </p>
        <div style="
          background: #000; height: 400px; display: flex; align-items: center; justify-content: center;
          border-radius: 4px; margin-bottom: 30px;
        ">
          <p style="color: var(--ember); font-size: 18px;">
            🎬 Showreel Video Coming Soon
          </p>
        </div>
        <a href="pages/portfolio.html" class="btn-ember" style="display: inline-block;">
          View Our Work Instead →
        </a>
      </div>
    </div>
  `;
  
  document.body.appendChild(modal);
  setTimeout(() => modal.style.opacity = '1', 10);
}

// ── Counter Animation ──────────────────────────────────────
function animateCounter(el, target, duration = 1800) {
  const start = performance.now();
  const from = 0;
  function update(now) {
    const p = Math.min((now - start) / duration, 1);
    const ease = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.round(from + (target - from) * ease);
    if (p < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

(function() {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        animateCounter(e.target, parseInt(e.target.dataset.count));
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(el => io.observe(el));
})();
