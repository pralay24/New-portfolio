/**
 * ============================================================================
 * PRALAY PORTFOLIO — MAIN INTERACTION SCRIPT
 * ============================================================================
 * Renders dynamic sections from js/data.js, powers scroll animations,
 * circular skill progress rings, mobile menu, portfolio category filters,
 * modal preview, and accessible contact form validation.
 */

(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA;
  if (!data) {
    console.error("PORTFOLIO_DATA not found. Make sure js/data.js loads before js/script.js.");
    return;
  }

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const RING_RADIUS = 56;
  const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

  /* -------------------- HELPERS -------------------- */
  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 3600);
  }

  /* -------------------- 1. POPULATE PERSONAL DETAILS -------------------- */
  function populatePersonalInfo() {
    const p = data.personal;

    const setText = (id, value) => {
      const el = document.getElementById(id);
      if (el && typeof value === "string") el.textContent = value;
    };

    setText("nav-brand-text", p.brandName);
    setText("footer-brand-text", p.brandName);
    setText("hero-greeting", p.greeting);
    setText("hero-name", p.fullName);
    setText("hero-role", p.roleTitle);
    setText("hero-bio", p.heroBio);
    setText("about-heading", p.aboutHeading);
    setText("about-subtitle", p.aboutSubtitle);
    setText("about-bio", p.aboutBio);

    const heroImg = document.getElementById("hero-portrait-img");
    if (heroImg && p.heroPortrait) {
      heroImg.src = p.heroPortrait;
      heroImg.alt = p.heroPortraitAlt || p.fullName;
    }

    const aboutImg = document.getElementById("about-portrait-img");
    if (aboutImg && p.aboutPortrait) {
      aboutImg.src = p.aboutPortrait;
      aboutImg.alt = p.aboutPortraitAlt || p.fullName;
    }

    ["hero-cv-btn", "about-cv-btn"].forEach((btnId) => {
      const btn = document.getElementById(btnId);
      if (btn && p.cvFilePath) {
        btn.href = p.cvFilePath;
        btn.target = "_blank";
        btn.rel = "noopener noreferrer";
        btn.removeAttribute("download");
      }
    });

    const copyrightEl = document.getElementById("copyright-text");
    if (copyrightEl) {
      const year = new Date().getFullYear();
      copyrightEl.innerHTML = `&copy; <span id="copyright-year">${year}</span> ${escapeHTML(
        p.copyrightOwner || p.fullName
      )}. All rights reserved.`;
    }
  }

  /* -------------------- 2. RENDER SOCIAL LINKS -------------------- */
  function renderSocialLinks(containerId) {
    const container = document.getElementById(containerId);
    if (!container || !Array.isArray(data.socialLinks)) return;

    container.innerHTML = "";
    data.socialLinks.forEach((social) => {
      const hasUrl = Boolean(social.url && social.url.trim() && social.url.trim() !== "#");
      const link = document.createElement("a");
      link.className = "social-btn";
      link.setAttribute("aria-label", social.ariaLabel || social.name);
      link.title = hasUrl
        ? social.name
        : `${social.name} (Add your profile link in js/data.js)`;

      if (hasUrl) {
        link.href = social.url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
      } else {
        link.href = "#";
        link.addEventListener("click", (e) => {
          e.preventDefault();
          showToast(
            `${social.name} link is not configured yet — add your profile URL in js/data.js.`
          );
        });
      }

      const icon = document.createElement("i");
      icon.className = social.iconClass;
      icon.setAttribute("aria-hidden", "true");
      link.appendChild(icon);
      container.appendChild(link);
    });
  }

  /* -------------------- 3. RENDER HERO STATS -------------------- */
  function renderStats() {
    const container = document.getElementById("hero-stats");
    if (!container || !Array.isArray(data.stats)) return;

    container.innerHTML = data.stats
      .map(
        (stat) => `
      <div class="stat-item">
        <span class="stat-value">${escapeHTML(stat.value)}</span>
        <span class="stat-label">${escapeHTML(stat.label)}</span>
      </div>`
      )
      .join("");
  }

  /* -------------------- 4. RENDER SERVICES -------------------- */
  function renderServices() {
    const grid = document.getElementById("services-grid");
    if (!grid || !Array.isArray(data.services)) return;

    grid.innerHTML = data.services
      .map(
        (service, index) => `
      <article class="service-card reveal" style="transition-delay: ${index * 60}ms">
        <div class="service-icon-wrap" aria-hidden="true">
          <i class="${escapeHTML(service.iconClass)}"></i>
        </div>
        <h3 class="service-title">${escapeHTML(service.title)}</h3>
        <p class="service-description">${escapeHTML(service.description)}</p>
      </article>`
      )
      .join("");
  }

  /* -------------------- 5. RENDER SKILLS & ANIMATE RINGS -------------------- */
  function renderSkills() {
    const grid = document.getElementById("skills-grid");
    if (!grid || !Array.isArray(data.skills)) return;

    grid.innerHTML = data.skills
      .map((skill, index) => {
        const clamped = Math.max(0, Math.min(100, Number(skill.percentage) || 0));
        const targetOffset = RING_CIRCUMFERENCE * (1 - clamped / 100);
        const initialOffset = prefersReducedMotion ? targetOffset : RING_CIRCUMFERENCE;
        const initialText = prefersReducedMotion ? `${clamped}%` : "0%";

        return `
      <article class="skill-card reveal" data-skill-target="${clamped}" style="transition-delay: ${
          index * 70
        }ms">
        <div class="skill-ring-wrap">
          <svg class="skill-ring-svg" viewBox="0 0 140 140" aria-hidden="true">
            <circle class="skill-ring-track" cx="70" cy="70" r="${RING_RADIUS}" />
            <circle
              class="skill-ring-progress"
              cx="70"
              cy="70"
              r="${RING_RADIUS}"
              stroke-dasharray="${RING_CIRCUMFERENCE.toFixed(2)}"
              stroke-dashoffset="${initialOffset.toFixed(2)}"
              data-target-offset="${targetOffset.toFixed(2)}"
            />
          </svg>
          <div class="skill-ring-center">
            <i class="skill-icon ${escapeHTML(skill.iconClass)}" aria-hidden="true"></i>
            <span class="skill-percent" aria-label="${escapeHTML(skill.name)} proficiency ${clamped} percent">${initialText}</span>
          </div>
        </div>
        <h3 class="skill-name">${escapeHTML(skill.name)}</h3>
      </article>`;
      })
      .join("");
  }

  function animateSkillCard(card) {
    if (card.dataset.animated === "true") return;
    card.dataset.animated = "true";

    const target = Number(card.dataset.skillTarget) || 0;
    const progressEl = card.querySelector(".skill-ring-progress");
    const percentEl = card.querySelector(".skill-percent");

    if (!progressEl || !percentEl) return;

    const targetOffset = progressEl.dataset.targetOffset;
    if (prefersReducedMotion) {
      progressEl.style.strokeDashoffset = targetOffset;
      percentEl.textContent = `${target}%`;
      return;
    }

    requestAnimationFrame(() => {
      progressEl.style.strokeDashoffset = targetOffset;
    });

    const duration = 1100;
    const startTime = performance.now();

    function step(now) {
      const elapsed = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      percentEl.textContent = `${Math.round(eased * target)}%`;
      if (elapsed < 1) {
        requestAnimationFrame(step);
      } else {
        percentEl.textContent = `${target}%`;
      }
    }

    requestAnimationFrame(step);
  }

  function initSkillObserver() {
    const cards = document.querySelectorAll(".skill-card");
    if (!cards.length) return;

    if (!("IntersectionObserver" in window)) {
      cards.forEach(animateSkillCard);
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateSkillCard(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.35 }
    );

    cards.forEach((card) => observer.observe(card));
  }

  /* -------------------- 6. RENDER PROJECTS & FILTERS -------------------- */
  let activeFilter = "All";

  function renderFilters() {
    const bar = document.getElementById("project-filters");
    if (!bar || !Array.isArray(data.projectFilters)) return;

    bar.innerHTML = data.projectFilters
      .map(
        (category) => `
      <button
        type="button"
        class="filter-btn ${category === activeFilter ? "active" : ""}"
        data-filter="${escapeHTML(category)}"
        role="tab"
        aria-selected="${category === activeFilter ? "true" : "false"}"
      >
        ${escapeHTML(category)}
      </button>`
      )
      .join("");

    bar.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeFilter = btn.dataset.filter;
        bar.querySelectorAll(".filter-btn").forEach((b) => {
          const isCurrent = b === btn;
          b.classList.toggle("active", isCurrent);
          b.setAttribute("aria-selected", String(isCurrent));
        });
        renderProjects(activeFilter);
      });
    });
  }

  function hasValidExternalUrl(url) {
    return Boolean(url && url.trim() && url.trim() !== "#");
  }

  function openProjectModal(project, mode) {
    const modal = document.getElementById("project-modal");
    if (!modal) return;

    const img = document.getElementById("modal-image");
    const cat = document.getElementById("modal-category");
    const title = document.getElementById("modal-title");
    const desc = document.getElementById("modal-description");
    const tags = document.getElementById("modal-tags");
    const notice = document.getElementById("modal-notice");
    const actions = document.getElementById("modal-actions");

    img.src = project.image;
    img.alt = project.title;
    cat.textContent = project.category;
    title.textContent = project.title;
    desc.textContent = project.description;

    tags.innerHTML = (project.techStack || [])
      .map((tag) => `<span class="modal-tag">${escapeHTML(tag)}</span>`)
      .join("");

    if (mode === "github" && !hasValidExternalUrl(project.githubUrl)) {
      notice.textContent =
        "GitHub repository link is not set yet. Add your repository URL under `githubUrl` for this project in js/data.js.";
    } else {
      notice.textContent = project.isPlaceholder
        ? "This is a placeholder template card. Replace the image, description, and links inside js/data.js when adding your own project."
        : "";
    }
    notice.hidden = !notice.textContent;

    actions.innerHTML = "";

    if (hasValidExternalUrl(project.liveUrl)) {
      const liveBtn = document.createElement("a");
      liveBtn.href = project.liveUrl;
      liveBtn.target = "_blank";
      liveBtn.rel = "noopener noreferrer";
      liveBtn.className = "btn btn-primary";
      liveBtn.innerHTML = `<i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i><span>Open Live Site</span>`;
      actions.appendChild(liveBtn);
    }

    if (hasValidExternalUrl(project.githubUrl)) {
      const ghBtn = document.createElement("a");
      ghBtn.href = project.githubUrl;
      ghBtn.target = "_blank";
      ghBtn.rel = "noopener noreferrer";
      ghBtn.className = "btn btn-outline";
      ghBtn.innerHTML = `<i class="fa-brands fa-github" aria-hidden="true"></i><span>Open GitHub</span>`;
      actions.appendChild(ghBtn);
    }

    const closeAction = document.createElement("button");
    closeAction.type = "button";
    closeAction.className = "btn btn-outline";
    closeAction.textContent = "Close Preview";
    closeAction.addEventListener("click", closeProjectModal);
    actions.appendChild(closeAction);

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    document.getElementById("modal-close-btn")?.focus();
  }

  function closeProjectModal() {
    const modal = document.getElementById("project-modal");
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  function initModalEvents() {
    const modal = document.getElementById("project-modal");
    const closeBtn = document.getElementById("modal-close-btn");
    if (!modal || !closeBtn) return;

    closeBtn.addEventListener("click", closeProjectModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeProjectModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !modal.hidden) {
        closeProjectModal();
      }
    });
  }

  function handleProjectAction(project, actionType) {
    if (actionType === "view") {
      if (hasValidExternalUrl(project.liveUrl)) {
        window.open(project.liveUrl, "_blank", "noopener,noreferrer");
      } else {
        openProjectModal(project, "view");
      }
    } else if (actionType === "github") {
      if (hasValidExternalUrl(project.githubUrl)) {
        window.open(project.githubUrl, "_blank", "noopener,noreferrer");
      } else {
        openProjectModal(project, "github");
      }
    }
  }

  function renderProjects(filterCategory) {
    const grid = document.getElementById("projects-grid");
    if (!grid || !Array.isArray(data.projects)) return;

    const filtered =
      filterCategory === "All"
        ? data.projects
        : data.projects.filter((project) => project.category === filterCategory);

    if (!filtered.length) {
      grid.innerHTML = `<p class="section-subtitle" style="grid-column: 1 / -1; text-align: center;">No projects found in "${escapeHTML(
        filterCategory
      )}" yet.</p>`;
      return;
    }

    grid.innerHTML = "";

    filtered.forEach((project) => {
      const card = document.createElement("article");
      card.className = "project-card";

      const badgeLabel = project.isPlaceholder ? "Template" : "Featured";
      const hasLive = hasValidExternalUrl(project.liveUrl);
      const hasGitHub = hasValidExternalUrl(project.githubUrl);

      card.innerHTML = `
        <div class="project-thumb-wrap">
          <img
            src="${escapeHTML(project.image)}"
            alt="${escapeHTML(project.title)} preview"
            class="project-thumb-img"
            loading="lazy"
          />
          <div class="project-overlay">
            <button type="button" class="overlay-action-btn overlay-action-primary" data-action="view">
              <i class="fa-solid ${hasLive ? "fa-arrow-up-right-from-square" : "fa-eye"}" aria-hidden="true"></i>
              <span>View Project</span>
            </button>
            <button type="button" class="overlay-action-btn overlay-action-secondary" data-action="github">
              <i class="fa-brands fa-github" aria-hidden="true"></i>
              <span>GitHub</span>
            </button>
          </div>
        </div>
        <div class="project-body">
          <div class="project-meta-row">
            <span class="project-category-badge">${escapeHTML(project.category)}</span>
            <span class="project-template-tag">${badgeLabel}</span>
          </div>
          <h3 class="project-title">${escapeHTML(project.title)}</h3>
          <p class="project-description">${escapeHTML(project.description)}</p>
          <div class="project-footer-actions">
            <button type="button" class="project-btn project-btn-primary" data-action="view">
              <i class="fa-solid ${hasLive ? "fa-arrow-up-right-from-square" : "fa-eye"}" aria-hidden="true"></i>
              <span>View Project</span>
            </button>
            <button type="button" class="project-btn project-btn-secondary" data-action="github">
              <i class="fa-brands fa-github" aria-hidden="true"></i>
              <span>GitHub</span>
            </button>
          </div>
        </div>
      `;

      card.querySelectorAll("[data-action]").forEach((btn) => {
        btn.addEventListener("click", () => {
          handleProjectAction(project, btn.dataset.action);
        });
      });

      grid.appendChild(card);
    });
  }

  /* -------------------- 7. GITHUB CONTRIBUTIONS -------------------- */
  function parseUtcDate(dateStr) {
    const [year, month, day] = String(dateStr).split("-").map(Number);
    return new Date(Date.UTC(year, (month || 1) - 1, day || 1));
  }

  function formatUtcDateKey(date) {
    const y = date.getUTCFullYear();
    const m = String(date.getUTCMonth() + 1).padStart(2, "0");
    const d = String(date.getUTCDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function addUtcDays(date, days) {
    const copy = new Date(date.getTime());
    copy.setUTCDate(copy.getUTCDate() + days);
    return copy;
  }

  function formatReadableDate(date) {
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      timeZone: "UTC",
    });
  }

  function getContributionLevel(count, maxCount) {
    if (!count || count <= 0) return 0;
    if (maxCount <= 4) return Math.min(4, count);
    return Math.min(4, Math.ceil((count / maxCount) * 4));
  }

  function renderContributionCalendar({
    endDateStr,
    countsByDate,
    levelsByDate = null,
    totalCount = null,
    publicRepos = null,
    statusLabel = "",
  }) {
    const grid = document.getElementById("contrib-grid");
    const monthsEl = document.getElementById("contrib-months");
    const totalEl = document.getElementById("contrib-total-count");
    const repoEl = document.getElementById("contrib-repo-count");
    const activeEl = document.getElementById("contrib-active-days");
    const statusEl = document.getElementById("contrib-status");

    if (!grid || !monthsEl) return;

    const endDate = parseUtcDate(endDateStr);
    const startOfLastWeek = addUtcDays(endDate, -endDate.getUTCDay());
    const startDate = addUtcDays(startOfLastWeek, -52 * 7);

    const allDays = [];
    let computedTotal = 0;
    let activeDays = 0;
    let maxCount = 0;

    for (let cursor = startDate; cursor <= endDate; cursor = addUtcDays(cursor, 1)) {
      const key = formatUtcDateKey(cursor);
      const count = Number(countsByDate[key]) || 0;
      computedTotal += count;
      if (count > 0) activeDays += 1;
      if (count > maxCount) maxCount = count;
      allDays.push({ date: cursor, key, count });
    }

    const monthNames = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];

    monthsEl.innerHTML = "";
    let lastShownMonth = -1;
    let lastLabelWeek = -3;

    for (let w = 0; w < 53; w++) {
      const weekStart = addUtcDays(startDate, w * 7);
      const monthSpan = document.createElement("span");
      monthSpan.className = "contrib-month-label";

      // Find if the 1st of a month falls in this week, or label first column
      let labelMonth = null;
      for (let d = 0; d < 7; d++) {
        const dayDate = addUtcDays(weekStart, d);
        if (dayDate > endDate) break;
        if (w === 0 && d === 0) {
          labelMonth = dayDate.getUTCMonth();
        } else if (dayDate.getUTCDate() === 1) {
          labelMonth = dayDate.getUTCMonth();
          break;
        }
      }

      if (labelMonth !== null && labelMonth !== lastShownMonth && w - lastLabelWeek >= 3) {
        monthSpan.textContent = monthNames[labelMonth];
        lastShownMonth = labelMonth;
        lastLabelWeek = w;
      }

      monthsEl.appendChild(monthSpan);
    }

    grid.innerHTML = "";
    const defaultStatus = statusLabel || "Activity for @pralay24";

    if (statusEl) {
      statusEl.textContent = defaultStatus;
    }

    allDays.forEach(({ date, key, count }) => {
      const level =
        levelsByDate && typeof levelsByDate[key] === "number"
          ? levelsByDate[key]
          : getContributionLevel(count, maxCount);

      const cell = document.createElement("span");
      cell.className = "contrib-cell";
      cell.dataset.level = String(level);
      cell.tabIndex = 0;

      const countText =
        count === 0
          ? "No contributions"
          : `${count} contribution${count === 1 ? "" : "s"}`;
      const fullLabel = `${countText} on ${formatReadableDate(date)}`;

      cell.title = fullLabel;
      cell.setAttribute("role", "gridcell");
      cell.setAttribute("aria-label", fullLabel);

      const showDetail = () => {
        if (statusEl) statusEl.textContent = fullLabel;
      };
      const resetDetail = () => {
        if (statusEl) statusEl.textContent = defaultStatus;
      };

      cell.addEventListener("mouseenter", showDetail);
      cell.addEventListener("focus", showDetail);
      cell.addEventListener("mouseleave", resetDetail);
      cell.addEventListener("blur", resetDetail);

      grid.appendChild(cell);
    });

    if (totalEl) {
      totalEl.textContent = String(totalCount !== null ? totalCount : computedTotal);
    }
    if (repoEl && publicRepos !== null) {
      repoEl.textContent = String(publicRepos);
    }
    if (activeEl) {
      activeEl.textContent = String(activeDays);
    }
  }

  async function initGitHubContributions() {
    const gh = data.github;
    if (!gh) return;

    const nameEl = document.getElementById("contrib-name");
    const handleEl = document.getElementById("contrib-handle");
    const profileLinkEl = document.getElementById("contrib-profile-link");

    const username = gh.username || "pralay24";
    const profileUrl = gh.profileUrl || `https://github.com/${username}`;

    if (nameEl && gh.displayName) nameEl.textContent = gh.displayName;
    if (handleEl) {
      handleEl.textContent = `@${username}`;
      handleEl.href = profileUrl;
    }
    if (profileLinkEl) profileLinkEl.href = profileUrl;

    const fallbackEnd =
      gh.snapshotEndDate || formatUtcDateKey(new Date());

    renderContributionCalendar({
      endDateStr: fallbackEnd,
      countsByDate: gh.fallbackContributions || {},
      totalCount: gh.fallbackStats?.totalContributions ?? null,
      publicRepos: gh.fallbackStats?.publicRepos ?? null,
      statusLabel: `GitHub activity snapshot for @${username}`,
    });

    if (typeof window.fetch !== "function") return;

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000);

    try {
      const [contribRes, userRes] = await Promise.allSettled([
        fetch(
          `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(
            username
          )}?y=last`,
          { signal: controller.signal }
        ),
        fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, {
          signal: controller.signal,
        }),
      ]);

      let liveRepos = gh.fallbackStats?.publicRepos ?? null;
      if (userRes.status === "fulfilled" && userRes.value.ok) {
        const userData = await userRes.value.json();
        if (typeof userData.public_repos === "number") {
          liveRepos = userData.public_repos;
          const repoEl = document.getElementById("contrib-repo-count");
          if (repoEl) repoEl.textContent = String(liveRepos);
        }
      }

      if (contribRes.status === "fulfilled" && contribRes.value.ok) {
        const contribData = await contribRes.value.json();
        if (Array.isArray(contribData.contributions) && contribData.contributions.length) {
          const countsByDate = {};
          const levelsByDate = {};
          let latestDate = fallbackEnd;

          contribData.contributions.forEach((entry) => {
            if (!entry?.date) return;
            countsByDate[entry.date] = Number(entry.count) || 0;
            if (typeof entry.level === "number") {
              levelsByDate[entry.date] = entry.level;
            }
            if (entry.date > latestDate) latestDate = entry.date;
          });

          const totalLastYear =
            typeof contribData.total?.lastYear === "number"
              ? contribData.total.lastYear
              : null;

          renderContributionCalendar({
            endDateStr: latestDate,
            countsByDate,
            levelsByDate,
            totalCount: totalLastYear,
            publicRepos: liveRepos,
            statusLabel: `Live GitHub activity for @${username}`,
          });
        }
      }
    } catch (_err) {
      // Keep fallback snapshot silently when offline or rate-limited
    } finally {
      clearTimeout(timeoutId);
    }
  }

  /* -------------------- 8. NAVIGATION, MOBILE MENU & SCROLL SPY -------------------- */
  function initNavigation() {
    const header = document.getElementById("site-header");
    const hamburger = document.getElementById("hamburger-btn");
    const navMenu = document.getElementById("nav-menu");
    const navLinks = document.querySelectorAll(".nav-link");
    const backToTopBtn = document.getElementById("back-to-top-btn");

    function closeMobileMenu() {
      if (!hamburger || !navMenu) return;
      navMenu.classList.remove("is-open");
      hamburger.setAttribute("aria-expanded", "false");
    }

    if (hamburger && navMenu) {
      hamburger.addEventListener("click", () => {
        const isOpen = navMenu.classList.toggle("is-open");
        hamburger.setAttribute("aria-expanded", String(isOpen));
      });

      navMenu.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", closeMobileMenu);
      });

      document.addEventListener("click", (e) => {
        if (
          navMenu.classList.contains("is-open") &&
          !navMenu.contains(e.target) &&
          !hamburger.contains(e.target)
        ) {
          closeMobileMenu();
        }
      });

      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && navMenu.classList.contains("is-open")) {
          closeMobileMenu();
          hamburger.focus();
        }
      });
    }

    // Active section scroll spy + header elevation + back-to-top visibility
    const sections = Array.from(document.querySelectorAll("main section[id]"));

    function updateOnScroll() {
      const scrollY = window.scrollY;

      if (header) {
        header.classList.toggle("scrolled", scrollY > 16);
      }

      if (backToTopBtn) {
        backToTopBtn.classList.toggle("visible", scrollY > 420);
      }

      // Determine active section by scroll position
      const offsetPosition = scrollY + Math.min(280, window.innerHeight * 0.35);
      let currentId = sections[0]?.id || "home";

      for (const section of sections) {
        if (offsetPosition >= section.offsetTop) {
          currentId = section.id;
        }
      }

      // Ensure bottom of page highlights Contact Me cleanly
      if (window.innerHeight + scrollY >= document.documentElement.scrollHeight - 24) {
        currentId = sections[sections.length - 1]?.id || currentId;
      }

      navLinks.forEach((link) => {
        link.classList.toggle("active", link.dataset.section === currentId);
      });
    }

    window.addEventListener("scroll", updateOnScroll, { passive: true });
    updateOnScroll();

    if (backToTopBtn) {
      backToTopBtn.addEventListener("click", () => {
        window.scrollTo({
          top: 0,
          behavior: prefersReducedMotion ? "auto" : "smooth",
        });
      });
    }
  }

  /* -------------------- 8. SCROLL REVEAL OBSERVER -------------------- */
  function initScrollReveal() {
    const elements = document.querySelectorAll(".reveal");
    if (!elements.length) return;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -30px 0px" }
    );

    elements.forEach((el) => revealObserver.observe(el));
  }

  /* -------------------- 9. CONTACT FORM VALIDATION -------------------- */
  function initContactForm() {
    const form = document.getElementById("contact-form");
    const statusBox = document.getElementById("form-status");
    const submitBtn = document.getElementById("contact-submit-btn");

    if (!form || !statusBox) return;

    const fields = {
      fullName: {
        el: document.getElementById("fullName"),
        err: document.getElementById("error-fullName"),
        validate(value) {
          const trimmed = value.trim();
          if (!trimmed) return "Please enter your full name.";
          if (trimmed.length < 2) return "Name should be at least 2 characters.";
          return "";
        },
      },
      email: {
        el: document.getElementById("email"),
        err: document.getElementById("error-email"),
        validate(value) {
          const trimmed = value.trim();
          if (!trimmed) return "Please enter your email address.";
          const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
          if (!emailPattern.test(trimmed)) return "Please enter a valid email address.";
          return "";
        },
      },
      subject: {
        el: document.getElementById("subject"),
        err: document.getElementById("error-subject"),
        validate(value) {
          const trimmed = value.trim();
          if (!trimmed) return "Please enter a subject.";
          if (trimmed.length < 3) return "Subject should be at least 3 characters.";
          return "";
        },
      },
      phone: {
        el: document.getElementById("phone"),
        err: document.getElementById("error-phone"),
        validate(value) {
          const trimmed = value.trim();
          if (!trimmed) return "Please enter your phone number.";
          const digitsOnly = trimmed.replace(/\D/g, "");
          if (!/^[+\d\s()-]+$/.test(trimmed) || digitsOnly.length < 7 || digitsOnly.length > 15) {
            return "Please enter a valid phone number (7–15 digits).";
          }
          return "";
        },
      },
      message: {
        el: document.getElementById("message"),
        err: document.getElementById("error-message"),
        validate(value) {
          const trimmed = value.trim();
          if (!trimmed) return "Please write your message.";
          if (trimmed.length < 10) return "Message should be at least 10 characters.";
          return "";
        },
      },
    };

    function validateField(key) {
      const field = fields[key];
      const errorMsg = field.validate(field.el.value);
      field.err.textContent = errorMsg;
      field.el.classList.toggle("is-invalid", Boolean(errorMsg));
      field.el.setAttribute("aria-invalid", String(Boolean(errorMsg)));
      return !errorMsg;
    }

    Object.keys(fields).forEach((key) => {
      fields[key].el.addEventListener("input", () => {
        if (fields[key].el.classList.contains("is-invalid")) {
          validateField(key);
        }
      });
      fields[key].el.addEventListener("blur", () => {
        if (fields[key].el.value.trim()) {
          validateField(key);
        }
      });
    });

    function showStatusBanner(type, htmlContent) {
      statusBox.innerHTML = `<div class="status-banner status-${type}">${htmlContent}</div>`;
    }

    form.addEventListener("submit", async (e) => {
      e.preventDefault();

      const results = Object.keys(fields).map((key) => validateField(key));
      const allValid = results.every(Boolean);

      if (!allValid) {
        const firstInvalid = Object.values(fields).find((f) => f.el.classList.contains("is-invalid"));
        firstInvalid?.el.focus();
        showStatusBanner(
          "error",
          "<span>Please check the highlighted fields above and try again.</span>"
        );
        return;
      }

      const payload = {
        name: fields.fullName.el.value.trim(),
        email: fields.email.el.value.trim(),
        subject: fields.subject.el.value.trim(),
        phone: fields.phone.el.value.trim(),
        message: fields.message.el.value.trim(),
      };

      const endpoint = data.contact?.formEndpoint?.trim();

      if (endpoint) {
        submitBtn.disabled = true;
        submitBtn.querySelector("span").textContent = "Sending...";
        try {
          const response = await fetch(endpoint, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
            },
            body: JSON.stringify(payload),
          });
          if (!response.ok) throw new Error("Request failed");
          showStatusBanner(
            "success",
            "<span>Thank you! Your message has been sent successfully.</span>"
          );
          form.reset();
        } catch (err) {
          showStatusBanner(
            "error",
            "<span>Could not submit to the configured email endpoint. Please verify your formEndpoint setting in js/data.js.</span>"
          );
        } finally {
          submitBtn.disabled = false;
          submitBtn.querySelector("span").textContent = "Send Message";
        }
        return;
      }

      // Honest static demo validation response when no backend is configured
      const recipientEmail = data.personal?.contactEmail || "pralay.halder@example.com";
      const mailtoBody = `Name: ${payload.name}\nEmail: ${payload.email}\nPhone: ${payload.phone}\n\n${payload.message}`;
      const mailtoHref = `mailto:${encodeURIComponent(recipientEmail)}?subject=${encodeURIComponent(
        payload.subject
      )}&body=${encodeURIComponent(mailtoBody)}`;

      showStatusBanner(
        "info",
        `<span><strong>Form validated!</strong> Because this is a static site with no email backend connected yet, this message was not transmitted automatically. Connect Formspree/Web3Forms in <code>js/data.js</code> or open your mail app below.</span>
         <a href="${mailtoHref}" class="status-mailto-link">
           <i class="fa-solid fa-envelope" aria-hidden="true"></i>
           <span>Open in Email App</span>
         </a>`
      );
    });
  }

  /* -------------------- INITIALIZE PORTFOLIO -------------------- */
  document.addEventListener("DOMContentLoaded", () => {
    populatePersonalInfo();
    renderSocialLinks("hero-socials");
    renderSocialLinks("footer-socials");
    renderStats();
    renderServices();
    renderSkills();
    renderFilters();
    renderProjects("All");
    initGitHubContributions();

    initModalEvents();
    initNavigation();
    initScrollReveal();
    initSkillObserver();
    initContactForm();
  });
})();
