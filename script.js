(function () {
      'use strict';

      /* ----------------------------------------------------------------------
         1. CINEMATIC PRELOADER CURTAIN (<1.0s)
         ---------------------------------------------------------------------- */
      const preloader = document.getElementById('preloader');
      const preloaderBar = document.getElementById('preloaderBar');
      const preloaderCounter = document.getElementById('preloaderCounter');
      let bootPct = 0;

      const bootInterval = setInterval(() => {
        bootPct += Math.floor(Math.random() * 18) + 12;
        if (bootPct >= 100) {
          bootPct = 100;
          clearInterval(bootInterval);
          setTimeout(() => preloader.classList.add('loaded'), 180);
        }
        preloaderBar.style.width = bootPct + '%';
        preloaderCounter.textContent = `INITIALIZING ${bootPct}%`;
      }, 65);

      /* ----------------------------------------------------------------------
         2. STRUCTURED DATA (SKILLS & DOMAIN-THEMED PROJECT CASE STUDIES)
         ---------------------------------------------------------------------- */
      const SKILLS_DATA = [
        { name: 'HTML5', category: 'frontend', tag: 'Frontend', code: 'H5', level: 96 },
        { name: 'CSS3 & Glassmorphism', category: 'frontend', tag: 'Frontend', code: 'CS', level: 95 },
        { name: 'JavaScript (ES6+)', category: 'frontend', tag: 'Frontend', code: 'JS', level: 93 },
        { name: 'ReactJS', category: 'frontend', tag: 'Frontend', code: 'RE', level: 89 },
        { name: 'Angular (14+)', category: 'frontend', tag: 'Frontend', code: 'NG', level: 87 },
        { name: 'Responsive UI Design', category: 'frontend', tag: 'Frontend', code: 'UI', level: 95 },

        { name: 'Node.js', category: 'backend', tag: 'Backend', code: 'ND', level: 87 },
        { name: 'Express.js', category: 'backend', tag: 'Backend', code: 'EX', level: 86 },
        { name: 'PHP', category: 'backend', tag: 'Backend', code: 'PH', level: 93 },
        { name: 'Laravel', category: 'backend', tag: 'Backend', code: 'LV', level: 88 },
        { name: 'C#', category: 'backend', tag: 'Backend', code: 'C#', level: 85 },
        { name: 'ASP.NET Core MVC', category: 'backend', tag: 'Backend', code: '.N', level: 87 },
        { name: 'REST APIs', category: 'backend', tag: 'Backend', code: 'AP', level: 91 },

        { name: 'MySQL', category: 'database', tag: 'Database', code: 'MY', level: 93 },
        { name: 'MongoDB', category: 'database', tag: 'Database', code: 'MG', level: 86 },
        { name: 'SQL Server', category: 'database', tag: 'Database', code: 'SQ', level: 88 },

        { name: 'Git & GitHub', category: 'tools', tag: 'Tools', code: 'GT', level: 92 },
        { name: 'Clean Code Architecture', category: 'tools', tag: 'Architecture', code: 'CA', level: 90 },
        { name: 'Problem Solving', category: 'tools', tag: 'Core', code: 'PS', level: 94 }
      ];

      const PROJECTS_CASE_STUDIES = {
        'learnify': {
          title: 'Learnify LMS — Adaptive Learning & Intelligent Examination Platform',
          eyebrow: 'Flagship Full-Stack AI LMS & Exam Engine',
          accent: '#a855f7',
          problem: 'Traditional e-learning portals lack real-time tutoring assistance and adaptive exam verification, leaving self-paced Computer Science students without instant feedback.',
          summary: 'Modern full-stack LMS & exam engine with integrated AI Study Assistant/Chatbot, 20 interactive CS learning modules, timed exam simulator, auto-certificates, and deep-purple glassmorphism UI.',
          architecture: [
            'Integrated AI Study Assistant / Chatbot providing contextual explanations across 20 interactive Computer Science modules.',
            'Timed Examination Simulator with live countdown enforcement, automated scoring, and instant certificate issuance.',
            'Deep-purple glassmorphism interface engineered for high visual clarity and responsive cross-device study.'
          ],
          tech: ['PHP 8', 'MySQL', 'JavaScript', 'AI Chatbot', 'Glassmorphism UI'],
          github: 'https://github.com/samarhussain110'
        },
        'life-admin': {
          title: 'LIFE Admin Dashboard — Operational Control & Management Platform',
          eyebrow: 'Enterprise Security & RBAC Control Center',
          accent: '#10b981',
          problem: 'Multi-user operational platforms require strict role isolation, SQL-injection immunity, and real-time visibility into system data changes.',
          summary: 'Robust administrative dashboard with secure Role-Based Access Control (RBAC), PDO session management, real-time analytics, user data management, and content CRUD controls.',
          architecture: [
            'Built with PHP Data Objects (PDO) prepared statements and hardened session handling to eliminate SQL injection vectors.',
            'Role-Based Access Control (RBAC) enforcing granular read/write permissions across admin tiers.',
            'Real-time operational telemetry cards paired with full user and content CRUD pipelines.'
          ],
          tech: ['PHP (PDO)', 'MySQL', 'RBAC Security', 'Real-Time Analytics'],
          github: 'https://github.com/samarhussain110'
        },
        'defenza': {
          title: "Defenza — Women's Safety Emergency System",
          eyebrow: 'Real-Time Emergency Alert & Geolocation Platform',
          accent: '#f43f5e',
          problem: 'During critical emergencies, victims need a zero-friction mechanism to broadcast live GPS coordinates and alert trusted contacts in a single tap.',
          summary: "Real-time safety app featuring one-tap SOS alert to emergency contacts, real-time live location sharing, and quick access to emergency helpline. Developed collaboratively by Samar Hussain, Aneesa, and Sajida.",
          architecture: [
            'One-tap SOS trigger engineered for instant emergency alert dispatch via PHPMailer and rapid helpline dialing.',
            'HTML5 Geolocation API integration capturing live latitude/longitude coordinates for real-time tracking.',
            'Team Collaboration: Engineered by Samar Hussain alongside team contributors Aneesa and Sajida.'
          ],
          tech: ['PHP', 'MySQL', 'Geolocation API', 'PHPMailer SOS'],
          github: 'https://github.com/samarhussain110'
        },
        'angular-food': {
          title: 'Dynamic Angular App — Fast-Food E-Commerce Platform',
          eyebrow: 'Angular 14+ Single Page Storefront',
          accent: '#f97316',
          problem: 'Fast-food ordering platforms demand instantaneous menu filtering, zero-reload cart updates, and responsive mobile ergonomics.',
          summary: 'E-commerce web application built using Angular 14+ featuring dynamic product management, fast-food e-commerce functionality, and responsive UI.',
          architecture: [
            'Modular Angular 14+ component hierarchy powered by TypeScript and Reactive Forms for instant validation.',
            'Dynamic product catalog management with real-time cart quantity & pricing recalculation.',
            'Responsive mobile-first storefront optimized for high-speed ordering flows.'
          ],
          tech: ['Angular 14+', 'TypeScript', 'Reactive Forms', 'Responsive UI'],
          github: 'https://github.com/samarhussain110'
        },
        'admission-system': {
          title: 'Online Admission Form System — Student Registration Platform',
          eyebrow: 'ASP.NET Core MVC Enterprise Application',
          accent: '#38bdf8',
          problem: 'Paper-based institutional student registrations create data entry bottlenecks and validation errors during peak admission cycles.',
          summary: 'Streamlined student admissions platform built with ASP.NET Core MVC featuring student registration and form submission processing.',
          architecture: [
            'Clean Model-View-Controller (MVC) architecture in C# and ASP.NET Core with server-side data annotation validation.',
            'Structured applicant registration pipeline persisting verified student records into SQL Server.',
            'Instant submission confirmation workflow simplifying administrative admissions review.'
          ],
          tech: ['C#', 'ASP.NET Core MVC', 'SQL Server', 'Entity Framework'],
          github: 'https://github.com/samarhussain110'
        }
      };

      /* ----------------------------------------------------------------------
         3. RENDER SKILLS MATRIX & FILTER TABS
         ---------------------------------------------------------------------- */
      const skillsGrid = document.getElementById('skillsGrid');
      skillsGrid.innerHTML = SKILLS_DATA.map(skill => `
        <div class="skill-card" data-category="${skill.category}" aria-label="${skill.name}: ${skill.level}% proficiency">
          <div class="skill-top">
            <div class="skill-info">
              <div class="skill-icon">${skill.code}</div>
              <div>
                <div class="skill-name">${skill.name}</div>
                <div class="skill-cat-tag">${skill.tag}</div>
              </div>
            </div>
            <span style="font-family: var(--font-mono); font-size: 0.78rem; color: var(--accent-cyan); font-weight: 600;">${skill.level}%</span>
          </div>
          <div class="skill-bar-track">
            <div class="skill-bar-fill" role="progressbar" aria-label="${skill.name} proficiency" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${skill.level}" data-width="${skill.level}%"></div>
          </div>
        </div>
      `).join('');

      document.getElementById('skillFilters').addEventListener('click', (e) => {
        const btn = e.target.closest('.filter-btn');
        if (!btn) return;
        document.querySelectorAll('#skillFilters .filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.dataset.filter;
        document.querySelectorAll('.skill-card').forEach(card => {
          card.classList.toggle('hidden', !(filter === 'all' || card.dataset.category === filter));
        });
      });

      document.getElementById('projectFilters').addEventListener('click', (e) => {
        const btn = e.target.closest('.filter-btn');
        if (!btn) return;
        document.querySelectorAll('#projectFilters .filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.dataset.projectFilter;
        document.querySelectorAll('.project-card').forEach(card => {
          card.classList.toggle('hidden', !(filter === 'all' || card.dataset.projectCat === filter));
        });
      });

      /* ----------------------------------------------------------------------
         4. BESPOKE INTERACTIVE MICRO-SIMULATORS INSIDE PROJECT CARDS
         ---------------------------------------------------------------------- */
      // A) Learnify LMS Live Countdown Ticker
      let lmsSeconds = 24 * 60 + 59;
      const lmsTimerEl = document.getElementById('lmsLiveTimer');
      setInterval(() => {
        lmsSeconds = lmsSeconds > 0 ? lmsSeconds - 1 : 25 * 60;
        const m = String(Math.floor(lmsSeconds / 60)).padStart(2, '0');
        const s = String(lmsSeconds % 60).padStart(2, '0');
        if (lmsTimerEl) lmsTimerEl.textContent = `⏱ ${m}:${s}`;
      }, 1000);

      // B) Defenza Interactive SOS Pulse Test Button
      const testSosBtn = document.getElementById('testSosBtn');
      const sosStatusText = document.getElementById('sosStatusText');
      if (testSosBtn) {
        testSosBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          sosStatusText.textContent = '🚨 SOS ALERT DISPATCHED TO CONTACTS!';
          sosStatusText.style.color = '#ffffff';
          showToast('Defenza SOS Simulation: Live GPS coordinates sent!');
          setTimeout(() => {
            sosStatusText.textContent = '● STANDBY — TAP SOS TO TEST';
            sosStatusText.style.color = '#fda4af';
          }, 3200);
        });
      }

      // C) Angular Fast-Food Live Cart Counter
      let miniCartCount = 1;
      let miniCartTotal = 8.50;
      const miniCartBadge = document.getElementById('miniCartBadge');
      document.querySelectorAll('.mini-add-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const price = parseFloat(btn.dataset.price);
          miniCartCount += 1;
          miniCartTotal += price;
          miniCartBadge.textContent = `Cart: ${miniCartCount} ($${miniCartTotal.toFixed(2)})`;
          showToast(`Added item to Angular Storefront Cart ($${miniCartTotal.toFixed(2)})`);
        });
      });

      /* ----------------------------------------------------------------------
         5. DOMAIN-THEMED PROJECT CASE STUDY MODAL
         ---------------------------------------------------------------------- */
      const projectModal = document.getElementById('projectModal');
      const projectModalDialog = document.getElementById('projectModalDialog');
      const projectModalBody = document.getElementById('projectModalBody');

      function openProjectCaseStudy(id) {
        const proj = PROJECTS_CASE_STUDIES[id];
        if (!proj) return;
        projectModalDialog.style.borderColor = proj.accent;
        projectModalBody.innerHTML = `
          <span class="section-eyebrow" style="color: ${proj.accent}; border-color: ${proj.accent}44; background: ${proj.accent}18;">${proj.eyebrow}</span>
          <h3 style="font-family: var(--font-display); font-size: 1.55rem; margin-bottom: 0.75rem; padding-right: 2rem;">${proj.title}</h3>
          <p style="color: var(--text-secondary); margin-bottom: 1.2rem;">${proj.summary}</p>

          <div style="background: ${proj.accent}14; border: 1px solid ${proj.accent}44; border-radius: 12px; padding: 1rem 1.2rem; margin-bottom: 1.25rem;">
            <div style="font-family: var(--font-mono); font-size: 0.75rem; color: ${proj.accent}; font-weight: 700; margin-bottom: 0.25rem;">CORE PROBLEM SOLVED</div>
            <div style="font-size: 0.92rem;">${proj.problem}</div>
          </div>

          <h4 style="font-family: var(--font-display); font-size: 1.05rem; margin-bottom: 0.65rem;">System Architecture & Engineering Highlights</h4>
          <ul class="timeline-list" style="margin-bottom: 1.4rem;">
            ${proj.architecture.map(item => `<li>${item}</li>`).join('')}
          </ul>

          <div style="margin-bottom: 1.5rem;">
            <div style="font-size: 0.8rem; color: var(--text-muted); font-weight: 600; margin-bottom: 0.5rem;">TECHNOLOGY STACK</div>
            <div class="tech-stack-row">
              ${proj.tech.map(t => `<span class="tech-pill">${t}</span>`).join('')}
            </div>
          </div>

          <div style="display: flex; gap: 0.8rem; flex-wrap: wrap;">
            <a href="${proj.github}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
              <span>View Repository on GitHub ↗</span>
            </a>
            <button class="btn btn-glass" onclick="document.getElementById('projectModal').classList.remove('open')">Close Case Study</button>
          </div>
        `;
        projectModal.classList.add('open');
      }

      document.addEventListener('click', (e) => {
        const btn = e.target.closest('.open-case-btn');
        if (btn) openProjectCaseStudy(btn.dataset.id);
      });

      document.getElementById('closeProjectModal').addEventListener('click', () => projectModal.classList.remove('open'));
      projectModal.addEventListener('click', (e) => { if (e.target === projectModal) projectModal.classList.remove('open'); });

      /* ----------------------------------------------------------------------
         6. COMMAND PALETTE (CTRL+K / CMD+K)
         ---------------------------------------------------------------------- */
      const cmdModal = document.getElementById('cmdModal');
      const cmdSearchInput = document.getElementById('cmdSearchInput');
      const cmdResults = document.getElementById('cmdResults');

      const COMMAND_ACTIONS = [
        { label: 'Navigate: Featured Projects', tag: 'Section', action: () => location.hash = '#projects' },
        { label: 'Navigate: Experience & Education', tag: 'Section', action: () => location.hash = '#journey' },
        { label: 'Navigate: Technical Skills Matrix', tag: 'Section', action: () => location.hash = '#skills' },
        { label: 'Navigate: Contact Samar Hussain', tag: 'Section', action: () => location.hash = '#contact' },
        { label: 'Case Study: Learnify LMS (AI Exam Engine)', tag: 'Project', action: () => openProjectCaseStudy('learnify') },
        { label: 'Case Study: LIFE Admin Dashboard (PHP/PDO)', tag: 'Project', action: () => openProjectCaseStudy('life-admin') },
        { label: 'Case Study: Defenza Women\'s Safety SOS', tag: 'Project', action: () => openProjectCaseStudy('defenza') },
        { label: 'Case Study: Dynamic Angular Fast-Food App', tag: 'Project', action: () => openProjectCaseStudy('angular-food') },
        { label: 'Case Study: Online Admission System (.NET)', tag: 'Project', action: () => openProjectCaseStudy('admission-system') },
        { label: 'Open ATS Resume Preview', tag: 'CV', action: () => document.getElementById('resumeModal').classList.add('open') },
        { label: 'Copy Email: samarhussain799@gmail.com', tag: 'Clipboard', action: () => copyTextToClipboard('samarhussain799@gmail.com', 'Email copied!') },
        { label: 'Toggle Dark / Light Theme', tag: 'Appearance', action: () => document.getElementById('themeToggle').click() },
        { label: 'Open GitHub Profile (samarhussain110)', tag: 'External', action: () => window.open('https://github.com/samarhussain110', '_blank') }
      ];

      function renderCmdItems(query = '') {
        const q = query.trim().toLowerCase();
        const filtered = COMMAND_ACTIONS.filter(c => c.label.toLowerCase().includes(q) || c.tag.toLowerCase().includes(q));
        cmdResults.innerHTML = filtered.length
          ? filtered.map((item, idx) => `
              <div class="cmd-item ${idx === 0 ? 'selected' : ''}" data-cmd-idx="${COMMAND_ACTIONS.indexOf(item)}">
                <span>${item.label}</span>
                <span class="cmd-item-tag">${item.tag}</span>
              </div>
            `).join('')
          : `<div style="padding: 1rem; color: var(--text-muted); text-align: center;">No matching commands found.</div>`;
      }

      function openCommandPalette() {
        cmdModal.classList.add('open');
        cmdSearchInput.value = '';
        renderCmdItems('');
        setTimeout(() => cmdSearchInput.focus(), 50);
      }

      document.getElementById('openCmdBtn').addEventListener('click', openCommandPalette);
      document.getElementById('closeCmdBtn').addEventListener('click', () => cmdModal.classList.remove('open'));
      cmdModal.addEventListener('click', (e) => { if (e.target === cmdModal) cmdModal.classList.remove('open'); });
      cmdSearchInput.addEventListener('input', (e) => renderCmdItems(e.target.value));

      cmdResults.addEventListener('click', (e) => {
        const row = e.target.closest('.cmd-item');
        if (!row) return;
        const item = COMMAND_ACTIONS[parseInt(row.dataset.cmdIdx, 10)];
        cmdModal.classList.remove('open');
        if (item) item.action();
      });

      window.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
          e.preventDefault();
          cmdModal.classList.contains('open') ? cmdModal.classList.remove('open') : openCommandPalette();
        }
        if (e.key === 'Escape') {
          cmdModal.classList.remove('open');
          projectModal.classList.remove('open');
          resumeModal.classList.remove('open');
        }
      });

      /* ----------------------------------------------------------------------
         7. RESUME MODAL
         ---------------------------------------------------------------------- */
      const resumeModal = document.getElementById('resumeModal');

      document.getElementById('openResumeBtn').addEventListener('click', () => resumeModal.classList.add('open'));
      document.getElementById('heroCvBtn').addEventListener('click', () => resumeModal.classList.add('open'));
      document.getElementById('closeResumeModal').addEventListener('click', () => resumeModal.classList.remove('open'));
      resumeModal.addEventListener('click', (e) => { if (e.target === resumeModal) resumeModal.classList.remove('open'); });

      /* ----------------------------------------------------------------------
         8. TYPEWRITER EFFECT & INTERACTIVE CLI TERMINAL
         ---------------------------------------------------------------------- */
      const roles = [
        'Full-Stack Software Engineer',
        'PHP & Laravel Backend Developer',
        'React & Angular UI Architect',
        'ADSE Scholar @ Aptech Gulshan-2'
      ];
      let roleIdx = 0, charIdx = 0, isDeleting = false;
      const typewriterEl = document.getElementById('typewriterText');

      function tickTypewriter() {
        const currentRole = roles[roleIdx];
        if (!isDeleting) {
          typewriterEl.textContent = currentRole.slice(0, ++charIdx);
          if (charIdx === currentRole.length) {
            isDeleting = true;
            setTimeout(tickTypewriter, 1750);
            return;
          }
        } else {
          typewriterEl.textContent = currentRole.slice(0, --charIdx);
          if (charIdx === 0) {
            isDeleting = false;
            roleIdx = (roleIdx + 1) % roles.length;
          }
        }
        setTimeout(tickTypewriter, isDeleting ? 40 : 75);
      }
      tickTypewriter();

      const cliOutput = document.getElementById('cliOutput');
      const cliInput = document.getElementById('cliInput');
      const CLI_MAP = {
        whoami: 'Samar Hussain — ADSE Student at Aptech Computer Education (Gulshan-2, Karachi) & Full-Stack Web Developer.',
        projects: '1. Learnify LMS (AI Exam Engine)\n2. LIFE Admin Dashboard (PHP/PDO RBAC)\n3. Defenza Safety SOS\n4. Angular 14+ Fast-Food E-Commerce\n5. ASP.NET Core MVC Admission System',
        skills: 'Frontend: HTML5, CSS3, JS, ReactJS, Angular | Backend: Node.js, Express, PHP, Laravel, C#, ASP.NET Core MVC | DB: MySQL, MongoDB, SQL Server',
        wenewa: 'PHP Intern / Trainee at Wenewa (3 Months) — Built & maintained PHP/MySQL apps, optimized SQL queries, and debugged UX flows.',
        hire: 'Available immediately! Email: samarhussain799@gmail.com | Phone: 033 1830 5111'
      };

      function runCli(raw) {
        const cmd = raw.trim().toLowerCase();
        if (!cmd) return;
        if (cmd === 'clear') {
          cliOutput.textContent = 'Shell cleared. Available: whoami, projects, skills, wenewa, hire';
          return;
        }
        cliOutput.textContent = `$ ${cmd}\n${CLI_MAP[cmd] || `Unknown command "${cmd}". Try: whoami, projects, skills, wenewa, hire`}`;
        cliOutput.scrollTop = cliOutput.scrollHeight;
      }

      cliInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') { runCli(cliInput.value); cliInput.value = ''; }
      });
      document.querySelectorAll('.cli-chip').forEach(chip => {
        chip.addEventListener('click', () => runCli(chip.dataset.cmd));
      });

      /* ----------------------------------------------------------------------
         9. CLIPBOARD & TOAST UTILITY
         ---------------------------------------------------------------------- */
      const toastEl = document.getElementById('toast');
      const toastMsg = document.getElementById('toastMessage');
      let toastTimer;

      function showToast(msg) {
        toastMsg.textContent = msg;
        toastEl.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toastEl.classList.remove('show'), 3000);
      }

      function copyTextToClipboard(text, label) {
        const el = document.createElement('textarea');
        el.value = text;
        document.body.appendChild(el);
        el.select();
        try { document.execCommand('copy'); } catch (e) {}
        document.body.removeChild(el);
        showToast(label);
      }

      document.getElementById('copyEmailHeroBtn').addEventListener('click', () => copyTextToClipboard('samarhussain799@gmail.com', 'Email copied: samarhussain799@gmail.com'));
      document.getElementById('copyEmailContactBtn').addEventListener('click', () => copyTextToClipboard('samarhussain799@gmail.com', 'Email copied to clipboard!'));
      document.getElementById('copyPhoneContactBtn').addEventListener('click', () => copyTextToClipboard('033 1830 5111', 'Phone number copied: 033 1830 5111'));
      document.getElementById('copyJsonBtn').addEventListener('click', () => {
        copyTextToClipboard(JSON.stringify({
          name: 'Samar Hussain',
          role: 'ADSE Student & Full-Stack Developer',
          email: 'samarhussain799@gmail.com',
          phone: '033 1830 5111',
          github: 'https://github.com/samarhussain110',
          linkedin: 'https://www.linkedin.com/in/samar-hussain-0842ba364'
        }, null, 2), 'Developer JSON profile copied!');
      });

      /* ----------------------------------------------------------------------
         10. THEME SWITCHER & SLIDING NAV SPY PILL
         ---------------------------------------------------------------------- */
      const themeToggle = document.getElementById('themeToggle');
      const themeIcon = document.getElementById('themeIcon');

      function applyTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('samar_portfolio_theme', theme);
        themeIcon.innerHTML = theme === 'light'
          ? '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>'
          : '<circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>';
      }
      applyTheme(localStorage.getItem('samar_portfolio_theme') || 'dark');
      themeToggle.addEventListener('click', () => {
        applyTheme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
      });

      const mobileToggle = document.getElementById('mobileToggle');
      const mobileMenu = document.getElementById('mobileMenu');
      mobileToggle.addEventListener('click', () => mobileMenu.classList.toggle('open'));
      mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mobileMenu.classList.remove('open')));

      // Sliding Nav Spy Pill
      const navSpyPill = document.getElementById('navSpyPill');
      const navAnchors = document.querySelectorAll('#navLinks a');

      function updateNavSpyPill(activeLink) {
        if (!activeLink || !navSpyPill) return;
        const parentRect = activeLink.parentElement.parentElement.getBoundingClientRect();
        const linkRect = activeLink.getBoundingClientRect();
        navSpyPill.style.width = `${linkRect.width}px`;
        navSpyPill.style.transform = `translateX(${linkRect.left - parentRect.left}px)`;
      }

      window.addEventListener('load', () => {
        const initialActive = document.querySelector('#navLinks a.active');
        updateNavSpyPill(initialActive);
      });
      window.addEventListener('resize', () => {
        const currentActive = document.querySelector('#navLinks a.active');
        updateNavSpyPill(currentActive);
      });

      /* ----------------------------------------------------------------------
         11. DUAL-RING SPRING CURSOR, MAGNETIC BUTTONS & 3D TILT CARDS
         ---------------------------------------------------------------------- */
      const cursorDot = document.getElementById('cursorDot');
      const cursorRing = document.getElementById('cursorRing');
      let mouseX = -100, mouseY = -100, ringX = -100, ringY = -100;

      window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        if (cursorDot) {
          cursorDot.style.left = mouseX + 'px';
          cursorDot.style.top = mouseY + 'px';
        }
        const targetWithLabel = e.target.closest('[data-cursor]');
        if (cursorRing) {
          if (targetWithLabel) {
            cursorRing.classList.add('active');
            cursorRing.textContent = targetWithLabel.getAttribute('data-cursor');
          } else {
            cursorRing.classList.remove('active');
            cursorRing.textContent = '';
          }
        }
      }, { passive: true });

      function animateSpringCursor() {
        ringX += (mouseX - ringX) * 0.18;
        ringY += (mouseY - ringY) * 0.18;
        if (cursorRing) {
          cursorRing.style.left = ringX + 'px';
          cursorRing.style.top = ringY + 'px';
        }
        requestAnimationFrame(animateSpringCursor);
      }
      animateSpringCursor();

      // Magnetic Buttons
      document.querySelectorAll('.magnetic-btn').forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
          const rect = btn.getBoundingClientRect();
          const x = e.clientX - rect.left - rect.width / 2;
          const y = e.clientY - rect.top - rect.height / 2;
          btn.style.transform = `translate(${x * 0.18}px, ${y * 0.22}px)`;
        });
        btn.addEventListener('mouseleave', () => { btn.style.transform = 'translate(0, 0)'; });
      });

      // 3D Tilt Cards with Specular Glare
      document.querySelectorAll('.tilt-card').forEach(card => {
        const glare = card.querySelector('.tilt-glare');
        card.addEventListener('mousemove', (e) => {
          const rect = card.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          const rotateX = ((y - rect.height / 2) / (rect.height / 2)) * -5;
          const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * 5;
          card.style.transform = `perspective(1100px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
          if (glare) {
            glare.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(255,255,255,0.16), transparent 65%)`;
          }
        });
        card.addEventListener('mouseleave', () => {
          card.style.transform = 'perspective(1100px) rotateX(0deg) rotateY(0deg) translateY(0)';
        });
      });

      /* ----------------------------------------------------------------------
         12. SCROLL PROGRESS, ACTIVE NAV SPY, REVEAL & COUNTERS
         ---------------------------------------------------------------------- */
      const scrollProgress = document.getElementById('scrollProgress');
      const navbar = document.getElementById('navbar');
      const sections = document.querySelectorAll('section[id]');

      window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        scrollProgress.style.width = (docHeight > 0 ? (scrollTop / docHeight) * 100 : 0) + '%';
        navbar.classList.toggle('scrolled', scrollTop > 40);

        sections.forEach(sec => {
          const top = sec.offsetTop - 160;
          const height = sec.offsetHeight;
          const id = sec.getAttribute('id');
          if (scrollTop >= top && scrollTop < top + height) {
            navAnchors.forEach(a => {
              const isMatch = a.getAttribute('href') === '#' + id;
              a.classList.toggle('active', isMatch);
              if (isMatch) updateNavSpyPill(a);
            });
          }
        });
      }, { passive: true });

      let countersAnimated = false;
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            if (entry.target.id === 'skillsGrid') {
              entry.target.querySelectorAll('.skill-bar-fill').forEach(bar => {
                bar.style.width = bar.dataset.width;
              });
            }
            if (entry.target.classList.contains('metrics-grid') && !countersAnimated) {
              countersAnimated = true;
              entry.target.querySelectorAll('.metric-value').forEach(el => {
                const target = parseInt(el.dataset.target, 10);
                const suffix = el.dataset.suffix || '';
                let current = 0;
                const step = Math.max(1, Math.ceil(target / 36));
                const timer = setInterval(() => {
                  current += step;
                  if (current >= target) { current = target; clearInterval(timer); }
                  el.textContent = current + suffix;
                }, 30);
              });
            }
          }
        });
      }, { threshold: 0.14 });

      document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

      /* ----------------------------------------------------------------------
         13. CONTACT FORM & YEAR
         ---------------------------------------------------------------------- */
      document.getElementById('contactForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('senderName').value.trim();
        const email = document.getElementById('senderEmail').value.trim();
        const subject = document.getElementById('senderSubject').value.trim();
        const message = document.getElementById('senderMessage').value.trim();
        if (!name || !email || !subject || !message) {
          showToast('Please complete all fields before sending.');
          return;
        }
        const mailto = `mailto:samarhussain799@gmail.com?subject=${encodeURIComponent(subject + ' — From ' + name)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`;
        showToast('Launching your email client to contact Samar...');
        window.location.href = mailto;
        e.target.reset();
      });

      document.getElementById('currentYear').textContent = new Date().getFullYear();

      /* ----------------------------------------------------------------------
         14. HTML5 CANVAS PARTICLE CONSTELLATION WITH MOUSE GRAVITY
         ---------------------------------------------------------------------- */
      const canvas = document.getElementById('neuralCanvas');
      const ctx = canvas.getContext('2d');
      let particles = [];
      let cMouse = { x: null, y: null, radius: 155 };

      function resizeCanvas() {
        const heroEl = document.getElementById('home');
        canvas.width = heroEl.offsetWidth;
        canvas.height = heroEl.offsetHeight;
        particles = [];
        const count = Math.min(80, Math.floor((canvas.width * canvas.height) / 14000));
        for (let i = 0; i < count; i++) {
          particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            vx: (Math.random() - 0.5) * 0.65,
            vy: (Math.random() - 0.5) * 0.65,
            size: Math.random() * 2 + 1.2
          });
        }
      }

      window.addEventListener('mousemove', (e) => {
        const rect = canvas.getBoundingClientRect();
        cMouse.x = e.clientX - rect.left;
        cMouse.y = e.clientY - rect.top;
      }, { passive: true });

      function animateCanvas() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        const isLight = document.documentElement.getAttribute('data-theme') === 'light';
        const dotColor = isLight ? 'rgba(99, 102, 241, 0.5)' : 'rgba(139, 92, 246, 0.7)';

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
          if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

          if (cMouse.x !== null && cMouse.y !== null) {
            const dx = cMouse.x - p.x;
            const dy = cMouse.y - p.y;
            const dist = Math.hypot(dx, dy);
            if (dist < cMouse.radius) {
              p.x -= (dx / dist) * 0.85;
              p.y -= (dy / dist) * 0.85;
            }
          }

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = dotColor;
          ctx.fill();

          for (let j = i + 1; j < particles.length; j++) {
            const p2 = particles[j];
            const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
            if (dist < 135) {
              const alpha = (1 - dist / 135) * (isLight ? 0.22 : 0.34);
              ctx.beginPath();
              ctx.strokeStyle = `rgba(6, 182, 212, ${alpha})`;
              ctx.lineWidth = 1;
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(p2.x, p2.y);
              ctx.stroke();
            }
          }
        }
        requestAnimationFrame(animateCanvas);
      }

      window.addEventListener('resize', resizeCanvas);
      window.addEventListener('load', () => {
        resizeCanvas();
        animateCanvas();
      });
    })();
