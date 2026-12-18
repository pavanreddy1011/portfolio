(() => {
  'use strict';

  const PROJECTS = [
    {
      id: 'smart-energy-meter',
      category: 'embedded',
      categoryLabel: 'Embedded & IoT',
      title: 'IoT Smart Energy Meter & Load Monitor',
      summary:
        'Real-time single-phase power monitoring unit measuring voltage, current, power factor, and kWh consumption with overload alerts.',
      highlights: [
        'Interfaced current (ACS712 / CT) and voltage sensing modules with ESP32 ADC channels.',
        'Implemented RMS calculation and power factor estimation in Embedded C.',
        'Streamed live telemetry to a web dashboard with automated relay cutoff during overcurrent events.'
      ],
      tags: ['ESP32', 'Embedded C', 'Sensors', 'Web Telemetry']
    },
    {
      id: 'solar-mppt-converter',
      category: 'power',
      categoryLabel: 'Power Systems',
      title: 'Solar PV MPPT Boost Converter Simulation',
      summary:
        'MATLAB/Simulink model of a photovoltaic array paired with a Perturb & Observe (P&O) MPPT DC-DC boost converter.',
      highlights: [
        'Modeled PV cell I-V and P-V characteristics under varying irradiance and temperature profiles.',
        'Tuned PWM duty-cycle tracking loop to stabilize DC bus output voltage.',
        'Analyzed converter efficiency and transient settling time across step load changes.'
      ],
      tags: ['MATLAB', 'Simulink', 'Power Electronics', 'MPPT']
    },
    {
      id: 'substation-fault-detector',
      category: 'power',
      categoryLabel: 'Power Systems',
      title: 'Three-Phase Fault Detection & Protection Logic',
      summary:
        'Automated line-to-ground and line-to-line fault identification prototype using microcontroller sensing and trip relay actuation.',
      highlights: [
        'Simulated symmetrical and asymmetrical line faults to verify protection thresholds.',
        'Designed opto-isolated relay driver stage for safe high/low-voltage separation.',
        'Displayed fault type and phase status on an alphanumeric LCD and serial monitor.'
      ],
      tags: ['Protection Relays', 'Microcontroller', 'Proteus', 'Circuit Design']
    },
    {
      id: 'bldc-speed-controller',
      category: 'embedded',
      categoryLabel: 'Embedded & IoT',
      title: 'Closed-Loop DC / BLDC Motor Speed Controller',
      summary:
        'PWM-based closed-loop speed regulation system using feedback sensing and PID control for smooth torque response.',
      highlights: [
        'Configured timer-driven PWM output and optical/Hall speed feedback interrupt.',
        'Tuned proportional-integral gains to minimize steady-state RPM error under load.',
        'Built safety soft-start and over-temperature protection logic.'
      ],
      tags: ['PWM Control', 'PID Loop', 'Motor Drives', 'Arduino']
    },
    {
      id: 'load-calculator-web',
      category: 'software',
      categoryLabel: 'Web & Software',
      title: 'Electrical Load & Cable Sizing Web Utility',
      summary:
        'Interactive browser tool for estimating connected load, apparent power (kVA), breaker rating, and voltage drop.',
      highlights: [
        'Calculates single-phase and three-phase current from kW, voltage, and power factor inputs.',
        'Recommends standard MCB/MCCB ratings and conductor cross-sections.',
        'Zero-dependency responsive UI built with semantic HTML, CSS Grid, and vanilla JavaScript.'
      ],
      tags: ['HTML5', 'CSS3', 'JavaScript', 'Engineering Math']
    },
    {
      id: 'telemetry-dashboard',
      category: 'software',
      categoryLabel: 'Web & Software',
      title: 'Grid Telemetry & Portfolio Interface',
      summary:
        'Responsive frontend engineering interface designed for clean data visualization, accessible navigation, and dark/light theming.',
      highlights: [
        'Uses CSS custom properties for instant dark and light mode switching.',
        'Implements modular JS state for filtering, modal inspection, and client-side form validation.',
        'Optimized for desktop, tablet, and mobile viewports with keyboard accessibility.'
      ],
      tags: ['Responsive UI', 'Vanilla JS', 'Accessibility', 'CSS Architecture']
    }
  ];

  // =========================================================================
  // Theme Management
  // =========================================================================
  const htmlEl = document.documentElement;
  const themeToggleBtn = document.getElementById('theme-toggle');
  const THEME_KEY = 'pavan_portfolio_theme';

  function applyTheme(theme) {
    htmlEl.setAttribute('data-theme', theme);
    if (themeToggleBtn) {
      const nextLabel = theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme';
      themeToggleBtn.setAttribute('aria-label', nextLabel);
    }
  }

  const savedTheme = localStorage.getItem(THEME_KEY);
  if (savedTheme === 'light' || savedTheme === 'dark') {
    applyTheme(savedTheme);
  } else {
    applyTheme('dark');
  }

  themeToggleBtn?.addEventListener('click', () => {
    const current = htmlEl.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
    const next = current === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    localStorage.setItem(THEME_KEY, next);
  });

  // =========================================================================
  // Mobile Navigation Drawer
  // =========================================================================
  const menuToggleBtn = document.getElementById('menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  function setDrawerOpen(isOpen) {
    if (!mobileDrawer || !menuToggleBtn) return;
    mobileDrawer.hidden = !isOpen;
    menuToggleBtn.setAttribute('aria-expanded', String(isOpen));
  }

  menuToggleBtn?.addEventListener('click', () => {
    const isExpanded = menuToggleBtn.getAttribute('aria-expanded') === 'true';
    setDrawerOpen(!isExpanded);
  });

  mobileLinks.forEach((link) => {
    link.addEventListener('click', () => setDrawerOpen(false));
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
      setDrawerOpen(false);
    }
  });

  // =========================================================================
  // Toast Helper
  // =========================================================================
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2800);
  }

  // =========================================================================
  // Copy Email Buttons
  // =========================================================================
  async function copyEmail(email) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(email);
      } else {
        const helper = document.createElement('textarea');
        helper.value = email;
        helper.setAttribute('readonly', '');
        helper.style.position = 'fixed';
        helper.style.opacity = '0';
        document.body.appendChild(helper);
        helper.select();
        document.execCommand('copy');
        document.body.removeChild(helper);
      }
      showToast(`Copied ${email} to clipboard`);
    } catch {
      showToast(`Email: ${email}`);
    }
  }

  document.querySelectorAll('[data-email]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const email = btn.getAttribute('data-email');
      if (email) copyEmail(email);
    });
  });

  // =========================================================================
  // Projects Rendering, Filtering & Modal
  // =========================================================================
  const projectsGrid = document.getElementById('projects-grid');
  const filterButtons = document.querySelectorAll('.filter-btn');
  const modalBackdrop = document.getElementById('project-modal');
  const modalCloseBtn = document.getElementById('modal-close');
  const modalCategory = document.getElementById('modal-category');
  const modalTitle = document.getElementById('modal-title');
  const modalSummary = document.getElementById('modal-summary');
  const modalHighlights = document.getElementById('modal-highlights');
  const modalTags = document.getElementById('modal-tags');

  let lastFocusedTrigger = null;

  function openProjectModal(project) {
    if (!modalBackdrop) return;
    lastFocusedTrigger = document.activeElement;

    modalCategory.textContent = project.categoryLabel;
    modalTitle.textContent = project.title;
    modalSummary.textContent = project.summary;

    modalHighlights.innerHTML = '';
    project.highlights.forEach((point) => {
      const li = document.createElement('li');
      li.textContent = point;
      modalHighlights.appendChild(li);
    });

    modalTags.innerHTML = '';
    project.tags.forEach((tag) => {
      const span = document.createElement('span');
      span.className = 'tag-pill';
      span.textContent = tag;
      modalTags.appendChild(span);
    });

    modalBackdrop.hidden = false;
    document.body.style.overflow = 'hidden';
    modalCloseBtn?.focus();
  }

  function closeProjectModal() {
    if (!modalBackdrop || modalBackdrop.hidden) return;
    modalBackdrop.hidden = true;
    document.body.style.overflow = '';
    if (lastFocusedTrigger instanceof HTMLElement) {
      lastFocusedTrigger.focus();
    }
  }

  modalCloseBtn?.addEventListener('click', closeProjectModal);
  modalBackdrop?.addEventListener('click', (event) => {
    if (event.target === modalBackdrop) {
      closeProjectModal();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeProjectModal();
      setDrawerOpen(false);
    }
  });

  function renderProjects(filter = 'all') {
    if (!projectsGrid) return;
    const filtered =
      filter === 'all' ? PROJECTS : PROJECTS.filter((item) => item.category === filter);

    projectsGrid.innerHTML = '';

    filtered.forEach((project) => {
      const card = document.createElement('article');
      card.className = 'card project-card';
      card.tabIndex = 0;
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', `Inspect ${project.title}`);

      const top = document.createElement('div');
      const badgeRow = document.createElement('div');
      badgeRow.className = 'project-card-top';

      const badge = document.createElement('span');
      badge.className = 'project-badge';
      badge.textContent = project.categoryLabel;
      badgeRow.appendChild(badge);

      const title = document.createElement('h3');
      title.className = 'project-title';
      title.textContent = project.title;

      const desc = document.createElement('p');
      desc.className = 'project-desc';
      desc.textContent = project.summary;

      top.appendChild(badgeRow);
      top.appendChild(title);
      top.appendChild(desc);

      const bottom = document.createElement('div');
      const tags = document.createElement('ul');
      tags.className = 'tag-list';
      project.tags.slice(0, 3).forEach((t) => {
        const li = document.createElement('li');
        li.textContent = t;
        tags.appendChild(li);
      });

      const footer = document.createElement('div');
      footer.className = 'project-footer';
      footer.innerHTML = '<span>View details</span><span aria-hidden="true">&rarr;</span>';

      bottom.appendChild(tags);
      bottom.appendChild(footer);

      card.appendChild(top);
      card.appendChild(bottom);

      card.addEventListener('click', () => openProjectModal(project));
      card.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          openProjectModal(project);
        }
      });

      projectsGrid.appendChild(card);
    });
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderProjects(btn.getAttribute('data-filter') || 'all');
    });
  });

  renderProjects('all');

  // =========================================================================
  // Contact Form Validation & Mailto Action
  // =========================================================================
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');

  function setFieldError(id, message) {
    const el = document.getElementById(id);
    if (el) el.textContent = message;
  }

  contactForm?.addEventListener('submit', (event) => {
    event.preventDefault();

    const name = document.getElementById('sender-name')?.value.trim() || '';
    const email = document.getElementById('sender-email')?.value.trim() || '';
    const subject = document.getElementById('sender-subject')?.value.trim() || '';
    const message = document.getElementById('sender-message')?.value.trim() || '';

    setFieldError('error-name', '');
    setFieldError('error-email', '');
    setFieldError('error-subject', '');
    setFieldError('error-message', '');
    if (formStatus) formStatus.textContent = '';

    let valid = true;
    if (name.length < 2) {
      setFieldError('error-name', 'Please enter your name.');
      valid = false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFieldError('error-email', 'Please enter a valid email address.');
      valid = false;
    }
    if (subject.length < 3) {
      setFieldError('error-subject', 'Please include a short subject.');
      valid = false;
    }
    if (message.length < 10) {
      setFieldError('error-message', 'Please write a message (at least 10 characters).');
      valid = false;
    }

    if (!valid) return;

    const mailtoBody = `Hi Pavan,\n\n${message}\n\nFrom: ${name} (${email})`;
    const mailtoUrl = `mailto:molakapavan15@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(mailtoBody)}`;

    window.location.href = mailtoUrl;

    if (formStatus) {
      formStatus.textContent = 'Message prepared! Your default email client has been opened to send it.';
    }
    showToast('Draft opened in your email client');
    contactForm.reset();
  });

  // =========================================================================
  // Active Nav Link & Scroll Reveal
  // =========================================================================
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => revealObserver.observe(el));

    const sections = document.querySelectorAll('main section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      { rootMargin: '-40% 0px -52% 0px' }
    );
    sections.forEach((sec) => navObserver.observe(sec));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // =========================================================================
  // Space Theme Background Animation (Stars, Nebulae & Orbiting Planets)
  // =========================================================================
  const spaceCanvas = document.getElementById('space-canvas');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (spaceCanvas) {
    const ctx = spaceCanvas.getContext('2d');
    let width = 0;
    let height = 0;
    let stars = [];
    let shootingStars = [];
    let animId = null;
    let lastTime = 0;
    let mouseOffsetX = 0;
    let mouseOffsetY = 0;

    const PLANETS = [
      {
        name: 'Mercury',
        orbitScale: 0.14,
        eccentricity: 0.52,
        tilt: -0.18,
        radius: 4.5,
        speed: 0.34,
        angle: 0.6,
        litColor: '#e2c5a8',
        midColor: '#9c7d63',
        shadowColor: '#2c221b',
        glowColor: 'rgba(226, 197, 168, 0.28)'
      },
      {
        name: 'Venus',
        orbitScale: 0.21,
        eccentricity: 0.5,
        tilt: -0.16,
        radius: 7.5,
        speed: 0.22,
        angle: 2.3,
        litColor: '#fde68a',
        midColor: '#d97706',
        shadowColor: '#451a03',
        glowColor: 'rgba(251, 191, 36, 0.32)'
      },
      {
        name: 'Earth',
        orbitScale: 0.3,
        eccentricity: 0.48,
        tilt: -0.15,
        radius: 9.5,
        speed: 0.15,
        angle: 4.1,
        litColor: '#7dd3fc',
        midColor: '#0284c7',
        shadowColor: '#082f49',
        glowColor: 'rgba(56, 189, 248, 0.38)',
        hasMoon: true,
        moonAngle: 0.9
      },
      {
        name: 'Mars',
        orbitScale: 0.39,
        eccentricity: 0.47,
        tilt: -0.14,
        radius: 6.5,
        speed: 0.105,
        angle: 1.2,
        litColor: '#fca5a5',
        midColor: '#dc2626',
        shadowColor: '#450a0a',
        glowColor: 'rgba(248, 113, 113, 0.3)'
      },
      {
        name: 'Saturn',
        orbitScale: 0.52,
        eccentricity: 0.46,
        tilt: -0.13,
        radius: 14,
        speed: 0.062,
        angle: 3.4,
        litColor: '#fef08a',
        midColor: '#ca8a04',
        shadowColor: '#422006',
        glowColor: 'rgba(250, 204, 21, 0.3)',
        hasRings: true
      },
      {
        name: 'Neptune',
        orbitScale: 0.65,
        eccentricity: 0.45,
        tilt: -0.12,
        radius: 10.5,
        speed: 0.04,
        angle: 5.2,
        litColor: '#a5f3fc',
        midColor: '#2563eb',
        shadowColor: '#0f172a',
        glowColor: 'rgba(34, 211, 238, 0.35)'
      }
    ];

    function initSpace() {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      spaceCanvas.width = width * dpr;
      spaceCanvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const starCount = Math.max(90, Math.min(180, Math.floor((width * height) / 9000)));
      stars = Array.from({ length: starCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.5 + 0.4,
        baseAlpha: Math.random() * 0.65 + 0.25,
        twinkleSpeed: Math.random() * 1.8 + 0.6,
        twinkleOffset: Math.random() * Math.PI * 2,
        depth: Math.random() * 0.6 + 0.2,
        tint: Math.random() > 0.82 ? 'cyan' : Math.random() > 0.72 ? 'amber' : 'white'
      }));
    }

    function maybeSpawnShootingStar() {
      if (shootingStars.length >= 2 || Math.random() > 0.008) return;
      shootingStars.push({
        x: Math.random() * width * 0.8 + width * 0.1,
        y: Math.random() * height * 0.35,
        vx: (Math.random() * 260 + 320) * (Math.random() > 0.5 ? 1 : -1),
        vy: Math.random() * 140 + 110,
        life: 0,
        maxLife: Math.random() * 0.7 + 0.7
      });
    }

    function drawPlanetSphere(x, y, radius, sunX, sunY, planet, isDark) {
      const dx = sunX - x;
      const dy = sunY - y;
      const dist = Math.hypot(dx, dy) || 1;
      const lightX = x + (dx / dist) * radius * 0.42;
      const lightY = y + (dy / dist) * radius * 0.42;

      // Atmospheric halo
      const halo = ctx.createRadialGradient(x, y, radius * 0.6, x, y, radius * 2.2);
      halo.addColorStop(0, planet.glowColor);
      halo.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(x, y, radius * 2.2, 0, Math.PI * 2);
      ctx.fill();

      if (planet.hasRings) {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(-0.35);
        ctx.scale(1, 0.34);
        ctx.beginPath();
        ctx.arc(0, 0, radius * 1.95, Math.PI, Math.PI * 2);
        ctx.strokeStyle = isDark ? 'rgba(253, 224, 71, 0.38)' : 'rgba(202, 138, 4, 0.35)';
        ctx.lineWidth = 3.2;
        ctx.stroke();
        ctx.restore();
      }

      // 3D shaded sphere
      const sphereGrad = ctx.createRadialGradient(lightX, lightY, radius * 0.12, x, y, radius);
      sphereGrad.addColorStop(0, planet.litColor);
      sphereGrad.addColorStop(0.58, planet.midColor);
      sphereGrad.addColorStop(1, planet.shadowColor);

      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fillStyle = sphereGrad;
      ctx.fill();

      if (planet.hasRings) {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(-0.35);
        ctx.scale(1, 0.34);
        ctx.beginPath();
        ctx.arc(0, 0, radius * 1.95, 0, Math.PI);
        ctx.strokeStyle = isDark ? 'rgba(254, 240, 138, 0.58)' : 'rgba(180, 83, 9, 0.45)';
        ctx.lineWidth = 3.6;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(0, 0, radius * 1.55, 0, Math.PI);
        ctx.strokeStyle = isDark ? 'rgba(254, 240, 138, 0.28)' : 'rgba(180, 83, 9, 0.25)';
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.restore();
      }

      if (planet.hasMoon) {
        const mx = x + Math.cos(planet.moonAngle) * (radius + 9);
        const my = y + Math.sin(planet.moonAngle) * (radius + 6) * 0.65;
        ctx.beginPath();
        ctx.arc(mx, my, 2.3, 0, Math.PI * 2);
        ctx.fillStyle = isDark ? '#e2e8f0' : '#475569';
        ctx.fill();
      }
    }

    function renderSpace(timestamp) {
      if (!lastTime) lastTime = timestamp;
      const dt = Math.min((timestamp - lastTime) / 1000, 0.05);
      lastTime = timestamp;
      const elapsed = timestamp / 1000;

      const isDark = htmlEl.getAttribute('data-theme') !== 'light';
      const scrollRatio = window.scrollY * 0.04;

      ctx.clearRect(0, 0, width, height);

      // Nebula clouds
      const neb1 = ctx.createRadialGradient(width * 0.2, height * 0.25, 10, width * 0.2, height * 0.25, Math.max(width, height) * 0.55);
      if (isDark) {
        neb1.addColorStop(0, 'rgba(30, 58, 138, 0.22)');
        neb1.addColorStop(0.55, 'rgba(14, 116, 144, 0.08)');
        neb1.addColorStop(1, 'rgba(5, 8, 20, 0)');
      } else {
        neb1.addColorStop(0, 'rgba(14, 165, 233, 0.12)');
        neb1.addColorStop(1, 'rgba(238, 244, 251, 0)');
      }
      ctx.fillStyle = neb1;
      ctx.fillRect(0, 0, width, height);

      const neb2 = ctx.createRadialGradient(width * 0.82, height * 0.72, 10, width * 0.82, height * 0.72, Math.max(width, height) * 0.5);
      if (isDark) {
        neb2.addColorStop(0, 'rgba(109, 40, 217, 0.16)');
        neb2.addColorStop(0.6, 'rgba(217, 119, 6, 0.05)');
        neb2.addColorStop(1, 'rgba(5, 8, 20, 0)');
      } else {
        neb2.addColorStop(0, 'rgba(245, 158, 11, 0.09)');
        neb2.addColorStop(1, 'rgba(238, 244, 251, 0)');
      }
      ctx.fillStyle = neb2;
      ctx.fillRect(0, 0, width, height);

      // Twinkling stars
      stars.forEach((star) => {
        const twinkle = 0.6 + 0.4 * Math.sin(elapsed * star.twinkleSpeed + star.twinkleOffset);
        const alpha = star.baseAlpha * twinkle * (isDark ? 1 : 0.45);
        const sy = ((star.y - scrollRatio * star.depth) % height + height) % height;
        const sx = star.x + mouseOffsetX * star.depth * 14;

        ctx.beginPath();
        ctx.arc(sx, sy, star.r, 0, Math.PI * 2);
        if (star.tint === 'cyan') {
          ctx.fillStyle = isDark ? `rgba(165, 243, 252, ${alpha.toFixed(3)})` : `rgba(2, 132, 199, ${alpha.toFixed(3)})`;
        } else if (star.tint === 'amber') {
          ctx.fillStyle = isDark ? `rgba(253, 230, 138, ${alpha.toFixed(3)})` : `rgba(217, 119, 6, ${alpha.toFixed(3)})`;
        } else {
          ctx.fillStyle = isDark ? `rgba(248, 250, 252, ${alpha.toFixed(3)})` : `rgba(51, 65, 85, ${alpha.toFixed(3)})`;
        }
        ctx.fill();
      });

      // Shooting stars (dark theme)
      if (!prefersReducedMotion && isDark) {
        maybeSpawnShootingStar();
        shootingStars = shootingStars.filter((s) => {
          s.life += dt;
          s.x += s.vx * dt;
          s.y += s.vy * dt;
          const progress = s.life / s.maxLife;
          if (progress >= 1) return false;
          const fade = Math.sin(progress * Math.PI);
          const tailX = s.x - s.vx * 0.09;
          const tailY = s.y - s.vy * 0.09;
          const grad = ctx.createLinearGradient(s.x, s.y, tailX, tailY);
          grad.addColorStop(0, `rgba(224, 242, 254, ${(0.85 * fade).toFixed(3)})`);
          grad.addColorStop(1, 'rgba(34, 211, 238, 0)');
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.moveTo(s.x, s.y);
          ctx.lineTo(tailX, tailY);
          ctx.stroke();
          return true;
        });
      }

      // Planetary System Center
      const systemScale = Math.min(width, height * 1.15);
      const sunX = width * 0.72 + mouseOffsetX * 18;
      const sunY = height * 0.44 - Math.min(scrollRatio * 0.35, 60) + mouseOffsetY * 14;

      // Orbit rings
      PLANETS.forEach((planet) => {
        const rx = systemScale * planet.orbitScale;
        const ry = rx * planet.eccentricity;
        ctx.save();
        ctx.translate(sunX, sunY);
        ctx.rotate(planet.tilt);
        ctx.beginPath();
        ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
        ctx.strokeStyle = isDark ? 'rgba(148, 163, 184, 0.14)' : 'rgba(15, 23, 42, 0.09)';
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.restore();
      });

      // Update & compute planet positions for depth sorting
      const renderedPlanets = PLANETS.map((planet) => {
        if (!prefersReducedMotion) {
          planet.angle += planet.speed * dt;
          if (planet.hasMoon) {
            planet.moonAngle += 1.45 * dt;
          }
        }
        const rx = systemScale * planet.orbitScale;
        const ry = rx * planet.eccentricity;
        const lx = Math.cos(planet.angle) * rx;
        const ly = Math.sin(planet.angle) * ry;
        const cosT = Math.cos(planet.tilt);
        const sinT = Math.sin(planet.tilt);
        const px = sunX + lx * cosT - ly * sinT;
        const py = sunY + lx * sinT + ly * cosT;
        return { planet, px, py, depthY: ly };
      });

      // Draw planets behind the Sun (depthY < 0)
      renderedPlanets
        .filter((item) => item.depthY < 0)
        .sort((a, b) => a.depthY - b.depthY)
        .forEach(({ planet, px, py }) => {
          drawPlanetSphere(px, py, planet.radius, sunX, sunY, planet, isDark);
        });

      // Draw glowing Sun
      const sunRadius = Math.max(20, Math.min(32, systemScale * 0.036));
      const sunCorona = ctx.createRadialGradient(sunX, sunY, sunRadius * 0.3, sunX, sunY, sunRadius * 4.2);
      if (isDark) {
        sunCorona.addColorStop(0, 'rgba(254, 243, 199, 0.95)');
        sunCorona.addColorStop(0.24, 'rgba(251, 191, 36, 0.65)');
        sunCorona.addColorStop(0.55, 'rgba(245, 158, 11, 0.18)');
        sunCorona.addColorStop(1, 'rgba(245, 158, 11, 0)');
      } else {
        sunCorona.addColorStop(0, 'rgba(254, 240, 138, 0.9)');
        sunCorona.addColorStop(0.3, 'rgba(245, 158, 11, 0.45)');
        sunCorona.addColorStop(1, 'rgba(245, 158, 11, 0)');
      }
      ctx.fillStyle = sunCorona;
      ctx.beginPath();
      ctx.arc(sunX, sunY, sunRadius * 4.2, 0, Math.PI * 2);
      ctx.fill();

      const sunCore = ctx.createRadialGradient(sunX - sunRadius * 0.2, sunY - sunRadius * 0.2, 2, sunX, sunY, sunRadius);
      sunCore.addColorStop(0, '#fffbeb');
      sunCore.addColorStop(0.55, '#fbbf24');
      sunCore.addColorStop(1, '#d97706');
      ctx.fillStyle = sunCore;
      ctx.beginPath();
      ctx.arc(sunX, sunY, sunRadius, 0, Math.PI * 2);
      ctx.fill();

      // Draw planets in front of the Sun (depthY >= 0)
      renderedPlanets
        .filter((item) => item.depthY >= 0)
        .sort((a, b) => a.depthY - b.depthY)
        .forEach(({ planet, px, py }) => {
          drawPlanetSphere(px, py, planet.radius, sunX, sunY, planet, isDark);
        });

      if (!prefersReducedMotion) {
        animId = requestAnimationFrame(renderSpace);
      }
    }

    window.addEventListener('pointermove', (event) => {
      mouseOffsetX = (event.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
      mouseOffsetY = (event.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
    });

    initSpace();
    animId = requestAnimationFrame(renderSpace);

    if (prefersReducedMotion) {
      const themeObserver = new MutationObserver(() => requestAnimationFrame(renderSpace));
      themeObserver.observe(htmlEl, { attributes: true, attributeFilter: ['data-theme'] });
    }

    window.addEventListener('resize', () => {
      if (animId) cancelAnimationFrame(animId);
      initSpace();
      lastTime = 0;
      animId = requestAnimationFrame(renderSpace);
    });
  }
})();
