(() => {
  const ANNOTATIONS_URL = "./annotations.html";
  const POPUP_GAP = 12;

  // Fallback entries used if annotations.html cannot be fetched (e.g., file:// protocol)
  const FALLBACK_ENTRIES = [
    {
      id: "note-1",
      x: 50,
      y: 35,
      size: 20,
      imgSrc: "./assets/placeholder.png",
      imgAlt: "Annotation detail 1",
      text: "Sample pop-up text beneath the image for hotspot 1."
    },
    {
      id: "note-2",
      x: 50,
      y: 65,
      size: 20,
      imgSrc: "./assets/placeholder.png",
      imgAlt: "Annotation detail 2",
      text: "Sample pop-up text beneath the image for hotspot 2."
    }
  ];

  const bookContainer = document.querySelector("#book-container");
  if (!bookContainer) return;

  const layer = document.createElement("div");
  layer.id = "annotations-layer";
  bookContainer.appendChild(layer);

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
    if (top < 12) {
      top = 12;
    }

    popup.style.left = `${Math.round(left)}px`;
    popup.style.top = `${Math.round(top)}px`;
  }

  function createAnnotationElements({ id, x, y, size, imgSrc, imgAlt, text }) {
    const hotspot = document.createElement("button");
    hotspot.type = "button";
    hotspot.className = "annotation-hotspot";
    hotspot.setAttribute("aria-label", `View annotation ${id}`);
    hotspot.style.left = `${x}%`;
    hotspot.style.top = `${y}%`;
    hotspot.style.setProperty("--hotspot-size", `${size}px`);

    const popup = document.createElement("div");
    popup.className = "annotation-popup";
    popup.setAttribute("role", "tooltip");
    popup.dataset.for = id;

    const header = document.createElement("div");
    header.className = "annotation-popup-header";
    header.textContent = id;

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
    });

    layer.appendChild(hotspot);
    layer.appendChild(popup);

    return { hotspot, popup };
  }

  function parseEntriesFromHtml(htmlText) {
    const parser = new DOMParser();
    const doc = parser.parseFromString(htmlText, "text/html");
    const nodes = Array.from(doc.querySelectorAll(".annotation-entry"));

    return nodes.map((entry, idx) => {
      const img = entry.querySelector("img");
      const p = entry.querySelector("p");
      return {
        id: entry.dataset.id || `note-${idx + 1}`,
        x: parseFloat(entry.dataset.x ?? "50"),
        y: parseFloat(entry.dataset.y ?? "50"),
        size: parseInt(entry.dataset.size ?? "20", 10),
        imgSrc: img ? img.getAttribute("src") || "" : "",
        imgAlt: img ? img.getAttribute("alt") || "" : "",
        text: p ? p.textContent.trim() : ""
      };
    });
  }

  async function initAnnotations() {
    let dataList = FALLBACK_ENTRIES;

    try {
      const response = await fetch(ANNOTATIONS_URL, { cache: "no-store" });
      if (response.ok) {
        const htmlText = await response.text();
        const parsed = parseEntriesFromHtml(htmlText);
        if (parsed.length > 0) {
          dataList = parsed;
        }
      } else {
        console.warn(`Could not load ${ANNOTATIONS_URL} (${response.status}); using fallback hotspots.`);
      }
    } catch (err) {
      console.warn(`Fetch for ${ANNOTATIONS_URL} failed (likely file:// protocol); using fallback hotspots.`, err);
    }

    const items = dataList.map(createAnnotationElements);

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

  initAnnotations();
})();