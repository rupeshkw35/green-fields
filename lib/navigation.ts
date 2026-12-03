let activeScrollFrame = 0;

export function getSectionId(href: string): string {
  if (href === "/") {
    return "home";
  }
  const hashIndex = href.indexOf("#");
  if (hashIndex !== -1) {
    return href.slice(hashIndex + 1);
  }
  return href.replace(/^\/+/, "");
}

export function smoothScrollToHref(href: string, headerOffset = 72): boolean {
  const sectionId = getSectionId(href);
  if (!sectionId) {
    return false;
  }

  const target = document.getElementById(sectionId);
  if (!target) {
    return false;
  }

  if (activeScrollFrame) {
    cancelAnimationFrame(activeScrollFrame);
    activeScrollFrame = 0;
  }

  const targetTop =
    sectionId === "home"
      ? 0
      : Math.max(
          target.getBoundingClientRect().top + window.scrollY - headerOffset,
          0
        );

  const nextUrl = href === "/" ? "/" : `/#${sectionId}`;
  if (window.location.pathname + window.location.hash !== nextUrl) {
    window.history.pushState(null, "", nextUrl);
  }

  const prefersReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  if (prefersReduced) {
    window.scrollTo({ top: targetTop, behavior: "instant" });
    return true;
  }

  const startY = window.scrollY;
  const distance = targetTop - startY;
  if (Math.abs(distance) < 2) {
    window.scrollTo({ top: targetTop, behavior: "instant" });
    return true;
  }

  const duration = Math.min(Math.max(Math.abs(distance) * 0.45, 420), 820);
  const startTime = performance.now();

  const cancelOnUserInput = () => {
    if (activeScrollFrame) {
      cancelAnimationFrame(activeScrollFrame);
      activeScrollFrame = 0;
    }
    cleanupListeners();
  };

  const cleanupListeners = () => {
    window.removeEventListener("wheel", cancelOnUserInput);
    window.removeEventListener("touchstart", cancelOnUserInput);
    window.removeEventListener("keydown", cancelOnUserInput);
  };

  window.addEventListener("wheel", cancelOnUserInput, { passive: true });
  window.addEventListener("touchstart", cancelOnUserInput, { passive: true });
  window.addEventListener("keydown", cancelOnUserInput);

  const easeInOutCubic = (t: number): number =>
    t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

  const step = (now: number) => {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = easeInOutCubic(progress);
    window.scrollTo({ top: startY + distance * eased, behavior: "instant" });

    if (progress < 1) {
      activeScrollFrame = requestAnimationFrame(step);
    } else {
      activeScrollFrame = 0;
      cleanupListeners();
    }
  };

  activeScrollFrame = requestAnimationFrame(step);
  return true;
}
