/**
 * Dynamic Portfolio Engine — Aakash Samai
 * Handles rendering from PORTFOLIO_DATA, smooth animations,
 * neural mesh canvas, View Transitions theme toggle, filters, and modal dialog.
 */
(() => {
  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------- Icon Library ---------------- */
  const ICONS = {
    github: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.04c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.21.08 1.85 1.24 1.85 1.24 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.66 1.66.25 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.62-5.49 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.83.58A12 12 0 0 0 12 .5Z"/></svg>`,
    linkedin: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z"/></svg>`,
    twitter: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`,
    mail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`,
    external: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14 21 3"/></svg>`,
    arrowUpRight: `<svg class="arrow-diag" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10"/></svg>`,
    cpu: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3m6-3v3M9 20v3m6-3v3M20 9h3m-3 6h3M1 9h3m-3 6h3"/></svg>`,
    server: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><path d="M6 6h.01M6 18h.01"/></svg>`,
    database: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/><path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3"/></svg>`,
    shield: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`
  };

  /* ---------------- Safe HTML Escape ---------------- */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* ---------------- Toast Utility ---------------- */
  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 3000);
  }

  /* ---------------- Theme Management (View Transitions) ---------------- */
  const htmlEl = document.documentElement;
  const savedTheme = localStorage.getItem("portfolio-theme");
  const systemLight = window.matchMedia("(prefers-color-scheme: light)").matches;
  const initialTheme = savedTheme || (systemLight ? "light" : "dark");
  htmlEl.setAttribute("data-theme", initialTheme);

  const themeToggleBtn = document.getElementById("themeToggle");
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", (event) => {
      const nextTheme = htmlEl.getAttribute("data-theme") === "dark" ? "light" : "dark";
      const applyTheme = () => {
        htmlEl.setAttribute("data-theme", nextTheme);
        localStorage.setItem("portfolio-theme", nextTheme);
        const metaTheme = document.querySelector('meta[name="theme-color"]');
        if (metaTheme) {
          metaTheme.setAttribute("content", nextTheme === "dark" ? "#06080d" : "#f8fafc");
        }
      };

      if (!document.startViewTransition || prefersReducedMotion) {
        applyTheme();
        return;
      }

      const x = event.clientX || window.innerWidth / 2;
      const y = event.clientY || 36;
      const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );

      const transition = document.startViewTransition(applyTheme);
      transition.ready.then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${endRadius}px at ${x}px ${y}px)`
            ]
          },
          {
            duration: 500,
            easing: "cubic-bezier(0.16, 1, 0.3, 1)",
            pseudoElement: "::view-transition-new(root)"
          }
        );
      });
    });
  }

  /* ---------------- Hydrate Profile & Hero ---------------- */
  const { profile } = data;
  document.getElementById("navBrandText").textContent = profile.brandTag;
  document.getElementById("heroAvailability").textContent = profile.availability;
  document.getElementById("heroName").textContent = profile.name;
  document.getElementById("heroHeadline").textContent = profile.headline;
  document.getElementById("heroSummary").textContent = profile.summary;
  document.getElementById("heroLocation").textContent = profile.location;
  document.getElementById("footerName").textContent = profile.name;
  document.getElementById("footerYear").textContent = new Date().getFullYear();

  const heroResumeBtn = document.getElementById("heroResumeBtn");
  if (heroResumeBtn && profile.resumeUrl) {
    heroResumeBtn.href = profile.resumeUrl;
  }

  const heroSocialsEl = document.getElementById("heroSocials");
  heroSocialsEl.innerHTML = `
    <a href="${escapeHtml(profile.socials.github)}" target="_blank" rel="noopener noreferrer" class="social-pill">
      ${ICONS.github} <span>GitHub</span>
    </a>
    <a href="${escapeHtml(profile.socials.linkedin)}" target="_blank" rel="noopener noreferrer" class="social-pill">
      ${ICONS.linkedin} <span>LinkedIn</span>
    </a>
    <a href="${escapeHtml(profile.socials.twitter)}" target="_blank" rel="noopener noreferrer" class="social-pill">
      ${ICONS.twitter} <span>X / Twitter</span>
    </a>
    <a href="mailto:${escapeHtml(profile.email)}" class="social-pill">
      ${ICONS.mail} <span>${escapeHtml(profile.email)}</span>
    </a>
  `;

  /* ---------------- Rotating Typewriter Roles ---------------- */
  const rotatingRoleEl = document.getElementById("rotatingRole");
  if (rotatingRoleEl && profile.rotatingRoles.length) {
    if (prefersReducedMotion) {
      rotatingRoleEl.textContent = profile.rotatingRoles[0];
    } else {
      let roleIdx = 0;
      let charIdx = profile.rotatingRoles[0].length;
      let deleting = false;

      const tickRole = () => {
        const current = profile.rotatingRoles[roleIdx];
        if (!deleting) {
          charIdx++;
          rotatingRoleEl.textContent = current.slice(0, charIdx);
          if (charIdx === current.length) {
            deleting = true;
            setTimeout(tickRole, 2000);
            return;
          }
          setTimeout(tickRole, 48);
        } else {
          charIdx--;
          rotatingRoleEl.textContent = current.slice(0, charIdx);
          if (charIdx === 0) {
            deleting = false;
            roleIdx = (roleIdx + 1) % profile.rotatingRoles.length;
            setTimeout(tickRole, 280);
            return;
          }
          setTimeout(tickRole, 26);
        }
      };
      setTimeout(() => {
        deleting = true;
        tickRole();
      }, 2200);
    }
  }

  /* ---------------- Interactive Hero Terminal ---------------- */
  const terminalTabsEl = document.getElementById("terminalTabs");
  const terminalCodeEl = document.getElementById("terminalCode");
  const tabKeys = Object.keys(data.terminalTabs);

  function setTerminalTab(key) {
    terminalTabsEl.querySelectorAll(".terminal-tab").forEach((btn) => {
      const isActive = btn.dataset.tab === key;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-selected", String(isActive));
    });
    terminalCodeEl.classList.add("switching");
    setTimeout(() => {
      terminalCodeEl.textContent = data.terminalTabs[key];
      terminalCodeEl.classList.remove("switching");
    }, 150);
  }

  terminalTabsEl.innerHTML = tabKeys
    .map(
      (key, idx) =>
        `<button type="button" class="terminal-tab ${idx === 0 ? "active" : ""}" role="tab" aria-selected="${idx === 0}" data-tab="${escapeHtml(key)}">${escapeHtml(key)}</button>`
    )
    .join("");
  terminalCodeEl.textContent = data.terminalTabs[tabKeys[0]];

  terminalTabsEl.addEventListener("click", (e) => {
    const btn = e.target.closest(".terminal-tab");
    if (btn) setTerminalTab(btn.dataset.tab);
  });

  /* ---------------- About, Education & Metrics ---------------- */
  document.getElementById("aboutParagraphs").innerHTML = profile.aboutExtended
    .map((p) => `<p>${escapeHtml(p)}</p>`)
    .join("");

  document.getElementById("educationList").innerHTML = data.education
    .map(
      (edu) => `
      <div class="edu-item">
        <div>
          <strong>${escapeHtml(edu.degree)}</strong>
          <small>${escapeHtml(edu.institution)}</small>
        </div>
        <div class="edu-meta">
          <span class="edu-score">${escapeHtml(edu.score)}</span>
          <span class="edu-period">${escapeHtml(edu.period)}</span>
        </div>
      </div>`
    )
    .join("");

  document.getElementById("metricsGrid").innerHTML = data.metrics
    .map(
      (m, i) => `
      <div class="glass-card spotlight-card metric-card reveal-item" style="--delay: ${i * 80}ms">
        <div class="metric-value gradient-text" data-target="${m.value}" data-suffix="${escapeHtml(m.suffix)}" data-decimals="${m.decimals}">
          ${prefersReducedMotion ? `${m.value}${escapeHtml(m.suffix)}` : `0${escapeHtml(m.suffix)}`}
        </div>
        <div class="metric-label">${escapeHtml(m.label)}</div>
      </div>`
    )
    .join("");

  /* ---------------- Skills Filter & Grid ---------------- */
  const skillFilterBar = document.getElementById("skillFilterBar");
  const skillsGrid = document.getElementById("skillsGrid");
  let activeSkillCat = "all";

  function renderSkillFilters() {
    skillFilterBar.innerHTML = data.skillCategories
      .map(
        (cat) =>
          `<button type="button" class="filter-btn ${cat.id === activeSkillCat ? "active" : ""}" role="tab" aria-selected="${cat.id === activeSkillCat}" data-cat="${escapeHtml(cat.id)}">${escapeHtml(cat.label)}</button>`
      )
      .join("");
  }

  function renderSkills(animateBars = true) {
    const list =
      activeSkillCat === "all"
        ? data.skills
        : data.skills.filter((s) => s.category === activeSkillCat);

    skillsGrid.innerHTML = list
      .map(
        (skill, idx) => `
      <article class="glass-card spotlight-card skill-card" style="animation-delay: ${idx * 35}ms">
        <div class="skill-top">
          <h3 class="skill-name">${escapeHtml(skill.name)}</h3>
          ${skill.core ? `<span class="core-badge">CORE</span>` : ""}
        </div>
        <div class="skill-tag">${escapeHtml(skill.tag)}</div>
        <p class="skill-desc">${escapeHtml(skill.description)}</p>
        <div class="skill-bar-wrap">
          <div class="skill-bar-meta">
            <span>Proficiency</span>
            <span>${skill.level}%</span>
          </div>
          <div class="skill-bar-track">
            <div class="skill-bar-fill" data-level="${skill.level}" style="width: ${animateBars ? skill.level : 0}%"></div>
          </div>
        </div>
      </article>`
      )
      .join("");
  }

  renderSkillFilters();
  renderSkills(prefersReducedMotion);

  skillFilterBar.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;
    activeSkillCat = btn.dataset.cat;
    renderSkillFilters();
    renderSkills(true);
  });

  /* ---------------- Strengths Grid ---------------- */
  document.getElementById("strengthsGrid").innerHTML = data.strengths
    .map(
      (st, idx) => `
      <article class="glass-card spotlight-card strength-card reveal-item" style="--delay: ${idx * 80}ms">
        <div class="strength-head">
          <div class="strength-icon">${ICONS[st.icon] || ICONS.cpu}</div>
          <span class="strength-badge">${escapeHtml(st.badge)}</span>
        </div>
        <h3 class="strength-title">${escapeHtml(st.title)}</h3>
        <p class="strength-desc">${escapeHtml(st.description)}</p>
      </article>`
    )
    .join("");

  /* ---------------- Projects Filter, Grid & Dialog Modal ---------------- */
  const projectFilterBar = document.getElementById("projectFilterBar");
  const projectsGrid = document.getElementById("projectsGrid");
  let activeProjectCat = "all";

  function renderProjectFilters() {
    projectFilterBar.innerHTML = data.projectCategories
      .map(
        (cat) =>
          `<button type="button" class="filter-btn ${cat.id === activeProjectCat ? "active" : ""}" role="tab" aria-selected="${cat.id === activeProjectCat}" data-cat="${escapeHtml(cat.id)}">${escapeHtml(cat.label)}</button>`
      )
      .join("");
  }

  function renderProjects() {
    const list =
      activeProjectCat === "all"
        ? data.projects
        : data.projects.filter((p) => p.category === activeProjectCat);

    projectsGrid.innerHTML = list
      .map(
        (proj, idx) => `
      <article class="glass-card spotlight-card project-card" style="animation-delay: ${idx * 60}ms">
        <div class="project-meta-row">
          <span class="project-cat">${escapeHtml(proj.category)}</span>
          ${proj.featured ? `<span class="core-badge">FEATURED</span>` : ""}
        </div>
        <h3 class="project-title">${escapeHtml(proj.title)}</h3>
        <p class="project-summary">${escapeHtml(proj.summary)}</p>
        <div class="project-impact">${escapeHtml(proj.impact)}</div>
        <div class="tag-list">
          ${proj.stack.map((tech) => `<span class="tech-tag">${escapeHtml(tech)}</span>`).join("")}
        </div>
        <div class="project-actions">
          <button type="button" class="btn btn-sm btn-secondary open-project-btn" data-id="${escapeHtml(proj.id)}">
            Inspect Architecture
          </button>
          <div class="project-ext-links">
            ${proj.github
            ? `<a href="${escapeHtml(proj.github)}" target="_blank" rel="noopener noreferrer" class="icon-link" aria-label="GitHub repository for ${escapeHtml(proj.title)}">${ICONS.github} Code</a>`
            : ""
          }
            ${proj.demo
            ? `<a href="${escapeHtml(proj.demo)}" target="_blank" rel="noopener noreferrer" class="icon-link" aria-label="Live demo for ${escapeHtml(proj.title)}">${ICONS.external} Live</a>`
            : ""
          }
          </div>
        </div>
      </article>`
      )
      .join("");
  }

  renderProjectFilters();
  renderProjects();

  projectFilterBar.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;
    activeProjectCat = btn.dataset.cat;
    renderProjectFilters();
    renderProjects();
  });

  const projectDialog = document.getElementById("projectDialog");
  const dialogCloseBtn = document.getElementById("dialogCloseBtn");

  function openProjectModal(projectId) {
    const proj = data.projects.find((p) => p.id === projectId);
    if (!proj || !projectDialog) return;

    document.getElementById("dialogCategory").textContent = `${proj.category.toUpperCase()} // ARCHITECTURE`;
    document.getElementById("dialogTitle").textContent = proj.title;
    document.getElementById("dialogSummary").textContent = proj.summary;
    document.getElementById("dialogImpact").textContent = proj.impact;
    document.getElementById("dialogArchList").innerHTML = proj.architecture
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join("");
    document.getElementById("dialogStack").innerHTML = proj.stack
      .map((tech) => `<span class="tech-tag">${escapeHtml(tech)}</span>`)
      .join("");

    const links = [];
    if (proj.github) {
      links.push(
        `<a href="${escapeHtml(proj.github)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">${ICONS.github} View on GitHub</a>`
      );
    }
    if (proj.demo) {
      links.push(
        `<a href="${escapeHtml(proj.demo)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">${ICONS.external} Open Live App</a>`
      );
    }
    document.getElementById("dialogLinks").innerHTML = links.join("");

    projectDialog.showModal();
  }

  projectsGrid.addEventListener("click", (e) => {
    const btn = e.target.closest(".open-project-btn");
    if (btn) openProjectModal(btn.dataset.id);
  });

  dialogCloseBtn.addEventListener("click", () => projectDialog.close());
  projectDialog.addEventListener("click", (e) => {
    if (e.target === projectDialog) projectDialog.close();
  });

  /* ---------------- Achievements Timeline ---------------- */
  document.getElementById("achievementsTimeline").innerHTML = data.achievements
    .map(
      (ach, idx) => `
      <article class="glass-card spotlight-card timeline-item reveal-item" style="--delay: ${idx * 80}ms">
        <div class="timeline-head">
          <span class="timeline-year">${escapeHtml(ach.year)}</span>
          <span class="timeline-badge">${escapeHtml(ach.badge)}</span>
        </div>
        <h3 class="timeline-title">${escapeHtml(ach.title)}</h3>
        <span class="timeline-org">${escapeHtml(ach.organization)}</span>
        <p class="timeline-desc">${escapeHtml(ach.description)}</p>
      </article>`
    )
    .join("");

  /* ---------------- Contact, Profiles & Footer ---------------- */
  const emailLink = document.getElementById("contactEmailLink");
  if (emailLink) {
    emailLink.href = `mailto:${profile.email}`;
    emailLink.textContent = profile.email;
  }

  const copyEmailBtn = document.getElementById("copyEmailBtn");
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(profile.email);
        showToast("Email copied to clipboard!");
      } catch {
        showToast(`Email: ${profile.email}`);
      }
    });
  }

  document.getElementById("contactSocialCards").innerHTML = `
    <a href="${escapeHtml(profile.socials.github)}" target="_blank" rel="noopener noreferrer" class="glass-card spotlight-card social-card-link">
      <div class="social-card-left">
        <div class="social-card-icon">${ICONS.github}</div>
        <div>
          <strong>GitHub Profile</strong>
          <small>github.com/cyberaakash01-sys</small>
        </div>
      </div>
      ${ICONS.arrowUpRight}
    </a>
    <a href="${escapeHtml(profile.socials.linkedin)}" target="_blank" rel="noopener noreferrer" class="glass-card spotlight-card social-card-link">
      <div class="social-card-left">
        <div class="social-card-icon">${ICONS.linkedin}</div>
        <div>
          <strong>LinkedIn Profile</strong>
          <small>linkedin.com/in/aakash-samai-as18</small>
        </div>
      </div>
      ${ICONS.arrowUpRight}
    </a>
    <a href="${escapeHtml(profile.socials.twitter)}" target="_blank" rel="noopener noreferrer" class="glass-card spotlight-card social-card-link">
      <div class="social-card-left">
        <div class="social-card-icon">${ICONS.twitter}</div>
        <div>
          <strong>X (Twitter)</strong>
          <small>x.com/Akash_18s</small>
        </div>
      </div>
      ${ICONS.arrowUpRight}
    </a>
  `;

  document.getElementById("footerLinks").innerHTML = `
    <a href="${escapeHtml(profile.socials.github)}" target="_blank" rel="noopener noreferrer">GitHub</a>
    <a href="${escapeHtml(profile.socials.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn</a>
    <a href="${escapeHtml(profile.socials.twitter)}" target="_blank" rel="noopener noreferrer">X / Twitter</a>
    <a href="mailto:${escapeHtml(profile.email)}">Email</a>
  `;

  const whatsappFab = document.getElementById("whatsappFab");
  const cleanPhoneDigits = String(profile.phoneRaw || "").replace(/\D/g, "");
  if (whatsappFab) {
    if (cleanPhoneDigits) {
      const waNumber = cleanPhoneDigits.length === 10 ? `91${cleanPhoneDigits}` : cleanPhoneDigits;
      const prefill = encodeURIComponent(`Hi ${profile.name.split(" ")[0]}, I visited your portfolio and would like to connect!`);
      whatsappFab.href = `https://wa.me/${waNumber}?text=${prefill}`;
      whatsappFab.hidden = false;
    } else {
      whatsappFab.hidden = true;
      whatsappFab.removeAttribute("href");
    }
  }

  const contactForm = document.getElementById("contactForm");
  const submitMsgBtn = document.getElementById("submitMsgBtn");
  const formStatus = document.getElementById("formStatus");

  contactForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!contactForm.checkValidity()) {
      contactForm.reportValidity();
      return;
    }

    const formData = new FormData(contactForm);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const subject = String(formData.get("subject") || "").trim();
    const message = String(formData.get("message") || "").trim();

    const mailtoUrl = `mailto:${encodeURIComponent(profile.email)}?subject=${encodeURIComponent(
      `[Portfolio] ${subject}`
    )}&body=${encodeURIComponent(`Hi Aakash,\n\nFrom: ${name} (${email})\n\n${message}`)}`;

    const originalBtnHtml = submitMsgBtn.innerHTML;
    submitMsgBtn.disabled = true;
    submitMsgBtn.innerHTML = `<span>Sending...</span>`;
    if (formStatus) {
      formStatus.hidden = true;
      formStatus.className = "form-status";
    }

    try {
      let ok = false;
      let serverMsg = "";

      if (profile.web3formsAccessKey) {
        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify({
            access_key: profile.web3formsAccessKey,
            name,
            email,
            subject: `[Portfolio] ${subject}`,
            message,
            from_name: "Aakash Portfolio"
          })
        });
        const result = await response.json().catch(() => ({}));
        ok = response.ok && Boolean(result.success);
        serverMsg = result.message || "";
      } else {
        if (window.location.protocol === "file:") {
          throw new Error("Browser blocks direct form API requests from file://. Run via localhost/Vercel or use your email app.");
        }

        const response = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(profile.email)}`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify({
            name,
            email,
            subject,
            message,
            _subject: `[Portfolio] ${subject}`,
            _replyto: email,
            _template: "table"
          })
        });

        const result = await response.json().catch(() => ({}));
        ok = response.ok && (result.success === "true" || result.success === true);
        serverMsg = result.message || "";
      }

      if (!ok) {
        throw new Error(serverMsg || "Unable to send email right now.");
      }

      showToast("Message sent directly to Aakash's email!");
      if (formStatus) {
        formStatus.textContent = "Message delivered! Aakash will get back to you soon.";
        formStatus.classList.add("success");
        formStatus.hidden = false;
      }
      contactForm.reset();
    } catch (err) {
      const msg = String(err?.message || "");
      const needsActivation = /activat/i.test(msg);

      if (needsActivation) {
        showToast("Activation email sent to Aakash's Gmail!");
        if (formStatus) {
          formStatus.textContent =
            "One-time setup: A confirmation email was sent to tumpasamai7@gmail.com. Open it and click 'Activate Form', then resend!";
          formStatus.classList.add("success");
          formStatus.hidden = false;
        }
      } else {
        showToast("Could not send directly — see details below.");
        if (formStatus) {
          const reason = msg ? `${escapeHtml(msg)} ` : "";
          const whatsappNote = cleanPhoneDigits ? " or message on WhatsApp." : ".";
          formStatus.innerHTML = `${reason}<a href="${mailtoUrl}">Click here to send via your email app</a>${whatsappNote}`;
          formStatus.classList.add("error");
          formStatus.hidden = false;
        }
      }
    } finally {
      submitMsgBtn.disabled = false;
      submitMsgBtn.innerHTML = originalBtnHtml;
    }
  });

  /* ---------------- Mobile Navigation Drawer ---------------- */
  const menuToggle = document.getElementById("menuToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");
  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener("click", () => {
      const expanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!expanded));
      mobileDrawer.hidden = expanded;
    });

    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        menuToggle.setAttribute("aria-expanded", "false");
        mobileDrawer.hidden = true;
      });
    });
  }

  /* ---------------- Spotlight Cursor Tracking ---------------- */
  document.addEventListener("pointermove", (e) => {
    const card = e.target.closest(".spotlight-card");
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  });

  /* ---------------- Scroll Progress & Active Section Spy ---------------- */
  const scrollProgress = document.getElementById("scrollProgress");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const sections = navLinks
    .map((link) => document.getElementById(link.dataset.section))
    .filter(Boolean);

  function updateScrollUI() {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
    if (scrollProgress) scrollProgress.style.width = `${Math.min(100, progress)}%`;

    const scrollPos = window.scrollY + 140;
    let activeId = sections[0]?.id;
    for (const sec of sections) {
      if (sec.offsetTop <= scrollPos) activeId = sec.id;
    }
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.dataset.section === activeId);
    });
  }

  window.addEventListener("scroll", updateScrollUI, { passive: true });
  updateScrollUI();

  /* ---------------- Reveal Observer + Skill Bars + Metric Counters ---------------- */
  function animateCounter(el) {
    const target = Number(el.dataset.target || 0);
    const suffix = el.dataset.suffix || "";
    const decimals = Number(el.dataset.decimals || 0);
    const duration = 1100;
    const start = performance.now();

    function frame(now) {
      const elapsed = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      const current = target * eased;
      el.textContent = `${decimals > 0 ? current.toFixed(decimals) : Math.round(current)}${suffix}`;
      if (elapsed < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  const revealTargets = document.querySelectorAll(".reveal-item");
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealTargets.forEach((el) => el.classList.add("is-visible"));
    document.querySelectorAll(".skill-bar-fill").forEach((bar) => {
      bar.style.width = `${bar.dataset.level}%`;
    });
  } else {
    const revealObs = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          const counter = entry.target.querySelector(".metric-value");
          if (counter && !counter.dataset.animated) {
            counter.dataset.animated = "1";
            animateCounter(counter);
          }
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -30px 0px" }
    );
    revealTargets.forEach((el) => revealObs.observe(el));

    const skillsObs = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          skillsGrid.querySelectorAll(".skill-bar-fill").forEach((bar) => {
            bar.style.width = `${bar.dataset.level}%`;
          });
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12 }
    );
    skillsObs.observe(skillsGrid);
  }

  /* ---------------- Ambient Neural Constellation Canvas ---------------- */
  const canvas = document.getElementById("neuralCanvas");
  if (canvas && !prefersReducedMotion) {
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let particles = [];
    const pointer = { x: -9999, y: -9999 };

    function resizeCanvas() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(54, Math.max(22, Math.floor((width * height) / 28000)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.38,
        vy: (Math.random() - 0.5) * 0.38,
        r: Math.random() * 1.6 + 1
      }));
    }

    window.addEventListener("resize", resizeCanvas);
    window.addEventListener(
      "pointermove",
      (e) => {
        pointer.x = e.clientX;
        pointer.y = e.clientY;
      },
      { passive: true }
    );

    resizeCanvas();

    function drawFrame() {
      ctx.clearRect(0, 0, width, height);
      const isDark = htmlEl.getAttribute("data-theme") !== "light";
      const nodeColor = isDark ? "rgba(34, 211, 238, 0.45)" : "rgba(8, 145, 178, 0.35)";
      const lineBase = isDark ? [129, 140, 248] : [79, 70, 229];

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        const dxPtr = pointer.x - p.x;
        const dyPtr = pointer.y - p.y;
        const distPtr = Math.hypot(dxPtr, dyPtr);
        if (distPtr < 140 && distPtr > 0) {
          p.x -= (dxPtr / distPtr) * 0.45;
          p.y -= (dyPtr / distPtr) * 0.45;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = nodeColor;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dist = Math.hypot(p.x - q.x, p.y - q.y);
          if (dist < 135) {
            const alpha = (1 - dist / 135) * (isDark ? 0.2 : 0.14);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(${lineBase[0]}, ${lineBase[1]}, ${lineBase[2]}, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      requestAnimationFrame(drawFrame);
    }

    requestAnimationFrame(drawFrame);
  }
})();
