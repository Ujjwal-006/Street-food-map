/**
 * Ujjwal's Nagpur Street-Food Map — Interactive Controller
 * Renders content.js safely, syncs the monochrome MapLibre + OpenFreeMap map
 * (zero API key required) with the list, and drives smooth scroll animations.
 */

(function () {
  "use strict";

  const content = window.FOOD_MAP_CONTENT;
  if (!content || !Array.isArray(content.spots)) {
    return;
  }

  const { site, labels, map: mapConfig, spots } = content;

  // Free, zero-API-key full-color vector street & satellite styles
  const OPENFREEMAP_STREET_STYLE =
    "https://tiles.openfreemap.org/styles/liberty";

  const ESRI_SATELLITE_STYLE = {
    version: 8,
    sources: {
      "esri-world-imagery": {
        type: "raster",
        tiles: [
          "https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
        ],
        tileSize: 256,
        maxzoom: 19,
        attribution:
          "Tiles &copy; Esri &mdash; Source: Esri, Maxar, Earthstar Geographics, and the GIS User Community",
      },
    },
    layers: [
      {
        id: "esri-world-imagery-layer",
        type: "raster",
        source: "esri-world-imagery",
        minzoom: 0,
        maxzoom: 22,
      },
    ],
  };

  // DOM references
  const els = {
    progressBar: document.getElementById("scroll-progress-bar"),
    headerName: document.getElementById("header-name"),
    headerTagline: document.getElementById("header-tagline"),
    fitAllHeaderBtn: document.getElementById("fit-all-header-btn"),
    heroEyebrow: document.getElementById("hero-eyebrow"),
    heroTitle: document.getElementById("hero-title"),
    heroSubtitle: document.getElementById("hero-subtitle"),
    heroMetaLeft: document.getElementById("hero-meta-left"),
    heroMetaRight: document.getElementById("hero-meta-right"),
    indexNav: document.getElementById("spot-index-nav"),
    spotsList: document.getElementById("spots-list"),
    footerNote: document.getElementById("footer-note"),
    backToTopBtn: document.getElementById("back-to-top-btn"),
    mapPane: document.getElementById("map-pane"),
    mapActiveNum: document.getElementById("map-active-num"),
    mapActiveName: document.getElementById("map-active-name"),
    mapModeBtn: document.getElementById("map-mode-btn"),
    fitAllBtn: document.getElementById("fit-all-btn"),
    toggleMapBtn: document.getElementById("toggle-map-btn"),
    mapFallbackBanner: document.getElementById("map-fallback-banner"),
    mapFallbackText: document.getElementById("map-fallback-text"),
  };

  let activeIndex = 0;
  let mapMode = mapConfig.defaultMode === "street" ? "street" : "satellite";
  let mapInstance = null;
  let activePopup = null;
  let markers = [];
  let userExploringMap = false;
  let mapExploreCooldownTimer = null;
  let programmaticMapMove = false;
  let programmaticScrollLock = false;
  let scrollLockTimer = null;
  let lastScrollPanTime = 0;

  const cardElements = [];
  const pillElements = [];

  function formatNumber(index) {
    return String(index + 1).padStart(2, "0");
  }

  function createEl(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (typeof text === "string") node.textContent = text;
    return node;
  }

  function buildGoogleMapsUrl(spot) {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      `${spot.lat},${spot.lng}`
    )}`;
  }

  // --------------------------------------------------------------------------
  // 1. Populate Static Copy from content.js
  // --------------------------------------------------------------------------
  function hydrateCopy() {
    document.title = site.pageTitle || `${site.curatorName} — ${site.city}`;
    els.headerName.textContent = site.curatorName;
    els.headerTagline.textContent = site.headerTagline;
    els.heroEyebrow.textContent = site.eyebrow;
    els.heroTitle.textContent = site.heroTitle;
    els.heroSubtitle.textContent = site.heroSubtitle;
    els.heroMetaLeft.textContent = site.heroMetaLeft;
    els.heroMetaRight.textContent = site.heroMetaRight;
    els.footerNote.textContent = site.footerNote;
    els.fitAllBtn.textContent = labels.viewAllSpots;
    els.toggleMapBtn.textContent = labels.expandMap;
    updateModeButtonLabel();
    els.backToTopBtn.textContent = `${labels.backToTop} ↑`;
    els.mapFallbackText.textContent = labels.offlineMapNotice;

    if (spots.length > 0) {
      els.mapActiveNum.textContent = "01";
      els.mapActiveName.textContent = spots[0].name;
    }
  }

  // --------------------------------------------------------------------------
  // 2. Render Index Strip & Top 10 Spot Cards
  // --------------------------------------------------------------------------
  function renderSpots() {
    const navFragment = document.createDocumentFragment();
    const listFragment = document.createDocumentFragment();

    spots.forEach((spot, index) => {
      const numStr = formatNumber(index);

      // Quick-jump pill
      const pill = createEl("button", "index-pill", numStr);
      pill.type = "button";
      pill.setAttribute("aria-label", `Jump to ${numStr} ${spot.name}`);
      if (index === 0) pill.classList.add("is-active");
      pill.addEventListener("click", () => {
        selectSpot(index, {
          scrollCard: true,
          flyTo: true,
          openPopup: true,
        });
      });
      pillElements.push(pill);
      navFragment.appendChild(pill);

      // Editorial spot card
      const card = createEl("li", "spot-card reveal");
      card.id = `spot-${numStr}`;
      card.dataset.spotIndex = String(index);
      if (index === 0) card.classList.add("is-active");

      const header = createEl("div", "spot-header");
      header.appendChild(createEl("span", "spot-number", numStr));
      if (spot.price) {
        header.appendChild(createEl("span", "spot-price", spot.price));
      }
      card.appendChild(header);

      card.appendChild(createEl("h2", "spot-name", spot.name));
      card.appendChild(createEl("p", "spot-neighborhood", spot.neighborhood));

      // What to Order callout
      const orderBox = createEl("div", "spot-order-box");
      orderBox.appendChild(
        createEl("span", "spot-order-label", labels.whatToOrder)
      );
      orderBox.appendChild(createEl("p", "spot-order-text", spot.whatToOrder));
      card.appendChild(orderBox);

      if (spot.story) {
        card.appendChild(createEl("p", "spot-story", spot.story));
      }

      if (spot.tip) {
        const tipP = createEl("p", "spot-tip");
        tipP.appendChild(
          createEl("span", "spot-tip-label", `${labels.insiderTip}:`)
        );
        tipP.appendChild(document.createTextNode(spot.tip));
        card.appendChild(tipP);
      }

      if (Array.isArray(spot.menu) && spot.menu.length > 0) {
        const menuSection = createEl("div", "spot-menu");

        const menuHeader = createEl("div", "spot-menu-header");
        menuHeader.appendChild(
          createEl("span", "spot-menu-title", labels.menuCard || "Menu Card")
        );
        if (labels.menuNote) {
          menuHeader.appendChild(
            createEl("span", "spot-menu-note", labels.menuNote)
          );
        }
        menuSection.appendChild(menuHeader);

        const menuList = createEl("ul", "spot-menu-list");
        spot.menu.forEach((entry) => {
          const row = createEl("li", "spot-menu-row");
          row.appendChild(createEl("span", "spot-menu-item", entry.item));
          row.appendChild(createEl("span", "spot-menu-price", entry.price));
          menuList.appendChild(row);
        });
        menuSection.appendChild(menuList);
        card.appendChild(menuSection);
      }

      const footer = createEl("div", "spot-footer");
      footer.appendChild(
        createEl("span", "spot-hours", `${labels.timings}: ${spot.hours}`)
      );

      const actions = createEl("div", "spot-actions");

      const directionsLink = createEl(
        "a",
        "directions-link",
        `${labels.directions || "Directions"} ↗`
      );
      directionsLink.href = buildGoogleMapsUrl(spot);
      directionsLink.target = "_blank";
      directionsLink.rel = "noopener noreferrer";
      directionsLink.setAttribute(
        "aria-label",
        `Open ${spot.name} in Google Maps`
      );
      actions.appendChild(directionsLink);

      const locateBtn = createEl(
        "button",
        "locate-btn",
        `${labels.locateOnMap} →`
      );
      locateBtn.type = "button";
      locateBtn.setAttribute("aria-label", `Locate ${spot.name} on map`);
      locateBtn.addEventListener("click", () => {
        selectSpot(index, {
          scrollCard: false,
          flyTo: true,
          openPopup: true,
        });
      });
      actions.appendChild(locateBtn);

      footer.appendChild(actions);
      card.appendChild(footer);
      cardElements.push(card);
      listFragment.appendChild(card);
    });

    els.indexNav.appendChild(navFragment);
    els.spotsList.appendChild(listFragment);
  }

  // --------------------------------------------------------------------------
  // 3. Initialize Monochrome MapLibre + OpenFreeMap (No API Key Required)
  // --------------------------------------------------------------------------
  function buildPopupNode(spot, numStr) {
    const wrapper = createEl("div", "map-popup");
    wrapper.appendChild(
      createEl("span", "map-popup-num", `${numStr} · ${spot.neighborhood}`)
    );
    wrapper.appendChild(createEl("h3", "map-popup-title", spot.name));
    wrapper.appendChild(createEl("p", "map-popup-order", spot.whatToOrder));

    const link = createEl(
      "a",
      "map-popup-link",
      `${labels.directions || "Directions"} ↗`
    );
    link.href = buildGoogleMapsUrl(spot);
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    wrapper.appendChild(link);
    return wrapper;
  }

  function showPopupForSpot(index) {
    if (!mapInstance || index < 0 || index >= spots.length) return;
    const spot = spots[index];
    const numStr = formatNumber(index);

    if (activePopup) {
      activePopup.remove();
    }

    activePopup = new maplibregl.Popup({
      closeButton: false,
      offset: 20,
      maxWidth: "250px",
    })
      .setLngLat([spot.lng, spot.lat])
      .setDOMContent(buildPopupNode(spot, numStr))
      .addTo(mapInstance);
  }

  function closeActivePopup() {
    if (activePopup) {
      activePopup.remove();
      activePopup = null;
    }
  }

  function updateModeButtonLabel() {
    if (!els.mapModeBtn) return;
    const isSat = mapMode === "satellite";
    els.mapModeBtn.textContent = isSat
      ? labels.streetLabel || "Street"
      : labels.satelliteLabel || "Satellite";
    els.mapModeBtn.setAttribute(
      "aria-label",
      isSat ? "Switch to street map" : "Switch to satellite map"
    );
  }

  function getActiveMapStyle() {
    return mapMode === "satellite"
      ? ESRI_SATELLITE_STYLE
      : OPENFREEMAP_STREET_STYLE;
  }

  function initMap() {
    if (typeof maplibregl === "undefined") {
      els.mapFallbackBanner.hidden = false;
      return;
    }

    try {
      const initialCenter = mapConfig.center || [21.1458, 79.082];

      mapInstance = new maplibregl.Map({
        container: "map",
        style: getActiveMapStyle(),
        // content.js stores [lat, lng]; MapLibre expects [lng, lat]
        center: [initialCenter[1], initialCenter[0]],
        zoom: mapConfig.defaultZoom || 12.5,
        scrollZoom: false,
        attributionControl: true,
      });

      mapInstance.addControl(
        new maplibregl.NavigationControl({ showCompass: false }),
        "top-left"
      );

      mapInstance.on("error", () => {
        els.mapFallbackBanner.hidden = false;
      });

      mapInstance.on("load", () => {
        els.mapFallbackBanner.hidden = true;
        fitAllSpots(false);
      });

      // Pause automatic scroll-pan briefly only when the user manually drags/zooms
      mapInstance.on("dragstart", () => {
        userExploringMap = true;
        clearTimeout(mapExploreCooldownTimer);
      });

      mapInstance.on("zoomstart", () => {
        if (!programmaticMapMove) {
          userExploringMap = true;
          clearTimeout(mapExploreCooldownTimer);
        }
      });

      mapInstance.on("moveend", () => {
        if (programmaticMapMove) {
          programmaticMapMove = false;
        }
      });

      mapInstance.on("dragend zoomend", () => {
        if (programmaticMapMove) return;
        clearTimeout(mapExploreCooldownTimer);
        mapExploreCooldownTimer = setTimeout(() => {
          userExploringMap = false;
        }, 2400);
      });

      // Add numbered monochrome pins
      markers = spots.map((spot, index) => {
        const numStr = formatNumber(index);

        const markerEl = createEl(
          "button",
          `spot-pin-marker${index === 0 ? " is-active" : ""}`
        );
        markerEl.type = "button";
        markerEl.setAttribute("aria-label", `${numStr} — ${spot.name}`);
        markerEl.style.background = "transparent";
        markerEl.style.border = "none";
        markerEl.style.padding = "0";

        const pinBadge = createEl(
          "div",
          `spot-pin${index === 0 ? " is-active" : ""}`,
          numStr
        );
        markerEl.appendChild(pinBadge);

        markerEl.addEventListener("click", (e) => {
          e.stopPropagation();
          selectSpot(index, {
            scrollCard: true,
            flyTo: true,
            openPopup: true,
          });
        });

        const marker = new maplibregl.Marker({
          element: markerEl,
          anchor: "center",
        })
          .setLngLat([spot.lng, spot.lat])
          .addTo(mapInstance);

        return { marker, markerEl, pinBadge };
      });
    } catch (_err) {
      els.mapFallbackBanner.hidden = false;
    }
  }

  function fitAllSpots(animate = true) {
    if (!mapInstance || spots.length === 0) return;
    const bounds = new maplibregl.LngLatBounds();
    spots.forEach((s) => bounds.extend([s.lng, s.lat]));

    programmaticMapMove = animate;
    mapInstance.fitBounds(bounds, {
      padding: 48,
      maxZoom: 14,
      duration: animate ? 700 : 0,
    });
  }

  function centerPillHorizontally(pill) {
    const nav = els.indexNav;
    if (!nav || !pill) return;
    const targetLeft =
      pill.offsetLeft - (nav.clientWidth - pill.offsetWidth) / 2;
    nav.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: "smooth",
    });
  }

  function getScrollOffsetTop() {
    const isDesktop = window.innerWidth >= 900;
    if (isDesktop) {
      const header = document.querySelector(".site-header");
      return (header ? header.getBoundingClientRect().bottom : 60) + 24;
    }
    return els.mapPane.getBoundingClientRect().bottom + 14;
  }

  // --------------------------------------------------------------------------
  // 4. Unified Active-Spot Selection & Map Sync
  // --------------------------------------------------------------------------
  function updateActiveVisuals(index) {
    activeIndex = index;
    const spot = spots[index];
    const numStr = formatNumber(index);

    els.mapActiveNum.textContent = numStr;
    els.mapActiveName.textContent = spot.name;

    cardElements.forEach((card, i) => {
      card.classList.toggle("is-active", i === index);
    });

    pillElements.forEach((pill, i) => {
      pill.classList.toggle("is-active", i === index);
      if (i === index) {
        centerPillHorizontally(pill);
      }
    });

    markers.forEach(({ markerEl, pinBadge }, i) => {
      markerEl.classList.toggle("is-active", i === index);
      pinBadge.classList.toggle("is-active", i === index);
    });
  }

  function selectSpot(index, options = {}) {
    const { scrollCard = false, flyTo = true, openPopup = false } = options;
    if (index < 0 || index >= spots.length) return;

    updateActiveVisuals(index);

    const spot = spots[index];
    if (flyTo && mapInstance) {
      const targetZoom = Math.max(
        mapInstance.getZoom(),
        mapConfig.focusZoom || 15
      );
      programmaticMapMove = true;
      mapInstance.flyTo({
        center: [spot.lng, spot.lat],
        zoom: targetZoom,
        duration: 750,
        essential: true,
      });
    }

    if (openPopup) {
      showPopupForSpot(index);
    }

    if (scrollCard && cardElements[index]) {
      cardElements[index].classList.add("is-visible");
      programmaticScrollLock = true;
      clearTimeout(scrollLockTimer);
      const targetTop =
        window.scrollY +
        cardElements[index].getBoundingClientRect().top -
        getScrollOffsetTop();
      window.scrollTo({
        top: Math.max(0, targetTop),
        behavior: "smooth",
      });
      scrollLockTimer = setTimeout(() => {
        programmaticScrollLock = false;
      }, 900);
    }
  }

  // --------------------------------------------------------------------------
  // 5. Scroll Reveal Animations & Scroll-to-Map Sync
  // --------------------------------------------------------------------------
  function syncActiveSpotFromScroll() {
    if (programmaticScrollLock || cardElements.length === 0) return;

    const isDesktop = window.innerWidth >= 900;
    const focalY = isDesktop
      ? Math.min(window.innerHeight * 0.38, 320)
      : els.mapPane.getBoundingClientRect().bottom + 90;

    const nearBottom =
      window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 40;
    let bestIndex = nearBottom ? cardElements.length - 1 : 0;

    if (!nearBottom) {
      let bestDistance = Infinity;
      cardElements.forEach((card, i) => {
        const rect = card.getBoundingClientRect();
        const dist =
          focalY < rect.top
            ? rect.top - focalY
            : focalY > rect.bottom
              ? focalY - rect.bottom
              : 0;
        if (dist < bestDistance) {
          bestDistance = dist;
          bestIndex = i;
        }
      });
    }

    if (bestIndex !== activeIndex) {
      updateActiveVisuals(bestIndex);
      const now = Date.now();
      if (!userExploringMap && mapInstance && now - lastScrollPanTime > 120) {
        lastScrollPanTime = now;
        const s = spots[bestIndex];
        programmaticMapMove = true;
        mapInstance.easeTo({
          center: [s.lng, s.lat],
          duration: 500,
          essential: true,
        });
      }
    }
  }

  function setupObservers() {
    const prefersReduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const revealItems = document.querySelectorAll(".reveal");

    if (prefersReduced || !("IntersectionObserver" in window)) {
      revealItems.forEach((el) => el.classList.add("is-visible"));
    } else {
      const revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        {
          threshold: 0.02,
          rootMargin: "0px 0px 40px 0px",
        }
      );

      revealItems.forEach((el) => revealObserver.observe(el));
    }
  }

  // --------------------------------------------------------------------------
  // 6. Scroll Progress Hairline & Controls
  // --------------------------------------------------------------------------
  function setupControls() {
    let ticking = false;
    window.addEventListener(
      "scroll",
      () => {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(() => {
          const doc = document.documentElement;
          const scrollable = doc.scrollHeight - window.innerHeight;
          const ratio =
            scrollable > 0 ? Math.min(1, window.scrollY / scrollable) : 0;
          els.progressBar.style.width = `${(ratio * 100).toFixed(2)}%`;
          syncActiveSpotFromScroll();
          ticking = false;
        });
      },
      { passive: true }
    );

    const handleFitAll = () => {
      closeActivePopup();
      fitAllSpots(true);
    };

    els.fitAllBtn.addEventListener("click", handleFitAll);
    els.fitAllHeaderBtn.addEventListener("click", handleFitAll);

    if (els.mapModeBtn) {
      els.mapModeBtn.addEventListener("click", () => {
        mapMode = mapMode === "satellite" ? "street" : "satellite";
        updateModeButtonLabel();
        if (mapInstance) {
          els.mapFallbackBanner.hidden = true;
          mapInstance.setStyle(getActiveMapStyle());
        }
      });
    }

    els.toggleMapBtn.addEventListener("click", () => {
      const expanded = els.mapPane.classList.toggle("is-expanded");
      els.toggleMapBtn.setAttribute("aria-expanded", String(expanded));
      els.toggleMapBtn.textContent = expanded
        ? labels.collapseMap
        : labels.expandMap;

      if (mapInstance) {
        setTimeout(() => mapInstance.resize(), 180);
        setTimeout(() => mapInstance.resize(), 380);
      }
    });

    els.backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // --------------------------------------------------------------------------
  // Boot
  // --------------------------------------------------------------------------
  hydrateCopy();
  renderSpots();
  initMap();
  setupObservers();
  setupControls();
})();
