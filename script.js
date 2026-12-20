(function () {
  'use strict';

  // Initialize Lucide icons
  if (window.lucide) {
    window.lucide.createIcons();
  }

  // =====================================================================
  // 1. LIQUID GLASS MOUSE-TRACKING SPECULAR LIGHT & 3D TILT
  // =====================================================================
  document.querySelectorAll('.liquid-glass').forEach(function (el) {
    el.addEventListener('pointermove', function (e) {
      var rect = el.getBoundingClientRect();
      el.style.setProperty('--mx', (e.clientX - rect.left) + 'px');
      el.style.setProperty('--my', (e.clientY - rect.top) + 'px');
    });
  });

  var isTouch = window.matchMedia('(pointer: coarse)').matches;
  if (!isTouch) {
    document.querySelectorAll('[data-tilt]').forEach(function (card) {
      card.addEventListener('pointermove', function (e) {
        var rect = card.getBoundingClientRect();
        var x = (e.clientX - rect.left) / rect.width - 0.5;
        var y = (e.clientY - rect.top) / rect.height - 0.5;
        var rotateY = x * 10;
        var rotateX = -y * 10;
        card.style.transform = 'rotateX(' + rotateX.toFixed(2) + 'deg) rotateY(' + rotateY.toFixed(2) + 'deg) translateZ(6px)';
      });
      card.addEventListener('pointerleave', function () {
        card.style.transform = 'rotateX(0deg) rotateY(0deg) translateZ(0px)';
      });
    });
  }

  // =====================================================================
  // 2. SCROLL PROGRESS, REVEAL CHOREOGRAPHY & SCROLL-SPY NAV
  // =====================================================================
  var progressBar = document.getElementById('scroll-progress');
  var navLinks = document.querySelectorAll('.nav-link');
  var sections = Array.from(document.querySelectorAll('main section[id]'));

  function updateScrollUI() {
    var scrollTop = window.scrollY || document.documentElement.scrollTop;
    var docHeight = document.documentElement.scrollHeight - window.innerHeight;
    var pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
    if (progressBar) {
      progressBar.style.width = pct + '%';
    }

    // Scroll spy
    var currentId = '';
    sections.forEach(function (sec) {
      var top = sec.offsetTop - 160;
      if (scrollTop >= top) {
        currentId = sec.id;
      }
    });
    navLinks.forEach(function (link) {
      if (link.getAttribute('data-section') === currentId) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }

  window.addEventListener('scroll', updateScrollUI, { passive: true });
  updateScrollUI();

  // Reveal Observer
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.reveal').forEach(function (el) {
      observer.observe(el);
    });
  } else {
    document.querySelectorAll('.reveal').forEach(function (el) {
      el.classList.add('is-visible');
    });
  }

  // Mobile Navigation Drawer
  var mobileBtn = document.getElementById('mobile-menu-btn');
  var mobileMenu = document.getElementById('mobile-menu');
  if (mobileBtn && mobileMenu) {
    mobileBtn.addEventListener('click', function () {
      var isHidden = mobileMenu.classList.toggle('hidden');
      mobileBtn.setAttribute('aria-expanded', String(!isHidden));
    });
    document.querySelectorAll('.mobile-nav-link').forEach(function (link) {
      link.addEventListener('click', function () {
        mobileMenu.classList.add('hidden');
        mobileBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Back to Top
  var topBtn = document.getElementById('back-to-top');
  if (topBtn) {
    topBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // =====================================================================
  // 3. ABOUT FOCUS PILLARS INTERACTION
  // =====================================================================
  var focusData = {
    ai: {
      title: 'Experimenting with AI Systems',
      desc: 'Exploring how conversational interfaces, AI workflows, and future agentic systems can be structured to support deeper thinking rather than passive automation.'
    },
    software: {
      title: 'Learning Through Practical Implementation',
      desc: 'Turning ideas into real interfaces and working prototypes — testing assumptions directly in code and iterating based on what actually works.'
    },
    founder: {
      title: 'Independent Founder Mindset',
      desc: 'Building ZlaudeAI from first principles with discipline, honest milestones, and a long-term commitment to creating meaningful technology.'
    },
    global: {
      title: 'Connecting Across Borders',
      desc: 'Building international friendships and exchanging perspectives with people around the world — grounded in the belief that great ideas know no borders.'
    }
  };

  var focusTabs = document.querySelectorAll('.focus-tab');
  var focusTitle = document.getElementById('focus-title');
  var focusDesc = document.getElementById('focus-desc');

  focusTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      var key = tab.getAttribute('data-focus');
      if (!focusData[key]) return;
      focusTabs.forEach(function (t) {
        t.className = 'focus-tab px-4 py-2 rounded-full text-xs font-medium border border-hairline bg-transparent text-muted hover:text-white hover:border-white/30 transition-all';
        t.setAttribute('aria-selected', 'false');
      });
      tab.className = 'focus-tab px-4 py-2 rounded-full text-xs font-medium border border-white bg-white text-black transition-all';
      tab.setAttribute('aria-selected', 'true');
      focusTitle.textContent = focusData[key].title;
      focusDesc.textContent = focusData[key].desc;
    });
  });

  // =====================================================================
  // 4. PHILOSOPHY CONTRAST TOGGLE
  // =====================================================================
  var philModes = {
    thinking: [
      { label: '01 / Questioning', title: 'Prompts Curiosity', text: 'Encourages users to ask sharper follow-up questions instead of stopping at the first response.' },
      { label: '02 / Reasoning', title: 'Strengthens Judgment', text: 'Helps people inspect assumptions and understand why an answer works.' },
      { label: '03 / Agency', title: 'Human-Centered', text: 'Amplifies independent human thinking rather than replacing it.' }
    ],
    passive: [
      { label: '01 / Dependency', title: 'Instant Shortcuts', text: 'One-click answers without context can erode genuine comprehension over time.' },
      { label: '02 / Surface Level', title: 'Missed Nuance', text: 'Accepting outputs blindly hides edge cases and weakens critical evaluation.' },
      { label: '03 / The Shift', title: 'Better Design', text: 'Great AI tools should leave the person smarter and more capable after every session.' }
    ]
  };

  var philContainer = document.getElementById('philosophy-cards');
  var philBtnThinking = document.getElementById('phil-btn-thinking');
  var philBtnPassive = document.getElementById('phil-btn-passive');

  function renderPhilosophy(mode) {
    if (!philContainer) return;
    philContainer.innerHTML = philModes[mode].map(function (item) {
      return (
        '<div class="space-y-2">' +
          '<p class="text-[10px] uppercase tracking-[0.22em] text-muted">' + item.label + '</p>' +
          '<h3 class="text-base font-medium text-white">' + item.title + '</h3>' +
          '<p class="text-xs text-muted leading-relaxed">' + item.text + '</p>' +
        '</div>'
      );
    }).join('');
  }

  if (philBtnThinking && philBtnPassive) {
    philBtnThinking.addEventListener('click', function () {
      philBtnThinking.className = 'px-5 py-2 rounded-full text-xs font-medium bg-white text-black transition-all';
      philBtnThinking.setAttribute('aria-selected', 'true');
      philBtnPassive.className = 'px-5 py-2 rounded-full text-xs font-medium text-muted hover:text-white transition-all';
      philBtnPassive.setAttribute('aria-selected', 'false');
      renderPhilosophy('thinking');
    });
    philBtnPassive.addEventListener('click', function () {
      philBtnPassive.className = 'px-5 py-2 rounded-full text-xs font-medium bg-white text-black transition-all';
      philBtnPassive.setAttribute('aria-selected', 'true');
      philBtnThinking.className = 'px-5 py-2 rounded-full text-xs font-medium text-muted hover:text-white transition-all';
      philBtnThinking.setAttribute('aria-selected', 'false');
      renderPhilosophy('passive');
    });
  }
  renderPhilosophy('thinking');

  // =====================================================================
  // 5. ZLAUDEAI CURRENT VS VISION TABS
  // =====================================================================
  var zTabCurrent = document.getElementById('zlaude-tab-current');
  var zTabVision = document.getElementById('zlaude-tab-vision');
  var zPanelCurrent = document.getElementById('zlaude-panel-current');
  var zPanelVision = document.getElementById('zlaude-panel-vision');

  if (zTabCurrent && zTabVision) {
    zTabCurrent.addEventListener('click', function () {
      zTabCurrent.className = 'px-5 py-2.5 rounded-full text-xs font-medium bg-white text-black border border-white transition-all';
      zTabCurrent.setAttribute('aria-selected', 'true');
      zTabVision.className = 'px-5 py-2.5 rounded-full text-xs font-medium bg-transparent text-muted border border-hairline hover:text-white hover:border-white/30 transition-all';
      zTabVision.setAttribute('aria-selected', 'false');
      zPanelCurrent.classList.remove('hidden');
      zPanelVision.classList.add('hidden');
    });
    zTabVision.addEventListener('click', function () {
      zTabVision.className = 'px-5 py-2.5 rounded-full text-xs font-medium bg-white text-black border border-white transition-all';
      zTabVision.setAttribute('aria-selected', 'true');
      zTabCurrent.className = 'px-5 py-2.5 rounded-full text-xs font-medium bg-transparent text-muted border border-hairline hover:text-white hover:border-white/30 transition-all';
      zTabCurrent.setAttribute('aria-selected', 'false');
      zPanelVision.classList.remove('hidden');
      zPanelCurrent.classList.add('hidden');
    });
  }

  // =====================================================================
  // 6. SELECTED PROJECTS DETAIL MODAL (STRICTLY GROUNDED)
  // =====================================================================
  var projectRecords = {
    zlaude: {
      title: 'ZlaudeAI',
      status: 'Working Prototype — Under Development',
      rows: [
        { k: 'What is the project?', v: 'An independent AI product and ecosystem initiative designed around human-centered questioning and clarity.' },
        { k: 'Current development status', v: 'Working prototype with an established visual interface ("Ask Zlaude Anything") and official geometric brand logo.' },
        { k: 'Long-term exploration', v: 'AI assistants, AI tools & workflows, agentic systems, open-weight AI models, and multimodal experiences (planned directions, not yet live features).' },
        { k: 'Technical architecture & demos', v: 'Detailed architecture notes and live demo links will be published once verified and connected via GitHub.' }
      ]
    },
    ultron: {
      title: 'ULTRON AI',
      status: 'Interactive Live Prototype',
      liveUrl: 'https://eswaraitechnology.github.io/Ultron-AI-By-Eswar-/',
      rows: [
        { k: 'What is the project?', v: 'An interactive 3D holographic orbital AI visualization exploring spatial geometry and hand-gesture-driven interaction.' },
        { k: 'Interactive capabilities', v: 'Real-time glowing 3D orbital core, gesture mode controls (GESTURES ON), zoom/reset controls, and cinematic dark UI.' },
        { k: 'Current development status', v: 'Live interactive web prototype hosted online and accessible directly via the launch button below.' }
      ]
    }
  };

  var projectModal = document.getElementById('project-modal');
  var modalTitle = document.getElementById('modal-project-title');
  var modalStatus = document.getElementById('modal-project-status');
  var modalBody = document.getElementById('modal-project-body');
  var closeProjectModal = document.getElementById('close-project-modal');

  document.querySelectorAll('.project-detail-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var key = btn.getAttribute('data-project');
      var rec = projectRecords[key];
      if (!rec || !projectModal) return;
      modalTitle.textContent = rec.title;
      modalStatus.textContent = rec.status;
      modalBody.innerHTML = rec.rows.map(function (r) {
        return (
          '<div class="p-4 rounded-2xl border border-hairline bg-black/50">' +
            '<p class="text-xs uppercase tracking-widest text-white/70 mb-1">' + r.k + '</p>' +
            '<p class="text-sm text-muted leading-relaxed">' + r.v + '</p>' +
          '</div>'
        );
      }).join('') + (rec.liveUrl
        ? '<div class="pt-2"><a href="' + rec.liveUrl + '" target="_blank" rel="noopener noreferrer" class="glass-btn glass-btn-primary px-5 py-2.5 text-xs">Launch Live Experience</a></div>'
        : '');
      projectModal.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
    });
  });

  function hideProjectModal() {
    if (!projectModal) return;
    projectModal.classList.add('hidden');
    document.body.style.overflow = '';
  }
  if (closeProjectModal) closeProjectModal.addEventListener('click', hideProjectModal);
  if (projectModal) {
    projectModal.addEventListener('click', function (e) {
      if (e.target === projectModal) hideProjectModal();
    });
  }

  // =====================================================================
  // 7. VERIFIED CERTIFICATES GALLERY & LIGHTBOX
  // =====================================================================
  var certificates = [
    {
      id: 'udyam-2026',
      category: 'enterprise',
      org: 'Ministry of MSME, Govt. of India',
      title: 'Udyam Registration Certificate — ZLAUDE AI',
      type: 'Official Micro Enterprise Registration (UDYAM-AP-04-0160092)',
      date: '19 December 2026',
      img: '/.netlify/images?url=/assets/cert_udyam_zlaude_ai.jpg&w=800&q=75'
    },
    {
      id: 'ibr-2026',
      category: 'record',
      org: 'Indian Book of Records',
      title: 'Indian World Record — Multi-Electronics Live Demonstration',
      type: 'Official Record Recognition',
      date: '15 August 2026',
      img: '/.netlify/images?url=/assets/cert_indian_book_of_records.jpg&w=900&q=75'
    },
    {
      id: 'be10x',
      category: 'be10x',
      org: 'Be10x',
      title: 'AI Tools & Claude Workshop',
      type: 'Certificate of Completion',
      date: 'August 30, 2026',
      img: '/.netlify/images?url=/assets/cert_be10x.jpg&w=700&q=75'
    },
    {
      id: 'freedom-jul09',
      category: 'freedom',
      org: 'Freedom with AI',
      title: 'Freedom with AI Masterclass',
      type: 'Certificate of Completion',
      date: '9 July 2026',
      img: '/.netlify/images?url=/assets/cert_freedom_jul09.jpg&w=700&q=75'
    },
    {
      id: 'freedom-jul04',
      category: 'freedom',
      org: 'Freedom with AI',
      title: 'Freedom with AI Masterclass',
      type: 'Certificate of Completion',
      date: '4 July 2026',
      img: '/.netlify/images?url=/assets/cert_freedom_jul04.jpg&w=700&q=75'
    },
    {
      id: 'freedom-jul02',
      category: 'freedom',
      org: 'Freedom with AI',
      title: 'Freedom with AI Masterclass',
      type: 'Certificate of Completion',
      date: '2 July 2026',
      img: '/.netlify/images?url=/assets/cert_freedom_jul02.jpg&w=700&q=75'
    },
    {
      id: 'freedom-jun13',
      category: 'freedom',
      org: 'Freedom with AI',
      title: 'Freedom with AI Masterclass',
      type: 'Certificate of Completion',
      date: '13 June 2026',
      img: '/.netlify/images?url=/assets/cert_freedom_jun13.jpg&w=700&q=75'
    },
    {
      id: 'outskill',
      category: 'outskill',
      org: 'Outskill',
      title: 'Generative AI Mastermind',
      type: 'Certificate of Completion',
      date: 'Date not printed on certificate',
      img: '/.netlify/images?url=/assets/cert_outskill.jpg&w=700&q=75'
    },
    {
      id: 'scaler',
      category: 'scaler',
      org: 'Scaler Masterclass',
      title: 'SOLID Principles Every Developer Must Know',
      type: 'Certificate of Participation',
      date: 'Date illegible on source scan',
      img: '/.netlify/images?url=/assets/cert_scaler.jpg&w=700&q=75'
    }
  ];

  var certGrid = document.getElementById('cert-grid');
  var certModal = document.getElementById('cert-modal');
  var certModalOrg = document.getElementById('cert-modal-org');
  var certModalTitle = document.getElementById('cert-modal-title');
  var certModalImg = document.getElementById('cert-modal-img');
  var certModalDate = document.getElementById('cert-modal-date');
  var closeCertModal = document.getElementById('close-cert-modal');

  function renderCertificates(filter) {
    if (!certGrid) return;
    var list = filter === 'all' ? certificates : certificates.filter(function (c) { return c.category === filter; });
    certGrid.innerHTML = list.map(function (c) {
      return (
        '<button type="button" data-cert-id="' + c.id + '" class="cert-card text-left liquid-glass rounded-3xl p-4 group focus:outline-none">' +
          '<div class="rounded-2xl overflow-hidden border border-hairline bg-black aspect-[16/11] mb-4">' +
            '<img src="' + c.img + '" alt="' + c.org + ' — ' + c.title + '" class="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500" loading="lazy" decoding="async" />' +
          '</div>' +
          '<div class="px-1 space-y-1">' +
            '<div class="flex items-center justify-between gap-2">' +
              '<span class="text-[10px] uppercase tracking-[0.2em] text-muted">' + c.org + '</span>' +
              '<span class="text-[10px] text-white/60">' + c.date + '</span>' +
            '</div>' +
            '<h3 class="text-sm font-medium text-white group-hover:text-white/90">' + c.title + '</h3>' +
            '<p class="text-[11px] text-muted">' + c.type + '</p>' +
          '</div>' +
        '</button>'
      );
    }).join('');

    // Bind lightbox click & glass light tracking
    certGrid.querySelectorAll('.cert-card').forEach(function (btn) {
      btn.addEventListener('pointermove', function (e) {
        var rect = btn.getBoundingClientRect();
        btn.style.setProperty('--mx', (e.clientX - rect.left) + 'px');
        btn.style.setProperty('--my', (e.clientY - rect.top) + 'px');
      });
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-cert-id');
        var cert = certificates.find(function (item) { return item.id === id; });
        if (!cert || !certModal) return;
        certModalOrg.textContent = cert.org + ' • ' + cert.type;
        certModalTitle.textContent = cert.title;
        certModalImg.src = cert.img;
        certModalImg.alt = cert.org + ' — ' + cert.title;
        certModalDate.textContent = 'Recorded Date: ' + cert.date;
        certModal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
      });
    });
  }

  document.querySelectorAll('.cert-filter-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var filter = btn.getAttribute('data-filter');
      document.querySelectorAll('.cert-filter-btn').forEach(function (b) {
        b.className = 'cert-filter-btn px-4 py-2 rounded-full text-xs font-medium bg-transparent text-muted border border-hairline hover:text-white transition-all';
      });
      btn.className = 'cert-filter-btn px-4 py-2 rounded-full text-xs font-medium bg-white text-black border border-white transition-all';
      renderCertificates(filter);
    });
  });

  function hideCertModal() {
    if (!certModal) return;
    certModal.classList.add('hidden');
    document.body.style.overflow = '';
  }
  if (closeCertModal) closeCertModal.addEventListener('click', hideCertModal);
  if (certModal) {
    certModal.addEventListener('click', function (e) {
      if (e.target === certModal) hideCertModal();
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      hideProjectModal();
      hideCertModal();
    }
  });

  var ibrFeaturedBtn = document.getElementById('ibr-featured-btn');
  if (ibrFeaturedBtn) {
    ibrFeaturedBtn.addEventListener('click', function () {
      var cert = certificates.find(function (item) { return item.id === 'ibr-2026'; });
      if (!cert || !certModal) return;
      certModalOrg.textContent = cert.org + ' • ' + cert.type;
      certModalTitle.textContent = cert.title;
      certModalImg.src = cert.img;
      certModalImg.alt = cert.org + ' — ' + cert.title;
      certModalDate.textContent = 'Recorded Date: ' + cert.date + ' • Katuri Public School, Guntur';
      certModal.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
    });
  }

  function openUdyamCertModal() {
    var cert = certificates.find(function (item) { return item.id === 'udyam-2026'; });
    if (!cert || !certModal) return;
    certModalOrg.textContent = cert.org + ' • ' + cert.type;
    certModalTitle.textContent = cert.title;
    certModalImg.src = cert.img;
    certModalImg.alt = cert.org + ' — ' + cert.title;
    certModalDate.textContent = 'Incorporated: 21 Oct 2026 • Udyam Registered: 19 Dec 2026 • Units: Zlaude AI & Zlaude AI Academy';
    certModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }
  var udyamViewBtn = document.getElementById('udyam-view-btn');
  var udyamThumbBtn = document.getElementById('udyam-cert-thumb-btn');
  if (udyamViewBtn) udyamViewBtn.addEventListener('click', openUdyamCertModal);
  if (udyamThumbBtn) udyamThumbBtn.addEventListener('click', openUdyamCertModal);

  var googleSearchBtn = document.getElementById('google-search-preview-btn');
  if (googleSearchBtn) {
    googleSearchBtn.addEventListener('click', function () {
      if (!certModal) return;
      certModalOrg.textContent = 'Google Search • Public Recognition';
      certModalTitle.textContent = 'Zlaude AI — Indexed Public Overview';
      certModalImg.src = '/.netlify/images?url=/assets/google_search_zlaude_ai.jpg&w=800&q=75';
      certModalImg.alt = 'Google Search overview for Zlaude AI founded by Eswar Kutala';
      certModalDate.textContent = 'Public search presence for Zlaude AI & Eswar Kutala';
      certModal.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
    });
  }

  // Monochrome Luxury Celebration Sparkle Burst (for Udyam Milestone)
  var celebCanvas = document.getElementById('celebration-canvas');
  var celebParticles = [];
  var celebAnimating = false;

  function triggerCelebration(originX, originY) {
    if (!celebCanvas) return;
    var ctx = celebCanvas.getContext('2d');
    if (!ctx) return;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    celebCanvas.width = window.innerWidth * dpr;
    celebCanvas.height = window.innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    var cx = typeof originX === 'number' ? originX : window.innerWidth * 0.5;
    var cy = typeof originY === 'number' ? originY : window.innerHeight * 0.4;

    for (var i = 0; i < 85; i++) {
      var angle = Math.random() * Math.PI * 2;
      var speed = 2.4 + Math.random() * 7.5;
      celebParticles.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2.6,
        size: 1.5 + Math.random() * 3.2,
        alpha: 1,
        decay: 0.012 + Math.random() * 0.014,
        shade: Math.random() > 0.35 ? 255 : 185,
        shape: Math.random() > 0.5 ? 'rect' : 'circle',
        rot: Math.random() * Math.PI,
        vrot: (Math.random() - 0.5) * 0.18
      });
    }

    if (!celebAnimating) {
      celebAnimating = true;
      function step() {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
        for (var j = celebParticles.length - 1; j >= 0; j--) {
          var p = celebParticles[j];
          p.x += p.vx;
          p.y += p.vy;
          p.vy += 0.14;
          p.vx *= 0.985;
          p.rot += p.vrot;
          p.alpha -= p.decay;
          if (p.alpha <= 0) {
            celebParticles.splice(j, 1);
            continue;
          }
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = 'rgba(' + p.shade + ',' + p.shade + ',' + p.shade + ',' + p.alpha.toFixed(2) + ')';
          if (p.shape === 'rect') {
            ctx.fillRect(-p.size, -p.size * 0.45, p.size * 2, p.size * 0.9);
          } else {
            ctx.beginPath();
            ctx.arc(0, 0, p.size * 0.65, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }
        if (celebParticles.length > 0) {
          requestAnimationFrame(step);
        } else {
          celebAnimating = false;
          ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
        }
      }
      requestAnimationFrame(step);
    }
  }

  var celebBtn = document.getElementById('celebrate-udyam-btn');
  if (celebBtn) {
    celebBtn.addEventListener('click', function (e) {
      var rect = celebBtn.getBoundingClientRect();
      triggerCelebration(rect.left + rect.width / 2, rect.top + rect.height / 2);
    });
  }

  renderCertificates('all');

  // =====================================================================
  // 8. CONTACT FORM HANDLER (IN-PAGE FEEDBACK + COPYABLE SUMMARY)
  // =====================================================================
  var contactForm = document.getElementById('contact-form');
  var contactFeedback = document.getElementById('contact-feedback');
  if (contactForm && contactFeedback) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = document.getElementById('contact-name').value.trim();
      var email = document.getElementById('contact-email').value.trim();
      var topic = document.getElementById('contact-topic').value;
      var message = document.getElementById('contact-message').value.trim();

      if (!name || !email || !message || email.indexOf('@') === -1) {
        contactFeedback.className = 'rounded-2xl border border-white/30 bg-white/[0.06] p-4 text-xs text-white';
        contactFeedback.textContent = 'Please enter your name, a valid email address, and a message.';
        contactFeedback.classList.remove('hidden');
        return;
      }

      var summaryText =
        'Hi Eswar Kutala,\n\n' +
        'Name: ' + name + '\n' +
        'Email: ' + email + '\n' +
        'Topic: ' + topic + '\n' +
        'Message: ' + message;
      var waUrl = 'https://wa.me/918555947228?text=' + encodeURIComponent(summaryText);

      window.open(waUrl, '_blank', 'noopener,noreferrer');

      contactFeedback.className = 'rounded-2xl border border-white/25 bg-white/[0.06] p-4 text-xs text-white space-y-3';
      contactFeedback.innerHTML =
        '<p class="font-medium">Opening WhatsApp to send your message to Eswar Kutala...</p>' +
        '<div class="flex flex-wrap gap-2">' +
          '<a href="' + waUrl + '" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white text-black font-medium text-[11px] hover:bg-white/90 transition-colors">Open WhatsApp Now</a>' +
          '<button type="button" id="copy-inquiry-btn" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/25 bg-white/10 hover:bg-white/20 text-white text-[11px] transition-colors">Copy Message</button>' +
        '</div>';
      contactFeedback.classList.remove('hidden');

      var copyBtn = document.getElementById('copy-inquiry-btn');
      if (copyBtn) {
        copyBtn.addEventListener('click', function () {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(summaryText).then(function () {
              copyBtn.textContent = 'Copied to Clipboard';
            }).catch(function () {
              copyBtn.textContent = 'Ready to Copy';
            });
          } else {
            var ta = document.createElement('textarea');
            ta.value = summaryText;
            document.body.appendChild(ta);
            ta.select();
            try { document.execCommand('copy'); copyBtn.textContent = 'Copied to Clipboard'; } catch (err) {}
            document.body.removeChild(ta);
          }
        });
      }
      contactForm.reset();
    });
  }

  // =====================================================================
  // 9. THREE.JS 3D LIQUID-GLASS MONOLITH HERO SCENE
  // =====================================================================
  function initHero3D() {
    var canvas = document.getElementById('hero-3d-canvas');
    if (!canvas || !window.THREE) return;

    var renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
    } catch (err) {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(0, 0, 7.2);

    function resize() {
      var w = canvas.parentElement ? canvas.parentElement.clientWidth : window.innerWidth;
      var h = canvas.parentElement ? canvas.parentElement.clientHeight : window.innerHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / Math.max(1, h);
      camera.updateProjectionMatrix();
    }
    resize();
    window.addEventListener('resize', resize);

    // Monochrome Studio Lighting
    var ambient = new THREE.AmbientLight(0xffffff, 0.35);
    scene.add(ambient);

    var keyLight = new THREE.DirectionalLight(0xffffff, 1.4);
    keyLight.position.set(5, 6, 6);
    scene.add(keyLight);

    var rimLight = new THREE.PointLight(0xffffff, 1.2, 22);
    rimLight.position.set(-5, -3, 3);
    scene.add(rimLight);

    // Sculptural Liquid-Glass TorusKnot Core
    var knotGeo = new THREE.TorusKnotGeometry(1.55, 0.42, 160, 28);
    var knotMat = new THREE.MeshPhysicalMaterial({
      color: 0x111111,
      metalness: 0.92,
      roughness: 0.12,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      reflectivity: 1.0
    });
    var knot = new THREE.Mesh(knotGeo, knotMat);
    knot.position.set(1.3, 0.1, -1.2);
    scene.add(knot);

    // Architectural Wireframe Halo
    var haloGeo = new THREE.IcosahedronGeometry(2.65, 1);
    var haloMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      wireframe: true,
      transparent: true,
      opacity: 0.075
    });
    var halo = new THREE.Mesh(haloGeo, haloMat);
    halo.position.copy(knot.position);
    scene.add(halo);

    // Monochrome Fine Dust Field
    var pCount = 260;
    var positions = new Float32Array(pCount * 3);
    for (var i = 0; i < pCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 16;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 11;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8 - 2;
    }
    var pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    var pMat = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.028,
      transparent: true,
      opacity: 0.45
    });
    var particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    var targetX = 0;
    var targetY = 0;
    window.addEventListener('pointermove', function (e) {
      targetX = (e.clientX / window.innerWidth - 0.5) * 0.85;
      targetY = (e.clientY / window.innerHeight - 0.5) * 0.65;
    }, { passive: true });

    var clock = new THREE.Clock();
    function animate() {
      requestAnimationFrame(animate);
      var t = clock.getElapsedTime();
      var scrollShift = Math.min(1, (window.scrollY || 0) / 900);

      knot.rotation.x += (targetY * 0.4 + t * 0.16 - knot.rotation.x) * 0.04;
      knot.rotation.y += (targetX * 0.6 + t * 0.22 - knot.rotation.y) * 0.04;
      knot.position.y = 0.1 - scrollShift * 1.1;

      halo.rotation.y = -t * 0.08 + targetX * 0.3;
      halo.rotation.x = t * 0.05 + targetY * 0.2;
      halo.position.y = knot.position.y;

      particles.rotation.y = t * 0.018;
      particles.position.y = -scrollShift * 0.5;

      renderer.render(scene, camera);
    }
    animate();
  }

  // =====================================================================
  // 10. INTERACTIVE 3D WIREFRAME GLOBE (GLOBAL CONNECTIONS)
  // =====================================================================
  function initGlobe() {
    var canvas = document.getElementById('globe-canvas');
    if (!canvas) return;
    var ctx = canvas.getContext('2d');
    if (!ctx) return;

    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var width = 0;
    var height = 0;

    function resizeGlobe() {
      var rect = canvas.getBoundingClientRect();
      width = Math.max(240, rect.width);
      height = Math.max(240, rect.height);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resizeGlobe();
    window.addEventListener('resize', resizeGlobe);

    // Generate Fibonacci sphere points
    var pts = [];
    var totalPts = 210;
    var goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (var i = 0; i < totalPts; i++) {
      var y = 1 - (i / (totalPts - 1)) * 2;
      var r = Math.sqrt(1 - y * y);
      var theta = goldenAngle * i;
      pts.push({
        x: Math.cos(theta) * r,
        y: y,
        z: Math.sin(theta) * r,
        highlight: i % 19 === 0
      });
    }

    var rotY = 0;
    var rotX = 0.24;
    var isDragging = false;
    var lastX = 0;
    var lastY = 0;

    canvas.addEventListener('pointerdown', function (e) {
      isDragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
    });
    window.addEventListener('pointerup', function () {
      isDragging = false;
    });
    window.addEventListener('pointermove', function (e) {
      if (!isDragging) return;
      var dx = e.clientX - lastX;
      var dy = e.clientY - lastY;
      rotY += dx * 0.008;
      rotX = Math.max(-1.1, Math.min(1.1, rotX + dy * 0.008));
      lastX = e.clientX;
      lastY = e.clientY;
    });

    function drawGlobe() {
      requestAnimationFrame(drawGlobe);
      if (!isDragging) rotY += 0.0032;

      ctx.clearRect(0, 0, width, height);
      var cx = width / 2;
      var cy = height / 2;
      var radius = Math.min(width, height) * 0.37;

      // Subtle glass rim circle
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
      ctx.lineWidth = 1;
      ctx.stroke();

      var cosY = Math.cos(rotY), sinY = Math.sin(rotY);
      var cosX = Math.cos(rotX), sinX = Math.sin(rotX);

      var projected = [];
      for (var i = 0; i < pts.length; i++) {
        var p = pts[i];
        var x1 = p.x * cosY - p.z * sinY;
        var z1 = p.z * cosY + p.x * sinY;
        var y2 = p.y * cosX - z1 * sinX;
        var z2 = z1 * cosX + p.y * sinX;

        var scale = 2.6 / (2.6 - z2 * 0.65);
        var sx = cx + x1 * radius * scale;
        var sy = cy + y2 * radius * scale;
        projected.push({ x: sx, y: sy, z: z2, highlight: p.highlight });
      }

      // Connect highlighted idea nodes on front hemisphere
      var frontNodes = projected.filter(function (p) { return p.highlight && p.z > -0.15; });
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.18)';
      ctx.lineWidth = 0.8;
      for (var a = 0; a < frontNodes.length; a++) {
        for (var b = a + 1; b < frontNodes.length; b++) {
          var dist = Math.hypot(frontNodes[a].x - frontNodes[b].x, frontNodes[a].y - frontNodes[b].y);
          if (dist < radius * 1.15) {
            ctx.beginPath();
            ctx.moveTo(frontNodes[a].x, frontNodes[a].y);
            ctx.quadraticCurveTo(cx, cy - radius * 0.15, frontNodes[b].x, frontNodes[b].y);
            ctx.stroke();
          }
        }
      }

      // Draw sphere dots
      for (var j = 0; j < projected.length; j++) {
        var pt = projected[j];
        var alpha = Math.max(0.08, (pt.z + 1) * 0.48);
        var dotR = pt.highlight ? 2.8 : 1.35;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, dotR, 0, Math.PI * 2);
        ctx.fillStyle = pt.highlight
          ? 'rgba(255, 255, 255, ' + Math.min(1, alpha + 0.35).toFixed(2) + ')'
          : 'rgba(255, 255, 255, ' + alpha.toFixed(2) + ')';
        ctx.fill();
      }
    }
    drawGlobe();
  }

  window.addEventListener('load', function () {
    initHero3D();
    initGlobe();
  });
})();
