"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

export function HomeInteractions() {
  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let lenis: Lenis | null = null;
    let lenisTickerFn: ((t: number) => void) | null = null;
    let particlesRafId = 0;
    let loaderHideTimer: number | null = null;
    let loaderRemoveTimer: number | null = null;
    let refreshTimer: number | null = null;
    let idleTimer: number | null = null;
    let flyST: ScrollTrigger | null = null;
    let gsapCtx: gsap.Context | null = null;

    const observers: IntersectionObserver[] = [];

    /* 1. Loading screen */
    function dismissLoader() {
      const loader = document.getElementById("loader");
      const word = document.getElementById("loaderWord");
      const rule = document.getElementById("loaderRule");

      if (!loader) return;

      requestAnimationFrame(() => {
        if (word) word.style.transform = "translateY(0)";
        if (rule) rule.style.width = "100%";
      });

      loaderHideTimer = window.setTimeout(() => {
        loader.style.transform = "translateY(-100%)";
        loader.style.opacity = "0";
        loaderRemoveTimer = window.setTimeout(() => loader.remove(), 1000);
      }, reduceMotion ? 100 : 1200);
    }

    if (document.readyState === "complete") {
      dismissLoader();
    } else {
      window.addEventListener("load", dismissLoader, { once: true, signal });
    }

    /* 2. Adaptive header contrast + Section 2 parallax */
    const nav = document.getElementById("nav");
    const homeWrap = document.getElementById("home");
    const introSection = document.getElementById("intro");
    const heroImage = document.getElementById("heroImage");
    const backToTopBtn = document.getElementById("backToTop");

    function updateNav() {
      const navThreshold = 78;
      const onHero = homeWrap ? homeWrap.getBoundingClientRect().bottom > navThreshold : window.scrollY < 30;

      if (nav) {
        if (onHero) {
          nav.classList.add("nav-on-hero", "border-transparent");
          nav.classList.remove("bg-[#f5f5f2]/85", "backdrop-blur-xl", "border-[#ccd8d2]");
        } else {
          nav.classList.remove("nav-on-hero", "border-transparent");
          nav.classList.add("bg-[#f5f5f2]/85", "backdrop-blur-xl", "border-[#ccd8d2]");
        }
      }

      if (backToTopBtn) {
        const showTop = !onHero && window.scrollY > 300;
        backToTopBtn.classList.toggle("opacity-100", showTop);
        backToTopBtn.classList.toggle("translate-y-0", showTop);
        backToTopBtn.classList.toggle("pointer-events-auto", showTop);
        backToTopBtn.classList.toggle("opacity-0", !showTop);
        backToTopBtn.classList.toggle("translate-y-4", !showTop);
        backToTopBtn.classList.toggle("pointer-events-none", !showTop);
        backToTopBtn.setAttribute("aria-hidden", String(!showTop));
        backToTopBtn.tabIndex = showTop ? 0 : -1;
      }

      if (introSection && heroImage && !reduceMotion) {
        const rect = introSection.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          const offset = Math.max(0, -rect.top);
          heroImage.style.transform = `translateX(-50%) translateY(${offset * 0.12}px) scale(${1 + offset * 0.00008})`;
        }
      }
    }

    updateNav();
    window.addEventListener("scroll", updateNav, { passive: true, signal });
    window.addEventListener("resize", updateNav, { passive: true, signal });

    /* 3. Responsive mobile navigation */
    const mobileMenuBtn = document.getElementById("mobileMenuBtn");
    const mobileMenu = document.getElementById("mobileMenu");
    const mobileIconOpen = document.getElementById("mobileIconOpen");
    const mobileIconClose = document.getElementById("mobileIconClose");

    function closeMobileMenu() {
      if (!mobileMenu || !mobileMenuBtn) return;
      mobileMenu.classList.add("hidden");
      mobileMenuBtn.setAttribute("aria-expanded", "false");
      mobileIconOpen?.classList.remove("hidden");
      mobileIconClose?.classList.add("hidden");
    }

    if (mobileMenuBtn && mobileMenu) {
      mobileMenuBtn.addEventListener(
        "click",
        () => {
          const isOpen = mobileMenuBtn.getAttribute("aria-expanded") === "true";
          if (isOpen) {
            closeMobileMenu();
          } else {
            mobileMenu.classList.remove("hidden");
            mobileMenuBtn.setAttribute("aria-expanded", "true");
            mobileIconOpen?.classList.add("hidden");
            mobileIconClose?.classList.remove("hidden");
          }
        },
        { signal },
      );

      document.querySelectorAll(".mobile-nav-link").forEach((link) => {
        link.addEventListener("click", closeMobileMenu, { signal });
      });
    }

    /* 4. Hybrid scroll + looping automatic hero slider */
    const flyEl = document.getElementById("fly");
    if (flyEl) {
      gsap.registerPlugin(ScrollTrigger);

      gsapCtx = gsap.context(() => {
        if (!reduceMotion) {
          lenis = new Lenis({ lerp: 0.08, smoothWheel: true });
          lenis.on("scroll", ScrollTrigger.update);
          lenis.on("scroll", updateNav);
          lenisTickerFn = (t: number) => lenis?.raf(t * 1000);
          gsap.ticker.add(lenisTickerFn);
          gsap.ticker.lagSmoothing(0);
        }

        if (reduceMotion) {
          gsap.set("#L0", { opacity: 1, scale: 1 });
          gsap.set("#S0", { opacity: 1, y: 0 });
          return;
        }

        const flyProgress = document.getElementById("flyProgress");
        const flyPrevBtn = document.getElementById("flyPrev");
        const flyNextBtn = document.getElementById("flyNext");
        const flyPauseBtn = document.getElementById("flyPause");
        const flyIconPause = document.getElementById("flyIconPause");
        const flyIconPlay = document.getElementById("flyIconPlay");
        const flyDots = Array.from(document.querySelectorAll<HTMLButtonElement>("#fly .fly-dot"));
        const slideEls = [
          document.getElementById("S0"),
          document.getElementById("S1"),
          document.getElementById("S2"),
          document.getElementById("S3"),
        ];
        const SLIDE_TIMES = [0, 2.25, 3.35, 4.5];
        const AUTO_HOLD_SECONDS = 6.5;
        const IDLE_RESUME_MS = 3500;
        let userPaused = false;

        function setActiveSlide(activeIndex: number) {
          slideEls.forEach((el, idx) => {
            if (el) el.classList.toggle("is-active", idx === activeIndex);
          });
          flyDots.forEach((dot, idx) => {
            dot.classList.toggle("is-active", idx === activeIndex);
            if (idx === activeIndex) dot.setAttribute("aria-current", "true");
            else dot.removeAttribute("aria-current");
          });
        }

        function nearestSlideIndex(tlTime: number) {
          if (tlTime < 1.15) return 0;
          if (tlTime < 2.8) return 1;
          if (tlTime < 3.9) return 2;
          return 3;
        }

        gsap.set("#L0", { opacity: 1, scale: 1.04 });
        gsap.set("#S0", { opacity: 1, y: 0 });
        setActiveSlide(0);

        gsap.from("#S0 .fly-eyebrow", { opacity: 0, y: 18, duration: 0.9, delay: 0.25, ease: "power3.out" });
        gsap.from("#S0 .fly-title", { opacity: 0, y: 32, duration: 1.1, delay: 0.35, ease: "power3.out" });
        gsap.from("#S0 .fly-desc", { opacity: 0, y: 24, duration: 1.0, delay: 0.5, ease: "power3.out" });
        gsap.from("#S0 .fly-actions", { opacity: 0, y: 18, duration: 0.9, delay: 0.65, ease: "power3.out" });
        gsap.fromTo(".scrollcue", { opacity: 0 }, { opacity: 1, duration: 0.9, delay: 0.7 });

        const tl = gsap.timeline({
          paused: true,
          onUpdate() {
            setActiveSlide(nearestSlideIndex(tl.time()));
          },
        });
        tl.to("#L0", { scale: 1.18, duration: 2, ease: "none" }, 0)
          .to("#S0", { opacity: 0, y: -28, duration: 0.6, ease: "power1.in" }, 0.5)
          .to("#L0", { opacity: 0, duration: 0.7 }, 1.4)
          .fromTo("#L1", { opacity: 0, scale: 1.16 }, { opacity: 1, scale: 1.02, duration: 0.9, ease: "none" }, 1.3)
          .fromTo("#S1", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.45 }, 1.65)
          .to("#S1", { opacity: 0, y: -20, duration: 0.35 }, 2.5)
          .to("#L1", { opacity: 0, scale: 1.12, duration: 0.7 }, 2.5)
          .fromTo("#L2", { opacity: 0, scale: 1.16 }, { opacity: 1, scale: 1.02, duration: 0.9, ease: "none" }, 2.4)
          .fromTo("#S2", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.45 }, 2.75)
          .to("#S2", { opacity: 0, y: -20, duration: 0.35 }, 3.5)
          .to("#L2", { opacity: 0, scale: 1.12, duration: 0.7 }, 3.5)
          .fromTo("#L3", { opacity: 0, scale: 1.16 }, { opacity: 1, scale: 1.04, duration: 1.1, ease: "none" }, 3.4)
          .fromTo("#S3", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.45 }, 3.85);

        let mode: "auto" | "scroll" = "auto";
        let currentSlide = 0;
        let autoTween: gsap.core.Tween | null = null;
        let wrapTl: gsap.core.Timeline | null = null;
        let progressTween: gsap.core.Tween | null = null;
        let flyInView = true;
        let lastScrollProgress = 0;
        let anchorScroll = 0;
        let anchorTl = 0;

        function forceRenderTl(progress: number) {
          const clamped = Math.max(0, Math.min(1, progress));
          const nudge = clamped < 0.5 ? clamped + 0.0001 : clamped - 0.0001;
          tl.progress(nudge).progress(clamped);
          setActiveSlide(nearestSlideIndex(tl.time()));
        }

        function stopAutoplay() {
          if (idleTimer !== null) {
            window.clearTimeout(idleTimer);
            idleTimer = null;
          }
          if (progressTween) {
            progressTween.kill();
            progressTween = null;
          }
          if (autoTween) {
            autoTween.kill();
            autoTween = null;
          }
          if (wrapTl) {
            const wrapProgress = wrapTl.progress();
            wrapTl.kill();
            wrapTl = null;
            gsap.set("#L0", { clearProps: "zIndex" });
            forceRenderTl(wrapProgress < 0.5 ? 1 : 0);
          }
        }

        function mapScrollToTl(p: number) {
          if (p >= anchorScroll) {
            const span = 1 - anchorScroll;
            if (span <= 0.0001) return 1;
            return anchorTl + ((p - anchorScroll) / span) * (1 - anchorTl);
          }
          if (anchorScroll <= 0.0001) return 0;
          return (p / anchorScroll) * anchorTl;
        }

        function runSlideCycle(slideIndex: number) {
          if (mode !== "auto" || userPaused || !flyInView || document.hidden) return;
          currentSlide = slideIndex;
          setActiveSlide(slideIndex);

          if (progressTween) progressTween.kill();
          if (flyProgress) {
            progressTween = gsap.fromTo(
              flyProgress,
              { scaleX: 0 },
              {
                scaleX: 1,
                duration: AUTO_HOLD_SECONDS,
                ease: "none",
                onComplete: () => {
                  progressTween = null;
                  if (mode === "auto" && !userPaused && flyInView && !document.hidden) {
                    advanceToNextSlide();
                  }
                },
              },
            );
          } else {
            idleTimer = window.setTimeout(() => {
              if (mode === "auto" && !userPaused && flyInView && !document.hidden) advanceToNextSlide();
            }, AUTO_HOLD_SECONDS * 1000);
          }
        }

        function advanceToNextSlide() {
          if (mode !== "auto" || userPaused || !flyInView || document.hidden) return;
          if (flyProgress) gsap.set(flyProgress, { scaleX: 0 });

          const nextSlide = (currentSlide + 1) % SLIDE_TIMES.length;

          if (nextSlide !== 0) {
            autoTween = gsap.to(tl, {
              time: SLIDE_TIMES[nextSlide],
              duration: nextSlide === 1 ? 1.5 : 1.3,
              ease: "power2.inOut",
              onComplete: () => {
                autoTween = null;
                if (mode === "auto" && !userPaused && flyInView && !document.hidden) {
                  runSlideCycle(nextSlide);
                }
              },
            });
          } else {
            gsap.set("#L0", { zIndex: 2, opacity: 0, scale: 1.14 });
            setActiveSlide(0);
            wrapTl = gsap.timeline({
              onComplete: () => {
                wrapTl = null;
                gsap.set("#L0", { clearProps: "zIndex" });
                forceRenderTl(0);
                if (mode === "auto" && !userPaused && flyInView && !document.hidden) {
                  runSlideCycle(0);
                }
              },
            });
            wrapTl
              .to("#S3", { opacity: 0, y: -18, duration: 0.4, ease: "power1.in" }, 0)
              .to("#L3", { opacity: 0, scale: 1.12, duration: 1.1, ease: "power2.inOut" }, 0.15)
              .to("#L0", { opacity: 1, scale: 1.04, duration: 1.25, ease: "power2.out" }, 0.1)
              .fromTo("#S0", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.75, ease: "power3.out" }, 0.6);
          }
        }

        document.querySelectorAll("#fly .fly-actions a").forEach((btn) => {
          btn.addEventListener(
            "mouseenter",
            () => {
              if (mode === "auto" && progressTween) progressTween.pause();
            },
            { signal },
          );
          btn.addEventListener(
            "mouseleave",
            () => {
              if (mode === "auto" && !userPaused && flyInView && !document.hidden && progressTween) {
                progressTween.resume();
              }
            },
            { signal },
          );
        });

        function jumpToSlide(targetIdx: number) {
          stopAutoplay();
          mode = "auto";
          currentSlide = targetIdx;
          if (flyProgress) gsap.set(flyProgress, { scaleX: 0 });
          setActiveSlide(targetIdx);

          autoTween = gsap.to(tl, {
            time: SLIDE_TIMES[targetIdx],
            duration: 0.9,
            ease: "power2.inOut",
            onComplete: () => {
              autoTween = null;
              if (mode === "auto" && !userPaused && flyInView && !document.hidden) {
                runSlideCycle(targetIdx);
              }
            },
          });
        }

        flyPrevBtn?.addEventListener(
          "click",
          () => {
            const prev = (nearestSlideIndex(tl.time()) + SLIDE_TIMES.length - 1) % SLIDE_TIMES.length;
            jumpToSlide(prev);
          },
          { signal },
        );

        flyNextBtn?.addEventListener(
          "click",
          () => {
            const next = (nearestSlideIndex(tl.time()) + 1) % SLIDE_TIMES.length;
            jumpToSlide(next);
          },
          { signal },
        );

        flyDots.forEach((dot) => {
          dot.addEventListener(
            "click",
            () => {
              const idx = Number(dot.dataset.slideTo);
              if (!Number.isNaN(idx)) jumpToSlide(idx);
            },
            { signal },
          );
        });

        flyPauseBtn?.addEventListener(
          "click",
          () => {
            userPaused = !userPaused;
            flyPauseBtn.setAttribute("aria-pressed", String(userPaused));
            flyPauseBtn.setAttribute(
              "aria-label",
              userPaused ? "Retomar rotação automática" : "Pausar rotação automática",
            );
            flyIconPause?.classList.toggle("hidden", userPaused);
            flyIconPlay?.classList.toggle("hidden", !userPaused);
            if (userPaused) {
              if (progressTween) progressTween.pause();
            } else if (mode === "auto" && flyInView && !document.hidden) {
              if (progressTween) progressTween.resume();
              else runSlideCycle(nearestSlideIndex(tl.time()));
            }
          },
          { signal },
        );

        flyEl.addEventListener(
          "keydown",
          (event) => {
            if (event.key === "ArrowRight") {
              event.preventDefault();
              jumpToSlide((nearestSlideIndex(tl.time()) + 1) % SLIDE_TIMES.length);
            } else if (event.key === "ArrowLeft") {
              event.preventDefault();
              jumpToSlide((nearestSlideIndex(tl.time()) + SLIDE_TIMES.length - 1) % SLIDE_TIMES.length);
            }
          },
          { signal },
        );

        function resumeAutoplayFromCurrent() {
          if (!flyInView || document.hidden || userPaused) return;
          const targetIdx = nearestSlideIndex(tl.time());
          mode = "auto";
          currentSlide = targetIdx;
          if (flyProgress) gsap.set(flyProgress, { scaleX: 0 });

          const targetTime = SLIDE_TIMES[targetIdx];
          if (Math.abs(tl.time() - targetTime) > 0.02) {
            autoTween = gsap.to(tl, {
              time: targetTime,
              duration: 0.6,
              ease: "power2.out",
              onComplete: () => {
                autoTween = null;
                if (mode === "auto" && !userPaused && flyInView && !document.hidden) {
                  runSlideCycle(targetIdx);
                }
              },
            });
          } else {
            runSlideCycle(targetIdx);
          }
        }

        flyST = ScrollTrigger.create({
          trigger: "#fly",
          start: "top top",
          end: "+=360%",
          pin: true,
          anticipatePin: 1,
          onUpdate(self) {
            const p = self.progress;
            if (Math.abs(p - lastScrollProgress) < 0.0001) return;

            if (mode === "auto") {
              const curTl = wrapTl ? (wrapTl.progress() < 0.5 ? 1 : 0) : tl.progress();
              stopAutoplay();
              forceRenderTl(curTl);
              anchorScroll = lastScrollProgress;
              anchorTl = curTl;
              mode = "scroll";
            }

            lastScrollProgress = p;
            const mapped = mapScrollToTl(p);
            tl.progress(mapped);
            if (flyProgress) gsap.set(flyProgress, { scaleX: mapped });

            if (idleTimer !== null) window.clearTimeout(idleTimer);
            if (flyInView && p < 0.995) {
              idleTimer = window.setTimeout(resumeAutoplayFromCurrent, IDLE_RESUME_MS);
            }
          },
          onLeave() {
            flyInView = false;
            stopAutoplay();
            mode = "scroll";
            anchorScroll = 0;
            anchorTl = 0;
            lastScrollProgress = 1;
            forceRenderTl(1);
            if (flyProgress) gsap.set(flyProgress, { scaleX: 1 });
            updateNav();
          },
          onEnterBack() {
            flyInView = true;
            stopAutoplay();
            mode = "scroll";
            anchorScroll = 0;
            anchorTl = 0;
            lastScrollProgress = 1;
            updateNav();
          },
        });

        document.addEventListener(
          "visibilitychange",
          () => {
            if (document.hidden) {
              if (progressTween) progressTween.pause();
              if (autoTween) autoTween.pause();
              if (wrapTl) wrapTl.pause();
            } else if (mode === "auto" && !userPaused && flyInView) {
              if (progressTween) progressTween.resume();
              else if (autoTween) autoTween.resume();
              else if (wrapTl) wrapTl.resume();
              else runSlideCycle(currentSlide);
            }
          },
          { signal },
        );

        if (flyST.progress < 0.995) {
          lastScrollProgress = flyST.progress;
          if (lastScrollProgress > 0.001) {
            forceRenderTl(lastScrollProgress);
            currentSlide = nearestSlideIndex(tl.time());
          }
          runSlideCycle(currentSlide);
        } else {
          flyInView = false;
          mode = "scroll";
          forceRenderTl(1);
        }

        if (document.fonts && document.fonts.ready) {
          document.fonts.ready.then(() => {
            ScrollTrigger.refresh();
            updateNav();
          });
        }
        refreshTimer = window.setTimeout(() => {
          ScrollTrigger.refresh();
          updateNav();
        }, 300);
      });
    }

    /* 5. Smooth anchor scrolling + Back to top */
    backToTopBtn?.addEventListener(
      "click",
      () => {
        if (lenis) lenis.scrollTo(0, { duration: 1.4 });
        else window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
      },
      { signal },
    );

    document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((link) => {
      link.addEventListener(
        "click",
        (event) => {
          const href = link.getAttribute("href");
          if (!href || href === "#") return;
          if (href === "#home") {
            event.preventDefault();
            if (lenis) lenis.scrollTo(0, { duration: 1.4 });
            else window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
            return;
          }
          const target = document.querySelector<HTMLElement>(href);
          if (target) {
            event.preventDefault();
            if (lenis) lenis.scrollTo(target, { duration: 1.4 });
            else target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
          }
        },
        { signal },
      );
    });

    /* 6. Custom cursor (desktop only) */
    const cursor = document.getElementById("cursor");
    const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    if (cursor && isFinePointer) {
      window.addEventListener(
        "mousemove",
        (event) => {
          cursor.style.opacity = "1";
          cursor.style.left = `${event.clientX}px`;
          cursor.style.top = `${event.clientY}px`;
        },
        { signal },
      );

      document.addEventListener(
        "mouseleave",
        () => {
          cursor.style.opacity = "0";
        },
        { signal },
      );

      document.querySelectorAll(".interactive").forEach((element) => {
        element.addEventListener(
          "mouseenter",
          () => {
            cursor.style.width = "3.25rem";
            cursor.style.height = "3.25rem";
          },
          { signal },
        );
        element.addEventListener(
          "mouseleave",
          () => {
            cursor.style.width = "0.75rem";
            cursor.style.height = "0.75rem";
          },
          { signal },
        );
      });
    }

    /* 7. Scroll reveal */
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const target = entry.target as HTMLElement;
            target.style.opacity = "1";
            target.style.transform = "translateY(0)";
            revealObserver.unobserve(target);
          }
        });
      },
      { threshold: 0.15 },
    );
    observers.push(revealObserver);

    document.querySelectorAll<HTMLElement>(".reveal").forEach((element, index) => {
      const delay = (index % 3) * 70;
      element.style.opacity = reduceMotion ? "1" : "0";
      element.style.transform = reduceMotion ? "none" : "translateY(3rem)";
      element.style.transition = `opacity 900ms cubic-bezier(.22,1,.36,1) ${delay}ms, transform 900ms cubic-bezier(.22,1,.36,1) ${delay}ms`;
      revealObserver.observe(element);
    });

    /* 8. Animated metrics counter */
    const metricsEl = document.getElementById("metrics");
    if (metricsEl) {
      let counted = false;
      const metricsObserver = new IntersectionObserver(
        (entries) => {
          if (entries[0]?.isIntersecting && !counted) {
            counted = true;
            document.querySelectorAll<HTMLElement>(".metric").forEach((metric) => {
              const prefix = metric.dataset.prefix || "";
              const target = Number(metric.dataset.target);
              const suffix = metric.dataset.suffix || "";
              const start = performance.now();
              const duration = reduceMotion ? 1 : 1400;

              function update(now: number) {
                const progress = Math.min((now - start) / duration, 1);
                const eased = 1 - Math.pow(1 - progress, 4);
                metric.textContent = `${prefix}${Math.round(target * eased)}${suffix}`;
                if (progress < 1) requestAnimationFrame(update);
              }
              requestAnimationFrame(update);
            });
            metricsObserver.unobserve(metricsEl);
          }
        },
        { threshold: 0.15 },
      );
      observers.push(metricsObserver);
      metricsObserver.observe(metricsEl);
    }

    /* 9. Card 3D perspective tilt */
    document.querySelectorAll<HTMLElement>(".tilt").forEach((card) => {
      card.style.transition = "transform 400ms cubic-bezier(.22,1,.36,1)";

      card.addEventListener(
        "mousemove",
        (event) => {
          if (reduceMotion) return;
          const rect = card.getBoundingClientRect();
          const x = (event.clientX - rect.left) / rect.width - 0.5;
          const y = (event.clientY - rect.top) / rect.height - 0.5;
          card.style.transform = `perspective(56rem) rotateX(${-y * 5}deg) rotateY(${x * 5}deg) scale(0.995)`;
        },
        { signal },
      );

      card.addEventListener(
        "mouseleave",
        () => {
          card.style.transform = "perspective(56rem) rotateX(0) rotateY(0) scale(1)";
        },
        { signal },
      );
    });

    /* 10. FAQ Accordion */
    document.querySelectorAll<HTMLButtonElement>(".faq-item button").forEach((button) => {
      button.addEventListener(
        "click",
        () => {
          const currentItem = button.closest(".faq-item");
          const isOpen = button.getAttribute("aria-expanded") === "true";

          document.querySelectorAll(".faq-item").forEach((item) => {
            const itemBtn = item.querySelector("button");
            const itemAnswer = item.querySelector<HTMLElement>(".faq-answer");
            const itemIcon = item.querySelector<HTMLElement>(".faq-icon");
            if (itemBtn) itemBtn.setAttribute("aria-expanded", "false");
            if (itemAnswer) itemAnswer.style.maxHeight = "0";
            if (itemIcon) itemIcon.style.transform = "rotate(0deg)";
          });

          if (!isOpen && currentItem) {
            button.setAttribute("aria-expanded", "true");
            const answer = currentItem.querySelector<HTMLElement>(".faq-answer");
            const icon = currentItem.querySelector<HTMLElement>(".faq-icon");
            if (answer) answer.style.maxHeight = "16rem";
            if (icon) icon.style.transform = "rotate(45deg)";
          }
        },
        { signal },
      );
    });

    /* 11. Background particles canvas for Section 2 */
    const particleHost = document.getElementById("particles");
    let particleCanvas: HTMLCanvasElement | null = null;

    if (particleHost) {
      const canvas = document.createElement("canvas");
      const context = canvas.getContext("2d");

      if (context) {
        particleCanvas = canvas;
        particleHost.innerHTML = "";
        particleHost.appendChild(canvas);
        canvas.style.width = "100%";
        canvas.style.height = "100%";

        const particles = Array.from({ length: 120 }, () => ({
          x: Math.random(),
          y: Math.random(),
          size: Math.random() * 1.4 + 0.3,
          speed: Math.random() * 0.00008 + 0.00002,
          opacity: Math.random() * 0.45 + 0.15,
        }));

        function resizeParticles() {
          if (!particleHost || !context) return;
          const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
          canvas.width = particleHost.clientWidth * ratio;
          canvas.height = particleHost.clientHeight * ratio;
          context.setTransform(ratio, 0, 0, ratio, 0, 0);
        }

        function drawParticles() {
          if (!particleHost || !context) return;
          const width = particleHost.clientWidth;
          const height = particleHost.clientHeight;
          context.clearRect(0, 0, width, height);

          particles.forEach((particle) => {
            if (!reduceMotion) particle.y = (particle.y + particle.speed) % 1;
            context.beginPath();
            context.arc(particle.x * width, particle.y * height, particle.size, 0, Math.PI * 2);
            context.fillStyle = `rgba(39,118,108,${particle.opacity})`;
            context.fill();
          });

          particlesRafId = requestAnimationFrame(drawParticles);
        }

        resizeParticles();
        drawParticles();
        window.addEventListener("resize", resizeParticles, { signal });
      }
    }

    return () => {
      controller.abort();
      if (loaderHideTimer !== null) window.clearTimeout(loaderHideTimer);
      if (loaderRemoveTimer !== null) window.clearTimeout(loaderRemoveTimer);
      if (refreshTimer !== null) window.clearTimeout(refreshTimer);
      if (idleTimer !== null) window.clearTimeout(idleTimer);
      if (particlesRafId) cancelAnimationFrame(particlesRafId);
      particleCanvas?.remove();
      observers.forEach((observer) => observer.disconnect());
      flyST?.kill();
      if (lenisTickerFn) gsap.ticker.remove(lenisTickerFn);
      lenis?.destroy();
      gsapCtx?.revert();
    };
  }, []);

  return null;
}
