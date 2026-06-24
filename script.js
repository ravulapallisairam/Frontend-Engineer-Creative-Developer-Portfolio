/* ═══════════════════════════════════════════════════════
   ALEX CHEN — PORTFOLIO JAVASCRIPT
   Production-grade interactive portfolio engine
═══════════════════════════════════════════════════════ */

'use strict';

/* ── Utilities ───────────────────────────────────────── */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
const raf = requestAnimationFrame;

const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (v, min, max) => Math.min(Math.max(v, min), max);

/* ── State ───────────────────────────────────────────── */
const state = {
  theme: localStorage.getItem('portfolio-theme') || 'dark',
  mouseX: 0,
  mouseY: 0,
  scrollY: 0,
  loaded: false,
  sliderIndex: 0,
  sliderTotal: 0,
};

/* ═══════════════════════════════════════════════════════
   1. LOADING SCREEN
═══════════════════════════════════════════════════════ */
(function initLoader() {
  const screen = $('#loading-screen');
  const bar = $('#loaderBar');
  if (!screen) return;

  let progress = 0;
  const interval = setInterval(() => {
    progress += Math.random() * 15;
    if (progress >= 100) {
      progress = 100;
      clearInterval(interval);
      setTimeout(() => {
        screen.classList.add('loaded');
        state.loaded = true;
        document.dispatchEvent(new Event('portfolio:loaded'));
      }, 400);
    }
    bar.style.width = progress + '%';
  }, 80);
})();

/* ═══════════════════════════════════════════════════════
   2. THEME
═══════════════════════════════════════════════════════ */
function initTheme() {
  const html = document.documentElement;
  html.setAttribute('data-theme', state.theme);

  const btn = $('#themeToggle');
  if (!btn) return;

  btn.addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', state.theme);
    localStorage.setItem('portfolio-theme', state.theme);
    showToast(state.theme === 'dark' ? '🌙 Dark mode' : '☀️ Light mode', 'info');
  });
}

/* ═══════════════════════════════════════════════════════
   3. CUSTOM CURSOR
═══════════════════════════════════════════════════════ */
function initCursor() {
  if (window.matchMedia('(pointer: coarse)').matches) return;

  const dot = $('.cursor-dot');
  const ring = $('.cursor-ring');
  if (!dot || !ring) return;

  let dotX = 0, dotY = 0;
  let ringX = 0, ringY = 0;

  document.addEventListener('mousemove', (e) => {
    state.mouseX = e.clientX;
    state.mouseY = e.clientY;
  });

  function animateCursor() {
    dotX = lerp(dotX, state.mouseX, 0.85);
    dotY = lerp(dotY, state.mouseY, 0.85);
    ringX = lerp(ringX, state.mouseX, 0.15);
    ringY = lerp(ringY, state.mouseY, 0.15);

    dot.style.left = dotX + 'px';
    dot.style.top = dotY + 'px';
    ring.style.left = ringX + 'px';
    ring.style.top = ringY + 'px';

    raf(animateCursor);
  }

  raf(animateCursor);

  // Hover states
  const hoverTargets = 'a, button, [role="button"], input, select, textarea, .glass-card, .project-card, .service-card';
  
  document.addEventListener('mouseover', (e) => {
    if (e.target.closest(hoverTargets)) {
      document.body.classList.add('cursor-hover');
    }
  });

  document.addEventListener('mouseout', (e) => {
    if (e.target.closest(hoverTargets)) {
      document.body.classList.remove('cursor-hover');
    }
  });

  // Trail
  const trailContainer = $('#cursorTrailContainer');
  const trailPoints = [];
  const MAX_TRAIL = 8;

  document.addEventListener('mousemove', () => {
    const point = document.createElement('div');
    point.className = 'cursor-trail-point';
    point.style.cssText = `
      position: fixed;
      width: 4px;
      height: 4px;
      background: var(--accent-violet);
      border-radius: 50%;
      left: ${state.mouseX}px;
      top: ${state.mouseY}px;
      transform: translate(-50%, -50%);
      pointer-events: none;
      opacity: 0.6;
      transition: opacity 0.3s;
      mix-blend-mode: screen;
      z-index: 998;
    `;
    document.body.appendChild(point);
    trailPoints.push(point);

    if (trailPoints.length > MAX_TRAIL) {
      const old = trailPoints.shift();
      old.remove();
    }

    trailPoints.forEach((p, i) => {
      p.style.opacity = (i / trailPoints.length) * 0.4;
      p.style.transform = `translate(-50%, -50%) scale(${i / trailPoints.length})`;
    });

    setTimeout(() => {
      point.style.opacity = '0';
      setTimeout(() => point.remove(), 300);
    }, 100);
  });
}

/* ═══════════════════════════════════════════════════════
   4. MAGNETIC BUTTONS
═══════════════════════════════════════════════════════ */
function initMagneticButtons() {
  if (window.matchMedia('(pointer: coarse)').matches) return;

  $$('.magnetic-btn').forEach((btn) => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) * 0.25;
      const dy = (e.clientY - cy) * 0.25;
      btn.style.transform = `translate(${dx}px, ${dy}px)`;
    });

    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });
}

/* ═══════════════════════════════════════════════════════
   5. RIPPLE EFFECT
═══════════════════════════════════════════════════════ */
function initRipple() {
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.btn-primary, .btn-ghost');
    if (!btn) return;

    const rect = btn.getBoundingClientRect();
    const ripple = document.createElement('span');
    ripple.className = 'ripple';
    ripple.style.left = (e.clientX - rect.left) + 'px';
    ripple.style.top = (e.clientY - rect.top) + 'px';
    btn.appendChild(ripple);

    setTimeout(() => ripple.remove(), 600);
  });
}

/* ═══════════════════════════════════════════════════════
   6. NAVBAR
═══════════════════════════════════════════════════════ */
function initNavbar() {
  const navbar = $('#navbar');
  if (!navbar) return;

  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    state.scrollY = scrollY;

    navbar.classList.toggle('scrolled', scrollY > 60);

    // Scroll progress
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = (scrollY / docHeight) * 100;
    const bar = $('#scroll-bar');
    if (bar) bar.style.width = pct + '%';

    // Back to top
    const btt = $('#backToTop');
    if (btt) {
      if (scrollY > 600) {
        btt.hidden = false;
      } else {
        btt.hidden = true;
      }
    }

    lastScroll = scrollY;
    updateActiveNavLink();
  });

  // Mobile menu
  const menuBtn = $('#mobileMenuBtn');
  const drawer = $('#mobileDrawer');

  if (menuBtn && drawer) {
    menuBtn.addEventListener('click', () => {
      const isOpen = drawer.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    $$('.mobile-nav-link').forEach((link) => {
      link.addEventListener('click', () => {
        drawer.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', false);
        document.body.style.overflow = '';
      });
    });
  }
}

function updateActiveNavLink() {
  const sections = $$('section[id]');
  const navLinks = $$('.nav-link');

  let current = '';
  sections.forEach((section) => {
    if (window.scrollY >= section.offsetTop - 120) {
      current = section.id;
    }
  });

  navLinks.forEach((link) => {
    link.classList.toggle('active', link.dataset.section === current);
  });
}

/* ═══════════════════════════════════════════════════════
   7. THREE.JS HERO CANVAS
═══════════════════════════════════════════════════════ */
function initHeroCanvas() {
  const canvas = $('#heroCanvas');
  if (!canvas || typeof THREE === 'undefined') return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.z = 5;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  // Star Particles
  const particleCount = 3000;
  const positions = new Float32Array(particleCount * 3);
  const colors = new Float32Array(particleCount * 3);
  const sizes = new Float32Array(particleCount);

  const colorPalette = [
    [0.49, 0.23, 0.93],  // violet
    [0.02, 0.71, 0.83],  // cyan
    [0.06, 0.73, 0.51],  // green
    [1.0, 1.0, 1.0],     // white
  ];

  for (let i = 0; i < particleCount; i++) {
    positions[i * 3]     = (Math.random() - 0.5) * 20;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 20;

    const col = colorPalette[Math.floor(Math.random() * colorPalette.length)];
    colors[i * 3]     = col[0];
    colors[i * 3 + 1] = col[1];
    colors[i * 3 + 2] = col[2];

    sizes[i] = Math.random() * 2 + 0.5;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

  const material = new THREE.PointsMaterial({
    size: 0.05,
    vertexColors: true,
    transparent: true,
    opacity: 0.85,
    sizeAttenuation: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });

  const particles = new THREE.Points(geometry, material);
  scene.add(particles);

  // Connection lines
  const linePositions = [];
  const lineGeometry = new THREE.BufferGeometry();
  for (let i = 0; i < 80; i++) {
    const x1 = (Math.random() - 0.5) * 12;
    const y1 = (Math.random() - 0.5) * 12;
    const z1 = (Math.random() - 0.5) * 6;
    const x2 = x1 + (Math.random() - 0.5) * 3;
    const y2 = y1 + (Math.random() - 0.5) * 3;
    const z2 = z1 + (Math.random() - 0.5) * 2;
    linePositions.push(x1, y1, z1, x2, y2, z2);
  }

  lineGeometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(linePositions), 3));
  const lineMaterial = new THREE.LineBasicMaterial({
    color: 0x7c3aed,
    transparent: true,
    opacity: 0.15,
    blending: THREE.AdditiveBlending,
  });
  const lines = new THREE.LineSegments(lineGeometry, lineMaterial);
  scene.add(lines);

  // Floating icosahedron
  const icoGeo = new THREE.IcosahedronGeometry(0.8, 1);
  const icoMat = new THREE.MeshBasicMaterial({
    color: 0x7c3aed,
    wireframe: true,
    transparent: true,
    opacity: 0.15,
  });
  const icosahedron = new THREE.Mesh(icoGeo, icoMat);
  icosahedron.position.set(2.5, 0, 0);
  scene.add(icosahedron);

  const icoGeo2 = new THREE.IcosahedronGeometry(0.5, 0);
  const icoMat2 = new THREE.MeshBasicMaterial({
    color: 0x06b6d4,
    wireframe: true,
    transparent: true,
    opacity: 0.15,
  });
  const icosahedron2 = new THREE.Mesh(icoGeo2, icoMat2);
  icosahedron2.position.set(-2.5, 1, -1);
  scene.add(icosahedron2);

  // Mouse influence
  let targetRotX = 0, targetRotY = 0;

  document.addEventListener('mousemove', (e) => {
    targetRotX = (e.clientY / window.innerHeight - 0.5) * 0.4;
    targetRotY = (e.clientX / window.innerWidth - 0.5) * 0.4;
  });

  const clock = new THREE.Clock();

  function animate() {
    raf(animate);
    const elapsed = clock.getElapsedTime();

    // Smooth rotation
    particles.rotation.x = lerp(particles.rotation.x, targetRotX, 0.02) + elapsed * 0.02;
    particles.rotation.y = lerp(particles.rotation.y, targetRotY, 0.02) + elapsed * 0.03;

    lines.rotation.x = particles.rotation.x * 0.5;
    lines.rotation.y = particles.rotation.y * 0.5;

    icosahedron.rotation.x = elapsed * 0.4;
    icosahedron.rotation.y = elapsed * 0.6;

    icosahedron2.rotation.x = -elapsed * 0.3;
    icosahedron2.rotation.y = elapsed * 0.5;

    // Parallax on scroll
    const scrollProgress = state.scrollY / window.innerHeight;
    camera.position.y = -scrollProgress * 2;

    renderer.render(scene, camera);
  }

  animate();

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });
}

/* ═══════════════════════════════════════════════════════
   8. GSAP SCROLL ANIMATIONS
═══════════════════════════════════════════════════════ */
function initScrollAnimations() {
  // Always make all cards visible immediately as a safe baseline
  // (prevents blank sections if GSAP/ScrollTrigger fails to load)
  const alwaysVisible = [
    '.glass-card', '.service-card', '.stat-item',
    '.timeline-card', '.contact-channel', '.achievement-card',
    '.section-header', '.about-content > *'
  ];
  alwaysVisible.forEach(sel => {
    $$(sel).forEach(el => {
      el.style.opacity = '1';
      el.style.transform = 'none';
    });
  });

  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

  try {
    gsap.registerPlugin(ScrollTrigger);
    if (typeof TextPlugin !== 'undefined') gsap.registerPlugin(TextPlugin);

    // Skills bars only — safe, no visibility risk
    $$('.skill-fill').forEach((fill) => {
      const pct = fill.dataset.pct;
      ScrollTrigger.create({
        trigger: fill,
        start: 'top 95%',
        onEnter: () => { fill.style.width = pct + '%'; },
      });
    });

    // Stats counter
    $$('.count-up').forEach((el) => {
      const target = +el.dataset.target;
      ScrollTrigger.create({
        trigger: el,
        start: 'top 95%',
        onEnter: () => {
          gsap.to({ value: 0 }, {
            value: target,
            duration: 2,
            ease: 'power2.out',
            onUpdate: function() {
              el.textContent = Math.round(this.targets()[0].value);
            },
          });
        },
      });
    });

    // Subtle fade-up for cards (from visible state, just slight movement)
    $$('.glass-card, .achievement-card').forEach((el) => {
      gsap.fromTo(el,
        { y: 20, opacity: 0.6 },
        {
          scrollTrigger: {
            trigger: el,
            start: 'top 92%',
            toggleActions: 'play none none none',
          },
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power3.out',
        }
      );
    });

  } catch(e) {
    console.warn('GSAP animation error:', e);
    // Already made visible above, so no blank sections
  }
}

/* ═══════════════════════════════════════════════════════
   9. AURORA MOUSE PARALLAX
═══════════════════════════════════════════════════════ */
function initAuroraParallax() {
  const blobs = $$('.aurora-blob');
  if (!blobs.length) return;

  let targetX = 0, targetY = 0;
  let currentX = 0, currentY = 0;

  document.addEventListener('mousemove', (e) => {
    targetX = (e.clientX / window.innerWidth - 0.5) * 2;
    targetY = (e.clientY / window.innerHeight - 0.5) * 2;
  });

  function animateBlobs() {
    currentX = lerp(currentX, targetX, 0.04);
    currentY = lerp(currentY, targetY, 0.04);

    blobs.forEach((blob, i) => {
      const speed = (i + 1) * 0.3;
      blob.style.transform = `translate(${currentX * speed * 20}px, ${currentY * speed * 20}px)`;
    });

    raf(animateBlobs);
  }

  raf(animateBlobs);
}

/* ═══════════════════════════════════════════════════════
   10. PROJECT FILTERS
═══════════════════════════════════════════════════════ */
function initProjectFilters() {
  const filterBtns = $$('.filter-btn');
  const cards = $$('.project-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      const filter = btn.dataset.filter;

      cards.forEach((card) => {
        const cats = (card.dataset.category || '').split(' ');
        const matches = filter === 'all' || cats.includes(filter);

        if (matches) {
          card.classList.remove('filtered-out');
          card.style.animation = 'none';
          card.offsetHeight; // reflow
          card.style.animation = 'scaleIn 0.4s cubic-bezier(0.16,1,0.3,1) forwards';
        } else {
          card.classList.add('filtered-out');
        }
      });
    });
  });
}

/* ═══════════════════════════════════════════════════════
   11. PROJECT MODAL
═══════════════════════════════════════════════════════ */
const projectData = {
  nova: {
    title: 'Nova — 3D Data Visualizer',
    emoji: '🌌',
    desc: 'Real-time WebGL data visualization engine. Custom GLSL shaders, 60fps with 100k+ data points. Used by hedge funds and data-driven startups.',
    tech: ['Three.js', 'GLSL', 'WebWorkers', 'D3.js'],
    link: 'https://github.com',
  },
  pulse: {
    title: 'Pulse — Analytics Dashboard',
    emoji: '📊',
    desc: 'Next-gen analytics platform for growth teams. 40+ interactive charts, real-time collaboration via WebSockets, and AI-driven insights.',
    tech: ['React', 'TypeScript', 'Recharts', 'Supabase'],
    link: 'https://github.com',
  },
  aurora: {
    title: 'Aurora — Generative Art',
    emoji: '🎨',
    desc: 'Procedurally generated WebGL artwork using Perlin noise functions. Each render is unique based on a seed. Minted as NFTs on Ethereum.',
    tech: ['WebGL', 'GLSL', 'Ethers.js', 'IPFS'],
    link: 'https://github.com',
  },
  craft: {
    title: 'Craft — UI Component Engine',
    emoji: '⚙️',
    desc: 'Open-source UI framework for animated interfaces with a declarative API, zero runtime overhead, and built-in motion design tokens.',
    tech: ['TypeScript', 'Vite', 'CSS Houdini', 'GSAP'],
    link: 'https://github.com',
  },
};

window.openModal = function(id) {
  const data = projectData[id];
  if (!data) return;

  const modal = $('#projectModal');
  const body = $('#modalBody');

  body.innerHTML = `
    <div style="margin-bottom:24px;font-size:40px">${data.emoji}</div>
    <h2 style="font-family:var(--font-display);font-size:22px;font-weight:700;color:var(--text-primary);margin-bottom:12px;letter-spacing:-0.5px">${data.title}</h2>
    <p style="color:var(--text-secondary);font-size:14.5px;line-height:1.7;margin-bottom:20px">${data.desc}</p>
    <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:28px">
      ${data.tech.map(t => `<span style="padding:5px 12px;background:var(--accent-glow);border:1px solid rgba(124,58,237,0.3);border-radius:99px;font-size:12px;color:var(--accent-violet-light)">${t}</span>`).join('')}
    </div>
    <a href="${data.link}" target="_blank" rel="noopener" class="btn-primary" style="display:inline-flex">
      <span class="btn-content">View on GitHub <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M7 17L17 7M7 7h10v10"/></svg></span>
    </a>
  `;

  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
};

window.closeModal = function() {
  const modal = $('#projectModal');
  modal.classList.add('hidden');
  document.body.style.overflow = '';
};

$('#projectModal')?.addEventListener('click', (e) => {
  if (e.target === e.currentTarget) closeModal();
});

/* ═══════════════════════════════════════════════════════
   12. TESTIMONIALS SLIDER
═══════════════════════════════════════════════════════ */
function initSlider() {
  const track = $('#testimonialsTrack');
  const dotsContainer = $('#sliderDots');
  const prevBtn = $('#prevBtn');
  const nextBtn = $('#nextBtn');
  if (!track) return;

  const cards = $$('.testimonial-card', track);
  state.sliderTotal = cards.length;

  // Create dots
  cards.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'slider-dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', `Go to testimonial ${i + 1}`);
    dot.addEventListener('click', () => goToSlide(i));
    dotsContainer?.appendChild(dot);
  });

  function goToSlide(index) {
    state.sliderIndex = clamp(index, 0, state.sliderTotal - 1);
    track.style.transform = `translateX(-${state.sliderIndex * 100}%)`;

    $$('.slider-dot', dotsContainer).forEach((d, i) => {
      d.classList.toggle('active', i === state.sliderIndex);
    });
  }

  prevBtn?.addEventListener('click', () => {
    goToSlide(state.sliderIndex === 0 ? state.sliderTotal - 1 : state.sliderIndex - 1);
  });

  nextBtn?.addEventListener('click', () => {
    goToSlide(state.sliderIndex === state.sliderTotal - 1 ? 0 : state.sliderIndex + 1);
  });

  // Auto-advance
  let autoplay = setInterval(() => goToSlide((state.sliderIndex + 1) % state.sliderTotal), 5000);

  $('#testimonialsSlider')?.addEventListener('mouseenter', () => clearInterval(autoplay));
  $('#testimonialsSlider')?.addEventListener('mouseleave', () => {
    autoplay = setInterval(() => goToSlide((state.sliderIndex + 1) % state.sliderTotal), 5000);
  });

  // Touch swipe
  let touchStartX = 0;
  track.addEventListener('touchstart', (e) => { touchStartX = e.changedTouches[0].clientX; }, { passive: true });
  track.addEventListener('touchend', (e) => {
    const dx = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(dx) > 50) goToSlide(dx > 0 ? state.sliderIndex + 1 : state.sliderIndex - 1);
  }, { passive: true });
}

/* ═══════════════════════════════════════════════════════
   13. CONTACT FORM
═══════════════════════════════════════════════════════ */
function initContactForm() {
  const form = $('#contactForm');
  if (!form) return;

  const fields = {
    name: { el: $('#contactName'), error: $('#nameError') },
    email: { el: $('#contactEmail'), error: $('#emailError') },
    message: { el: $('#contactMsg'), error: $('#msgError') },
  };

  function validateEmail(v) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
  }

  function validateField(key) {
    const { el, error } = fields[key];
    const value = el.value.trim();
    const group = el.closest('.form-group');

    let errorMsg = '';
    if (!value) {
      errorMsg = 'This field is required.';
    } else if (key === 'email' && !validateEmail(value)) {
      errorMsg = 'Please enter a valid email address.';
    } else if (key === 'message' && value.length < 20) {
      errorMsg = 'Message must be at least 20 characters.';
    }

    group.classList.toggle('has-error', !!errorMsg);
    error.textContent = errorMsg;
    return !errorMsg;
  }

  Object.keys(fields).forEach((key) => {
    fields[key].el?.addEventListener('blur', () => validateField(key));
    fields[key].el?.addEventListener('input', () => {
      if (fields[key].el.closest('.form-group').classList.contains('has-error')) {
        validateField(key);
      }
    });
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const validations = Object.keys(fields).map(validateField);
    if (!validations.every(Boolean)) {
      showToast('Please fix the errors above.', 'error');
      return;
    }

    const submitBtn = $('#submitBtn');
    const label = submitBtn.querySelector('.submit-label');
    const loading = submitBtn.querySelector('.btn-loading');

    submitBtn.disabled = true;
    label.closest('.btn-content').classList.add('hidden');
    loading.classList.remove('hidden');

    // Simulate send
    await new Promise((r) => setTimeout(r, 1800));

    loading.classList.add('hidden');
    label.closest('.btn-content').classList.remove('hidden');
    submitBtn.disabled = false;

    form.reset();
    showToast('✅ Message sent! I\'ll be in touch within 24 hours.', 'success');
  });
}

/* ═══════════════════════════════════════════════════════
   14. TOAST NOTIFICATIONS
═══════════════════════════════════════════════════════ */
function showToast(message, type = 'info', duration = 4000) {
  const container = $('#toast-container');
  if (!container) return;

  const icons = {
    success: `<svg width="16" height="16" class="toast-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>`,
    error: `<svg width="16" height="16" class="toast-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>`,
    info: `<svg width="16" height="16" class="toast-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`,
  };

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `${icons[type] || ''}<span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('exit');
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

/* ═══════════════════════════════════════════════════════
   15. COMMAND PALETTE
═══════════════════════════════════════════════════════ */
function initCommandPalette() {
  const overlay = $('#command-overlay');
  const input = $('#commandInput');
  const list = $('#commandList');
  if (!overlay) return;

  const commands = [
    { icon: '🏠', label: 'Go to Home', hint: 'G H', action: () => scrollToSection('hero') },
    { icon: '👤', label: 'About Me', hint: 'G A', action: () => scrollToSection('about') },
    { icon: '⚡', label: 'Skills', hint: 'G S', action: () => scrollToSection('skills') },
    { icon: '🎯', label: 'Services', hint: '', action: () => scrollToSection('services') },
    { icon: '🗂', label: 'View Projects', hint: 'G P', action: () => scrollToSection('projects') },
    { icon: '📅', label: 'Timeline', hint: '', action: () => scrollToSection('timeline') },
    { icon: '✉️', label: 'Contact Me', hint: 'G C', action: () => scrollToSection('contact') },
    { icon: '🌙', label: 'Toggle Theme', hint: 'T', action: () => $('#themeToggle')?.click() },
    { icon: '📥', label: 'Download Résumé', hint: '', action: () => showToast('📄 Résumé download started!', 'success') },
    { icon: '🐙', label: 'GitHub Profile', hint: '', action: () => window.open('https://github.com', '_blank') },
    { icon: '💼', label: 'LinkedIn', hint: '', action: () => window.open('https://linkedin.com', '_blank') },
  ];

  function openPalette() {
    overlay.classList.remove('hidden');
    input.value = '';
    renderCommands(commands);
    setTimeout(() => input.focus(), 50);
  }

  function closePalette() {
    overlay.classList.add('hidden');
  }

  function renderCommands(cmds) {
    list.innerHTML = cmds.map((cmd, i) => `
      <li class="command-item" role="option" data-index="${i}" tabindex="-1">
        <span class="command-item-icon">${cmd.icon}</span>
        <span class="command-item-label">${cmd.label}</span>
        ${cmd.hint ? `<kbd class="command-item-hint">${cmd.hint}</kbd>` : ''}
      </li>
    `).join('');

    $$('.command-item', list).forEach((item, i) => {
      item.addEventListener('click', () => {
        cmds[i].action();
        closePalette();
      });
    });
  }

  input.addEventListener('input', () => {
    const q = input.value.toLowerCase();
    const filtered = commands.filter((c) => c.label.toLowerCase().includes(q));
    renderCommands(filtered);
  });

  // Keyboard nav in list
  input.addEventListener('keydown', (e) => {
    const items = $$('.command-item', list);
    if (!items.length) return;

    let current = items.findIndex((i) => i.classList.contains('highlighted'));

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      items[current]?.classList.remove('highlighted');
      current = (current + 1) % items.length;
      items[current]?.classList.add('highlighted');
      items[current]?.scrollIntoView({ block: 'nearest' });
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      items[current]?.classList.remove('highlighted');
      current = current <= 0 ? items.length - 1 : current - 1;
      items[current]?.classList.add('highlighted');
      items[current]?.scrollIntoView({ block: 'nearest' });
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const hl = list.querySelector('.highlighted');
      if (hl) hl.click();
      else if (items[0]) items[0].click();
    }
  });

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closePalette();
  });

  $('#searchBtn')?.addEventListener('click', openPalette);
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
      e.preventDefault();
      overlay.classList.contains('hidden') ? openPalette() : closePalette();
    }
    if (e.key === 'Escape') closePalette();
  });
}

/* ═══════════════════════════════════════════════════════
   16. KEYBOARD SHORTCUTS
═══════════════════════════════════════════════════════ */
function initKeyboardShortcuts() {
  const keys = [];

  document.addEventListener('keydown', (e) => {
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;

    keys.push(e.key.toLowerCase());
    if (keys.length > 2) keys.shift();

    const combo = keys.join(' ');

    switch (combo) {
      case 't': $('#themeToggle')?.click(); keys.length = 0; break;
      case 'g h': scrollToSection('hero'); keys.length = 0; break;
      case 'g a': scrollToSection('about'); keys.length = 0; break;
      case 'g s': scrollToSection('skills'); keys.length = 0; break;
      case 'g p': scrollToSection('projects'); keys.length = 0; break;
      case 'g c': scrollToSection('contact'); keys.length = 0; break;
      case '?': showToast('Shortcuts: T=theme, G+H/A/S/P/C=navigate, Ctrl+K=palette', 'info', 6000); break;
    }
  });
}

function scrollToSection(id) {
  const el = $(`#${id}`);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

/* ═══════════════════════════════════════════════════════
   17. BACK TO TOP
═══════════════════════════════════════════════════════ */
function initBackToTop() {
  const btn = $('#backToTop');
  if (!btn) return;
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ═══════════════════════════════════════════════════════
   18. LAZY IMAGE LOADING
═══════════════════════════════════════════════════════ */
function initLazyLoading() {
  const images = $$('img[data-src]');
  if (!images.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.removeAttribute('data-src');
        observer.unobserve(img);
      }
    });
  }, { rootMargin: '100px' });

  images.forEach((img) => observer.observe(img));
}

/* ═══════════════════════════════════════════════════════
   19. 3D CARD TILT
═══════════════════════════════════════════════════════ */
function initCardTilt() {
  if (window.matchMedia('(pointer: coarse)').matches) return;

  $$('.project-card, .service-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;

      const rotateX = (y - 0.5) * -8;
      const rotateY = (x - 0.5) * 8;

      card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

/* ═══════════════════════════════════════════════════════
   20. MINI CANVAS (PROJECT CARDS)
═══════════════════════════════════════════════════════ */
function initMiniCanvases() {
  $$('.mini-canvas[data-mini="particles"]').forEach((canvas) => {
    const ctx = canvas.getContext('2d');
    const W = canvas.parentElement.offsetWidth;
    const H = canvas.parentElement.offsetHeight;
    canvas.width = W;
    canvas.height = H;

    const particles = Array.from({ length: 60 }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() * 1.5 + 0.3,
      dx: (Math.random() - 0.5) * 0.5,
      dy: (Math.random() - 0.5) * 0.5,
      opacity: Math.random() * 0.6 + 0.2,
    }));

    function drawMini() {
      ctx.clearRect(0, 0, W, H);
      particles.forEach((p) => {
        p.x += p.dx;
        p.y += p.dy;
        if (p.x < 0 || p.x > W) p.dx *= -1;
        if (p.y < 0 || p.y > H) p.dy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${p.opacity})`;
        ctx.fill();
      });

      // Connect nearby particles
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 60) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(255,255,255,${(1 - dist / 60) * 0.2})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      raf(drawMini);
    }

    drawMini();
  });
}

/* ═══════════════════════════════════════════════════════
   21. COPYRIGHT YEAR
═══════════════════════════════════════════════════════ */
const yearEl = $('#copyrightYear');
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ═══════════════════════════════════════════════════════
   22. SMOOTH ANCHOR NAVIGATION
═══════════════════════════════════════════════════════ */
function initSmoothNav() {
  $$('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const target = $(link.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });

      // Close mobile menu if open
      const drawer = $('#mobileDrawer');
      if (drawer?.classList.contains('open')) {
        drawer.classList.remove('open');
        $('#mobileMenuBtn')?.setAttribute('aria-expanded', false);
        document.body.style.overflow = '';
      }
    });
  });
}

/* ═══════════════════════════════════════════════════════
   23. PAGE VISIBILITY - PAUSE ANIMATIONS
═══════════════════════════════════════════════════════ */
document.addEventListener('visibilitychange', () => {
  const blobs = $$('.aurora-blob');
  blobs.forEach((b) => {
    b.style.animationPlayState = document.hidden ? 'paused' : 'running';
  });
});

/* ═══════════════════════════════════════════════════════
   INIT ALL
═══════════════════════════════════════════════════════ */
function bootstrap() {
  initTheme();
  initCursor();
  initRipple();
  initNavbar();
  initMagneticButtons();
  initAuroraParallax();
  initProjectFilters();
  initSlider();
  initContactForm();
  initCommandPalette();
  initKeyboardShortcuts();
  initBackToTop();
  initLazyLoading();
  initCardTilt();
  initSmoothNav();
  initMiniCanvases();

  // GSAP + Three.js init after load
  document.addEventListener('portfolio:loaded', () => {
    initHeroCanvas();
    initScrollAnimations();
    // Show welcome toast
    setTimeout(() => showToast('Press Ctrl+K or ? for shortcuts', 'info', 5000), 800);
  });

  // Fallback if already loaded
  if (state.loaded) {
    initHeroCanvas();
    initScrollAnimations();
  }
}

// Wait for GSAP/Three to load, then run
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrap);
} else {
  bootstrap();
}
