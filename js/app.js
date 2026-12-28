(function () {
  const SECTIONS = [
    { id: "games", label: "Games", eyebrow: "Now playing", groupGames: true },
    { id: "movies", label: "Movies", eyebrow: "Now showing", groupByWatchedYear: true },
    { id: "anime", label: "Anime", eyebrow: "Now airing", groupByWatchedYear: true },
    { id: "series", label: "Series", eyebrow: "Now streaming", groupByWatchedYear: true },
  ];
  const GAME_GROUPS = [
    { id: "games-library", key: "library", label: "Library" },
    { id: "games-completed", key: "completed", label: "Completed" },
    { id: "games-pending", key: "pending", label: "Pending to Play" },
  ];
  const WATCHLIST_LABEL = "Unscheduled / Watchlist";

  const data = window.MEDIA_DATA || {};
  const grid = document.getElementById("mediaGrid");
  const sectionTitle = document.getElementById("sectionTitle");
  const sectionEyebrow = document.getElementById("sectionEyebrow");
  const sectionMeta = document.getElementById("sectionMeta");
  const mobileSection = document.getElementById("mobileSection");
  const sampleBanner = document.getElementById("sampleBanner");
  const sidebar = document.getElementById("sidebar");
  const menuToggle = document.getElementById("menuToggle");
  const drawerClose = document.getElementById("drawerClose");
  const backdrop = document.getElementById("sidebarBackdrop");
  const navItems = Array.from(document.querySelectorAll(".nav-item"));
  const yearNavHosts = Array.from(document.querySelectorAll("[data-years]"));
  let activeSectionId = "games";
  let activeYearKey = null;
  let yearScrollLock = false;
  let lockedYearKey = null;
  let expandedSectionId = null;

  function itemsFor(sectionId) {
    return Array.isArray(data[sectionId]) ? data[sectionId] : [];
  }

  function hashHue(text) {
    let hash = 0;
    for (let i = 0; i < text.length; i += 1) {
      hash = (hash * 31 + text.charCodeAt(i)) >>> 0;
    }
    return hash % 360;
  }

  function initialsFor(title) {
    const parts = title.split(/\s+/).filter(Boolean);
    if (!parts.length) return "?";
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }

  function statusClass(status) {
    return String(status || "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function placeholderMarkup(item, sectionLabel) {
    const hue = Number.isFinite(item.hue) ? item.hue : hashHue(item.title || sectionLabel);
    const initials = escapeHtml(item.initials || initialsFor(item.title || "?"));
    const year = item.year ? escapeHtml(item.year) : "";
    return (
      '<div class="poster-placeholder" style="--poster-hue:' +
      hue +
      '">' +
      '<span class="poster-kicker">' +
      escapeHtml(sectionLabel) +
      "</span>" +
      '<span class="poster-initials">' +
      initials +
      "</span>" +
      '<span class="poster-year">' +
      year +
      "</span>" +
      "</div>"
    );
  }

  function posterMarkup(item, sectionLabel) {
    if (item.poster) {
      return (
        '<img class="poster-image" src="' +
        escapeHtml(item.poster) +
        '" alt="' +
        escapeHtml(item.title) +
        ' poster" loading="eager" />'
      );
    }
    return placeholderMarkup(item, sectionLabel);
  }

  function titleCountLabel(count) {
    return count + (count === 1 ? " title" : " titles");
  }

  function watchedYearOf(item) {
    const year = Number(item && item.watchedYear);
    return Number.isInteger(year) && year > 0 ? year : null;
  }

  function gameGroupKey(item) {
    const status = String((item && item.status) || "").toLowerCase();
    if (status === "completed") return "completed";
    if (status === "pending to play") return "pending";
    return "library";
  }

  function groupGames(items) {
    const buckets = {
      library: [],
      completed: [],
      pending: [],
    };
    items.forEach(function (item) {
      buckets[gameGroupKey(item)].push(item);
    });
    return GAME_GROUPS.map(function (group) {
      return {
        id: group.id,
        key: group.key,
        label: group.label,
        items: buckets[group.key],
      };
    }).filter(function (group) {
      return group.items.length;
    });
  }

  function sectionUsesGroups(section) {
    return Boolean(section && (section.groupByWatchedYear || section.groupGames));
  }

  function watchlistLabels(sectionId) {
    if (sectionId === "movies" || sectionId === "series") {
      return { label: "Pending to Watch", navLabel: "Pending to Watch" };
    }
    return { label: WATCHLIST_LABEL, navLabel: "Watchlist" };
  }

  function sortDateOf(item) {
    return item && item.sortDate ? String(item.sortDate) : "";
  }

  function sortYearItems(items, sectionId) {
    if (sectionId !== "movies") return items;
    return items
      .map(function (item, index) {
        return { item: item, index: index };
      })
      .sort(function (a, b) {
        const aDate = sortDateOf(a.item);
        const bDate = sortDateOf(b.item);
        if (aDate && bDate && aDate !== bDate) return aDate < bDate ? 1 : -1;
        if (aDate && !bDate) return -1;
        if (!aDate && bDate) return 1;
        return a.index - b.index;
      })
      .map(function (entry) {
        return entry.item;
      });
  }

  function groupByWatchedYear(items, sectionId) {
    const buckets = new Map();
    const undated = [];

    items.forEach(function (item) {
      const year = watchedYearOf(item);
      if (year == null) {
        undated.push(item);
        return;
      }
      if (!buckets.has(year)) buckets.set(year, []);
      buckets.get(year).push(item);
    });

    const groups = Array.from(buckets.keys())
      .sort(function (a, b) {
        return b - a;
      })
      .map(function (year) {
        return {
          id: "year-" + year,
          key: String(year),
          label: String(year),
          navLabel: String(year),
          items: sortYearItems(buckets.get(year), sectionId),
        };
      });

    if (undated.length) {
      const labels = watchlistLabels(sectionId);
      groups.push({
        id: "year-watchlist",
        key: "watchlist",
        label: labels.label,
        navLabel: labels.navLabel,
        items: undated,
      });
    }

    return groups;
  }

  function yearKeyOf(group) {
    return group.key || String(group.label);
  }

  function yearNavLabel(group) {
    return group.navLabel || group.label;
  }

  function prefersReducedMotion() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function parseRoute() {
    const raw = (location.hash || "#games").replace(/^#/, "").toLowerCase();
    const match = raw.match(/^(games|movies|anime|series)(?:-(watchlist|\d{4}))?$/);
    if (!match) return { sectionId: "games", yearKey: null };
    const section = SECTIONS.find(function (entry) {
      return entry.id === match[1];
    });
    const yearKey = match[2] || null;
    if (!section || !section.groupByWatchedYear) {
      return { sectionId: match[1], yearKey: null };
    }
    return { sectionId: match[1], yearKey: yearKey };
  }

  function routeHash(sectionId, yearKey) {
    return yearKey ? sectionId + "-" + yearKey : sectionId;
  }

  function cardsMarkup(items, sectionLabel) {
    return items
      .map(function (item) {
        return cardMarkup(item, sectionLabel);
      })
      .join("");
  }

  function yearGroupMarkup(group, sectionLabel) {
    return (
      '<section class="year-section" aria-labelledby="' +
      escapeHtml(group.id) +
      '">' +
      '<header class="year-heading">' +
      '<h3 class="year-title" id="' +
      escapeHtml(group.id) +
      '">' +
      escapeHtml(group.label) +
      "</h3>" +
      '<p class="year-count">' +
      titleCountLabel(group.items.length) +
      "</p>" +
      "</header>" +
      '<div class="year-divider" aria-hidden="true"></div>' +
      '<div class="grid">' +
      cardsMarkup(group.items, sectionLabel) +
      "</div>" +
      "</section>"
    );
  }

  function movieRatingOf(item, sectionLabel) {
    if (sectionLabel !== "Movies") return null;
    const status = String((item && item.status) || "").toLowerCase();
    if (status !== "watched") return null;
    const rating = item && item.rating;
    if (!Number.isInteger(rating) || rating < 1 || rating > 5) return null;
    return rating;
  }

  function starIconMarkup(filled) {
    return (
      '<svg class="star' +
      (filled ? " is-filled" : "") +
      '" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
      '<path d="M12 2.6l2.62 6.54 7.08.58-5.4 4.6 1.66 6.9L12 17.6 5.04 21.22l1.66-6.9-5.4-4.6 7.08-.58L12 2.6z"/>' +
      "</svg>"
    );
  }

  function ratingMarkup(item, sectionLabel) {
    const rating = movieRatingOf(item, sectionLabel);
    if (rating == null) return "";
    let stars = "";
    for (let i = 1; i <= 5; i += 1) {
      stars += starIconMarkup(i <= rating);
    }
    return (
      '<p class="card-rating" aria-label="Rated ' +
      rating +
      ' out of 5">' +
      stars +
      "</p>"
    );
  }

  function cardMarkup(item, sectionLabel) {
    const title = escapeHtml(item.title || "Untitled");
    const titleZh = item.titleZh ? escapeHtml(item.titleZh) : "";
    const titleZhMarkup = titleZh
      ? '<p class="card-subtitle" lang="zh">' + titleZh + "</p>"
      : "";
    const status = escapeHtml(item.status || "Unlisted");
    const metaRight = item.release || item.playtime || "";
    const playtimeMarkup = metaRight
      ? '<span class="playtime">' + escapeHtml(metaRight) + "</span>"
      : "";
    const peakRank = item.peakRank ? escapeHtml(item.peakRank) : "";
    const note = item.note ? escapeHtml(item.note) : "";
    const extraMarkup = peakRank
      ? '<p class="peak-rank">Peak Rank: ' + peakRank + "</p>"
      : note
        ? '<p class="peak-rank card-note">' + note + "</p>"
        : "";
    return (
      '<article class="card" tabindex="0">' +
      '<div class="poster">' +
      posterMarkup(item, sectionLabel) +
      "</div>" +
      '<div class="card-body">' +
      '<h3 class="card-title">' +
      title +
      "</h3>" +
      titleZhMarkup +
      '<div class="card-meta">' +
      '<span class="status-badge status-' +
      statusClass(item.status) +
      '">' +
      status +
      "</span>" +
      playtimeMarkup +
      "</div>" +
      ratingMarkup(item, sectionLabel) +
      extraMarkup +
      "</div>" +
      "</article>"
    );
  }

  function bindPosterFallbacks(sectionLabel) {
    grid.querySelectorAll(".poster-image").forEach(function (img) {
      img.addEventListener("error", function () {
        const card = img.closest(".card");
        const title = card ? card.querySelector(".card-title").textContent : "";
        const source = itemsFor(currentSection()).find(function (entry) {
          return entry.title === title;
        }) || { title: title };
        img.replaceWith(
          document.createRange().createContextualFragment(placeholderMarkup(source, sectionLabel))
        );
      });
    });
  }

  function currentSection() {
    return parseRoute().sectionId;
  }

  function sectionById(sectionId) {
    return SECTIONS.find(function (entry) {
      return entry.id === sectionId;
    });
  }

  function sectionHasYears(sectionId) {
    const section = sectionById(sectionId);
    return Boolean(section && section.groupByWatchedYear);
  }

  function isMobileNav() {
    return window.matchMedia("(max-width: 900px)").matches;
  }

  function syncYearDisclosure() {
    navItems.forEach(function (button) {
      const sectionId = button.dataset.section;
      if (!sectionHasYears(sectionId)) return;
      const open = expandedSectionId === sectionId;
      button.setAttribute("aria-expanded", open ? "true" : "false");
    });

    yearNavHosts.forEach(function (host) {
      const sectionId = host.getAttribute("data-years");
      const open = expandedSectionId === sectionId;
      host.classList.toggle("is-open", open);
      host.setAttribute("aria-hidden", open ? "false" : "true");
      if (open) host.removeAttribute("inert");
      else host.setAttribute("inert", "");
    });
  }

  function setExpandedSection(sectionId) {
    expandedSectionId = sectionHasYears(sectionId) ? sectionId : null;
    syncYearDisclosure();
  }

  function setDrawer(open) {
    document.body.classList.toggle("drawer-open", open);
    menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
    backdrop.hidden = !open;
  }

  function renderCounts() {
    SECTIONS.forEach(function (section) {
      const countEl = document.querySelector('[data-count="' + section.id + '"]');
      if (countEl) countEl.textContent = String(itemsFor(section.id).length);
    });
  }

  function renderYearNav() {
    yearNavHosts.forEach(function (host) {
      const sectionId = host.getAttribute("data-years");
      const section = SECTIONS.find(function (entry) {
        return entry.id === sectionId;
      });
      if (!section || !section.groupByWatchedYear) {
        host.innerHTML = "";
        return;
      }
      const groups = groupByWatchedYear(itemsFor(sectionId), sectionId);
      host.innerHTML =
        '<div class="nav-years-inner">' +
        groups
          .map(function (group) {
            const key = yearKeyOf(group);
            return (
              '<button class="nav-year" type="button" data-section="' +
              escapeHtml(sectionId) +
              '" data-year="' +
              escapeHtml(key) +
              '">' +
              '<span class="nav-year-label">' +
              escapeHtml(yearNavLabel(group)) +
              "</span>" +
              '<span class="nav-count">' +
              group.items.length +
              "</span>" +
              "</button>"
            );
          })
          .join("") +
        "</div>";
    });
    syncYearDisclosure();
  }

  function highlightNav(sectionId, yearKey) {
    navItems.forEach(function (button) {
      const active = button.dataset.section === sectionId;
      button.classList.toggle("is-active", active);
      if (active) button.setAttribute("aria-current", "page");
      else button.removeAttribute("aria-current");
    });

    document.querySelectorAll(".nav-year").forEach(function (button) {
      const active = button.dataset.section === sectionId && button.dataset.year === yearKey;
      button.classList.toggle("is-active", active);
      if (active) button.setAttribute("aria-current", "true");
      else button.removeAttribute("aria-current");
    });

    const activeYear = document.querySelector(".nav-year.is-active");
    const nav = document.querySelector(".section-nav");
    if (activeYear && nav) {
      const navRect = nav.getBoundingClientRect();
      const yearRect = activeYear.getBoundingClientRect();
      if (yearRect.top < navRect.top) nav.scrollTop -= navRect.top - yearRect.top + 8;
      else if (yearRect.bottom > navRect.bottom) nav.scrollTop += yearRect.bottom - navRect.bottom + 8;
    }
  }

  function headingIdForYear(yearKey) {
    return yearKey === "watchlist" ? "year-watchlist" : "year-" + yearKey;
  }

  function scrollToYear(yearKey) {
    const heading = document.getElementById(headingIdForYear(yearKey));
    if (!heading) {
      activeYearKey = null;
      highlightNav(activeSectionId, null);
      window.scrollTo(0, 0);
      return;
    }
    const section = heading.closest(".year-section") || heading;
    yearScrollLock = true;
    lockedYearKey = yearKey;
    activeYearKey = yearKey;
    highlightNav(activeSectionId, yearKey);
    section.scrollIntoView({
      behavior: prefersReducedMotion() ? "auto" : "smooth",
      block: "start",
    });
    window.setTimeout(function () {
      yearScrollLock = false;
      highlightNav(activeSectionId, lockedYearKey || yearKey);
    }, prefersReducedMotion() ? 0 : 450);
  }

  function unlockYearHighlight() {
    lockedYearKey = null;
  }

  function syncYearFromScroll() {
    if (yearScrollLock) return;
    if (lockedYearKey) {
      activeYearKey = lockedYearKey;
      highlightNav(activeSectionId, lockedYearKey);
      return;
    }
    const section = SECTIONS.find(function (entry) {
      return entry.id === activeSectionId;
    });
    if (!section || !section.groupByWatchedYear) {
      if (activeYearKey) {
        activeYearKey = null;
        highlightNav(activeSectionId, null);
      }
      return;
    }

    const headings = Array.from(grid.querySelectorAll(".year-title"));
    if (!headings.length) return;

    const offset = window.matchMedia("(max-width: 900px)").matches ? 168 : 148;
    let current = headings[0];
    headings.forEach(function (heading) {
      if (heading.getBoundingClientRect().top - offset <= 12) current = heading;
    });
    const atBottom =
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 12;
    if (atBottom) current = headings[headings.length - 1];

    const yearKey = current.id === "year-watchlist" ? "watchlist" : current.id.replace(/^year-/, "");
    if (yearKey !== activeYearKey) {
      activeYearKey = yearKey;
      highlightNav(activeSectionId, activeYearKey);
    }
  }

  function renderSection(sectionId) {
    const section = SECTIONS.find(function (entry) {
      return entry.id === sectionId;
    });
    const items = itemsFor(sectionId);
    const hasSample = items.some(function (item) {
      return item.sample;
    });

    sectionTitle.textContent = section.label;
    sectionEyebrow.textContent = section.eyebrow;
    mobileSection.textContent = section.label;
    sectionMeta.textContent = titleCountLabel(items.length);
    sampleBanner.hidden = !hasSample;
    document.title = section.label + " · Amazing Lim Interest";
    const grouped = sectionUsesGroups(section);
    grid.classList.toggle("grid", !grouped);
    grid.classList.toggle("year-groups", grouped);
    grid.classList.toggle("games-groups", Boolean(section.groupGames));
    activeSectionId = sectionId;
    highlightNav(sectionId, section.groupByWatchedYear ? activeYearKey : null);

    if (!items.length) {
      grid.classList.remove("grid", "year-groups", "games-groups");
      grid.innerHTML = '<p class="empty-state">No titles in this section yet.</p>';
      return;
    }

    if (section.groupByWatchedYear) {
      grid.innerHTML = groupByWatchedYear(items, sectionId)
        .map(function (group) {
          return yearGroupMarkup(group, section.label);
        })
        .join("");
    } else if (section.groupGames) {
      grid.innerHTML = groupGames(items)
        .map(function (group) {
          return yearGroupMarkup(group, section.label);
        })
        .join("");
    } else {
      grid.innerHTML = cardsMarkup(items, section.label);
    }
    bindPosterFallbacks(section.label);
  }

  function goTo(sectionId, updateHash, yearKey, options) {
    const nextYear = yearKey || null;
    const hash = routeHash(sectionId, nextYear);
    const closeDrawer = !options || options.closeDrawer !== false;
    if (updateHash && location.hash !== "#" + hash) {
      history.replaceState(null, "", "#" + hash);
    }
    activeYearKey = nextYear;
    renderSection(sectionId);
    if (closeDrawer) setDrawer(false);
    if (nextYear) {
      lockedYearKey = nextYear;
      window.requestAnimationFrame(function () {
        scrollToYear(nextYear);
      });
    } else {
      lockedYearKey = null;
      window.scrollTo(0, 0);
      window.requestAnimationFrame(syncYearFromScroll);
    }
  }

  navItems.forEach(function (button) {
    button.addEventListener("click", function () {
      const sectionId = button.dataset.section;
      const hasYears = sectionHasYears(sectionId);
      const alreadyActive = activeSectionId === sectionId;
      const alreadyExpanded = expandedSectionId === sectionId;

      if (hasYears && alreadyActive) {
        setExpandedSection(alreadyExpanded ? null : sectionId);
        return;
      }

      goTo(sectionId, true, null, { closeDrawer: !hasYears || !isMobileNav() });
      setExpandedSection(hasYears ? sectionId : null);
    });
  });

  document.querySelector(".section-nav").addEventListener("click", function (event) {
    const yearButton = event.target.closest(".nav-year");
    if (!yearButton) return;
    goTo(yearButton.dataset.section, true, yearButton.dataset.year);
    setExpandedSection(yearButton.dataset.section);
  });

  menuToggle.addEventListener("click", function () {
    setDrawer(!document.body.classList.contains("drawer-open"));
  });

  drawerClose.addEventListener("click", function () {
    setDrawer(false);
  });

  backdrop.addEventListener("click", function () {
    setDrawer(false);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") setDrawer(false);
  });

  window.addEventListener("hashchange", function () {
    const route = parseRoute();
    goTo(route.sectionId, false, route.yearKey);
    setExpandedSection(sectionHasYears(route.sectionId) ? route.sectionId : null);
  });

  window.addEventListener(
    "scroll",
    function () {
      window.requestAnimationFrame(syncYearFromScroll);
    },
    { passive: true }
  );

  window.addEventListener("wheel", unlockYearHighlight, { passive: true });
  window.addEventListener("touchmove", unlockYearHighlight, { passive: true });
  document.addEventListener("keydown", function (event) {
    if (
      event.key === "ArrowDown" ||
      event.key === "ArrowUp" ||
      event.key === "PageDown" ||
      event.key === "PageUp" ||
      event.key === "Home" ||
      event.key === "End" ||
      event.key === " "
    ) {
      unlockYearHighlight();
    }
  });

  function loadMarquee() {
    const host = document.getElementById("marquee");
    fetch("assets/marquee.svg")
      .then(function (response) {
        return response.text();
      })
      .then(function (svg) {
        host.innerHTML = svg;
      })
      .catch(function () {
        host.classList.add("marquee-fallback");
      });
  }

  renderCounts();
  renderYearNav();
  const initialRoute = parseRoute();
  goTo(initialRoute.sectionId, false, initialRoute.yearKey);
  if (sectionHasYears(initialRoute.sectionId) && initialRoute.yearKey) {
    setExpandedSection(initialRoute.sectionId);
  } else {
    setExpandedSection(null);
  }
  loadMarquee();
})();
