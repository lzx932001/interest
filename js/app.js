(function () {
  const SECTIONS = [
    { id: "games", label: "Games", eyebrow: "Now playing" },
    { id: "movies", label: "Movies", eyebrow: "Now showing", groupByWatchedYear: true },
    { id: "anime", label: "Anime", eyebrow: "Now airing", groupByWatchedYear: true },
    { id: "series", label: "Series", eyebrow: "Now streaming", groupByWatchedYear: true },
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
        ' poster" loading="lazy" />'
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

  function groupByWatchedYear(items) {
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
          label: String(year),
          items: buckets.get(year),
        };
      });

    if (undated.length) {
      groups.push({
        id: "year-watchlist",
        label: WATCHLIST_LABEL,
        items: undated,
      });
    }

    return groups;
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

  function cardMarkup(item, sectionLabel) {
    const title = escapeHtml(item.title || "Untitled");
    const status = escapeHtml(item.status || "Unlisted");
    const playtime = escapeHtml(item.playtime || "—");
    return (
      '<article class="card" tabindex="0">' +
      '<div class="poster">' +
      posterMarkup(item, sectionLabel) +
      "</div>" +
      '<div class="card-body">' +
      '<h3 class="card-title">' +
      title +
      "</h3>" +
      '<div class="card-meta">' +
      '<span class="status-badge status-' +
      statusClass(item.status) +
      '">' +
      status +
      "</span>" +
      '<span class="playtime">' +
      playtime +
      "</span>" +
      "</div>" +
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
    const hash = (location.hash || "#games").replace("#", "").toLowerCase();
    return SECTIONS.some(function (section) {
      return section.id === hash;
    })
      ? hash
      : "games";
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
    grid.classList.toggle("grid", !section.groupByWatchedYear);
    grid.classList.toggle("year-groups", Boolean(section.groupByWatchedYear));

    navItems.forEach(function (button) {
      const active = button.dataset.section === sectionId;
      button.classList.toggle("is-active", active);
      if (active) button.setAttribute("aria-current", "page");
      else button.removeAttribute("aria-current");
    });

    if (!items.length) {
      grid.classList.remove("grid", "year-groups");
      grid.innerHTML = '<p class="empty-state">No titles in this section yet.</p>';
      return;
    }

    if (section.groupByWatchedYear) {
      grid.innerHTML = groupByWatchedYear(items)
        .map(function (group) {
          return yearGroupMarkup(group, section.label);
        })
        .join("");
    } else {
      grid.innerHTML = cardsMarkup(items, section.label);
    }
    bindPosterFallbacks(section.label);
  }

  function goTo(sectionId, updateHash) {
    if (updateHash && location.hash !== "#" + sectionId) {
      history.replaceState(null, "", "#" + sectionId);
    }
    renderSection(sectionId);
    setDrawer(false);
    window.scrollTo(0, 0);
  }

  navItems.forEach(function (button) {
    button.addEventListener("click", function () {
      goTo(button.dataset.section, true);
    });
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
    goTo(currentSection(), false);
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
  goTo(currentSection(), false);
  loadMarquee();
})();
