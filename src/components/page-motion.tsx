"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

export function PageMotion() {
  const pathname = usePathname();

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktopPointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    let lenis: Lenis | undefined;

    function updateSmoothScroll() {
      lenis?.destroy();
      lenis = undefined;
      if (reducedMotion.matches || !desktopPointer.matches) return;

      lenis = new Lenis({
        lerp: 0.08,
        autoRaf: true,
        allowNestedScroll: true,
        stopInertiaOnNavigate: true,
      });
    }

    updateSmoothScroll();
    reducedMotion.addEventListener("change", updateSmoothScroll);
    desktopPointer.addEventListener("change", updateSmoothScroll);

    return () => {
      lenis?.destroy();
      reducedMotion.removeEventListener("change", updateSmoothScroll);
      desktopPointer.removeEventListener("change", updateSmoothScroll);
    };
  }, []);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const nodes = document.querySelectorAll<HTMLElement>("main [data-reveal]");
    const hero = document.querySelector<HTMLElement>("[data-editorial-hero]");
    let frame = 0;
    let observer: IntersectionObserver | undefined;

    function paintHero() {
      frame = 0;
      if (!hero) return;
      const { top, height } = hero.getBoundingClientRect();
      const offset = Math.max(0, Math.min(-top * 0.12, height * 0.08));
      hero.style.setProperty("--hero-offset", `${offset}px`);
    }

    function queueHero() {
      if (!frame) frame = requestAnimationFrame(paintHero);
    }

    function clearMotion() {
      observer?.disconnect();
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      window.removeEventListener("scroll", queueHero);
      window.removeEventListener("resize", queueHero);
      hero?.style.removeProperty("--hero-offset");
    }

    function updateMotion() {
      clearMotion();
      if (reducedMotion.matches) return;

      if ("IntersectionObserver" in window) {
        observer = new IntersectionObserver((entries, currentObserver) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            (entry.target as HTMLElement).dataset.revealed = "true";
            currentObserver.unobserve(entry.target);
          }
        }, { rootMargin: "0px 0px -32px" });

        for (const node of nodes) {
          if (node.getBoundingClientRect().top >= window.innerHeight) observer.observe(node);
        }
      }

      if (hero) {
        paintHero();
        window.addEventListener("scroll", queueHero, { passive: true });
        window.addEventListener("resize", queueHero, { passive: true });
      }
    }

    updateMotion();
    reducedMotion.addEventListener("change", updateMotion);

    return () => {
      clearMotion();
      reducedMotion.removeEventListener("change", updateMotion);
    };
  }, [pathname]);

  return null;
}
