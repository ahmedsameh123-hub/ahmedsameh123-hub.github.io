(() => {
  const root = document.documentElement;
  const themeButton = document.getElementById('theme-toggle');
  const themeIcon = document.getElementById('theme-icon');
  const menuButton = document.getElementById('menu-toggle');
  const nav = document.getElementById('primary-nav');
  const progressBar = document.getElementById('scroll-progress');

  // ===== THEME =====
  const themeKey = 'as-portfolio-theme';
  const sun = '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/>';
  const moon = '<path d="M20.2 15.6A8.5 8.5 0 0 1 8.4 3.8 8.5 8.5 0 1 0 20.2 15.6Z"/>';
  let savedTheme = null;
  try { savedTheme = localStorage.getItem(themeKey); } catch (_) {}
  if (savedTheme === 'light' || savedTheme === 'dark') root.dataset.theme = savedTheme;

  const syncThemeButton = () => {
    const light = root.dataset.theme === 'light';
    themeButton.setAttribute('aria-label', light ? 'Switch to dark theme' : 'Switch to light theme');
    themeIcon.innerHTML = light ? moon : sun;
  };
  syncThemeButton();
  themeButton.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
    try { localStorage.setItem(themeKey, root.dataset.theme); } catch (_) {}
    syncThemeButton();
  });

  // ===== MOBILE NAV =====
  menuButton.addEventListener('click', () => {
    const open = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!open));
    menuButton.setAttribute('aria-label', open ? 'Open navigation' : 'Close navigation');
    nav.classList.toggle('open', !open);
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
  }));

  // ===== SCROLL PROGRESS & ACTIVE NAV =====
  window.addEventListener('scroll', () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar && max > 0) {
      progressBar.style.width = `${Math.min(100, (window.scrollY / max) * 100)}%`;
    }
  }, { passive: true });

  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        document.querySelectorAll('.nav-links a').forEach(a => a.removeAttribute('aria-current'));
        const cur = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
        if (cur) cur.setAttribute('aria-current', 'location');
      }
    });
  }, { rootMargin: '-32% 0px -56% 0px' });
  document.querySelectorAll('main section[id]').forEach(sec => sectionObserver.observe(sec));

  // ===== REVEAL ANIMATION =====
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reducedMotion) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    }), { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add('visible'));
  }

  // ===== PROJECT CATEGORY FILTER =====
  document.querySelectorAll('.filter-btn[data-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn[data-filter]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      document.querySelectorAll('.project-card[data-category]').forEach(card => {
        const cats = (card.dataset.category || '').split(' ');
        card.hidden = !(filter === 'all' || cats.includes(filter));
      });
    });
  });

  // ===== CERTIFICATIONS DATA & RENDER =====
  const CERTS = [
    {
      title: 'Computer Vision & LLM Engineering (Hire Ready)',
      issuer: 'NTI & MCIT (Digital Egypt Youth)',
      date: 'Jul – Oct 2026',
      meta: '540 Hours · Score: 93% · ID: 241288',
      cat: 'ai',
      file: 'assets/certs/nti-cv-llm-engineering-540h.pdf',
      type: 'pdf'
    },
    {
      title: 'Artificial Intelligence Fundamentals',
      issuer: 'Huawei ICT Academy',
      date: 'Oct 2, 2026',
      meta: 'Code: ICT20261002000929',
      cat: 'ai',
      file: 'assets/certs/huawei-ai-fundamentals.jpg',
      type: 'img'
    },
    {
      title: 'Getting Started with Deep Learning',
      issuer: 'NVIDIA',
      date: 'Sep 4, 2025',
      meta: 'Certificate of Competency · ID: wLIH9ISjTpShQCsfbljmbQ',
      cat: 'ai',
      file: 'assets/certs/nvidia-deep-learning.pdf',
      type: 'pdf'
    },
    {
      title: 'AWS Academy Machine Learning Foundations',
      issuer: 'AWS Academy',
      date: 'May 13, 2025',
      meta: '20 Hours · Credly Verified',
      cat: 'ai',
      file: 'assets/certs/aws-machine-learning-foundations.pdf',
      type: 'pdf'
    },
    {
      title: 'Big Data Analysis (Summer Training)',
      issuer: 'NTI & ITIDA',
      date: 'Aug 2025',
      meta: '120 Hours · Score: 88.5% · ID: 241288',
      cat: 'data',
      file: 'assets/certs/nti-big-data-analysis-120h.pdf',
      type: 'pdf'
    },
    {
      title: 'HCIA-Big Data V3.5 Course',
      issuer: 'Huawei ICT Academy',
      date: 'Aug 22, 2025',
      meta: 'Code: EBG20250822000058',
      cat: 'data',
      file: 'assets/certs/huawei-hcia-big-data.jpg',
      type: 'img'
    },
    {
      title: 'AWS Academy Cloud Foundations',
      issuer: 'AWS Academy',
      date: 'Dec 27, 2023',
      meta: '20 Hours · Credly Verified',
      cat: 'data',
      file: 'assets/certs/aws-cloud-foundations.pdf',
      type: 'pdf'
    },
    {
      title: 'AI for Business Professionals',
      issuer: 'HP LIFE / HP Foundation',
      date: 'Mar 26, 2026',
      meta: 'Serial: 3f380d14-707b-4efa-88c4-721c22b8c582',
      cat: 'ai',
      file: 'assets/certs/hp-ai-for-business.pdf',
      type: 'pdf'
    },
    {
      title: 'Data Science & Analytics',
      issuer: 'HP LIFE / HP Foundation',
      date: 'Mar 26, 2026',
      meta: 'Serial: 63b6d35a-fe91-4374-b379-30bffdb88321',
      cat: 'data',
      file: 'assets/certs/hp-data-science-analytics.pdf',
      type: 'pdf'
    },
    {
      title: 'Critical Thinking in the AI Era',
      issuer: 'HP LIFE / HP Foundation',
      date: 'Mar 26, 2026',
      meta: 'Serial: 6cac290c-7696-47e0-bd07-c2216e9e2466',
      cat: 'eng',
      file: 'assets/certs/hp-critical-thinking-ai.pdf',
      type: 'pdf'
    },
    {
      title: 'Front-End Diploma (Online 128)',
      issuer: 'MEC Academy',
      date: 'Apr – Oct 2024',
      meta: '18-Week Web Development Diploma',
      cat: 'eng',
      file: 'assets/certs/mec-frontend-diploma.pdf',
      type: 'pdf'
    },
    {
      title: 'CIB Summer Internship — "The Green Leap"',
      issuer: 'CIB Bank Egypt',
      date: 'Jul 2025',
      meta: 'With IFC, SAS, Frankfurt School & LinkedIn Learning',
      cat: 'eng',
      file: 'assets/certs/cib-green-leap-internship.pdf',
      type: 'pdf'
    },
    {
      title: 'What is Innovation?',
      issuer: 'Arizona State University (ASU)',
      date: 'Nov 17, 2025',
      meta: '10 Hours · School for the Future of Innovation in Society',
      cat: 'eng',
      file: 'assets/certs/asu-what-is-innovation.pdf',
      type: 'pdf'
    },
    {
      title: 'Learning Data Analytics: 1 Foundations',
      issuer: 'LinkedIn Learning',
      date: 'Jul 22, 2025',
      meta: '3h 29m · Verified Certificate',
      cat: 'data',
      file: 'assets/certs/linkedin-data-analytics.pdf',
      type: 'pdf'
    },
    {
      title: 'Sustainability Foundations: Core Concepts',
      issuer: 'LinkedIn Learning',
      date: 'Jul 16, 2025',
      meta: '53m · Environmental Sustainability',
      cat: 'eng',
      file: 'assets/certs/linkedin-sustainability.pdf',
      type: 'pdf'
    },
    {
      title: 'Data Science Learn Badge',
      issuer: 'SAS',
      date: '2025',
      meta: 'CIB Green Leap Partner Credential',
      cat: 'data',
      file: 'assets/certs/sas-data-science-learn.png',
      type: 'img'
    }
  ];

  const certsGrid = document.getElementById('certs-grid');
  certsGrid.innerHTML = CERTS.map((c, idx) => `
    <article class="cert-card reveal visible" data-cert-cat="${c.cat}">
      <div class="cert-top">
        <span class="cert-issuer-pill">${c.issuer}</span>
        <span class="cert-date">${c.date}</span>
      </div>
      <h4>${c.title}</h4>
      <div class="cert-meta">${c.meta}</div>
      <button class="cert-btn" type="button" data-cert-idx="${idx}">View Certificate ↗</button>
    </article>
  `).join('');

  document.querySelectorAll('.cert-filter').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.cert-filter').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const f = btn.dataset.certFilter;
      document.querySelectorAll('.cert-card').forEach(card => {
        card.hidden = !(f === 'all' || card.dataset.certCat === f);
      });
    });
  });

  // ===== MODAL (VIDEO DEMOS & CERTIFICATES) =====
  const modal = document.getElementById('media-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalBody = document.getElementById('modal-body');
  const closeModal = () => {
    modal.classList.remove('open');
    modalBody.innerHTML = '';
    document.body.style.overflow = '';
  };

  document.getElementById('modal-close').addEventListener('click', closeModal);
  modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && modal.classList.contains('open')) closeModal(); });

  document.addEventListener('click', e => {
    const vidBtn = e.target.closest('[data-video]');
    if (vidBtn) {
      modalTitle.textContent = vidBtn.dataset.title || 'Live Demo';
      modalBody.innerHTML = `<video src="${vidBtn.dataset.video}" controls autoplay playsinline></video>`;
      modal.classList.add('open');
      document.body.style.overflow = 'hidden';
      return;
    }
    const certBtn = e.target.closest('[data-cert-idx]');
    if (certBtn) {
      const c = CERTS[Number(certBtn.dataset.certIdx)];
      modalTitle.textContent = `${c.title} — ${c.issuer}`;
      if (c.type === 'img') {
        modalBody.innerHTML = `<img src="${c.file}" alt="${c.title}">`;
      } else {
        modalBody.innerHTML = `<iframe src="${c.file}" title="${c.title}"></iframe>`;
      }
      modal.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
  });

  // ===== VISIONCORE INTERACTIVE SIDEKICK =====
  const companion = document.getElementById('companion');
  const msgEl = document.getElementById('companion-message');
  const tagEl = document.getElementById('companion-tag');
  const nextBtn = document.getElementById('companion-next');
  const pauseBtn = document.getElementById('companion-pause');
  const hideBtn = document.getElementById('companion-hide');

  const INSIGHTS = [
    ['FRAMEPILOT · CV + AGENT', '85–92% active speaker coverage across 2–4 synced cameras via YOLO11, MediaPipe & Qwen3-8B.'],
    ['TRAINMATE · EDGE ML', 'On-device BiLSTM TFLite classifier + 33-landmark ML Kit pose FSM coaching 4 workouts live.'],
    ['ZOO ASSISTANT · CRAG', 'Unified CLIP/BLIP multimodal retrieval with Gemini self-grading & zero-hallucination citations.'],
    ['WAMEED · FULL-STACK', '12 bilingual RTL/LTR digital invitation themes with live postMessage phone preview & audit logs.'],
    ['NTI HIRE READY · 93%', '540 intensive hours across Computer Vision, Deep Learning, LLMs, RAG, and production MLOps.']
  ];
  let insightIdx = 0;
  let paused = false;
  let hidden = false;

  const showInsight = (idx) => {
    const [tag, msg] = INSIGHTS[idx % INSIGHTS.length];
    tagEl.textContent = tag;
    msgEl.textContent = msg;
  };
  nextBtn.addEventListener('click', () => { insightIdx = (insightIdx + 1) % INSIGHTS.length; showInsight(insightIdx); });
  document.getElementById('companion-pet').addEventListener('click', () => { insightIdx = (insightIdx + 1) % INSIGHTS.length; showInsight(insightIdx); });
  pauseBtn.addEventListener('click', () => {
    paused = !paused;
    companion.classList.toggle('is-paused', paused);
    pauseBtn.textContent = paused ? 'Play' : 'Pause';
    pauseBtn.setAttribute('aria-pressed', String(paused));
  });
  hideBtn.addEventListener('click', () => {
    hidden = !hidden;
    companion.classList.toggle('is-hidden', hidden);
    hideBtn.textContent = hidden ? 'Show' : 'Hide';
    hideBtn.setAttribute('aria-expanded', String(!hidden));
  });
  companion.hidden = false;

  // ===== COPY EMAIL & PHONE =====
  const statusEl = document.getElementById('email-status');
  const copyText = async (txt, label) => {
    try {
      await navigator.clipboard.writeText(txt);
      statusEl.textContent = `${label} copied to clipboard.`;
    } catch (_) {
      statusEl.textContent = `${label}: ${txt}`;
    }
  };
  document.getElementById('copy-email').addEventListener('click', () => copyText('ahmedbsameh.zo@gmail.com', 'Email'));
  document.getElementById('copy-phone').addEventListener('click', () => copyText('+20 127 392 4810', 'Phone'));

  document.getElementById('year').textContent = new Date().getFullYear();
})();
