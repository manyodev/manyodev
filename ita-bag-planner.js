const bag = document.getElementById("bag");
const bagBody = document.getElementById("bag-body");
const bagArt = bag?.querySelector(".bag-art");
const bagExterior = document.getElementById("bag-exterior");
const initialWindow = document.getElementById("bag-window");
const windowTabs = document.getElementById("window-tabs");
const addWindowButton = document.getElementById("add-window");
const removeWindowButton = document.getElementById("remove-window");
const itemCount = document.getElementById("item-count");
const plannerStatus = document.getElementById("planner-status");
const exportImageButton = document.getElementById("export-image");
const accessoryOptions = document.getElementById("accessory-options");
const exteriorAccessoryOptions = document.getElementById(
  "exterior-accessory-options",
);

if (
  bag &&
  bagBody &&
  bagExterior &&
  initialWindow &&
  windowTabs &&
  addWindowButton &&
  removeWindowButton &&
  itemCount &&
  plannerStatus &&
  exportImageButton &&
  accessoryOptions &&
  exteriorAccessoryOptions
) {
  const shapeNames = {
    tote: "Tote",
    backpack: "Mini backpack",
    crossbody: "Crossbody",
    bucket: "Bucket",
    satchel: "Satchel",
    crescent: "Crescent",
  };
  const decorationAssetPath = "ita_bag_assets/ita_bag_decorations/";
  const accessorySets = {
    pins: [
      {
        name: "Heart pin",
        emoji: "💖",
        image: `${decorationAssetPath}pin-heart.png`,
      },
      {
        name: "Star pin",
        emoji: "⭐",
        image: `${decorationAssetPath}pin-star.png`,
      },
      {
        name: "Cherry pin",
        emoji: "🍒",
        image: `${decorationAssetPath}pin-cherries.png`,
      },
      {
        name: "Flower pin",
        emoji: "🌼",
        image: `${decorationAssetPath}pin-flower.png`,
      },
    ],
    photocards: [
      {
        name: "Favorite",
        emoji: "🐰",
        image: `${decorationAssetPath}photocard-favorite.png`,
      },
      {
        name: "Bestie",
        emoji: "🐻",
        image: `${decorationAssetPath}photocard-bestie.png`,
      },
      {
        name: "Idol",
        emoji: "🐱",
        image: `${decorationAssetPath}photocard-idol.png`,
      },
      {
        name: "Selfie",
        emoji: "🐥",
        image: `${decorationAssetPath}photocard-selfie.png`,
      },
    ],
    plushies: [
      {
        name: "Bunny plush",
        emoji: "🐰",
        image: `${decorationAssetPath}plush-bunny.png`,
      },
      {
        name: "Bear plush",
        emoji: "🧸",
        image: `${decorationAssetPath}plush-bear.png`,
      },
      {
        name: "Cat plush",
        emoji: "🐱",
        image: `${decorationAssetPath}plush-cat.png`,
      },
      {
        name: "Chick plush",
        emoji: "🐤",
        image: `${decorationAssetPath}plush-chick.png`,
      },
    ],
    charms: [
      {
        name: "Moon charm",
        emoji: "🌙",
        image: `${decorationAssetPath}charm-moon.png`,
      },
      {
        name: "Star charm",
        emoji: "🌟",
        image: `${decorationAssetPath}charm-star.png`,
      },
      {
        name: "Bow charm",
        emoji: "🎀",
        image: `${decorationAssetPath}charm-bow.png`,
      },
      {
        name: "Flower charm",
        emoji: "🌸",
        image: `${decorationAssetPath}charm-flower.png`,
      },
    ],
    extras: [
      {
        name: "Tiny cake",
        emoji: "🍰",
        image: `${decorationAssetPath}extra-cake.png`,
      },
      {
        name: "Strawberry",
        emoji: "🍓",
        image: `${decorationAssetPath}extra-strawberry.png`,
      },
      {
        name: "Sparkles",
        emoji: "✨",
        image: `${decorationAssetPath}extra-sparkles.png`,
      },
      {
        name: "Lucky clover",
        emoji: "🍀",
        image: `${decorationAssetPath}extra-clover.png`,
      },
    ],
  };
  const exteriorAccessorySets = {
    keychains: [
      {
        name: "Star keychain",
        emoji: "⭐",
        image: `${decorationAssetPath}keychain-star.png`,
      },
      {
        name: "Heart keychain",
        emoji: "💖",
        image: `${decorationAssetPath}keychain-heart.png`,
      },
      {
        name: "Plush keychain",
        emoji: "🧸",
        image: `${decorationAssetPath}keychain-plush.png`,
      },
    ],
    ears: [
      {
        name: "Bunny ears",
        emoji: "🐰",
        image: `${decorationAssetPath}ears-bunny.png`,
        design: "bunny",
      },
      {
        name: "Cat ears",
        emoji: "🐱",
        image: `${decorationAssetPath}ears-cat.png`,
        design: "cat",
      },
    ],
    wings: [
      {
        name: "Angel wings",
        emoji: "🪽",
        image: `${decorationAssetPath}wings-angel.png`,
      },
      {
        name: "Bat wings",
        emoji: "🦇",
        image: `${decorationAssetPath}wings-bat.png`,
      },
    ],
  };
  const shapeNamesByKey = new Map(
    Object.entries(shapeNames).map(([key, name]) => [key, name]),
  );
  const bagArtSources = {
    tote: "ita_bag_assets/tote.png",
    backpack: "ita_bag_assets/backpack.png",
    crossbody: "ita_bag_assets/crossbody.png",
    bucket: "ita_bag_assets/bucket.png",
    satchel: "ita_bag_assets/satchel.png",
    crescent: "ita_bag_assets/crescent.png",
  };
  const windowShapeNames = {
    rectangle: "Classic",
    heart: "Heart",
    round: "Round",
  };

  function setBagIllustration(shape) {
    const source = bagArtSources[shape];
    if (!source || !bagArt) return;
    bagArt.src = source;
    bag.style.setProperty("--bag-art-source", `url("${source}")`);
  }

  function updateBagLabel() {
    const colorName =
      document
        .querySelector(".color-swatch[data-color].is-selected")
        ?.getAttribute("aria-label")
        ?.toLowerCase() ?? "custom-colored";
    const shapeName = shapeNames[bag.dataset.shape]?.toLowerCase() ?? "";
    bag.setAttribute("aria-label", `Your ${colorName} ${shapeName} bag`);
  }

  function setPreviewStyle(style, shouldAnnounce = true) {
    if (style !== "illustrated" && style !== "classic") return;
    bag.dataset.renderStyle = style;
    document.querySelectorAll(".preview-style-choice").forEach((button) => {
      const selected = button.dataset.renderStyle === style;
      button.classList.toggle("is-selected", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
    if (shouldAnnounce) {
      announce(
        `${style === "illustrated" ? "Illustrated" : "Classic"} preview selected.`,
      );
    }
  }

  function getTintStrength(color) {
    const match = /^#([\da-f]{6})$/i.exec(color);
    if (!match) return 0.75;
    const channels = match[1].match(/[\da-f]{2}/gi).map((channel) => {
      const value = parseInt(channel, 16) / 255;
      return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
    });
    const luminance =
      channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
    // Dark colors need stronger tints to avoid inheriting the illustration's
    // pale base.
    return Math.min(0.92, 0.34 + (1 - luminance) * 0.58);
  }

  function updateBagTintStrength(color) {
    bag.style.setProperty("--bag-tint-strength", getTintStrength(color).toFixed(2));
  }

  setBagIllustration(bag.dataset.shape);
  updateBagLabel();
  updateBagTintStrength(document.getElementById("custom-color").value);
  bagArt?.addEventListener("error", () => {
    setPreviewStyle("classic", false);
    announce("Bag illustration could not be loaded. Classic preview selected.");
  });

  document.querySelectorAll(".preview-style-choice").forEach((button) => {
    button.addEventListener("click", () => {
      setPreviewStyle(button.dataset.renderStyle);
    });
  });
  const maxWindows = 4;
  const windowPositions = {
    1: ["full"],
    2: ["left", "right"],
    3: ["top-left", "top-right", "bottom-center"],
    4: ["top-left", "top-right", "bottom-left", "bottom-right"],
  };
  const placements = {
    classic: {
      x: [18, 62, 39, 70, 22, 53, 12, 72, 39, 23, 58, 46, 10, 70, 32, 54],
      y: [10, 14, 30, 30, 45, 43, 26, 10, 12, 25, 24, 44, 40, 44, 39, 9],
    },
    grid: {
      x: [4, 27, 50, 68, 4, 27, 50, 68, 4, 27, 50, 68, 4, 27, 50, 68],
      y: [2, 2, 2, 2, 17, 17, 17, 17, 32, 32, 32, 32, 45, 45, 45, 45],
    },
    collage: {
      x: [16, 56, 35, 68, 8, 47, 22, 63, 39, 12, 55, 29, 66, 18, 48, 34],
      y: [8, 12, 22, 27, 36, 36, 45, 43, 8, 22, 29, 35, 14, 41, 22, 44],
    },
  };
  const heartPlacements = {
    x: [14, 64, 25, 55, 37, 43, 14, 64, 14, 64, 25, 55, 37, 43, 14, 64],
    y: [18, 18, 30, 30, 45, 45, 18, 18, 18, 18, 30, 30, 45, 45, 18, 18],
  };
  const heartPhotocardPlacements = {
    x: [33, 43, 33, 43, 33, 43, 33, 43, 33, 43, 33, 43, 33, 43, 33, 43],
    y: [36, 36, 36, 36, 36, 36, 36, 36, 36, 36, 36, 36, 36, 36, 36, 36],
  };
  const roundPlacements = {
    x: [38, 56, 28, 48, 62, 34, 52, 24, 42, 60, 30, 50, 36, 55, 27, 46],
    y: [10, 10, 25, 25, 10, 40, 40, 25, 40, 25, 10, 25, 40, 40, 25, 10],
  };
  let activeWindow = initialWindow;
  let previousWindowCount = 1;
  let nextDecorationId = 0;
  let nextExteriorAccessoryId = 0;
  let nextWindowId = 2;

  function getWindows() {
    return Array.from(bagBody.querySelectorAll(".bag-window"));
  }

  function getWindowDecorations(windowElement) {
    return windowElement.querySelector(".decorations");
  }

  function announce(message) {
    plannerStatus.textContent = "";
    window.requestAnimationFrame(() => {
      plannerStatus.textContent = message;
    });
  }

  function applyComputedStyles(source, clone) {
    const computedStyle = window.getComputedStyle(source);
    for (const property of computedStyle) {
      if (property === "--bag-art-source") continue;
      clone.style.setProperty(
        property,
        computedStyle.getPropertyValue(property),
        computedStyle.getPropertyPriority(property),
      );
    }
  }

  function addPseudoElement(source, clone, pseudo, position) {
    const computedStyle = window.getComputedStyle(source, pseudo);
    const content = computedStyle.getPropertyValue("content");
    if (!content || content === "none" || content === "normal") return;

    const pseudoElement = document.createElement("span");
    for (const property of computedStyle) {
      if (property === "--bag-art-source") continue;
      pseudoElement.style.setProperty(
        property,
        computedStyle.getPropertyValue(property),
        computedStyle.getPropertyPriority(property),
      );
    }
    if (content.startsWith('"')) {
      pseudoElement.textContent = JSON.parse(content);
    }
    if (position === "before") {
      clone.prepend(pseudoElement);
    } else {
      clone.append(pseudoElement);
    }
  }

  async function imageToDataUrl(image) {
    await image.decode();
    const canvas = document.createElement("canvas");
    canvas.width = image.naturalWidth;
    canvas.height = image.naturalHeight;
    const context = canvas.getContext("2d");
    if (!context) throw new Error("Could not prepare an image for export.");
    context.drawImage(image, 0, 0);
    return canvas.toDataURL("image/png");
  }

  async function exportBagAsImage() {
    const windows = Array.from(bag.querySelectorAll(".bag-window"));
    const windowClasses = windows.map((windowElement) => ({
      selected: windowElement.classList.contains("is-selected"),
      dropTarget: windowElement.classList.contains("is-drop-target"),
    }));
    windows.forEach((windowElement) => {
      windowElement.classList.remove("is-selected", "is-drop-target");
    });

    let clone;
    try {
      const sourceElements = [bag, ...bag.querySelectorAll("*")];
      clone = bag.cloneNode(true);
      const cloneElements = [clone, ...clone.querySelectorAll("*")];
      sourceElements.forEach((source, index) => {
        applyComputedStyles(source, cloneElements[index]);
        addPseudoElement(source, cloneElements[index], "::before", "before");
        addPseudoElement(source, cloneElements[index], "::after", "after");
      });
    } finally {
      windows.forEach((windowElement, index) => {
        windowElement.classList.toggle("is-selected", windowClasses[index].selected);
        windowElement.classList.toggle(
          "is-drop-target",
          windowClasses[index].dropTarget,
        );
      });
    }

    if (bag.dataset.renderStyle === "classic") {
      clone
        .querySelectorAll(".bag-art, .bag-art-tint")
        .forEach((art) => art.remove());
    }
    const images = Array.from(clone.querySelectorAll("img"));
    const imageData = await Promise.all(images.map(imageToDataUrl));
    images.forEach((image, index) => {
      image.removeAttribute("srcset");
      image.src = imageData[index];
    });
    const bagArtImage = clone.querySelector(".bag-art");
    if (bagArtImage) {
      const bagArtSource = `url("${bagArtImage.src}")`;
      clone.style.setProperty(
        "--bag-art-source",
        bagArtSource,
      );
      const tint = clone.querySelector(".bag-art-tint");
      tint?.style.setProperty("mask-image", bagArtSource);
      tint?.style.setProperty("-webkit-mask-image", bagArtSource);
    }

    clone
      .querySelectorAll(
        ".window-move-handle, .window-resize-handle, .decoration-remove, .decoration-resize, .exterior-accessory-remove",
      )
      .forEach((control) => control.remove());
    clone
      .querySelectorAll(".bag-window")
      .forEach((windowElement) =>
        windowElement.classList.remove("is-selected", "is-drop-target"),
      );

    const padding = 24;
    const width = bag.offsetWidth + padding * 2;
    const height = bag.offsetHeight + padding * 2;
    const wrapper = document.createElement("div");
    wrapper.setAttribute("xmlns", "http://www.w3.org/1999/xhtml");
    wrapper.style.cssText = [
      "display:flex",
      "align-items:center",
      "justify-content:center",
      `width:${width}px`,
      `height:${height}px`,
      "overflow:visible",
    ].join(";");
    clone.style.margin = `${padding}px`;
    wrapper.append(clone);

    const svgNamespace = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNamespace, "svg");
    svg.setAttribute("width", String(width));
    svg.setAttribute("height", String(height));
    svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
    const foreignObject = document.createElementNS(
      svgNamespace,
      "foreignObject",
    );
    foreignObject.setAttribute("width", "100%");
    foreignObject.setAttribute("height", "100%");
    foreignObject.append(wrapper);
    svg.append(foreignObject);

    const svgUrl = URL.createObjectURL(
      new Blob([new XMLSerializer().serializeToString(svg)], {
        type: "image/svg+xml;charset=utf-8",
      }),
    );
    const download = document.createElement("a");
    download.href = svgUrl;
    download.download = `ita-bag-${bag.dataset.shape}.svg`;
    download.click();
    window.setTimeout(() => URL.revokeObjectURL(svgUrl), 1000);
    announce("Your bag image has been downloaded as an SVG.");
  }

  function createAccessoryIcon(item, className) {
    const icon = document.createElement("span");
    icon.className = className;
    icon.setAttribute("aria-hidden", "true");
    if (!item.image) {
      icon.textContent = item.emoji;
      return icon;
    }

    const image = document.createElement("img");
    image.src = item.image;
    image.alt = "";
    image.addEventListener(
      "error",
      () => {
        icon.textContent = item.emoji;
        announce(`${item.name} image failed to load; showing its emoji instead.`);
      },
      { once: true },
    );
    icon.append(image);
    return icon;
  }

  function updateCount() {
    const count = bag.querySelectorAll(
      ".decoration, .exterior-accessory",
    ).length;
    itemCount.textContent = `${count} ${count === 1 ? "item" : "items"}`;
  }

  function setDecorationPosition(decoration, index, windowElement) {
    const layer = getWindowDecorations(windowElement);
    const layout = bag.dataset.layout || "classic";
    const windowCount = getWindows().length;
    const multiPlacements = {
      classic: {
        x: [8, 55, 30, 60, 12, 52, 35, 68],
        y: [8, 8, 42, 42, 68, 68, 18, 55],
      },
      grid: {
        x: [8, 40, 72, 8, 40, 72, 8, 40],
        y: [8, 8, 8, 48, 48, 48, 78, 78],
      },
      collage: {
        x: [16, 62, 34, 55, 10, 48, 25, 68],
        y: [8, 18, 36, 45, 64, 58, 12, 72],
      },
    };
    let positions = windowCount === 1 ? placements[layout] : multiPlacements[layout];
    if (windowElement.dataset.windowShape === "heart" && windowCount === 1) {
      positions = decoration.classList.contains("decoration--photocards")
        ? heartPhotocardPlacements
        : heartPlacements;
    } else if (
      windowElement.dataset.windowShape === "round" &&
      windowCount === 1
    ) {
      positions = roundPlacements;
    }

    const maxLeft = Math.max(
      0,
      ((layer.clientWidth - decoration.offsetWidth) / layer.clientWidth) * 100,
    );
    const maxTop = Math.max(
      0,
      ((layer.clientHeight - decoration.offsetHeight) / layer.clientHeight) * 100,
    );
    const candidates = [];
    for (let offset = 0; offset < positions.x.length; offset++) {
      const positionIndex = (index + offset) % positions.x.length;
      candidates.push([
        Math.min(maxLeft, positions.x[positionIndex]),
        Math.min(maxTop, positions.y[positionIndex]),
      ]);
    }

    for (let top = 4; top <= maxTop; top += 4) {
      for (let left = 4; left <= maxLeft; left += 4) {
        candidates.push([left, top]);
      }
    }

    for (const [left, top] of candidates) {
      if (
        isPositionInsideWindow(
          decoration,
          (left / 100) * layer.clientWidth,
          (top / 100) * layer.clientHeight,
          windowElement,
        )
      ) {
        decoration.style.left = `${left}%`;
        decoration.style.top = `${top}%`;
        return;
      }
    }

    decoration.style.left = "50%";
    decoration.style.top = "50%";
  }

  function isPositionInsideWindow(decoration, left, top, windowElement) {
    const layer = getWindowDecorations(windowElement);
    const width = layer.clientWidth;
    const height = layer.clientHeight;
    const itemWidth = decoration.offsetWidth;
    const itemHeight = decoration.offsetHeight;
    const xSamples = [left + 1, left + itemWidth / 2, left + itemWidth - 1];
    const ySamples = [top + 1, top + itemHeight / 2, top + itemHeight - 1];
    const shape = windowElement.dataset.windowShape;

    if (shape === "round") {
      return xSamples.every((x) =>
        ySamples.every(
          (y) =>
            ((x - width / 2) / (width / 2)) ** 2 +
              ((y - height / 2) / (height / 2)) ** 2 <=
            1,
        ),
      );
    }

    if (shape !== "heart") return true;

    const outline = [
      [50, 96], [43, 88], [34, 79], [25, 69], [17, 59], [10, 49],
      [6, 41], [4, 34], [5, 27], [9, 21], [15, 16], [22, 14],
      [29, 14], [36, 17], [42, 22], [47, 29], [50, 35], [53, 29],
      [58, 22], [64, 17], [71, 14], [78, 14], [85, 16], [91, 21],
      [95, 27], [96, 34], [94, 41], [90, 49], [83, 59], [75, 69],
      [66, 79], [57, 88],
    ];

    function containsPoint(x, y) {
      const normalizedX = (x / width) * 100;
      const normalizedY = (y / height) * 100;
      let inside = false;

      for (let i = 0, j = outline.length - 1; i < outline.length; j = i++) {
        const [xi, yi] = outline[i];
        const [xj, yj] = outline[j];
        const crosses = (yi > normalizedY) !== (yj > normalizedY);
        if (
          crosses &&
          normalizedX < ((xj - xi) * (normalizedY - yi)) / (yj - yi) + xi
        ) {
          inside = !inside;
        }
      }

      return inside;
    }

    return xSamples.every((x) => ySamples.every((y) => containsPoint(x, y)));
  }

  function arrangeDecorations(targetWindow = null) {
    const windows = targetWindow ? [targetWindow] : getWindows();
    windows.forEach((windowElement) => {
      Array.from(getWindowDecorations(windowElement).children).forEach(
        (decoration, index) => {
          setDecorationPosition(decoration, index, windowElement);
        },
      );
    });
  }

  function fitDecorationsInWindow(windowElement) {
    const layer = getWindowDecorations(windowElement);
    Array.from(layer.children).forEach((decoration, index) => {
      const maxLeft = Math.max(0, layer.clientWidth - decoration.offsetWidth);
      const maxTop = Math.max(0, layer.clientHeight - decoration.offsetHeight);
      const left = Math.min(maxLeft, decoration.offsetLeft);
      const top = Math.min(maxTop, decoration.offsetTop);

      if (isPositionInsideWindow(decoration, left, top, windowElement)) {
        decoration.style.left = `${left}px`;
        decoration.style.top = `${top}px`;
      } else {
        setDecorationPosition(decoration, index, windowElement);
      }
    });
  }

  function canPlaceWindowAt(windowElement, left, top, width, height) {
    const bodyWidth = bagBody.clientWidth;
    const bodyHeight = bagBody.clientHeight;

    if (
      left < 0 ||
      top < 0 ||
      left + width > bodyWidth ||
      top + height > bodyHeight
    ) {
      return false;
    }

    return getWindows().every((otherWindow) => {
      if (otherWindow === windowElement) return true;
      const otherLeft = otherWindow.offsetLeft;
      const otherTop = otherWindow.offsetTop;
      const otherRight = otherLeft + otherWindow.offsetWidth;
      const otherBottom = otherTop + otherWindow.offsetHeight;
      return (
        left + width <= otherLeft ||
        otherRight <= left ||
        top + height <= otherTop ||
        otherBottom <= top
      );
    });
  }

  function setWindowGeometry(windowElement, left, top, width, height) {
    const bodyWidth = bagBody.clientWidth;
    const bodyHeight = bagBody.clientHeight;
    windowElement.style.boxSizing = "border-box";
    windowElement.style.right = "auto";
    windowElement.style.bottom = "auto";
    windowElement.style.left = `${(left / bodyWidth) * 100}%`;
    windowElement.style.top = `${(top / bodyHeight) * 100}%`;
    windowElement.style.width = `${(width / bodyWidth) * 100}%`;
    windowElement.style.height = `${(height / bodyHeight) * 100}%`;
  }

  function moveWindowTo(windowElement, targetLeft, targetTop) {
    const width = windowElement.offsetWidth;
    const height = windowElement.offsetHeight;
    const maxLeft = Math.max(0, bagBody.clientWidth - width);
    const maxTop = Math.max(0, bagBody.clientHeight - height);
    const startLeft = windowElement.offsetLeft;
    const startTop = windowElement.offsetTop;
    const endLeft = Math.min(maxLeft, Math.max(0, targetLeft));
    const endTop = Math.min(maxTop, Math.max(0, targetTop));
    const distance = Math.max(
      Math.abs(endLeft - startLeft),
      Math.abs(endTop - startTop),
    );
    const steps = Math.max(1, Math.ceil(distance / 2));
    let left = startLeft;
    let top = startTop;

    for (let step = 1; step <= steps; step++) {
      const progress = step / steps;
      const candidateLeft = startLeft + (endLeft - startLeft) * progress;
      const candidateTop = startTop + (endTop - startTop) * progress;
      if (
        !canPlaceWindowAt(
          windowElement,
          candidateLeft,
          candidateTop,
          width,
          height,
        )
      ) {
        break;
      }
      left = candidateLeft;
      top = candidateTop;
    }

    if (left === startLeft && top === startTop) return false;
    setWindowGeometry(windowElement, left, top, width, height);
    return true;
  }

  function resizeWindowTo(windowElement, width, height) {
    const bodyWidth = bagBody.clientWidth;
    const bodyHeight = bagBody.clientHeight;
    const left = windowElement.offsetLeft;
    const top = windowElement.offsetTop;
    let maxWidth = Math.max(1, bodyWidth - left);
    let maxHeight = Math.max(1, bodyHeight - top);
    const decorations = Array.from(
      getWindowDecorations(windowElement).children,
    );
    const containmentScale =
      windowElement.dataset.windowShape === "heart"
        ? 3
        : windowElement.dataset.windowShape === "round"
          ? 1.6
          : 1.25;
    const minWidth = Math.min(
      maxWidth,
      Math.max(
        56,
        ...decorations.map(
          (decoration) => decoration.offsetWidth * containmentScale,
        ),
      ),
    );
    const minHeight = Math.min(
      maxHeight,
      Math.max(
        56,
        ...decorations.map(
          (decoration) => decoration.offsetHeight * containmentScale,
        ),
      ),
    );
    let boundedWidth = Math.min(maxWidth, Math.max(minWidth, width));
    let boundedHeight = Math.min(maxHeight, Math.max(minHeight, height));

    getWindows().forEach((otherWindow) => {
      if (otherWindow === windowElement) return;
      const otherLeft = otherWindow.offsetLeft;
      const otherTop = otherWindow.offsetTop;
      const otherRight = otherLeft + otherWindow.offsetWidth;
      const otherBottom = otherTop + otherWindow.offsetHeight;
      const overlapsVertically =
        top < otherBottom && top + boundedHeight > otherTop;
      if (
        overlapsVertically &&
        otherLeft >= left &&
        otherLeft < left + boundedWidth
      ) {
        maxWidth = Math.max(1, otherLeft - left);
        boundedWidth = Math.min(boundedWidth, maxWidth);
      }

      const overlapsHorizontally =
        left < otherRight && left + boundedWidth > otherLeft;
      if (
        overlapsHorizontally &&
        otherTop >= top &&
        otherTop < top + boundedHeight
      ) {
        maxHeight = Math.max(1, otherTop - top);
        boundedHeight = Math.min(boundedHeight, maxHeight);
      }
    });

    while (
      !canPlaceWindowAt(
        windowElement,
        left,
        top,
        boundedWidth,
        boundedHeight,
      ) &&
      (boundedWidth > 1 || boundedHeight > 1)
    ) {
      boundedWidth = Math.max(1, boundedWidth - 1);
      boundedHeight = Math.max(1, boundedHeight - 1);
    }
    setWindowGeometry(windowElement, left, top, boundedWidth, boundedHeight);
  }

  function removeDecoration(decoration, name) {
    decoration.remove();
    updateCount();
    announce(`${name} removed from your bag.`);
  }

  function resizeDecorationTo(
    decoration,
    windowElement,
    width,
    height,
    aspectRatio,
  ) {
    const layer = getWindowDecorations(windowElement);
    const left = decoration.offsetLeft;
    const top = decoration.offsetTop;
    const currentWidth = decoration.offsetWidth;
    const currentHeight = decoration.offsetHeight;
    const widthChange = Math.abs(width - currentWidth) / aspectRatio;
    const heightChange = Math.abs(height - currentHeight);
    const requestedHeight =
      widthChange > heightChange ? width / aspectRatio : height;
    const maxHeight = Math.min(
      layer.clientHeight - top,
      (layer.clientWidth - left) / aspectRatio,
    );
    const minHeight = Math.min(24, maxHeight);
    let boundedHeight = Math.min(
      maxHeight,
      Math.max(minHeight, requestedHeight),
    );
    const originalWidth = decoration.style.width;
    const originalHeight = decoration.style.height;
    const style = getComputedStyle(decoration);
    const borderWidth =
      parseFloat(style.borderLeftWidth) + parseFloat(style.borderRightWidth);
    const borderHeight =
      parseFloat(style.borderTopWidth) + parseFloat(style.borderBottomWidth);

    while (true) {
      const boundedWidth = boundedHeight * aspectRatio;
      decoration.style.width = `${Math.max(0, boundedWidth - borderWidth)}px`;
      decoration.style.height = `${Math.max(0, boundedHeight - borderHeight)}px`;
      if (isPositionInsideWindow(decoration, left, top, windowElement)) {
        return true;
      }
      if (boundedHeight <= minHeight) break;
      boundedHeight = Math.max(minHeight, boundedHeight - 2);
    }

    decoration.style.width = originalWidth;
    decoration.style.height = originalHeight;
    return false;
  }

  function makeDraggable(decoration, name) {
    const resizeHandle = decoration.querySelector(".decoration-resize");
    let sourceWindow = null;
    let currentWindow = null;
    let pointerStartX = 0;
    let pointerStartY = 0;
    let grabOffsetX = 0;
    let grabOffsetY = 0;
    let moved = false;

    decoration.addEventListener("pointerdown", (event) => {
      if (event.button !== 0 || event.target.closest("button")) return;
      event.preventDefault();
      currentWindow = decoration.closest(".bag-window");
      sourceWindow = currentWindow;
      pointerStartX = event.clientX;
      pointerStartY = event.clientY;
      const bounds = decoration.getBoundingClientRect();
      const layer = getWindowDecorations(currentWindow);
      const layerBounds = layer.getBoundingClientRect();
      grabOffsetX =
        ((event.clientX - bounds.left) * layer.clientWidth) / layerBounds.width;
      grabOffsetY =
        ((event.clientY - bounds.top) * layer.clientHeight) / layerBounds.height;
      moved = false;
      decoration.setPointerCapture(event.pointerId);
    });

    decoration.addEventListener("pointermove", (event) => {
      if (!decoration.hasPointerCapture(event.pointerId)) return;
      moved ||=
        Math.abs(event.clientX - pointerStartX) +
          Math.abs(event.clientY - pointerStartY) >
        2;
      const target = document
        .elementFromPoint(event.clientX, event.clientY)
        ?.closest(".bag-window");
      if (!target || !bagBody.contains(target)) return;
      const layer = getWindowDecorations(target);
      const layerBounds = layer.getBoundingClientRect();
      const scaleX = layer.clientWidth / layerBounds.width || 1;
      const scaleY = layer.clientHeight / layerBounds.height || 1;
      const maxLeft = Math.max(0, layer.clientWidth - decoration.offsetWidth);
      const maxTop = Math.max(0, layer.clientHeight - decoration.offsetHeight);
      const left = Math.min(
        maxLeft,
        Math.max(0, (event.clientX - layerBounds.left) * scaleX - grabOffsetX),
      );
      const top = Math.min(
        maxTop,
        Math.max(0, (event.clientY - layerBounds.top) * scaleY - grabOffsetY),
      );
      if (!isPositionInsideWindow(decoration, left, top, target)) return;
      if (target !== currentWindow) {
        layer.append(decoration);
        currentWindow = target;
        selectWindow(target, false);
      }
      getWindows().forEach((windowElement) => {
        windowElement.classList.toggle(
          "is-drop-target",
          windowElement === target && target !== sourceWindow,
        );
      });
      decoration.style.left = `${left}px`;
      decoration.style.top = `${top}px`;
      decoration.style.zIndex = "3";
      if (moved) event.preventDefault();
    });

    decoration.addEventListener("pointerup", (event) => {
      if (decoration.hasPointerCapture(event.pointerId)) {
        decoration.releasePointerCapture(event.pointerId);
      }
      getWindows().forEach((windowElement) =>
        windowElement.classList.remove("is-drop-target"),
      );
      if (!moved) return;
      if (currentWindow !== sourceWindow) {
        const index = getWindows().indexOf(currentWindow) + 1;
        announce(`${name} moved to Window ${index}.`);
      } else {
        announce(`${name} moved.`);
      }
    });

    decoration.addEventListener("pointercancel", (event) => {
      if (decoration.hasPointerCapture(event.pointerId)) {
        decoration.releasePointerCapture(event.pointerId);
      }
      getWindows().forEach((windowElement) =>
        windowElement.classList.remove("is-drop-target"),
      );
    });

    decoration.addEventListener("keydown", (event) => {
      if (event.target !== decoration) return;
      const windowElement = decoration.closest(".bag-window");
      const layer = getWindowDecorations(windowElement);
      const step = event.shiftKey ? 12 : 5;
      const maxLeft = Math.max(0, layer.clientWidth - decoration.offsetWidth);
      const maxTop = Math.max(0, layer.clientHeight - decoration.offsetHeight);
      let left = decoration.offsetLeft;
      let top = decoration.offsetTop;

      switch (event.key) {
        case "ArrowLeft":
          left -= step;
          break;
        case "ArrowRight":
          left += step;
          break;
        case "ArrowUp":
          top -= step;
          break;
        case "ArrowDown":
          top += step;
          break;
        case "Delete":
        case "Backspace":
          event.preventDefault();
          removeDecoration(decoration, name);
          return;
        default:
          return;
      }

      event.preventDefault();
      left = Math.min(maxLeft, Math.max(0, left));
      top = Math.min(maxTop, Math.max(0, top));
      if (!isPositionInsideWindow(decoration, left, top, windowElement)) return;
      decoration.style.left = `${left}px`;
      decoration.style.top = `${top}px`;
      decoration.style.zIndex = "3";
      announce(`${name} moved.`);
    });

    let resizeStart = null;
    resizeHandle.addEventListener("pointerdown", (event) => {
      if (event.button !== 0) return;
      event.preventDefault();
      event.stopPropagation();
      const windowElement = decoration.closest(".bag-window");
      const layer = getWindowDecorations(windowElement);
      const bounds = layer.getBoundingClientRect();
      const decorationBounds = decoration.getBoundingClientRect();
      resizeStart = {
        x: event.clientX,
        y: event.clientY,
        width: decoration.offsetWidth,
        height: decoration.offsetHeight,
        aspectRatio: decorationBounds.width / decorationBounds.height,
        scaleX: layer.clientWidth / bounds.width || 1,
        scaleY: layer.clientHeight / bounds.height || 1,
      };
      resizeHandle.setPointerCapture(event.pointerId);
    });
    resizeHandle.addEventListener("pointermove", (event) => {
      if (
        !resizeStart ||
        !resizeHandle.hasPointerCapture(event.pointerId)
      ) {
        return;
      }
      const windowElement = decoration.closest(".bag-window");
      resizeDecorationTo(
        decoration,
        windowElement,
        resizeStart.width +
          (event.clientX - resizeStart.x) / resizeStart.scaleX,
        resizeStart.height +
          (event.clientY - resizeStart.y) / resizeStart.scaleY,
        resizeStart.aspectRatio,
      );
      event.preventDefault();
    });
    resizeHandle.addEventListener("pointerup", (event) => {
      if (resizeHandle.hasPointerCapture(event.pointerId)) {
        resizeHandle.releasePointerCapture(event.pointerId);
      }
      if (!resizeStart) return;
      resizeStart = null;
      announce(`${name} resized.`);
    });
    resizeHandle.addEventListener("pointercancel", (event) => {
      if (resizeHandle.hasPointerCapture(event.pointerId)) {
        resizeHandle.releasePointerCapture(event.pointerId);
      }
      resizeStart = null;
    });
    resizeHandle.addEventListener("keydown", (event) => {
      const step = event.shiftKey ? 12 : 5;
      let width = decoration.offsetWidth;
      let height = decoration.offsetHeight;

      switch (event.key) {
        case "ArrowLeft":
          width -= step;
          break;
        case "ArrowRight":
          width += step;
          break;
        case "ArrowUp":
          height -= step;
          break;
        case "ArrowDown":
          height += step;
          break;
        default:
          return;
      }

      event.preventDefault();
      const windowElement = decoration.closest(".bag-window");
      const bounds = decoration.getBoundingClientRect();
      if (
        resizeDecorationTo(
          decoration,
          windowElement,
          width,
          height,
          bounds.width / bounds.height,
        )
      ) {
        announce(`${name} resized.`);
      }
    });
  }

  function addDecoration(item, category) {
    const decoration = document.createElement("div");
    const removeButton = document.createElement("button");
    const resizeHandle = document.createElement("button");
    const id = `decoration-${nextDecorationId++}`;

    decoration.className = `decoration decoration--${category}`;
    if (item.image) decoration.classList.add("decoration--image");
    decoration.id = id;
    decoration.tabIndex = 0;
    decoration.setAttribute("role", "group");
    decoration.setAttribute(
      "aria-label",
      `${item.name}. Drag between windows or use arrow keys to move. Press Delete to remove.`,
    );
    const icon = createAccessoryIcon(item, "decoration-emoji");
    removeButton.className = "decoration-remove";
    removeButton.type = "button";
    removeButton.setAttribute("aria-label", `Remove ${item.name}`);
    removeButton.textContent = "×";
    removeButton.addEventListener("click", () =>
      removeDecoration(decoration, item.name),
    );
    resizeHandle.className = "decoration-resize";
    resizeHandle.type = "button";
    resizeHandle.setAttribute(
      "aria-label",
      `Resize ${item.name}. Drag or use arrow keys.`,
    );

    decoration.append(icon, removeButton, resizeHandle);
    const layer = getWindowDecorations(activeWindow);
    layer.append(decoration);
    makeDraggable(decoration, item.name);
    resizeWindowTo(
      activeWindow,
      activeWindow.offsetWidth,
      activeWindow.offsetHeight,
    );
    setDecorationPosition(decoration, layer.children.length - 1, activeWindow);
    fitDecorationsInWindow(activeWindow);
    updateCount();
    announce(`${item.name} added to your bag.`);
  }

  function renderAccessoryOptions(category) {
    accessoryOptions.replaceChildren();
    accessorySets[category].forEach((item) => {
      const option = document.createElement("button");
      const name = document.createElement("span");

      option.className = "accessory-option";
      option.type = "button";
      const icon = createAccessoryIcon(item, "accessory-option-emoji");
      name.textContent = item.name;
      option.append(icon, name);
      option.addEventListener("click", () => addDecoration(item, category));
      accessoryOptions.append(option);
    });
  }

  function addExteriorAccessory(item, category) {
    const accessory = document.createElement("div");
    const removeButton = document.createElement("button");
    const count = bagExterior.querySelectorAll(
      `.exterior-accessory[data-category="${category}"]`,
    ).length;

    accessory.className = `exterior-accessory exterior-accessory--${category}`;
    if (item.image) accessory.classList.add("has-art");
    accessory.id = `exterior-accessory-${nextExteriorAccessoryId++}`;
    accessory.dataset.category = category;
    if (item.design) accessory.dataset.design = item.design;
    accessory.setAttribute("role", "group");
    accessory.setAttribute("aria-label", `${item.name}, outside of the bag`);
    const iconCount =
      item.image && (category === "wings" || category === "ears")
        ? 1
        : category === "wings" || category === "ears"
          ? 2
          : 1;
    Array.from({ length: iconCount }).forEach((_, index) => {
      if (category === "ears" && !item.image) {
        const icon = document.createElement("span");
        const side = index === 0 ? "left" : "right";
        icon.className = `exterior-ear exterior-ear--${side}`;
        icon.setAttribute("aria-hidden", "true");
        accessory.append(icon);
      } else {
        accessory.append(
          createAccessoryIcon(item, "exterior-accessory-icon"),
        );
      }
    });

    removeButton.className = "exterior-accessory-remove";
    removeButton.type = "button";
    removeButton.setAttribute("aria-label", `Remove ${item.name}`);
    removeButton.textContent = "×";
    removeButton.addEventListener("click", () => {
      accessory.remove();
      updateCount();
      announce(`${item.name} removed from the outside of your bag.`);
    });
    accessory.append(removeButton);

    if (category === "keychains") {
      const positions = [
        { left: "7%", top: "38%" },
        { left: "93%", top: "38%" },
        { left: "7%", top: "58%" },
        { left: "93%", top: "58%" },
      ];
      Object.assign(accessory.style, positions[count % positions.length]);
    } else if (category === "ears") {
      Object.assign(accessory.style, {
        left: item.image ? "50%" : `${count % 2 === 0 ? 38 : 62}%`,
        top: "9%",
      });
    } else {
      Object.assign(accessory.style, {
        left: item.image ? "50%" : "0",
        top: item.image
          ? `${92 + (count % 2) * 4}%`
          : `${52 + (count % 3) * 9}%`,
      });
    }

    bagExterior.append(accessory);
    updateCount();
    announce(`${item.name} added to the outside of your bag.`);
  }

  function renderExteriorAccessoryOptions(category) {
    exteriorAccessoryOptions.replaceChildren();
    exteriorAccessorySets[category].forEach((item) => {
      const option = document.createElement("button");
      const name = document.createElement("span");

      option.className = "accessory-option";
      option.type = "button";
      const icon = createAccessoryIcon(item, "accessory-option-emoji");
      name.textContent = item.name;
      option.append(icon, name);
      option.addEventListener("click", () =>
        addExteriorAccessory(item, category),
      );
      exteriorAccessoryOptions.append(option);
    });
  }

  function updateWindowLabel(windowElement) {
    const shapeName = windowShapeNames[windowElement.dataset.windowShape];
    const tintName = windowElement.dataset.tint;
    windowElement.setAttribute(
      "aria-label",
      `${shapeName} ${tintName} display window`,
    );
  }

  function syncWindowControls() {
    document.querySelectorAll(".window-shape-choice").forEach((button) => {
      const selected =
        button.dataset.windowShape === activeWindow.dataset.windowShape;
      button.classList.toggle("is-selected", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
    document.querySelectorAll(".window-tint-choice").forEach((button) => {
      const selected = button.dataset.tint === activeWindow.dataset.tint;
      button.classList.toggle("is-selected", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
  }

  function renderWindowTabs() {
    windowTabs.replaceChildren();
    getWindows().forEach((windowElement, index) => {
      const button = document.createElement("button");
      const selected = windowElement === activeWindow;
      button.className = `window-tab${selected ? " is-selected" : ""}`;
      button.type = "button";
      button.dataset.windowId = windowElement.dataset.windowId;
      button.setAttribute("aria-pressed", String(selected));
      button.textContent = `Window ${index + 1}`;
      button.addEventListener("click", () => selectWindow(windowElement));
      windowTabs.append(button);
    });
  }

  function updateWindowLayout() {
    const windows = getWindows();
    const count = windows.length;
    const positions = windowPositions[count];
    if (count !== previousWindowCount) {
      windows.forEach((windowElement) => {
        [
          "box-sizing",
          "top",
          "right",
          "bottom",
          "left",
          "width",
          "height",
        ].forEach((property) => windowElement.style.removeProperty(property));
      });
      previousWindowCount = count;
    }
    bag.dataset.windowCount = String(count);
    windows.forEach((windowElement, index) => {
      windowElement.dataset.position = positions[index];
      windowElement
        .querySelector(".window-move-handle")
        .setAttribute(
          "aria-label",
          `Move window ${index + 1}. Drag or use arrow keys to rearrange.`,
        );
      windowElement
        .querySelector(".window-resize-handle")
        .setAttribute(
          "aria-label",
          `Resize window ${index + 1}. Drag or use arrow keys to resize.`,
        );
      windowElement.classList.toggle(
        "is-selected",
        windowElement === activeWindow,
      );
      updateWindowLabel(windowElement);
    });
    addWindowButton.disabled = count >= maxWindows;
    removeWindowButton.disabled = count <= 1;
    renderWindowTabs();
    syncWindowControls();
  }

  function selectWindow(windowElement, shouldAnnounce = true) {
    activeWindow = windowElement;
    getWindows().forEach((candidate) => {
      candidate.classList.toggle("is-selected", candidate === activeWindow);
    });
    renderWindowTabs();
    syncWindowControls();
    if (shouldAnnounce) {
      const index = getWindows().indexOf(activeWindow) + 1;
      announce(`Window ${index} selected.`);
    }
  }

  function bindWindowSelection(windowElement) {
    windowElement.addEventListener("click", (event) => {
      if (event.target.closest(".decoration-remove")) return;
      selectWindow(windowElement, false);
    });

    const moveHandle = windowElement.querySelector(".window-move-handle");
    let moveStart = null;
    windowElement.addEventListener("pointerdown", (event) => {
      if (event.button !== 0) return;
      const target = event.target;
      if (
        target.closest(".window-resize-handle") ||
        target.closest(".decoration")
      ) {
        return;
      }
      if (
        !target.closest(".window-move-handle") &&
        target !== windowElement &&
        target !== getWindowDecorations(windowElement)
      ) {
        return;
      }

      event.preventDefault();
      selectWindow(windowElement, false);
      const bagBounds = bag.getBoundingClientRect();
      moveStart = {
        x: event.clientX,
        y: event.clientY,
        left: windowElement.offsetLeft,
        top: windowElement.offsetTop,
        scaleX: bagBounds.width / bag.offsetWidth || 1,
        scaleY: bagBounds.height / bag.offsetHeight || 1,
        moved: false,
      };
      windowElement.setPointerCapture(event.pointerId);
    });
    windowElement.addEventListener("pointermove", (event) => {
      if (!moveStart || !windowElement.hasPointerCapture(event.pointerId)) return;
      const moved = moveWindowTo(
        windowElement,
        moveStart.left + (event.clientX - moveStart.x) / moveStart.scaleX,
        moveStart.top + (event.clientY - moveStart.y) / moveStart.scaleY,
      );
      moveStart.moved ||= moved;
      moveStart.x = event.clientX;
      moveStart.y = event.clientY;
      moveStart.left = windowElement.offsetLeft;
      moveStart.top = windowElement.offsetTop;
      if (moved) event.preventDefault();
    });
    windowElement.addEventListener("pointerup", (event) => {
      if (windowElement.hasPointerCapture(event.pointerId)) {
        windowElement.releasePointerCapture(event.pointerId);
      }
      if (!moveStart) return;
      const moved = moveStart.moved;
      moveStart = null;
      if (moved) announce("Window moved.");
    });
    windowElement.addEventListener("pointercancel", (event) => {
      if (windowElement.hasPointerCapture(event.pointerId)) {
        windowElement.releasePointerCapture(event.pointerId);
      }
      moveStart = null;
    });
    moveHandle.addEventListener("keydown", (event) => {
      const step = event.shiftKey ? 16 : 8;
      let left = windowElement.offsetLeft;
      let top = windowElement.offsetTop;

      switch (event.key) {
        case "ArrowLeft":
          left -= step;
          break;
        case "ArrowRight":
          left += step;
          break;
        case "ArrowUp":
          top -= step;
          break;
        case "ArrowDown":
          top += step;
          break;
        default:
          return;
      }

      event.preventDefault();
      const moved = moveWindowTo(windowElement, left, top);
      if (moved) {
        announce("Window moved.");
      } else {
        announce("Windows cannot overlap or extend past the bag.");
      }
    });

    const handle = windowElement.querySelector(".window-resize-handle");
    let resizeStart = null;
    handle.addEventListener("pointerdown", (event) => {
      if (event.button !== 0) return;
      event.preventDefault();
      event.stopPropagation();
      selectWindow(windowElement, false);
      const bagBounds = bag.getBoundingClientRect();
      resizeStart = {
        x: event.clientX,
        y: event.clientY,
        width: windowElement.offsetWidth,
        height: windowElement.offsetHeight,
        scaleX: bagBounds.width / bag.offsetWidth || 1,
        scaleY: bagBounds.height / bag.offsetHeight || 1,
      };
      handle.setPointerCapture(event.pointerId);
    });
    handle.addEventListener("pointermove", (event) => {
      if (!resizeStart || !handle.hasPointerCapture(event.pointerId)) return;
      const width =
        resizeStart.width + (event.clientX - resizeStart.x) / resizeStart.scaleX;
      const height =
        resizeStart.height + (event.clientY - resizeStart.y) / resizeStart.scaleY;
      resizeWindowTo(windowElement, width, height);
      event.preventDefault();
    });
    handle.addEventListener("pointerup", (event) => {
      if (handle.hasPointerCapture(event.pointerId)) {
        handle.releasePointerCapture(event.pointerId);
      }
      if (!resizeStart) return;
      resizeStart = null;
      fitDecorationsInWindow(windowElement);
      announce("Window resized.");
    });
    handle.addEventListener("pointercancel", (event) => {
      if (handle.hasPointerCapture(event.pointerId)) {
        handle.releasePointerCapture(event.pointerId);
      }
      resizeStart = null;
      fitDecorationsInWindow(windowElement);
    });
    handle.addEventListener("keydown", (event) => {
      const step = event.shiftKey ? 16 : 8;
      let width = windowElement.offsetWidth;
      let height = windowElement.offsetHeight;

      switch (event.key) {
        case "ArrowLeft":
          width -= step;
          break;
        case "ArrowRight":
          width += step;
          break;
        case "ArrowUp":
          height -= step;
          break;
        case "ArrowDown":
          height += step;
          break;
        default:
          return;
      }

      event.preventDefault();
      resizeWindowTo(windowElement, width, height);
      fitDecorationsInWindow(windowElement);
      announce("Window resized.");
    });
  }

  function createWindow() {
    const windowElement = document.createElement("div");
    const layer = document.createElement("div");
    const moveHandle = document.createElement("button");
    const moveIcon = document.createElement("i");
    const resizeHandle = document.createElement("button");
    windowElement.className = "bag-window";
    windowElement.dataset.windowId = String(nextWindowId++);
    windowElement.dataset.windowShape = "rectangle";
    windowElement.dataset.tint = "clear";
    windowElement.setAttribute("aria-label", "Classic clear display window");
    layer.className = "decorations";
    moveHandle.className = "window-move-handle";
    moveHandle.type = "button";
    moveHandle.setAttribute(
      "aria-label",
      `Move window ${nextWindowId - 1}. Drag or use arrow keys to rearrange.`,
    );
    moveHandle.setAttribute("aria-describedby", "resize-help");
    moveIcon.className = "fa-solid fa-arrows-up-down-left-right";
    moveIcon.setAttribute("aria-hidden", "true");
    moveHandle.append(moveIcon);
    resizeHandle.className = "window-resize-handle";
    resizeHandle.type = "button";
    resizeHandle.setAttribute(
      "aria-label",
      `Resize window ${nextWindowId - 1}. Drag or use arrow keys to resize.`,
    );
    resizeHandle.setAttribute("aria-describedby", "resize-help");
    windowElement.append(layer, moveHandle, resizeHandle);
    bagBody.append(windowElement);
    bindWindowSelection(windowElement);
    activeWindow = windowElement;
    updateWindowLayout();
    arrangeDecorations();
    announce(`Window ${getWindows().length} added.`);
  }

  function removeSelectedWindow() {
    const windows = getWindows();
    if (windows.length <= 1) return;
    const activeIndex = windows.indexOf(activeWindow);
    const replacement = windows[activeIndex === 0 ? 1 : activeIndex - 1];
    activeWindow.remove();
    activeWindow = replacement;
    updateWindowLayout();
    arrangeDecorations();
    updateCount();
    announce(`Window removed. Window ${getWindows().indexOf(activeWindow) + 1} selected.`);
  }

  getWindows().forEach(bindWindowSelection);
  updateWindowLayout();
  addWindowButton.addEventListener("click", createWindow);
  removeWindowButton.addEventListener("click", removeSelectedWindow);

  document.querySelectorAll(".shape-choice").forEach((button) => {
    button.addEventListener("click", () => {
      const shape = button.dataset.shape;
      if (!shape || !shapeNamesByKey.has(shape)) return;
      bag.dataset.shape = shape;
      setBagIllustration(shape);
      updateBagLabel();
      document.querySelectorAll(".shape-choice").forEach((choice) => {
        const selected = choice === button;
        choice.classList.toggle("is-selected", selected);
        choice.setAttribute("aria-pressed", String(selected));
      });
      arrangeDecorations();
      announce(`${shapeNames[shape]} shape selected.`);
    });
  });

  document.querySelectorAll(".window-shape-choice").forEach((button) => {
    button.addEventListener("click", () => {
      const shape = button.dataset.windowShape;
      if (!["rectangle", "heart", "round"].includes(shape)) return;
      activeWindow.dataset.windowShape = shape;
      resizeWindowTo(
        activeWindow,
        activeWindow.offsetWidth,
        activeWindow.offsetHeight,
      );
      updateWindowLabel(activeWindow);
      syncWindowControls();
      arrangeDecorations(activeWindow);
      const shapeName = windowShapeNames[shape];
      announce(`${shapeName} window selected.`);
    });
  });

  document.querySelectorAll(".window-tint-choice").forEach((button) => {
    button.addEventListener("click", () => {
      const tint = button.dataset.tint;
      if (!["clear", "rose", "lilac"].includes(tint)) return;
      activeWindow.dataset.tint = tint;
      updateWindowLabel(activeWindow);
      syncWindowControls();
      announce(`${button.getAttribute("aria-label")} selected.`);
    });
  });

  function setBagColor(color) {
    bag.style.setProperty("--bag-color", color);
    updateBagTintStrength(color);
    document.querySelectorAll(".color-swatch[data-color]").forEach((swatch) => {
      const selected = swatch.dataset.color === color;
      swatch.classList.toggle("is-selected", selected);
      swatch.setAttribute("aria-pressed", String(selected));
    });
    document.getElementById("custom-color").value = color;
    updateBagLabel();
    announce("Bag color updated.");
  }

  document.querySelectorAll(".color-swatch").forEach((button) => {
    button.addEventListener("click", () => {
      if (button.dataset.color) setBagColor(button.dataset.color);
    });
  });

  document.getElementById("custom-color").addEventListener("input", (event) => {
    setBagColor(event.target.value);
  });

  document.querySelectorAll(".layout-choice").forEach((button) => {
    button.addEventListener("click", () => {
      const layout = button.dataset.layout;
      if (!layout || !placements[layout]) return;
      bag.dataset.layout = layout;
      document.querySelectorAll(".layout-choice").forEach((choice) => {
        const selected = choice === button;
        choice.classList.toggle("is-selected", selected);
        choice.setAttribute("aria-pressed", String(selected));
      });
      arrangeDecorations();
      announce(`${button.textContent.trim()} layout selected.`);
    });
  });

  document
    .querySelectorAll(".category-tab[data-category]")
    .forEach((button) => {
      button.addEventListener("click", () => {
        const category = button.dataset.category;
        if (!category || !accessorySets[category]) return;
        document
          .querySelectorAll(".category-tab[data-category]")
          .forEach((tab) => {
            const selected = tab === button;
            tab.classList.toggle("is-selected", selected);
            tab.setAttribute("aria-pressed", String(selected));
          });
        renderAccessoryOptions(category);
      });
    });

  document.querySelectorAll(".exterior-category-tab").forEach((button) => {
    button.addEventListener("click", () => {
      const category = button.dataset.exteriorCategory;
      if (!category || !exteriorAccessorySets[category]) return;
      document.querySelectorAll(".exterior-category-tab").forEach((tab) => {
        const selected = tab === button;
        tab.classList.toggle("is-selected", selected);
        tab.setAttribute("aria-pressed", String(selected));
      });
      renderExteriorAccessoryOptions(category);
    });
  });

  document.getElementById("clear-bag").addEventListener("click", () => {
    getWindows().forEach((windowElement) => {
      getWindowDecorations(windowElement).replaceChildren();
    });
    bagExterior.replaceChildren();
    updateCount();
    announce("All accessories cleared.");
  });

  exportImageButton.addEventListener("click", async () => {
    exportImageButton.disabled = true;
    exportImageButton.textContent = "Creating image…";
    try {
      await exportBagAsImage();
    } catch (error) {
      console.error("Could not export the bag image:", error);
      announce("Image export failed. Please try again.");
    } finally {
      exportImageButton.disabled = false;
      exportImageButton.textContent = "Export SVG";
    }
  });

  renderAccessoryOptions("pins");
  renderExteriorAccessoryOptions("keychains");
  updateCount();
}
