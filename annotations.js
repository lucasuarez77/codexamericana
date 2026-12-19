(() => {
  const ANNOTATIONS_URL = "./annotations.html";
  const ARCHIVE_SEARCH_URL = "./filesearch.html";
  const POPUP_GAP = 12;
  const TOTAL_PAGES = 16;

  function getPageContainer(pageNumber) {
    const clamped = Math.min(TOTAL_PAGES, Math.max(1, pageNumber));
    const paperIndex = Math.ceil(clamped / 2);
    const selector = clamped % 2 === 1 ? `#f${paperIndex}` : `#b${paperIndex}`;
    return document.querySelector(selector);
  }

  function extractSearchQueryFromSrc(imgSrc) {
    if (!imgSrc) return "";
    try {
      const url = new URL(imgSrc, window.location.href);
      const rawName = url.pathname.split("/").pop() || "";
      const decoded = decodeURIComponent(rawName);
      return decoded.replace(/\.[^.]+$/, "").trim();
    } catch {
      return imgSrc.split("/").pop()?.replace(/\.[^.]+$/, "").trim() || "";
    }
  }

  function goToArchiveSearch(query) {
    const url = new URL(ARCHIVE_SEARCH_URL, window.location.href);
    url.searchParams.set("q", query);
    window.location.assign(url.toString());
  }

  function buildFallbackEntries() {
    const entries = [];
    for (let page = 1; page <= TOTAL_PAGES; page++) {
      entries.push(
        {
          page,
          id: `p${page}-note-1`,
          x: 35,
          y: 45,
          size: 18,
          imgSrc: "./assets/placeholder.png",
          imgAlt: `Page ${page} annotation 1`,
          searchQuery: "The Tlatelolco Stele",
          text: `Fallback annotation 1 for page ${page}.`
        },
        {
          page,
          id: `p${page}-note-2`,
          x: 68,
          y: 62,
          size: 18,
          imgSrc: "./assets/placeholder.png",
          imgAlt: `Page ${page} annotation 2`,
          searchQuery: "21-438-71",
          text: `Fallback annotation 2 for page ${page}.`
        }
      );
    }
    return entries;
  }

  const book = document.querySelector("#book");
  if (!book) return;

  const popupLayer = document.createElement("div");
  popupLayer.id = "annotation-popups-layer";
  document.body.appendChild(popupLayer);

  function positionPopupAboveHotspot(hotspot, popup) {
    const hotspotRect = hotspot.getBoundingClientRect();
    const popupRect = popup.getBoundingClientRect();

    const popupWidth = popupRect.width || 260;
    const popupHeight = popupRect.height || 220;

    const hotspotCenterX = hotspotRect.left + hotspotRect.width / 2;
    let left = hotspotCenterX - popupWidth / 2;
    const minLeft = 12;
    const maxLeft = window.innerWidth - popupWidth - 12;
    left = Math.max(minLeft, Math.min(left, Math.max(minLeft, maxLeft)));

    let top = hotspotRect.top - popupHeight - POPUP_GAP;
    if (top < 12) top = 12;

    popup.style.left = `${Math.round(left)}px`;
    popup.style.top = `${Math.round(top)}px`;
  }

  function createAnnotationElements({ page, id, x, y, size, imgSrc, imgAlt, searchQuery, text }) {
    const pageContainer = getPageContainer(page);
    if (!pageContainer) return null;

    const hotspot = document.createElement("button");
    hotspot.type = "button";
    hotspot.className = "annotation-hotspot";
    hotspot.dataset.page = String(page);
    hotspot.dataset.search = searchQuery || "";
    hotspot.setAttribute(
      "aria-label",
      searchQuery
        ? `Page ${page}: Search archive for ${searchQuery}`
        : `Page ${page}: View annotation ${id}`
    );
    hotspot.style.left = `${x}%`;
    hotspot.style.top = `${y}%`;
    hotspot.style.setProperty("--hotspot-size", `${size}px`);

    const popup = document.createElement("div");
    popup.className = "annotation-popup";
    popup.setAttribute("role", "tooltip");
    popup.dataset.for = id;
    popup.dataset.page = String(page);

    const header = document.createElement("div");
    header.className = "annotation-popup-header";
    header.textContent = `P.${page} · ${id}`;

    const body = document.createElement("div");
    body.className = "annotation-popup-body";

    if (imgSrc) {
      const img = document.createElement("img");
      img.src = imgSrc;
      img.alt = imgAlt || "";
      body.appendChild(img);
    }

    if (text) {
      const p = document.createElement("p");
      p.textContent = text;
      body.appendChild(p);
    }

    popup.appendChild(header);
    popup.appendChild(body);

    const showPopup = () => {
      if (document.body.classList.contains("is-page-turning")) return;
      popup.classList.add("is-visible");
      positionPopupAboveHotspot(hotspot, popup);
    };

    const hidePopup = () => {
      popup.classList.remove("is-visible");
    };

    hotspot.addEventListener("mouseenter", showPopup);
    hotspot.addEventListener("mouseleave", hidePopup);
    hotspot.addEventListener("focus", showPopup);
    hotspot.addEventListener("blur", hidePopup);
    hotspot.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();

      const query = (hotspot.dataset.search || "").trim();
      if (!query) {
        console.warn(`Hotspot "${id}" (page ${page}) has no data-search value.`);
        return;
      }

      goToArchiveSearch(query);
    });

    pageContainer.appendChild(hotspot);
    popupLayer.appendChild(popup);

    return { hotspot, popup, hidePopup };
  }

  function parseEntriesFromHtml(htmlText) {
    const parser = new DOMParser();
    const doc = parser.parseFromString(htmlText, "text/html");
    const nodes = Array.from(doc.querySelectorAll(".annotation-entry"));

    return nodes.map((entry, idx) => {
      const img = entry.querySelector("img");
      const p = entry.querySelector("p");
      const rawPage = parseInt(entry.dataset.page ?? "", 10);
      const page = Number.isFinite(rawPage)
        ? Math.min(TOTAL_PAGES, Math.max(1, rawPage))
        : Math.floor(idx / 2) + 1;
      const imgSrc = img ? img.getAttribute("src") || "" : "";
      const explicitSearch = (
        entry.getAttribute("data-search") ||
        entry.dataset.search ||
        ""
      ).trim();

      return {
        page,
        id: entry.dataset.id || `p${page}-note-${(idx % 2) + 1}`,
        x: parseFloat(entry.dataset.x ?? "50"),
        y: parseFloat(entry.dataset.y ?? "50"),
        size: parseInt(entry.dataset.size ?? "18", 10),
        imgSrc,
        imgAlt: img ? img.getAttribute("alt") || "" : "",
        searchQuery: explicitSearch || extractSearchQueryFromSrc(imgSrc),
        text: p ? p.textContent.trim() : ""
      };
    });
  }

  async function initAnnotations() {
    let dataList = buildFallbackEntries();

    try {
      const response = await fetch(ANNOTATIONS_URL, { cache: "no-store" });
      if (response.ok) {
        const htmlText = await response.text();
        const parsed = parseEntriesFromHtml(htmlText);
        if (parsed.length > 0) dataList = parsed;
      } else {
        console.warn(`Failed to load ${ANNOTATIONS_URL}: HTTP ${response.status}`);
      }
    } catch (err) {
      console.warn(`Fetch for ${ANNOTATIONS_URL} failed; using fallback annotations.`, err);
    }

    const items = dataList.map(createAnnotationElements).filter(Boolean);

    document.addEventListener("codex:flipstate", (e) => {
      if (e.detail?.isFlipping) {
        items.forEach((item) => item.hidePopup());
      }
    });

    const repositionVisible = () => {
      items.forEach(({ hotspot, popup }) => {
        if (popup.classList.contains("is-visible")) {
          positionPopupAboveHotspot(hotspot, popup);
        }
      });
    };

    window.addEventListener("resize", repositionVisible);
    window.addEventListener("scroll", repositionVisible, { passive: true });
  }

const hideAllPopups = () => {
  items.forEach((item) => item.hidePopup());
};

window.addEventListener("pagehide", hideAllPopups);
window.addEventListener("pageshow", (event) => {
  hideAllPopups();
  if (event.persisted) {
    // Blur any focused hotspot so :focus-visible / focus popups don't re-trigger
    if (document.activeElement?.classList?.contains("annotation-hotspot")) {
      document.activeElement.blur();
    }
  }
});
  
let suppressHoverUntil = 0;

const showPopup = () => {
  if (Date.now() < suppressHoverUntil) return;
  if (document.body.classList.contains("is-page-turning")) return;
  popup.classList.add("is-visible");
  positionPopupAboveHotspot(hotspot, popup);
};

window.addEventListener("pageshow", (event) => {
  suppressHoverUntil = Date.now() + 250;
  hideAllPopups();
  if (event.persisted && document.activeElement?.classList?.contains("annotation-hotspot")) {
    document.activeElement.blur();
  }
});

  initAnnotations();
})();