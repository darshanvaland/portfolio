const PROJECTS = {
  p1: {
    title: "TalentWale",
    blurb: "Job and recruitment platform connecting candidates with employers.",
    img: "assets/imgs/proj-talentwale.jpg",
    tech: ["Laravel", "MySQL", "Razorpay", "MSG91", "Jalpi", "Yeti", "Queues", "Scheduler", "AI parsing"],
    bullets: [
      "REST API endpoints for job posting, application management and recruiter workflows",
      "Razorpay payment workflows with webhook-based confirmation and automatic status updates",
      "Automated WhatsApp notifications, broadcasts and job alerts via MSG91, Jalpi and Yeti",
      "Admin dashboard with analytics, user management and moderation",
      "Cron jobs for scheduled daily email and SMS notifications"
    ],
    role: "Full-stack developer",
    live: "https://talentwale.com"
  },
  p2: {
    title: "Aashi Rainwear",
    blurb: "E-commerce store with order management, shipping and returns.",
    img: "assets/imgs/proj-aashi.jpg",
    tech: ["Laravel", "MySQL", "Razorpay", "Shiprocket"],
    bullets: [
      "Admin panel for order management, inventory tracking and customer handling",
      "Razorpay for secure payments with real-time webhook transaction updates",
      "Shiprocket API for shipment tracking, cancellations, returns and refunds",
      "MySQL schema with optimised queries"
    ],
    role: "Full-stack developer",
    live: "https://aashiretail.com",
    code: "https://github.com/darshanvaland/aashi-app"
  },
  p3: {
    title: "Armstrong",
    blurb: "Dynamic business platform with a custom, role-based admin panel.",
    img: "assets/imgs/proj-armstrong.jpg",
    tech: ["Laravel", "MySQL", "REST APIs", "Google Sheets API", "Email automation"],
    bullets: [
      "Custom admin panel with RBAC and dynamic content management modules",
      "REST APIs for content management and customer enquiry workflows",
      "Google Sheets API for real-time enquiry data synchronisation",
      "Email notifications for customer enquiries and admin alerts"
    ],
    role: "Full-stack developer",
    live: "https://armstrongex.com"
  },
  p4: {
    title: "TerraPreta & Arc3D",
    blurb: "Two dynamic websites with admin-managed content and enquiry forms.",
    img: "assets/imgs/proj-terrapreta.jpg",
    tech: ["Laravel", "MySQL", "Authentication", "CMS"],
    bullets: [
      "Converted static frontend templates into dynamic, admin-managed content modules",
      "Authentication and user management",
      "Enquiry forms backed by MySQL with email notifications",
      "Admin interfaces for full page-content management without code changes"
    ],
    role: "Full-stack developer",
    live: [
      { label: "TerraPreta", url: "https://terrapreta.cloud" },
      { label: "Arc3D", url: "https://arc3d.ae" }
    ]
  },
  p5: {
    title: "Car Sales Portal",
    blurb: "Portal for listing and selling cars, with an admin panel.",
    img: "assets/imgs/yourcarintocash.jpg",
    tech: ["Python", "Flask", "MySQL"],
    bullets: [
      "Car listings with filters",
      "Front-end validation",
      "Admin panel"
    ],
    role: "Developer",
    live: "https://yourcarintocash.com/"
  }
};

    // Fill year
    document.getElementById('year').textContent = new Date().getFullYear();

    // Smooth scroll for internal links
    document.querySelectorAll('a[href^="#"]').forEach(a=>{
      a.addEventListener('click', e=>{
        const href = a.getAttribute('href');
        if(!href || href === '#') return;
        const el = document.querySelector(href);
        if(el){
          e.preventDefault();
          closeNav();
          el.scrollIntoView({behavior:'smooth', block:'start'});
          // Move keyboard focus too, so Tab continues from the new section.
          el.setAttribute('tabindex', '-1');
          el.focus({preventScroll: true});
        }
      })
    });

    // Projects click => modal
    // ----------------------------------------------------------------
    // Mobile navigation (the hamburger shown below 900px)
    // ----------------------------------------------------------------
    const navToggle = document.getElementById('navToggle');
    const primaryNav = document.getElementById('primaryNav');
    const navScrim = document.getElementById('navScrim');
    const MOBILE_NAV = window.matchMedia('(max-width: 899.98px)');

    function openNav() {
      primaryNav.dataset.open = 'true';
      navScrim.dataset.open = 'true';
      navScrim.hidden = false;
      navToggle.setAttribute('aria-expanded', 'true');
      navToggle.setAttribute('aria-label', 'Close menu');
      navToggle.innerHTML = '<i class="fa-solid fa-xmark" aria-hidden="true"></i>';
      document.body.style.overflow = 'hidden';
    }

    function closeNav() {
      if (primaryNav.dataset.open !== 'true') return;
      delete primaryNav.dataset.open;
      delete navScrim.dataset.open;
      navScrim.hidden = true;
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.setAttribute('aria-label', 'Open menu');
      navToggle.innerHTML = '<i class="fa-solid fa-bars" aria-hidden="true"></i>';
      document.body.style.overflow = '';
    }

    navToggle.addEventListener('click', () => {
      primaryNav.dataset.open === 'true' ? closeNav() : openNav();
    });
    navScrim.addEventListener('click', closeNav);
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeNav(); });

    // Leaving mobile width must not strand the page in the "open" state.
    MOBILE_NAV.addEventListener('change', e => { if (!e.matches) closeNav(); });

    // ----------------------------------------------------------------
    // Projects
    // ----------------------------------------------------------------
    document.querySelectorAll('.project').forEach(p => {
      p.addEventListener('click', () => openProject(p.dataset.id));
      p.addEventListener('keydown', e => {
        // role="button" must respond to both Enter and Space.
        if (e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar') {
          e.preventDefault();
          openProject(p.dataset.id);
        }
      });
    });

    function openProject(id){
      const data = PROJECTS[id];
      if(!data) return;
      const tpl = document.getElementById('modalTpl').content.cloneNode(true);
      const backdrop = tpl.querySelector('.modal-backdrop');

      const img = tpl.querySelector('.m-left img');
      img.src = data.img;
      img.alt = data.title + ' screenshot';

      tpl.querySelector('.m-title').textContent = data.title;
      tpl.querySelector('.m-blurb').textContent = data.blurb;

      const techWrap = tpl.querySelector('.m-tech');
      data.tech.forEach(t => {
        const el = document.createElement('span');
        el.className = 'tag';
        el.textContent = t;
        techWrap.appendChild(el);
      });

      const bullets = tpl.querySelector('.m-bullets');
      data.bullets.forEach(b => {
        const li = document.createElement('li');
        li.textContent = b;
        bullets.appendChild(li);
      });

      const roleEl = tpl.querySelector('.m-role');
      if(data.role){ roleEl.innerHTML = '<strong>My role:</strong> ' + data.role; }
      else { roleEl.remove(); }

      // Live link(s): a single URL, or several labelled ones.
      const links = tpl.querySelector('.m-links');
      const live = Array.isArray(data.live)
        ? data.live
        : (data.live ? [{ label: 'Live', url: data.live }] : []);
      live.forEach(l => {
        const a = document.createElement('a');
        a.className = 'btn btn-primary';
        a.href = l.url;
        a.target = '_blank';
        a.rel = 'noreferrer';
        a.innerHTML = '<i class="fa-solid fa-arrow-up-right-from-square"></i> ' + l.label;
        links.appendChild(a);
      });
      if(data.code){
        const a = document.createElement('a');
        a.className = 'btn btn-ghost';
        a.href = data.code;
        a.target = '_blank';
        a.rel = 'noreferrer';
        a.innerHTML = '<i class="fa-solid fa-code"></i> Code';
        links.appendChild(a);
      }

      // close on backdrop click, close button, or ESC
      function close(){
        backdrop.remove();
        document.removeEventListener('keydown', onKey);
        if(opener) opener.focus();
      }
      function onKey(e){
        if (e.key === 'Escape') { close(); return; }
        if (e.key !== 'Tab') return;
        // Trap Tab inside the dialog while it is open.
        const focusable = backdrop.querySelectorAll('button, a[href]');
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
      const opener = document.activeElement;

      backdrop.addEventListener('click', ev => { if(ev.target === backdrop) close(); });
      tpl.querySelector('.m-close').addEventListener('click', close);
      document.addEventListener('keydown', onKey);

      document.body.appendChild(backdrop);
      backdrop.querySelector('.m-close').focus();
    }

    // Contact form -> Web3Forms (https://web3forms.com). Replace the
    // access_key hidden input in index.html with your own key.
    const contactForm = document.getElementById('contactForm');
    const cfStatus = document.getElementById('cf-status');
    const cfSubmit = document.getElementById('cf-submit');

    contactForm.addEventListener('submit', async function (e) {
      e.preventDefault();

      if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
      }

      const key = contactForm.elements.access_key.value;
      if (!key || key === 'YOUR_WEB3FORMS_ACCESS_KEY') {
        setStatus('The form is not connected yet. Please email darshanvaland143@gmail.com.', 'error');
        return;
      }

      const original = cfSubmit.innerHTML;
      cfSubmit.disabled = true;
      cfSubmit.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';
      setStatus('Sending your message...', '');

      try {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          body: new FormData(contactForm)
        });
        const data = await res.json();
        if (res.ok && data.success) {
          contactForm.reset();
          setStatus('Thanks — your message has been sent. I will reply by email.', 'ok');
        } else {
          setStatus('Sorry, that did not send. Please email darshanvaland143@gmail.com.', 'error');
        }
      } catch (err) {
        setStatus('Network error. Please email darshanvaland143@gmail.com.', 'error');
      } finally {
        cfSubmit.disabled = false;
        cfSubmit.innerHTML = original;
      }
    });

    function setStatus(message, kind) {
      cfStatus.textContent = message;
      cfStatus.className = 'form-status' + (kind ? ' ' + kind : '');
    }

    // theme toggle (persist in localStorage)
    const themeBtn = document.getElementById('themeToggle');
    const root = document.documentElement;
    const saved = localStorage.getItem('site-theme');
    if(saved === 'light') root.classList.add('light');
    function paintThemeBtn() {
      const isLight = root.classList.contains('light');
      themeBtn.innerHTML = isLight
        ? '<i class="fa-solid fa-sun" aria-hidden="true"></i>'
        : '<i class="fa-solid fa-moon" aria-hidden="true"></i>';
      themeBtn.setAttribute('aria-pressed', String(isLight));
      themeBtn.setAttribute('aria-label', isLight ? 'Switch to dark theme' : 'Switch to light theme');
    }

    themeBtn.addEventListener('click', () => {
      root.classList.toggle('light');
      localStorage.setItem('site-theme', root.classList.contains('light') ? 'light' : 'dark');
      paintThemeBtn();
    });

    paintThemeBtn();
  