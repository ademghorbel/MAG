/**
 * MAG Portfolio — THE CONTROLLER (main.js)
 * Fixed: nav prefix bug, mobile nav animation, scroll effect,
 * Projects page, full about page, active nav state.
 */

/* ─── GLASS ICONS ───────────────────── */
// Line icons (24px grid) shown inside a frosted glass tile, see .glass-icon in style.css
const GLASS_ICONS = {
  study:     '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5"/><path d="M22 9v6"/>',
  media:     '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9.5v5l4.5-2.5z"/>',
  community: '<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9.5" r="2.3"/><path d="M3.5 19c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5"/><path d="M15 14.3c2.6-.4 4.7 1.2 5.3 4.2"/>',
  graph:     '<circle cx="5" cy="6" r="2"/><circle cx="19" cy="5" r="2"/><circle cx="12" cy="13" r="2.4"/><circle cx="6" cy="19" r="2"/><circle cx="18" cy="18" r="2"/><path d="M6.6 7.3l3.7 4M17.5 6.5l-4 4.7M10.3 14.6l-2.8 3M13.8 14.6l2.6 2"/>',
  vision:    '<path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  ai:        '<rect x="6" y="6" width="12" height="12" rx="3"/><path d="M10 10h4v4h-4z"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
  data:      '<ellipse cx="12" cy="5.5" rx="7.5" ry="2.8"/><path d="M4.5 5.5v6.5c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8V5.5"/><path d="M4.5 12v6.5c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8V12"/>',
  ml:        '<path d="M3 20h18"/><path d="M5 16l4-5 4 3 6-8"/><circle cx="19" cy="6" r="1.6"/>',
  design:    '<path d="M12 3l7 7-7 11-7-11z"/><circle cx="12" cy="11" r="1.8"/><path d="M12 3v6.2"/>',
};
// Category → icon, used when a project has no "icon" of its own
const CATEGORY_ICONS = {
  "Graph ML": "graph", "Computer Vision": "vision", "AI Engineering": "ai",
  "Data Engineering": "data", "Machine Learning": "ml", "UI/UX Design": "design",
};
function glassIcon(name, color = "blue", size = "") {
  const path = GLASS_ICONS[name] || GLASS_ICONS.ai;
  return `<span class="glass-icon glass-icon--${color}${size ? " glass-icon--" + size : ""}" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${path}</svg></span>`;
}

const MAG_Controller = {

  _prefix: "",

  renderNav(rootPrefix = "") {
    this._prefix = rootPrefix;
    const nav = document.querySelector("nav");
    if (!nav) return;
    nav.innerHTML = `
      <a href="${rootPrefix}index.html" class="nav-logo">MAG<span>.</span></a>
      <ul class="nav-links" id="nav-links" role="list">
        <li><a href="${rootPrefix}index.html">Home</a></li>
        <li><a href="${rootPrefix}about.html">About</a></li>
        <li><a href="${rootPrefix}work.html">Work</a></li>
        <li><a href="${rootPrefix}projects.html">Projects</a></li>
        <li><a href="${rootPrefix}events/index.html">Volunteering</a></li>
      </ul>
      <div class="nav-end">
        <button id="theme-toggle" class="theme-toggle" aria-label="Toggle theme">☀</button>
        <a href="${rootPrefix}contact.html" class="nav-cta" data-magnetic="60">Get in touch</a>
        <button class="nav-toggle" id="nav-toggle" aria-label="Toggle menu" aria-expanded="false">
          <span></span><span></span><span></span>
        </button>
      </div>
    `;
    const toggle = nav.querySelector("#nav-toggle");
    const links  = nav.querySelector("#nav-links");
    toggle?.addEventListener("click", () => {
      const open = links.classList.toggle("open");
      toggle.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", open);
      document.body.style.overflow = open ? "hidden" : "";
    });
    links?.querySelectorAll("a").forEach(a => {
      a.addEventListener("click", () => {
        links.classList.remove("open");
        toggle?.classList.remove("open");
        toggle?.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
      });
    });
    // theme toggle
    const themeBtn = nav.querySelector("#theme-toggle");
    if (localStorage.getItem("mag-theme") === "light") document.body.dataset.theme = "light";
    const syncIcon = () => { themeBtn.textContent = document.body.dataset.theme === "light" ? "☾" : "☀"; };
    syncIcon();
    themeBtn.addEventListener("click", () => {
      const next = document.body.dataset.theme === "light" ? "" : "light";
      document.body.dataset.theme = next;
      localStorage.setItem("mag-theme", next);
      syncIcon();
    });
    this.setActiveNav();
  },

  setActiveNav() {
    const page = (document.body.dataset.page || "").toLowerCase();
    // Map data-page values to the nav link text they correspond to
    const pageToLabel = {
      "home":         "Home",
      "about":        "About",
      "work":         "Work",
      "projects":     "Projects",
      "events":       "Volunteering",
      "events-detail": "Volunteering",
    };
    const activeLabel = pageToLabel[page];
    document.querySelectorAll(".nav-links a").forEach(a => {
      a.classList.remove("active");
      if (activeLabel && a.textContent.trim() === activeLabel) {
        a.classList.add("active");
      }
    });
  },

  renderFooter() {
    const footer = document.querySelector("footer");
    if (!footer) return;
    const d = MAG_DATA.profile;
    footer.innerHTML = `
      <p>© ${new Date().getFullYear()} ${d.name} · ${d.role} · ${d.location}</p>
      <p>IEEE ENETCOM SB &nbsp;·&nbsp; Starwaves &nbsp;·&nbsp; ENET'Com Sfax</p>
    `;
  },

  setup(namespace) {
    this.renderFooter();
    switch (namespace) {
      case "home":         this.setupHome();        break;
      case "about":        this.setupAbout();       break;
      case "work":         this.setupWork();        break;
      case "projects":     this.setupProjects();    break;
      case "contact":      this.setupContact();     break;
      case "events":       this.setupEvents();      break;
      case "event-detail": this.setupEventDetail(); break;
    }
  },

  /* ── HOME ──────────────────────────────── */
  setupHome() {
    const statsEl = document.getElementById("hero-stats");
    if (statsEl && MAG_DATA.heroStats) {
      statsEl.innerHTML = MAG_DATA.heroStats.map(st => {
        const n = typeof st.count === "string" ? (MAG_DATA[st.count] || []).length : st.count;
        const value = st.text ? st.text : `<span data-hero-count="${n}">${n}</span>`;
        return `<div class="hero-stat"><span class="hero-stat-num">${value}</span><span class="hero-stat-label">${st.label}</span></div>`;
      }).join("");
      // Count up once the hero has settled (the hero is on screen, so no scroll trigger)
      if (typeof gsap !== "undefined") statsEl.querySelectorAll("[data-hero-count]").forEach(el => {
        const o = { v: 0 }; el.textContent = "0";
        gsap.to(o, { v: +el.dataset.heroCount, duration: 1.6, delay: 1.1, ease: "power2.out", onUpdate: () => { el.textContent = Math.round(o.v); } });
      });
    }

    const cardsContainer = document.getElementById("overview-cards");
    if (cardsContainer) {
      cardsContainer.innerHTML = MAG_DATA.overviewCards.map(card => `
        <div class="card-hover overview-card" data-reveal-child>
          ${card.icon ? glassIcon(card.icon, card.color) : ""}
          <div class="card-label">${card.label}</div>
          <div class="card-title">${card.title}</div>
          ${card.sub ? `<div class="card-sub">${card.sub}</div>` : ""}
          ${card.badge ? `<div class="card-badge-wrap"><span class="badge badge--${card.badgeColor||"blue"}">${card.badge}</span></div>` : ""}
          ${card.chips ? `<div class="chip-row">${card.chips.map(c => `<span class="chip">${c}</span>`).join("")}</div>` : ""}
        </div>
      `).join("");
    }

    const hscrollTrack = document.getElementById("hscroll-work");
    if (hscrollTrack) {
      let html = MAG_DATA.videos.slice(0, 3).map(v => `
        <div class="h-scroll-card card-hover artwork" style="cursor:pointer" onclick="openHomeVideoModal('${v.url}', '${v.title.replace(/'/g, "\\'")}')">
          <div class="h-scroll-card-img" style="background:#111;position:relative;overflow:hidden;">
            <img src="${v.thumb || ''}" alt="${v.title}" style="width:100%;height:100%;object-fit:cover;display:block;transition:transform 0.4s cubic-bezier(0.16,1,0.3,1)" loading="lazy"
              onerror="this.style.display='none'; this.parentElement.style.background='var(--card-bg)'"
              onmouseover="this.style.transform='scale(1.04)'" onmouseout="this.style.transform='scale(1)'">
            <div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;pointer-events:none">
              <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" style="width:56px;height:56px;filter:drop-shadow(0 4px 16px rgba(0,0,0,0.5));opacity:0.9">
                <circle cx="40" cy="40" r="40" fill="rgba(0,0,0,0.55)"/>
                <path d="M32 26L58 40L32 54V26Z" fill="white"/>
              </svg>
            </div>
          </div>
          <div class="h-scroll-card-body">
            <div class="h-scroll-card-title">${v.title}</div>
            <div class="h-scroll-card-sub">${v.client}</div>
            <div class="project-tags" style="margin-top:10px">${v.tags.map(t => `<span class="tag">${t}</span>`).join("")}</div>
          </div>
        </div>
      `).join("");
      html += `<a href="videos.html" class="h-scroll-card card-hover artwork" style="display:flex;flex-direction:column;align-items:center;justify-content:center;background:var(--card-bg);color:var(--text);text-decoration:none;"><h3 style="margin-bottom:8px;">Show more</h3><p style="color:var(--muted);font-size:14px;">View all video projects →</p></a>`;
      hscrollTrack.innerHTML = html;
    }

    const crewEl = document.getElementById("crew-section");
    const crew = MAG_DATA.crew || [];
    if (crewEl && crew.length) {
      const photo = (p, copy) => `<button type="button" class="crew-photo" data-src="${p.src}" data-alt="${p.alt}"${copy ? ' tabindex="-1" aria-hidden="true"' : ` aria-label="View photo: ${p.alt}"`}><img src="${p.src}" alt="${copy ? "" : p.alt}" loading="lazy"></button>`;
      crewEl.querySelector(".crew-rows").innerHTML = [0, 1, 2].map(r => {
        const row = crew.filter((_, i) => i % 3 === r);
        if (!row.length) return "";
        const reps = Math.max(1, Math.ceil(8 / row.length));   // one half of the loop is always wider than the screen
        const half = n => Array.from({ length: reps }, (_, k) => row.map(p => photo(p, n || k > 0)).join("")).join("");
        return `<div class="crew-row"><div class="crew-track">${half(0)}${half(1)}</div></div>`;
      }).join("");
      crewEl.hidden = false;
      const box = document.getElementById("crewLightbox");
      crewEl.addEventListener("click", e => {
        const b = e.target.closest(".crew-photo");
        if (!b) return;
        const img = box.querySelector("img");
        img.src = b.dataset.src; img.alt = b.dataset.alt;
        box.showModal();
      });
      box.addEventListener("click", () => box.close());
    }

    const logosGrid = document.getElementById("event-logos-grid");
    if (logosGrid) {
      logosGrid.innerHTML = MAG_DATA.events.map(ev => `
        <a href="events/${ev.id}.html" class="event-logo-card card-hover" onmouseover="this.classList.add('elc--hover')" onmouseout="this.classList.remove('elc--hover')">
          <div class="elc-img">
            <img src="${ev.logo}" alt="${ev.title}"
              onerror="this.parentElement.innerHTML='<span class=\\'elc-img-fallback\\'>${ev.id}</span>'">
          </div>
          <div class="elc-body">
            <div class="elc-route">
              <div class="elc-endpoint">
                <p class="elc-ep-label">No.</p>
                <p class="elc-ep-code">${ev.index}</p>
              </div>
              <div class="elc-mid">
                <div class="elc-mid-connector">
                  <span class="elc-mid-line"></span>
                  <span class="elc-mid-line"></span>
                </div>
              </div>
              <div class="elc-endpoint elc-endpoint--right">
                <p class="elc-ep-label">Year</p>
                <p class="elc-ep-code">${ev.date}</p>
              </div>
            </div>
            <div class="elc-divider"></div>
            <p class="elc-title">${ev.title}</p>
            <p class="elc-role-line">${ev.role}</p>
          </div>
        </a>
      `).join('');

      const obs = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
          if (entry.isIntersecting) {
            setTimeout(() => entry.target.style.opacity = '1', i * 60);
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08 });
      logosGrid.querySelectorAll('.event-logo-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transition += ', opacity 0.5s ease';
        obs.observe(card);
      });
    }

    const artObs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('visible'); artObs.unobserve(entry.target); }
      });
    }, { threshold: 0.15 });
    document.querySelectorAll('.artwork').forEach(el => artObs.observe(el));

    window.openHomeVideoModal = function(url, title) {
      const modal = document.getElementById('homeVideoModal');
      document.getElementById('homeModalFrame').src = url;
      document.getElementById('homeModalTitle').textContent = title;
      modal.style.display = 'flex';
      document.body.style.overflow = 'hidden';
    };
    window.closeHomeVideoModal = function(event) {
      if (event.target === event.currentTarget || event.target.tagName === 'BUTTON') {
        const modal = document.getElementById('homeVideoModal');
        modal.style.display = 'none';
        document.body.style.overflow = '';
        document.getElementById('homeModalFrame').src = '';
      }
    };
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        const modal = document.getElementById('homeVideoModal');
        if (modal && modal.style.display !== 'none') {
          modal.style.display = 'none';
          document.body.style.overflow = '';
          document.getElementById('homeModalFrame').src = '';
        }
      }
    });
  },

  /* ── ABOUT ─────────────────────────────── */
  setupAbout() {
    // Experience timeline
    const expEl = document.getElementById("experience-list");
    if (expEl) {
      expEl.innerHTML = MAG_DATA.experience.map(exp => `
        <div class="exp-item card-hover" data-reveal>
          <div class="exp-bar exp-bar--${exp.statusColor||"blue"}"></div>
          <div class="exp-company">${exp.company}</div>
          <div class="exp-role">${exp.role}</div>
          <div class="exp-type exp-type--${exp.statusColor||"blue"}">${exp.type} · ${exp.date}</div>
          <p class="exp-desc">${exp.description}</p>
          ${exp.stack ? `<div class="chip-row" style="margin-top:12px">${exp.stack.map(s=>`<span class="chip">${s}</span>`).join("")}</div>` : ""}
        </div>
      `).join("");
    }

    // Education
    const eduEl = document.getElementById("education-list");
      if (eduEl) {
        eduEl.innerHTML = MAG_DATA.education.map(edu => `
          <div class="exp-item card-hover" data-reveal>
            <div class="exp-bar exp-bar--${edu.color}"></div>
            <div class="exp-company">${edu.school}</div>
            <div class="exp-role">${edu.degree}</div>
            <div class="exp-type exp-type--${edu.color}">${edu.period}</div>
            <p class="exp-desc">${edu.detail}</p>
          </div>
        `).join("");
      }

    // Design skills
    const dsEl = document.getElementById("design-skills-list");
    if (dsEl) {
      dsEl.innerHTML = MAG_DATA.designSkills.map(s => `<div class="skill-tag" data-reveal-child>${s}</div>`).join("");
    }

    // Tech skills
    const tsEl = document.getElementById("tech-skills-list");
    if (tsEl) {
      tsEl.innerHTML = MAG_DATA.techSkills.map(s => `<div class="skill-tag" data-reveal-child>${s}</div>`).join("");
    }

      const stackEl = document.getElementById("about-stack-list");
      if (stackEl) {
        const timeline = [
          ...MAG_DATA.experience.map(item => ({
            kind: item.type,
            accent: item.statusColor,
            meta: item.date,
            title: item.company,
            subtitle: `${item.role}`,
            description: item.description,
            tags: item.stack,
            logo: item.logo || null,
          })),
          ...MAG_DATA.education.map(item => ({
            kind: "Education",
            accent: item.color,
            meta: item.period,
            title: item.school,
            subtitle: item.degree,
            description: item.detail,
            tags: [],
            logo: item.logo || null,
          })),
        ];

        stackEl.innerHTML = timeline.map((item, index) => `
          <article class="stack-card card-hover" data-stack-card style="--stack-index:${index};--stack-accent:var(--${item.accent});">
            <div class="stack-card-topline"></div>
            <div class="stack-card-head-row">
              ${item.logo ? `<div class="stack-card-logo"><img src="${item.logo}" alt="${item.title} logo" loading="lazy"></div>` : ""}
              <div class="stack-card-head-text">
                <div class="stack-card-meta">${item.kind} · ${item.meta}</div>
                <div class="stack-card-title">${item.title}</div>
                <div class="stack-card-subtitle">${item.subtitle}</div>
              </div>
            </div>
            <p class="stack-card-desc">${item.description}</p>
            ${item.tags.length ? `<div class="stack-card-tags">${item.tags.map(tag => `<span class="tag">${tag}</span>`).join("")}</div>` : ""}
          </article>
        `).join("");
      }
  },

  /* ── WORK (Design) ─────────────────────── */
  setupWork() {
    const listEl = document.getElementById("design-work-list");
    if (listEl) {
      listEl.innerHTML = MAG_DATA.designWork.map(p => `
        <div class="project-row" data-reveal-child style="cursor:default;">
          <div class="project-info">
            ${p.logo ? `<div class="stack-card-logo" style="margin-bottom:14px"><img src="${p.logo}" alt="${p.title} logo" loading="lazy"></div>` : ""}
            <div class="project-title">${p.title}</div>
            <div class="project-client">${p.client}</div>
          </div>
          <div class="project-body">
            <div class="project-desc">${p.description}</div>
            <div class="project-tags" style="margin-bottom:16px;">${p.tags.map(t=>`<span class="tag">${t}</span>`).join("")}</div>
            <div style="display:flex; gap:12px; flex-wrap:wrap;">
              ${p.images && p.images.length > 0 ? `<button class="btn-primary" onclick="if(window.openProjectModal) window.openProjectModal(event, '${p.id}')">View more details</button>` : ""}
              ${p.link !== "#" ? `<a href="${p.link}" target="_blank" rel="noopener noreferrer" class="btn-outline" style="text-decoration:none; display:flex; align-items:center;">View the project in action ↗</a>` : ""}
            </div>
          </div>
        </div>
      `).join("");
    }
    window.switchTab = function(e, id) {
      document.querySelectorAll(".tab-panel").forEach(p => p.classList.remove("active"));
      document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
      const panel = document.getElementById("panel-" + id);
      if (panel) panel.classList.add("active");
      e.currentTarget.classList.add("active");
    };
  },

  /* ── PROJECTS (Technical) ──────────────── */
  setupProjects() {
    const listEl = document.getElementById("tech-projects-list");
    if (!listEl) return;
    const projects = MAG_DATA.techProjects;
    const iconOf = p => p.icon || CATEGORY_ICONS[p.category] || "ai";
    const links = p => (p.github || p.link || p.extraLinks) ? `<div class="tp-links">${p.link ? `<a class="tp-link" href="${p.link}" target="_blank" rel="noopener noreferrer">View Live ↗</a>` : ""}${p.github ? `<a class="tp-link" href="${p.github}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>` : ""}${(p.extraLinks || []).map(l => `<a class="tp-link" href="${l.url}" target="_blank" rel="noopener noreferrer">${l.label} ↗</a>`).join("")}</div>` : "";

    // Filter pills, one per project kind (Academic, Personal, Internship)
    const order = ["Academic", "Personal", "Internship"];
    const cats = [...new Set(projects.map(p => p.kind))].sort((a, b) => order.indexOf(a) - order.indexOf(b));
    const statusBadge = p => p.status ? `<span class="tp-status tp-status--${p.statusTone || "live"}">${p.status}</span>` : "";
    const filterEl = document.getElementById("tp-filters");
    if (filterEl) {
      filterEl.innerHTML = ["All", ...cats].map((c, i) => `<button type="button" class="tp-filter${i ? "" : " active"}" data-cat="${c}">${c}<span>${i ? projects.filter(p => p.kind === c).length : projects.length}</span></button>`).join("");
      filterEl.addEventListener("click", e => {
        const btn = e.target.closest(".tp-filter");
        if (!btn) return;
        filterEl.querySelectorAll(".tp-filter").forEach(b => b.classList.toggle("active", b === btn));
        const cat = btn.dataset.cat;
        listEl.querySelectorAll(".tp-card").forEach(card => {
          const show = cat === "All" || card.dataset.cat === cat;
          card.hidden = !show;
          if (show && typeof gsap !== "undefined") gsap.fromTo(card, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.45, ease: "power2.out" });
        });
      });
    }

    listEl.classList.add("tp-grid");
    listEl.innerHTML = projects.map((p, i) => `
      <button type="button" class="tp-card card-hover" data-cat="${p.kind}" data-index="${i}" data-reveal aria-haspopup="dialog">
        <div class="tp-card-top">
          ${glassIcon(iconOf(p), p.color)}
          <span class="tp-period">${p.period}</span>
        </div>
        <div class="tp-badges"><div class="tp-category tp-category--${p.color}">${p.category}</div>${statusBadge(p)}</div>
        <div class="tp-title">${p.title}</div>
        <div class="tp-subtitle">${p.subtitle}</div>
        <div class="tp-client">${p.client}</div>
        <div class="project-tags">${p.tags.slice(0, 4).map(t => `<span class="tag">${t}</span>`).join("")}${p.tags.length > 4 ? `<span class="tag tag--more">+${p.tags.length - 4}</span>` : ""}</div>
        <span class="tp-open">Open <span aria-hidden="true">↗</span></span>
      </button>
    `).join("");

    // Overlay: full write-up of one project
    const dlg = document.getElementById("project-overlay");
    if (!dlg) return;
    const body = dlg.querySelector(".po-body");
    const open = i => {
      const p = projects[i];
      body.innerHTML = `
        <div class="po-head">
          ${p.logo ? `<div class="stack-card-logo"><img src="${p.logo}" alt="${p.title} logo"></div>` : glassIcon(iconOf(p), p.color, "lg")}
          <div>
            <div class="tp-badges"><div class="tp-category tp-category--${p.color}">${p.category}</div>${statusBadge(p)}</div>
            <h2 class="po-title" id="po-title">${p.title}</h2>
            <div class="tp-subtitle">${p.subtitle}</div>
          </div>
        </div>
        <div class="po-meta"><span class="tp-kind">${p.kind}</span><span class="tp-client">${p.client}</span><span class="tp-period">${p.period}</span></div>
        <p class="tp-desc">${p.description}</p>
        <div class="project-tags">${p.tags.map(t => `<span class="tag">${t}</span>`).join("")}</div>
        ${links(p)}`;
      dlg.showModal();
      document.documentElement.classList.add("po-lock");
    };
    listEl.addEventListener("click", e => {
      const card = e.target.closest(".tp-card");
      if (card) open(+card.dataset.index);
    });
    const close = () => {
      dlg.classList.add("closing");
      setTimeout(() => { dlg.classList.remove("closing"); dlg.close(); }, 220);
    };
    dlg.querySelector(".po-close").addEventListener("click", close);
    dlg.addEventListener("click", e => { if (e.target === dlg) close(); });
    dlg.addEventListener("cancel", e => { e.preventDefault(); close(); });
    dlg.addEventListener("close", () => document.documentElement.classList.remove("po-lock"));
  },

  /* ── CONTACT ───────────────────────────── */
  setupContact() {
    const socialsEl = document.getElementById("socials-list");
    if (socialsEl) {
      socialsEl.innerHTML = MAG_DATA.profile.socials.map(s => `
        <a href="${s.url}" class="btn-outline social-link" target="_blank" rel="noopener noreferrer">
          ${s.label} <span>${s.icon}</span>
        </a>
      `).join("");
    }
    const emailLink = document.getElementById("email-link");
    if (emailLink) {
      emailLink.href = `mailto:${MAG_DATA.profile.email}`;
      emailLink.textContent = `${MAG_DATA.profile.email} →`;
    }
  },

  /* ── EVENTS INDEX ──────────────────────── */
  setupEvents() {
    const grid = document.getElementById("events-grid");
    if (!grid) return;
    grid.innerHTML = MAG_DATA.events.map(ev => `
      <a href="${ev.link}" class="eic-card card-hover" data-reveal-child>
        <div class="elc-img elc-img--tall">
          <img src="../${ev.logo}" alt="${ev.title} logo"
            onerror="this.parentElement.innerHTML='<span class=\\'elc-img-fallback\\'>${ev.id.toUpperCase()}</span>'">
        </div>
        <div class="eic-body">
          <div class="elc-route">
            <div class="elc-endpoint">
              <p class="elc-ep-label">No.</p>
              <p class="elc-ep-code">${ev.index}</p>
            </div>
            <div class="elc-mid">
              <div class="elc-mid-connector">
                <span class="elc-mid-line"></span>
                <span class="elc-mid-line"></span>
              </div>
            </div>
            <div class="elc-endpoint elc-endpoint--right">
              <p class="elc-ep-label">Year</p>
              <p class="elc-ep-code">${ev.date}</p>
            </div>
          </div>
          <div class="elc-divider"></div>
          <div class="eic-title">${ev.title}</div>
          <div class="eic-subtext">${ev.subtext}</div>
          <p class="eic-desc">${ev.about ? ev.about[0] : ""}</p>
          <div class="eic-bottom">
            <span class="eic-role">${ev.role}</span>
            <span class="eic-cta">View details →</span>
          </div>
        </div>
      </a>
    `).join("");
  },

  /* ── EVENT DETAIL ──────────────────────── */
  setupEventDetail() {
    const slug = document.body.dataset.event;
    const ev   = MAG_DATA.events.find(e => e.id === slug);
    if (!ev) return;
    const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    set("event-title",   ev.title);
    set("event-eyebrow", ev.subtext);
    document.title = `MAG · ${ev.title}`;
    // FIX: was "event-subtext" in JS but "event-subtitle" in HTML — unified to "event-subtext"
    const subEl = document.getElementById("event-subtext");
    if (subEl) subEl.textContent = ev.subtext;
    const badgeEl = document.getElementById("event-role-badge");
    if (badgeEl) badgeEl.textContent = ev.role;

    // Dynamic hero background rendering (heroBg overrides the logo)
    const heroImg = ev.heroBg || ev.logo;
    if (heroImg) {
      const hero = document.querySelector(".page-hero");
      if (hero) {
        hero.classList.add("page-hero--event");
        let bgWrap = document.createElement("div");
        bgWrap.className = "event-hero-bg";
        bgWrap.innerHTML = `<img src="../${heroImg}" alt="${ev.title} Logo"
          onerror="this.parentElement.style.display='none'" />`;
        hero.insertBefore(bgWrap, hero.firstChild);
      }
    }

    const aboutEl = document.getElementById("event-about");
    if (aboutEl) aboutEl.innerHTML = ev.about.map(p => `<p class="about-p" data-reveal>${p}</p>`).join("");
    const detailsEl = document.getElementById("event-details-table");
    if (detailsEl && ev.details) {
      detailsEl.innerHTML = Object.entries(ev.details).map(([k,v]) => `
        <div class="detail-row">
          <div class="detail-key">${k.charAt(0).toUpperCase()+k.slice(1)}</div>
          <div class="detail-val">${v}</div>
        </div>
      `).join("");
    }
  },

};

/* ─── HERO ORBIT ─────────────────────── */
// Tilted ring of tool badges around the portrait. Back half sits under the image (z 1), front half over it (z 3).
// Tool list lives in MAG_DATA.heroTools. ponytail: plain rAF + transforms, no GSAP needed for a constant spin.
function initHeroOrbit() {
  const wrap = document.querySelector(".hero-img-wrap");
  const tools = MAG_DATA.heroTools;
  if (!wrap || !tools || !tools.length) return;

  const LOOP_MS = 36000, TILT = -10 * Math.PI / 180;
  const NS = "http://www.w3.org/2000/svg";
  const ring = cls => {
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("class", "orbit-ring " + cls);
    svg.setAttribute("aria-hidden", "true");
    const path = document.createElementNS(NS, "path");
    svg.appendChild(path); wrap.appendChild(svg);
    return path;
  };
  const back = ring("orbit-back"), front = ring("orbit-front");
  const badges = tools.map(t => {
    const b = document.createElement("span");
    b.className = "orbit-badge"; b.tabIndex = 0;
    b.dataset.name = t.name; b.setAttribute("aria-label", t.name);
    b.innerHTML = `<img src="${t.icon}" alt="">`;
    wrap.appendChild(b);
    return b;
  });

  let cx = 0, cy = 0, rx = 0, ry = 0, angle = 0, paused = false, last = 0;
  const point = a => {
    const x = rx * Math.cos(a), y = ry * Math.sin(a);
    return [cx + x * Math.cos(TILT) - y * Math.sin(TILT), cy + x * Math.sin(TILT) + y * Math.cos(TILT)];
  };
  const arc = (from, to) => {
    let d = "";
    for (let i = 0; i <= 48; i++) {
      const [x, y] = point(from + (to - from) * i / 48);
      d += (i ? "L" : "M") + x.toFixed(1) + " " + y.toFixed(1);
    }
    return d;
  };
  const place = () => {
    badges.forEach((b, i) => {
      const a = angle + i * 2 * Math.PI / badges.length;
      const [x, y] = point(a);
      const depth = (Math.sin(a) + 1) / 2;            // 0 = far back (top), 1 = front (bottom)
      b.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-50%) scale(${(0.85 + 0.15 * depth).toFixed(3)})`;
      b.style.opacity = (0.6 + 0.4 * depth).toFixed(2);
      b.style.zIndex = Math.sin(a) > 0 ? 3 : 1;
    });
  };
  const measure = () => {
    const W = wrap.clientWidth, H = wrap.clientHeight;
    cx = W * 0.5; cy = H * 0.5; rx = W * 0.5; ry = W * 0.13;   // chest height; tweak here
    back.setAttribute("d", arc(Math.PI, 2 * Math.PI));
    front.setAttribute("d", arc(0, Math.PI));
    place();
  };
  new ResizeObserver(measure).observe(wrap);

  badges.forEach(b => {
    b.addEventListener("mouseenter", () => paused = true);
    b.addEventListener("mouseleave", () => paused = false);
    b.addEventListener("focus", () => paused = true);
    b.addEventListener("blur", () => paused = false);
  });

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;  // static positions
  const tick = now => {
    if (!paused && last) angle += (now - last) * 2 * Math.PI / LOOP_MS;
    last = now;
    if (!paused && rx) place();
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

/* ─── BOOTSTRAP ─────────────────────── */
document.addEventListener("DOMContentLoaded", () => {
  const isInEvents = window.location.pathname.includes("/events/");
  const prefix     = isInEvents ? "../" : "";
  const namespace  = document.body.dataset.barbaNamespace || document.body.dataset.page || "";

  MAG_Controller.renderNav(prefix);
  initLoader();
  MAG_Controller.setup(namespace);
  initNavPill();
  initHeroOrbit();

  if (typeof gsap !== "undefined") {
    if (typeof ScrollTrigger !== "undefined") gsap.registerPlugin(ScrollTrigger);
    initPageAnimations();
  } else {
    document.querySelectorAll("[data-reveal],[data-reveal-child]").forEach(el => el.classList.add("in"));
  }
  initBarba();
});
