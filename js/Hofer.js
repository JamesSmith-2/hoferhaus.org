"use strict";

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#navigation");
if (menuButton && navigation) {
  const dropdowns = [...navigation.querySelectorAll(".nav-dropdown")];
  const hoverNavigation = window.matchMedia(
    "(min-width: 701px) and (hover: hover) and (pointer: fine)",
  );
  const closeTimers = new Map();
  const setExpanded = (item, expanded) => {
    window.clearTimeout(closeTimers.get(item));
    item.classList.toggle("is-open", expanded);
    item
      .querySelector(".nav-dropdown-toggle")
      .setAttribute("aria-expanded", String(expanded));
    item.querySelector(".nav-submenu").hidden = !expanded;
  };
  const closeDropdowns = () =>
    dropdowns.forEach((item) => setExpanded(item, false));
  const openDropdown = (item) => {
    dropdowns.forEach((other) => setExpanded(other, other === item));
  };
  dropdowns.forEach((item) => {
    const toggle = item.querySelector(".nav-dropdown-toggle");
    toggle.addEventListener("click", () => {
      if (toggle.getAttribute("aria-expanded") === "true")
        setExpanded(item, false);
      else openDropdown(item);
    });
    item.addEventListener("pointerenter", (event) => {
      if (hoverNavigation.matches && event.pointerType === "mouse")
        openDropdown(item);
    });
    item.addEventListener("pointerleave", (event) => {
      if (!hoverNavigation.matches || event.pointerType !== "mouse") return;
      closeTimers.set(
        item,
        window.setTimeout(() => {
          if (!item.contains(document.activeElement)) setExpanded(item, false);
        }, 180),
      );
    });
    item.addEventListener("focusout", () => {
      window.setTimeout(() => {
        if (
          !item.contains(document.activeElement) &&
          !(hoverNavigation.matches && item.matches(":hover"))
        )
          setExpanded(item, false);
      }, 0);
    });
    // The menu extends outside its parent, so keep it open when entered.
    item.querySelector(".nav-submenu").addEventListener("pointerenter", () => {
      window.clearTimeout(closeTimers.get(item));
    });
  });
  hoverNavigation.addEventListener("change", closeDropdowns);
  document.addEventListener("click", (event) => {
    if (!navigation.contains(event.target)) closeDropdowns();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      const openDropdown = dropdowns.find((item) =>
        item.classList.contains("is-open"),
      );
      if (openDropdown) {
        closeDropdowns();
        openDropdown.querySelector(".nav-dropdown-toggle").focus();
      } else if (menuButton.getAttribute("aria-expanded") === "true") {
        menuButton.setAttribute("aria-expanded", "false");
        navigation.classList.remove("is-open");
        menuButton.focus();
      }
    }
  });
  menuButton.addEventListener("click", () => {
    const expanded = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!expanded));
    navigation.classList.toggle("is-open", !expanded);
    if (expanded) closeDropdowns();
  });
  navigation.querySelectorAll("a").forEach((link) =>
    link.addEventListener("click", () => {
      menuButton.setAttribute("aria-expanded", "false");
      navigation.classList.remove("is-open");
      closeDropdowns();
    }),
  );
}

document
  .querySelector(".print-button")
  ?.addEventListener("click", () => window.print());

const search = document.querySelector("#site-search");
const results = document.querySelector("#search-results");
if (search && results && navigation) {
  const seen = new Set();
  const entries = [...navigation.querySelectorAll("a")].filter((link) => {
    if (link.hash || seen.has(link.href)) return false;
    seen.add(link.href);
    return true;
  });
  search.addEventListener("input", () => {
    const query = search.value.trim().toLowerCase();
    results.replaceChildren();
    results.hidden = !query;
    if (!query) return;
    const matches = entries.filter((link) =>
      `${link.textContent} ${link.pathname}`.toLowerCase().includes(query),
    );
    matches.forEach((link) => {
      const result = link.cloneNode(true);
      result.removeAttribute("aria-current");
      results.append(result);
    });
    if (!matches.length)
      results.textContent =
        "No matches yet. Try tomatoes, basil, garden, or butter.";
  });
  search.addEventListener("focus", () => {
    results.hidden = !search.value.trim();
  });
  document.addEventListener("click", (event) => {
    if (!event.target.closest(".site-search")) results.hidden = true;
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !results.hidden) {
      results.hidden = true;
      search.focus();
    }
  });
}

const heroCarousel = document.querySelector("[data-hero-carousel]");
if (heroCarousel) {
  const slides = [...heroCarousel.querySelectorAll("[data-hero-slide]")];
  const dots = [...heroCarousel.querySelectorAll("[data-hero-dot]")];
  const controls = heroCarousel.querySelector("[data-hero-controls]");
  const previous = heroCarousel.querySelector("[data-hero-prev]");
  const next = heroCarousel.querySelector("[data-hero-next]");
  const rotation = heroCarousel.querySelector("[data-hero-rotation]");
  if (
    slides.length > 1 &&
    slides.length === dots.length &&
    controls &&
    previous &&
    next
  ) {
    let index = 0;
    let timer;
    let hovered = false;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let paused = reducedMotion.matches;
    // Reserve equal space for matching text elements across all slides.
    // Recalculate when the viewport or web fonts change, never during rotation.
    const sizeSlides = () => {
      heroCarousel.classList.add("is-measuring");
      heroCarousel.style.removeProperty("--hero-copy-height");
      const copies = slides.map((slide) =>
        slide.querySelector(".hofer-slide-copy"),
      );
      const selectors = [".eyebrow", "h1, h2", "p:not(.eyebrow)", ".button"];
      const groups = selectors.map((selector) =>
        copies.map((copy) => copy.querySelector(selector)),
      );
      groups.flat().forEach((element) => {
        element.style.minHeight = "";
      });
      groups.forEach((group) => {
        const height = Math.ceil(
          Math.max(
            ...group.map((element) => element.getBoundingClientRect().height),
          ),
        );
        group.forEach((element) => {
          element.style.minHeight = `${height}px`;
        });
      });
      const height = Math.ceil(
        Math.max(...copies.map((copy) => copy.scrollHeight)),
      );
      heroCarousel.style.setProperty("--hero-copy-height", `${height}px`);
      heroCarousel.classList.remove("is-measuring");
    };
    let sizingFrame;
    const scheduleSizing = () => {
      window.cancelAnimationFrame(sizingFrame);
      sizingFrame = window.requestAnimationFrame(sizeSlides);
    };
    sizeSlides();
    window.addEventListener("resize", scheduleSizing);
    document.fonts?.ready.then(scheduleSizing);
    document.fonts?.addEventListener("loadingdone", scheduleSizing);
    const updateRotation = () => {
      window.clearInterval(timer);
      const running =
        !paused &&
        !hovered &&
        !document.hidden &&
        !heroCarousel.contains(document.activeElement);
      heroCarousel
        .querySelector("#hofer-slides")
        .setAttribute("aria-live", running ? "off" : "polite");
      if (rotation) rotation.textContent = paused ? "Play" : "Pause";
      if (running) timer = window.setInterval(() => showSlide(index + 1), 6000);
    };
    const showSlide = (requested) => {
      index = (requested + slides.length) % slides.length;
      slides.forEach((slide, i) => {
        slide.hidden = i !== index;
      });
      dots.forEach((dot, i) => {
        if (i === index) dot.setAttribute("aria-current", "true");
        else dot.removeAttribute("aria-current");
      });
    };
    previous.addEventListener("click", () => showSlide(index - 1));
    next.addEventListener("click", () => showSlide(index + 1));
    dots.forEach((dot, i) => dot.addEventListener("click", () => showSlide(i)));
    controls.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      showSlide(index + (event.key === "ArrowLeft" ? -1 : 1));
      dots[index].focus();
    });
    controls.hidden = false;
    heroCarousel.addEventListener("mouseenter", () => {
      hovered = true;
      updateRotation();
    });
    heroCarousel.addEventListener("mouseleave", () => {
      hovered = false;
      updateRotation();
    });
    heroCarousel.addEventListener("focusin", updateRotation);
    heroCarousel.addEventListener("focusout", () =>
      window.setTimeout(updateRotation, 0),
    );
    document.addEventListener("visibilitychange", updateRotation);
    reducedMotion.addEventListener("change", () => {
      paused = reducedMotion.matches;
      updateRotation();
    });
    rotation?.addEventListener("click", () => {
      paused = !paused;
      updateRotation();
    });
    updateRotation();
  }
}
