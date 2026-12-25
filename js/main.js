/**
 * ============================================================================
 * HUU KHANG PORTFOLIO 2026 - INTERACTIVE ENGINE
 * ============================================================================
 */

(function () {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  const state = {
    activeCategory: "all",
    expandedCategories: new Set(),
    lightboxProject: null,
    lightboxSlideIndex: 0,
    showingNdaMoreSlide: false,
    nsfwAccepted: false,
    pendingNsfwProjectId: null,
    nsfwReturnProjectId: null
  };

  /* --------------------------------------------------------------------------
     HTML ESCAPE & ASSET BINDING HELPERS
     -------------------------------------------------------------------------- */
  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function bindAssetImages(root = document) {
    const imgs = root.querySelectorAll("img[data-asset-img]");
    imgs.forEach((img) => {
      const markLoaded = () => {
        if (img.naturalWidth > 0) {
          img.classList.add("is-loaded");
          img.classList.remove("is-missing");
        }
      };
      const markMissing = () => {
        img.classList.remove("is-loaded");
        img.classList.add("is-missing");
      };

      img.addEventListener("load", markLoaded);
      img.addEventListener("error", markMissing);

      if (img.complete) {
        if (img.naturalWidth > 0) {
          markLoaded();
        } else {
          markMissing();
        }
      }
    });
  }

  function bindAssetVideos(root = document) {
    const videos = root.querySelectorAll("video[data-asset-video]");
    videos.forEach((video) => {
      const markReady = () => {
        video.classList.add("is-ready");
        video.classList.remove("is-missing");
      };
      const markLoaded = () => {
        if (video.videoWidth > 0 || video.readyState >= 2) {
          video.classList.add("is-loaded", "is-ready");
          video.classList.remove("is-missing");
        }
      };
      const markMissing = () => {
        video.classList.remove("is-loaded", "is-ready");
        video.classList.add("is-missing");
      };

      video.addEventListener("loadedmetadata", () => {
        markReady();
        markLoaded();
      });
      video.addEventListener("loadeddata", markLoaded);
      video.addEventListener("canplay", markLoaded);
      video.addEventListener("error", markMissing);

      if (video.readyState >= 1) {
        markReady();
        markLoaded();
      }
    });
  }

  /* --------------------------------------------------------------------------
     TOAST & CLIPBOARD
     -------------------------------------------------------------------------- */
  let toastTimer = null;
  function showToast(message) {
    const toastEl = document.getElementById("toast");
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("is-visible");
    }, 2400);
  }

  function copyEmail(email) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(email).then(
        () => showToast(`Copied: ${email}`),
        () => fallbackCopy(email)
      );
    } else {
      fallbackCopy(email);
    }
  }

  function fallbackCopy(text) {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand("copy");
      showToast(`Copied: ${text}`);
    } catch {
      window.location.href = `mailto:${text}`;
    }
    document.body.removeChild(textarea);
  }

  /* --------------------------------------------------------------------------
     SOFTWARE GRID (Official logos loaded from assets/icons/)
     -------------------------------------------------------------------------- */
  function renderSoftwareGrid() {
    const grid = document.getElementById("softwareGrid");
    if (!grid) return;

    grid.innerHTML = DATA.software
      .map((item) => {
        const rowBreakClass = item.rowBreak ? "software-badge--row-break" : "";
        if (item.placeholder) {
          return `
            <div class="software-badge software-badge--empty ${rowBreakClass}" tabindex="0" aria-label="${escapeHtml(item.name)}">
              <span class="software-badge__more-text">and<br />more</span>
              <span class="software-badge__tooltip">
                <strong>${escapeHtml(item.name)}</strong>
                <span>${escapeHtml(item.role)}</span>
              </span>
            </div>
          `;
        }

        return `
          <div class="software-badge ${rowBreakClass}" tabindex="0" aria-label="${escapeHtml(item.name)} - ${escapeHtml(item.role)}">
            <img
              src="${escapeHtml(item.icon)}"
              alt="${escapeHtml(item.name)}"
              class="software-badge__img"
              data-asset-img
            />
            <span class="software-badge__fallback" aria-hidden="true">${escapeHtml(item.name)}</span>
            <span class="software-badge__tooltip">
              <strong>${escapeHtml(item.name)}</strong>
              <span>${escapeHtml(item.role)}</span>
            </span>
          </div>
        `;
      })
      .join("");

    bindAssetImages(grid);
  }

  /* --------------------------------------------------------------------------
     BENTO CATEGORY GRID (RIGHT COLUMN OF ARTBOARD 1)
     -------------------------------------------------------------------------- */
  function getCategoryCount(categoryId) {
    if (categoryId === "all") return DATA.projects.length;
    return DATA.projects.filter((p) => p.categories.includes(categoryId)).length;
  }

  function getBentoPlaceholderSvg(styleName) {
    if (styleName === "3d-creature") {
      return `
        <svg class="bento-card__art-svg" viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <path d="M0 320 Q180 280 390 315 T800 295 L800 450 L0 450 Z" fill="rgba(42,30,27,0.75)"/>
          <path d="M415 280 C435 230 485 205 535 225 C565 237 585 275 595 315 L390 320 Z" fill="rgba(48,26,34,0.85)"/>
          <circle cx="545" cy="140" r="34" fill="rgba(35,24,25,0.65)"/>
          <path d="M532 110 L526 78 M552 108 L562 76" stroke="rgba(35,24,25,0.65)" stroke-width="8" stroke-linecap="round"/>
        </svg>`;
    }
    if (styleName === "illustration-valley") {
      return `
        <svg class="bento-card__art-svg" viewBox="0 0 420 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <path d="M0 160 L145 190 L130 420 L0 420 Z" fill="rgba(62,48,46,0.78)"/>
          <path d="M250 185 L420 140 L420 420 L210 420 Z" fill="rgba(50,62,68,0.75)"/>
          <path d="M120 82 L420 156" stroke="rgba(255,228,196,0.6)" stroke-width="6"/>
          <circle cx="110" cy="152" r="14" fill="rgba(42,26,28,0.85)"/>
        </svg>`;
    }
    return `
      <svg class="bento-card__art-svg" viewBox="0 0 420 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <circle cx="330" cy="95" r="95" fill="rgba(127,162,255,0.08)"/>
        <rect x="28" y="28" width="120" height="2" fill="rgba(255,255,255,0.08)"/>
      </svg>`;
  }

  function renderBentoGrid() {
    const grid = document.getElementById("bentoGrid");
    if (!grid) return;

    grid.innerHTML = DATA.categories
      .map((cat) => {
        const count = getCategoryCount(cat.id);
        const wideClass = cat.wide ? "bento-card--wide" : "";
        const alignClass = cat.align === "center" ? "bento-card--center-label" : "";
        const videoMarkup = cat.previewVideo
          ? `<video class="bento-card__video" src="${escapeHtml(cat.previewVideo)}" muted loop playsinline preload="metadata" data-asset-video></video>`
          : "";

        return `
          <button
            type="button"
            class="bento-card ${wideClass} ${alignClass}"
            data-filter-jump="${escapeHtml(cat.id)}"
            aria-label="Explore ${escapeHtml(cat.title)} (${count} items)"
          >
            <div class="bento-card__placeholder bento-card__placeholder--${escapeHtml(cat.placeholderStyle)}">
              ${getBentoPlaceholderSvg(cat.placeholderStyle)}
            </div>
            <img
              src="${escapeHtml(cat.cover)}"
              alt="${escapeHtml(cat.title)} preview"
              class="bento-card__img"
              data-asset-img
            />
            ${videoMarkup}
            <div class="bento-card__scrim" aria-hidden="true"></div>

            <div class="bento-card__top">
              <span class="bento-card__count">${count} ${count === 1 ? "Work" : "Works"}</span>
            </div>

            <div class="bento-card__bottom">
              <div>
                <h3 class="bento-card__title">${escapeHtml(cat.title)}</h3>
                <p class="bento-card__subtitle">${escapeHtml(cat.subtitle)}</p>
              </div>
            </div>
          </button>
        `;
      })
      .join("");

    bindAssetImages(grid);
    bindAssetVideos(grid);

    // Play silent hover video if provided
    grid.querySelectorAll(".bento-card").forEach((card) => {
      const vid = card.querySelector("video.bento-card__video");
      if (!vid) return;
      card.addEventListener("mouseenter", () => {
        if (vid.classList.contains("is-ready")) {
          vid.play().catch(() => {});
        }
      });
      card.addEventListener("mouseleave", () => {
        vid.pause();
        vid.currentTime = 0;
      });
    });
  }

  /* --------------------------------------------------------------------------
     SHOWCASE FILTER TABS & PROJECTS GRID
     -------------------------------------------------------------------------- */
  const CATEGORY_META = {
    all: {
      heading: "All Works",
      subtitle: "All 3D Art, 2D Illustration & Video works."
    },
    "3d": {
      heading: "3D Art",
      subtitle: "Characters, creatures, stylized scenes, and sculpt studies."
    },
    illustration: {
      heading: "2D Illustration",
      subtitle: "Digital paintings, storytelling pieces, and studies."
    },
    video: {
      heading: "Video",
      subtitle: "3D short animations, e-commerce ads, and other commercial works."
    }
  };

  function getFilteredProjects() {
    return state.activeCategory === "all"
      ? DATA.projects
      : DATA.projects.filter((p) => p.categories.includes(state.activeCategory));
  }

  function getAdjacentProjects(projectId) {
    const list = getFilteredProjects();
    if (list.length <= 1) return { prev: null, next: null };
    const idx = list.findIndex((p) => p.id === projectId);
    if (idx === -1) return { prev: null, next: null };
    return {
      prev: list[(idx - 1 + list.length) % list.length],
      next: list[(idx + 1) % list.length]
    };
  }

  function getCategoryLabel(catId) {
    const found = DATA.categories.find((c) => c.id === catId);
    return found ? found.title : catId;
  }

  function renderToolIconBadge(tool, badgeClass, includeAlt = false) {
    const meta = DATA.toolIcons && DATA.toolIcons[tool];
    if (!meta) return "";
    const darkClass = meta.theme === "dark" ? `${badgeClass}--dark` : "";
    const altAttr = includeAlt ? escapeHtml(tool) : "";
    return `<span class="${badgeClass} ${darkClass}" title="${escapeHtml(tool)}"><img src="${escapeHtml(meta.icon)}" alt="${altAttr}" loading="lazy" /></span>`;
  }

  function renderFilterTabs() {
    const container = document.getElementById("filterTabs");
    if (!container) return;

    const tabs = [{ id: "all", title: "All" }, ...DATA.categories];
    container.innerHTML = tabs
      .map((tab) => {
        const count = getCategoryCount(tab.id);
        const active = state.activeCategory === tab.id ? "is-active" : "";
        return `
          <button
            type="button"
            role="tab"
            aria-selected="${state.activeCategory === tab.id}"
            class="filter-tab ${active}"
            data-filter-select="${escapeHtml(tab.id)}"
          >
            <span>${escapeHtml(tab.title)}</span>
            <span class="filter-tab__count">${count}</span>
          </button>
        `;
      })
      .join("");
  }

  function getPlaceholderGlyph(primaryCategory, hasVideo) {
    if (hasVideo || primaryCategory === "video") {
      return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="9"/><polygon points="10,8 16,12 10,16" fill="currentColor" stroke="none"/></svg>`;
    }
    if (primaryCategory === "3d") {
      return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3 4 7.5v9L12 21l8-4.5v-9L12 3Z"/><path d="M4 7.5 12 12l8-4.5M12 12v9"/></svg>`;
    }
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="m21 15-4.5-4.5L7 20"/></svg>`;
  }

  function renderProjectsGrid() {
    const grid = document.getElementById("projectsGrid");
    const headingEl = document.getElementById("showcaseHeading");
    const subtitleEl = document.getElementById("showcaseSubtitle");
    const loadMoreWrap = document.getElementById("loadMoreWrap");
    const loadMoreBtn = document.getElementById("loadMoreBtn");
    if (!grid) return;

    const meta = CATEGORY_META[state.activeCategory] || CATEGORY_META.all;
    if (headingEl) headingEl.textContent = meta.heading;
    if (subtitleEl) subtitleEl.textContent = meta.subtitle;

    const filtered = getFilteredProjects();

    const limit = state.activeCategory === "all" ? 12 : state.activeCategory === "illustration" ? 12 : filtered.length;
    const isExpanded = state.expandedCategories.has(state.activeCategory);
    const visibleProjects = isExpanded ? filtered : filtered.slice(0, limit);

    grid.innerHTML = visibleProjects
      .map((project) => {
        const primaryCat =
          state.activeCategory !== "all" && project.categories.includes(state.activeCategory)
            ? state.activeCategory
            : project.categories[0];

        const hasVideo = project.slides.some((s) => s.type === "video");
        const slideCount = project.slides.length;
        const badgeText = project.isNda ? "NDA" : project.isNsfw ? "Mature Content" : project.isTemplatePlaceholder ? "Coming Soon" : "Preview";
        const badgeClass = project.isTemplatePlaceholder ? "project-card__badge--template" : "";
        const mediaTag = project.isNda
          ? "NDA Protected"
          : project.isNsfw
            ? "Anatomy & Textures"
            : hasVideo
              ? "Video + Breakdown"
              : `${slideCount} ${slideCount === 1 ? "Image" : "Slides"}`;

        const ndaOverlay = project.isNda
          ? `
              <div class="nda-overlay">
                <span class="nda-overlay__lock" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                    <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                  </svg>
                </span>
                <span class="nda-overlay__badge">NDA</span>
                <p class="nda-overlay__text">Currently unavailable to show due to NDA</p>
              </div>
            `
          : "";

        const nsfwOverlay = project.isNsfw
          ? `
              <div class="nsfw-overlay">
                <span class="nsfw-overlay__icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/>
                    <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/>
                    <line x1="1" y1="1" x2="23" y2="23"/>
                  </svg>
                </span>
                <span class="nsfw-overlay__badge">Mature Content</span>
                <p class="nsfw-overlay__text">Human anatomy &amp; textures - click to inspect</p>
              </div>
            `
          : "";

        const cardStateClass = project.isNda ? "project-card--nda" : project.isNsfw ? "project-card--nsfw" : "";
        const catTags = project.categories.map((c) => `<span class="project-card__cat-tag">${escapeHtml(getCategoryLabel(c))}</span>`);
        if (project.isNsfw) {
          catTags.push('<span class="project-card__cat-tag project-card__cat-tag--nsfw">Mature Content</span>');
        }

        return `
          <article class="project-card ${cardStateClass}">
            <button type="button" class="project-card__media" data-open-project="${escapeHtml(project.id)}" aria-label="Open ${escapeHtml(project.title)}">
              <div class="project-card__placeholder project-card__placeholder--${escapeHtml(primaryCat)}">
                <div class="project-card__placeholder-top">
                  <span class="project-card__badge ${badgeClass}">${badgeText}</span>
                  <span class="project-card__media-type">${escapeHtml(mediaTag)}</span>
                </div>
                <div class="project-card__placeholder-center">
                  ${getPlaceholderGlyph(primaryCat, hasVideo)}
                  <span class="project-card__slot-path">${escapeHtml(project.title)}</span>
                </div>
                <span></span>
              </div>

              <img
                src="${escapeHtml(project.cover)}"
                alt="${escapeHtml(project.title)}"
                class="project-card__img"
                loading="lazy"
                data-asset-img
              />

              ${project.year ? `<span class="project-card__year">${escapeHtml(project.year)}</span>` : ""}
              ${ndaOverlay}
              ${nsfwOverlay}
              ${project.isNda || project.isNsfw ? "" : '<span class="project-card__hover-cta">Inspect ↗</span>'}
            </button>

            <div class="project-card__body">
              <div class="project-card__cats">
                ${catTags.join('<span class="project-card__cat-tag">•</span>')}
              </div>

              <h3 class="project-card__title">
                <button type="button" data-open-project="${escapeHtml(project.id)}">${escapeHtml(project.title)}</button>
              </h3>

              <p class="project-card__desc">${escapeHtml(project.description)}</p>

              <div class="project-card__footer">
                <div class="project-card__tools" aria-label="Software used">
                  ${project.tools
                    .map(
                      (tool) =>
                        renderToolIconBadge(tool, "project-card__tool-icon", true) ||
                        `<span class="project-card__tool-fallback">${escapeHtml(tool)}</span>`
                    )
                    .join("")}
                </div>
                <span class="project-card__slides-count">${slideCount} ${slideCount === 1 ? "slide" : "slides"}</span>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    bindAssetImages(grid);

    // Handle "Show all" toggle for large tabs (All & 2D Illustration)
    if (loadMoreWrap && loadMoreBtn) {
      if (!isExpanded && filtered.length > limit) {
        loadMoreWrap.hidden = false;
        loadMoreBtn.textContent = `Show all ${filtered.length} ${meta.heading} items (${filtered.length - limit} more)`;
      } else {
        loadMoreWrap.hidden = true;
      }
    }

    syncActiveNavPills();
  }

  function syncActiveNavPills() {
    document.querySelectorAll("[data-filter-jump], [data-filter-select]").forEach((btn) => {
      const target = btn.getAttribute("data-filter-jump") || btn.getAttribute("data-filter-select");
      if (btn.classList.contains("nav-pill") || btn.classList.contains("filter-tab")) {
        btn.classList.toggle("is-active", target === state.activeCategory);
        if (btn.classList.contains("filter-tab")) {
          btn.setAttribute("aria-selected", String(target === state.activeCategory));
        }
      }
    });
  }

  function setCategory(categoryId, shouldScroll = false) {
    state.activeCategory = categoryId;
    renderFilterTabs();
    renderProjectsGrid();

    if (shouldScroll) {
      const showcase = document.getElementById("showcase");
      if (showcase) {
        const navOffset = 68;
        const top = showcase.getBoundingClientRect().top + window.scrollY - navOffset;
        window.scrollTo({ top, behavior: "smooth" });
      }
    }
  }

  /* --------------------------------------------------------------------------
     NSFW WARNING GATE & LIGHTBOX MODAL
     -------------------------------------------------------------------------- */
  function openNsfwGate(projectId) {
    const modal = document.getElementById("nsfwModal");
    if (!modal) return;
    state.pendingNsfwProjectId = projectId;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    const declineBtn = document.getElementById("nsfwDeclineBtn");
    if (declineBtn) declineBtn.focus();
  }

  function closeNsfwGate() {
    const modal = document.getElementById("nsfwModal");
    if (!modal || modal.hidden) return;
    const returnId = state.nsfwReturnProjectId;
    modal.hidden = true;
    document.body.style.overflow = "";
    state.pendingNsfwProjectId = null;
    state.nsfwReturnProjectId = null;
    if (returnId) {
      openLightbox(returnId);
    }
  }

  function acceptNsfwGate() {
    const pendingId = state.pendingNsfwProjectId;
    state.nsfwAccepted = true;
    state.nsfwReturnProjectId = null;
    closeNsfwGate();
    if (pendingId) {
      openLightbox(pendingId);
    }
  }

  function openLightbox(projectId) {
    const project = DATA.projects.find((p) => p.id === projectId);
    if (!project) return;

    if (project.isNsfw && !state.nsfwAccepted) {
      const returnId = state.lightboxProject ? state.lightboxProject.id : null;
      if (returnId) {
        closeLightbox();
      }
      state.nsfwReturnProjectId = returnId;
      openNsfwGate(projectId);
      return;
    }

    state.lightboxProject = project;
    state.lightboxSlideIndex = 0;
    state.showingNdaMoreSlide = false;

    const lightbox = document.getElementById("lightbox");
    if (!lightbox) return;

    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    renderLightboxContent();
  }

  function navigateProject(delta) {
    if (!state.lightboxProject) return;
    const { prev, next } = getAdjacentProjects(state.lightboxProject.id);
    const target = delta < 0 ? prev : next;
    if (target) {
      openLightbox(target.id);
    }
  }

  function closeLightbox() {
    const lightbox = document.getElementById("lightbox");
    if (!lightbox || lightbox.hidden) return;

    // Stop any playing video cleanly
    const activeVideo = lightbox.querySelector("video");
    if (activeVideo) {
      activeVideo.pause();
      activeVideo.removeAttribute("src");
      activeVideo.load();
    }

    lightbox.hidden = true;
    document.body.style.overflow = "";
    state.lightboxProject = null;
    state.showingNdaMoreSlide = false;
  }

  function changeSlide(delta) {
    if (!state.lightboxProject) return;
    const total = state.lightboxProject.slides.length;
    if (total <= 1) return;
    state.showingNdaMoreSlide = false;
    state.lightboxSlideIndex = (state.lightboxSlideIndex + delta + total) % total;
    renderLightboxSlide();
  }

  function renderLightboxContent() {
    const project = state.lightboxProject;
    if (!project) return;

    const badgesEl = document.getElementById("lightboxBadges");
    const titleEl = document.getElementById("lightboxTitle");
    const descEl = document.getElementById("lightboxDesc");
    const toolsEl = document.getElementById("lightboxTools");
    const artstationBtn = document.getElementById("lightboxArtstationBtn");

    if (badgesEl) {
      const badgeItems = project.categories.map((c) => `<span class="lightbox__badge">${escapeHtml(getCategoryLabel(c))}</span>`);
      if (project.year) {
        badgeItems.push(`<span class="lightbox__badge lightbox__badge--year">${escapeHtml(project.year)}</span>`);
      }
      if (project.isNsfw) {
        badgeItems.push('<span class="lightbox__badge lightbox__badge--nsfw">Mature Content</span>');
      }
      badgesEl.innerHTML = badgeItems.join("");
    }
    if (titleEl) titleEl.textContent = project.title;
    if (descEl) descEl.textContent = project.description;

    if (toolsEl) {
      toolsEl.innerHTML = project.tools
        .map((tool) => `<span class="tool-pill">${renderToolIconBadge(tool, "tool-pill__icon", false)}<span>${escapeHtml(tool)}</span></span>`)
        .join("");
    }

    if (artstationBtn) {
      if (project.artstationUrl) {
        artstationBtn.href = project.artstationUrl;
        artstationBtn.style.display = "inline-flex";
      } else {
        artstationBtn.style.display = "none";
      }
    }

    const navWrap = document.getElementById("lightboxProjectNav");
    const prevProjBtn = document.getElementById("projPrevBtn");
    const nextProjBtn = document.getElementById("projNextBtn");
    const prevProjName = document.getElementById("projPrevName");
    const nextProjName = document.getElementById("projNextName");
    const { prev, next } = getAdjacentProjects(project.id);
    if (navWrap) {
      const hasAdjacent = Boolean(prev && next);
      navWrap.hidden = !hasAdjacent;
      if (hasAdjacent) {
        if (prevProjBtn) prevProjBtn.setAttribute("aria-label", `Previous project: ${prev.title}`);
        if (nextProjBtn) nextProjBtn.setAttribute("aria-label", `Next project: ${next.title}`);
        if (prevProjName) prevProjName.textContent = prev.title;
        if (nextProjName) nextProjName.textContent = next.title;
      }
    }

    renderLightboxSlide();
  }

  function renderLightboxSlide() {
    const project = state.lightboxProject;
    if (!project) return;

    const slides = project.slides || [];
    const slide = slides[state.lightboxSlideIndex] || slides[0];
    if (!slide) return;

    const mediaBox = document.getElementById("lightboxMediaBox");
    const counterEl = document.getElementById("lightboxCounter");
    const thumbsEl = document.getElementById("lightboxThumbs");
    const captionWrapEl = document.getElementById("lightboxCaptionWrap");
    const captionEl = document.getElementById("lightboxSlideCaption");
    const prevBtn = document.getElementById("slidePrev");
    const nextBtn = document.getElementById("slideNext");

    const isMoreSummary = Boolean(state.showingNdaMoreSlide && project.moreButtonLabel);

    if (counterEl) {
      counterEl.textContent = isMoreSummary ? `${slides.length}+` : `${state.lightboxSlideIndex + 1} / ${slides.length}`;
    }
    if (captionWrapEl && captionEl) {
      const activeCaption = isMoreSummary
        ? "Many additional commercial videos and Amazon product visuals (2024–2026) exist in this archive, but cannot be displayed publicly due to client NDAs."
        : slide.caption;
      const hasDistinctCaption = Boolean(activeCaption && activeCaption.trim() && activeCaption.trim() !== project.description.trim());
      captionWrapEl.hidden = !hasDistinctCaption;
      captionEl.textContent = hasDistinctCaption ? activeCaption : "";
    }

    const showNav = slides.length > 1;
    if (prevBtn) prevBtn.hidden = !showNav;
    if (nextBtn) nextBtn.hidden = !showNav;

    if (mediaBox) {
      const prevVideo = mediaBox.querySelector("video");
      if (prevVideo) {
        prevVideo.pause();
        prevVideo.removeAttribute("src");
        prevVideo.load();
      }

      if (isMoreSummary) {
        mediaBox.innerHTML = `
          <div class="lightbox__nda-stage">
            <img
              class="lightbox__nda-bg"
              src="${escapeHtml(project.cover)}"
              alt=""
            />
            <div class="lightbox__nda-card">
              <span class="nda-overlay__lock" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                </svg>
              </span>
              <span class="nda-overlay__badge">2024–2026 • Archive</span>
              <h4>&hellip; and many more works</h4>
              <p>Additional commercial e-commerce videos and Amazon listing projects are still archived privately and cannot be displayed publicly here due to client NDAs.</p>
            </div>
          </div>
        `;
      } else if (project.isNda) {
        mediaBox.innerHTML = `
          <div class="lightbox__nda-stage">
            <img
              class="lightbox__nda-bg"
              src="${escapeHtml(slide.src)}"
              alt=""
            />
            <div class="lightbox__nda-card">
              <span class="nda-overlay__lock" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                </svg>
              </span>
              <span class="nda-overlay__badge">Protected by NDA</span>
              <h4>Currently unavailable to showcase</h4>
              <p>${escapeHtml(slide.caption || "This commercial project is protected by a client NDA and cannot be displayed unblurred.")}</p>
            </div>
          </div>
        `;
      } else {
        const posterBg =
          slide.type === "video" && slide.poster
            ? `<img class="lightbox__placeholder-poster" src="${escapeHtml(slide.poster)}" alt="" data-asset-img />`
            : "";

        const mediaTag =
          slide.type === "video"
            ? `<video
                 class="lightbox__media-video"
                 src="${escapeHtml(slide.src)}"
                 ${slide.poster ? `poster="${escapeHtml(slide.poster)}"` : ""}
                 controls
                 autoplay
                 loop
                 playsinline
                 preload="auto"
                 data-asset-video
               ></video>`
            : `<img
                 class="lightbox__media-img"
                 src="${escapeHtml(slide.src)}"
                 alt="${escapeHtml(project.title)} - ${escapeHtml(slide.label)}"
                 data-asset-img
               />`;

        mediaBox.innerHTML = `
          <div class="lightbox__placeholder">
            ${posterBg}
            <span class="project-card__badge">${slide.type === "video" ? "Video Preview" : "Preview"}</span>
            <div class="lightbox__placeholder-title">${escapeHtml(slide.label)}</div>
            <p class="lightbox__placeholder-sub">
              ${escapeHtml(slide.caption || "Preview unavailable locally - view full project on ArtStation.")}
            </p>
          </div>
          ${mediaTag}
        `;

        bindAssetImages(mediaBox);
        bindAssetVideos(mediaBox);

        const activeVideo = mediaBox.querySelector("video");
        if (activeVideo) {
          const playAttempt = activeVideo.play();
          if (playAttempt && typeof playAttempt.catch === "function") {
            playAttempt.catch(() => {
              activeVideo.muted = true;
              activeVideo.play().catch(() => {});
            });
          }
        }
      }
    }

    if (thumbsEl) {
      const isMoreActive = Boolean(state.showingNdaMoreSlide && project.moreButtonLabel);
      const slideButtonsHtml = slides
        .map(
          (s, idx) => `
          <button
            type="button"
            class="lightbox__thumb-btn ${!isMoreActive && idx === state.lightboxSlideIndex ? "is-active" : ""}"
            data-slide-index="${idx}"
          >
            ${s.type === "video" ? "▶ " : ""}${escapeHtml(s.label)}
          </button>`
        )
        .join("");
      const moreBtnHtml = project.moreButtonLabel
        ? `<button type="button" class="lightbox__thumb-btn lightbox__thumb-btn--more ${isMoreActive ? "is-active" : ""}" id="lightboxMoreNdaBtn" title="More works unavailable to showcase due to client NDAs">${escapeHtml(project.moreButtonLabel)}</button>`
        : "";
      thumbsEl.innerHTML = slideButtonsHtml + moreBtnHtml;
    }
  }

  /* --------------------------------------------------------------------------
     STICKY NAV OBSERVER & GLOBAL EVENTS
     -------------------------------------------------------------------------- */
  function setupStickyNav() {
    const hero = document.querySelector(".hero");
    const stickyNav = document.getElementById("stickyNav");
    if (!hero || !stickyNav || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          stickyNav.classList.toggle("is-visible", !entry.isIntersecting);
        });
      },
      { threshold: 0.15 }
    );
    observer.observe(hero);
  }

  function setupEvents() {
    document.addEventListener("click", (e) => {
      const jumpBtn = e.target.closest("[data-filter-jump]");
      if (jumpBtn) {
        setCategory(jumpBtn.getAttribute("data-filter-jump"), true);
        return;
      }

      const selectBtn = e.target.closest("[data-filter-select]");
      if (selectBtn) {
        setCategory(selectBtn.getAttribute("data-filter-select"), false);
        return;
      }

      const openBtn = e.target.closest("[data-open-project]");
      if (openBtn) {
        openLightbox(openBtn.getAttribute("data-open-project"));
        return;
      }

      const slideBtn = e.target.closest("[data-slide-index]");
      if (slideBtn) {
        state.showingNdaMoreSlide = false;
        state.lightboxSlideIndex = Number(slideBtn.getAttribute("data-slide-index"));
        renderLightboxSlide();
        return;
      }

      if (e.target.closest("#lightboxMoreNdaBtn")) {
        state.showingNdaMoreSlide = true;
        renderLightboxSlide();
        return;
      }

      if (e.target.closest("#projPrevBtn")) {
        navigateProject(-1);
        return;
      }

      if (e.target.closest("#projNextBtn")) {
        navigateProject(1);
        return;
      }

      if (e.target.closest("[data-lightbox-close]")) {
        closeLightbox();
        return;
      }

      if (e.target.closest("[data-nsfw-close]")) {
        closeNsfwGate();
        return;
      }

      if (e.target.closest("#nsfwAcceptBtn")) {
        acceptNsfwGate();
        return;
      }

      const copyBtn = e.target.closest("[data-copy-email]");
      if (copyBtn) {
        copyEmail(copyBtn.getAttribute("data-copy-email"));
      }
    });

    const prevBtn = document.getElementById("slidePrev");
    const nextBtn = document.getElementById("slideNext");
    if (prevBtn) prevBtn.addEventListener("click", () => changeSlide(-1));
    if (nextBtn) nextBtn.addEventListener("click", () => changeSlide(1));

    const loadMoreBtn = document.getElementById("loadMoreBtn");
    if (loadMoreBtn) {
      loadMoreBtn.addEventListener("click", () => {
        state.expandedCategories.add(state.activeCategory);
        renderProjectsGrid();
      });
    }

    document.addEventListener("keydown", (e) => {
      const nsfwModal = document.getElementById("nsfwModal");
      if (nsfwModal && !nsfwModal.hidden) {
        if (e.key === "Escape") closeNsfwGate();
        return;
      }

      const lightbox = document.getElementById("lightbox");
      if (!lightbox || lightbox.hidden) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") changeSlide(-1);
      if (e.key === "ArrowRight") changeSlide(1);
    });
  }

  /* --------------------------------------------------------------------------
     INIT
     -------------------------------------------------------------------------- */
  function init() {
    bindAssetImages(document);
    renderSoftwareGrid();
    renderBentoGrid();
    renderFilterTabs();
    renderProjectsGrid();
    setupStickyNav();
    setupEvents();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
