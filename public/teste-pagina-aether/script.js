(function () {
    const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const loader = document.getElementById('loader');
    const lbar = document.getElementById('lbar');
    const imgs = [...document.images];
    let n = 0;

    let f = false;
    function fin() {
        if (f) return;
        f = true;
        setTimeout(() => {
            if (loader) loader.classList.add('done');
            start();
        }, 250);
    }

    const done = () => {
        n++;
        if (lbar) lbar.style.width = Math.round((n / Math.max(1, imgs.length)) * 100) + '%';
        if (n >= imgs.length) fin();
    };

    if (!imgs.length) {
        fin();
    } else {
        imgs.forEach((i) => (i.complete ? done() : (i.addEventListener('load', done), i.addEventListener('error', done))));
    }
    setTimeout(fin, 6000);

    const signupForm = document.querySelector('.signup');
    if (signupForm) {
        signupForm.addEventListener('submit', (e) => e.preventDefault());
    }

    function start() {
        if (!window.gsap) {
            document.querySelectorAll('.rv,[data-rv]').forEach((e) => {
                e.style.opacity = 1;
                e.style.transform = 'none';
            });
            return;
        }

        gsap.registerPlugin(ScrollTrigger);

        const lenis = !REDUCED && window.Lenis ? new Lenis({ lerp: 0.08, smoothWheel: true }) : null;
        if (lenis) {
            lenis.on('scroll', ScrollTrigger.update);
            gsap.ticker.add((t) => lenis.raf(t * 1000));
            gsap.ticker.lagSmoothing(0);
        }

        document.querySelectorAll('a[href^="#"]').forEach((a) =>
            a.addEventListener('click', (e) => {
                const t = document.querySelector(a.getAttribute('href'));
                if (!t) return;
                e.preventDefault();
                lenis ? lenis.scrollTo(t, { duration: 1.4 }) : t.scrollIntoView({ behavior: 'smooth' });
            })
        );

        // nav contrast: bone over the dark hero/studio/footer, flip to ink over the light sections (no backdrop bar)
        const navEl = document.querySelector('nav');
        const lightSecs = [...document.querySelectorAll('.manifesto,.material,.inquire')];
        function navSpy() {
            if (!navEl) return;
            const y = 46;
            let light = false;
            for (const s of lightSecs) {
                const r = s.getBoundingClientRect();
                if (r.top <= y && r.bottom >= y) {
                    light = true;
                    break;
                }
            }
            navEl.classList.toggle('on-light', light);
        }
        navSpy();
        window.addEventListener('scroll', navSpy, { passive: true });
        if (lenis) lenis.on('scroll', navSpy);

        if (REDUCED) {
            document.querySelectorAll('[data-count]').forEach((el) => {
                const t = +el.getAttribute('data-count');
                const cv = el.querySelector('.cv');
                (cv || el).textContent = t.toLocaleString();
            });
            document.querySelectorAll('.rv,[data-rv]').forEach((e) => {
                e.style.opacity = 1;
                e.style.transform = 'none';
            });
            return;
        }

        // FLYTHROUGH: hybrid scroll-scrub + looping automatic slider (never scrolls the page in auto mode)
        const flyProgress = document.getElementById('flyProgress');
        const SLIDE_TIMES = [0, 2.25, 3.35, 4.5];
        const AUTO_HOLD_SECONDS = 5.0;
        const IDLE_RESUME_MS = 3500;

        gsap.set('#L0', { opacity: 1, scale: 1.04 });
        gsap.set('#title', { opacity: 1, y: 0 });
        // one-time cold-open entrance (title is visible at rest, then lifts away on scroll or autoplay)
        gsap.from('#title .k', { opacity: 0, y: 24, duration: 1, delay: .2, ease: 'power3.out' });
        gsap.from('#title .b', { opacity: 0, y: 48, duration: 1.3, delay: .35, ease: 'power3.out' });
        const cueIntro = gsap.fromTo('.scrollcue', { opacity: 0 }, { opacity: 1, duration: 1, delay: 1.1 });

        const tl = gsap.timeline({ paused: true });
        // title holds at rest, lifts away as the push-in begins
        tl.to('#L0', { scale: 1.18, duration: 2, ease: 'none' }, 0)
            .to('#title', { opacity: 0, y: -34, duration: .6, ease: 'power1.in' }, 0.5)
            .to('.scrollcue', { opacity: 0, duration: .3, ease: 'none' }, 0.25)
            // L0 -> L1
            .to('#L0', { opacity: 0, duration: .7 }, 1.4)
            .fromTo('#L1', { opacity: 0, scale: 1.16 }, { opacity: 1, scale: 1.02, duration: .9, ease: 'none' }, 1.3)
            .fromTo('#C1 .t', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: .4 }, 1.7)
            .to('#C1 .t', { opacity: 0, duration: .3 }, 2.5)
            // L1 -> L2
            .to('#L1', { opacity: 0, scale: 1.12, duration: .7 }, 2.5)
            .fromTo('#L2', { opacity: 0, scale: 1.16 }, { opacity: 1, scale: 1.02, duration: .9, ease: 'none' }, 2.4)
            .fromTo('#C2 .t', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: .4 }, 2.8)
            .to('#C2 .t', { opacity: 0, duration: .3 }, 3.5)
            // L2 -> L3
            .to('#L2', { opacity: 0, scale: 1.12, duration: .7 }, 3.5)
            .fromTo('#L3', { opacity: 0, scale: 1.16 }, { opacity: 1, scale: 1.04, duration: 1.1, ease: 'none' }, 3.4)
            .fromTo('#C3 .t', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: .4 }, 3.9);

        let mode = 'auto';
        let currentSlide = 0;
        let autoTween = null;
        let wrapTl = null;
        let progressTween = null;
        let idleTimer = null;
        let flyInView = true;
        let lastScrollProgress = 0;
        let anchorScroll = 0;
        let anchorTl = 0;

        function forceRenderTl(progress) {
            const clamped = Math.max(0, Math.min(1, progress));
            const nudge = clamped < 0.5 ? clamped + 0.0001 : clamped - 0.0001;
            tl.progress(nudge).progress(clamped);
        }

        function nearestSlideIndex(tlTime) {
            if (tlTime < 1.15) return 0;
            if (tlTime < 2.8) return 1;
            if (tlTime < 3.9) return 2;
            return 3;
        }

        function stopAutoplay() {
            if (idleTimer) {
                clearTimeout(idleTimer);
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
                gsap.set('#L0', { clearProps: 'zIndex' });
                forceRenderTl(wrapProgress < 0.5 ? 1 : 0);
            }
        }

        function mapScrollToTl(p) {
            if (p >= anchorScroll) {
                const span = 1 - anchorScroll;
                if (span <= 0.0001) return 1;
                return anchorTl + ((p - anchorScroll) / span) * (1 - anchorTl);
            }
            if (anchorScroll <= 0.0001) return 0;
            return (p / anchorScroll) * anchorTl;
        }

        function runSlideCycle(slideIndex) {
            if (mode !== 'auto' || !flyInView || document.hidden) return;
            currentSlide = slideIndex;

            if (progressTween) progressTween.kill();
            if (flyProgress) {
                progressTween = gsap.fromTo(
                    flyProgress,
                    { scaleX: 0 },
                    {
                        scaleX: 1,
                        duration: AUTO_HOLD_SECONDS,
                        ease: 'none',
                        onComplete: () => {
                            progressTween = null;
                            if (mode === 'auto' && flyInView && !document.hidden) {
                                advanceToNextSlide();
                            }
                        },
                    }
                );
            } else {
                idleTimer = setTimeout(() => {
                    if (mode === 'auto' && flyInView && !document.hidden) advanceToNextSlide();
                }, AUTO_HOLD_SECONDS * 1000);
            }
        }

        function advanceToNextSlide() {
            if (mode !== 'auto' || !flyInView || document.hidden) return;
            cueIntro.kill();
            if (flyProgress) gsap.set(flyProgress, { scaleX: 0 });

            const nextSlide = (currentSlide + 1) % SLIDE_TIMES.length;

            if (nextSlide !== 0) {
                autoTween = gsap.to(tl, {
                    time: SLIDE_TIMES[nextSlide],
                    duration: nextSlide === 1 ? 1.5 : 1.3,
                    ease: 'power2.inOut',
                    onComplete: () => {
                        autoTween = null;
                        if (mode === 'auto' && flyInView && !document.hidden) {
                            runSlideCycle(nextSlide);
                        }
                    },
                });
            } else {
                // Smooth loop crossfade L3 -> L0 without rewinding or scrolling the page
                gsap.set('#L0', { zIndex: 2, opacity: 0, scale: 1.14 });
                wrapTl = gsap.timeline({
                    onComplete: () => {
                        wrapTl = null;
                        gsap.set('#L0', { clearProps: 'zIndex' });
                        forceRenderTl(0);
                        if (mode === 'auto' && flyInView && !document.hidden) {
                            runSlideCycle(0);
                        }
                    },
                });
                wrapTl
                    .to('#C3 .t', { opacity: 0, y: -16, duration: 0.4, ease: 'power1.in' }, 0)
                    .to('#L3', { opacity: 0, scale: 1.12, duration: 1.1, ease: 'power2.inOut' }, 0.15)
                    .to('#L0', { opacity: 1, scale: 1.04, duration: 1.25, ease: 'power2.out' }, 0.1)
                    .fromTo('#title', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.75, ease: 'power3.out' }, 0.65)
                    .to('.scrollcue', { opacity: 1, duration: 0.5, ease: 'power1.out' }, 0.85);
            }
        }

        function resumeAutoplayFromCurrent() {
            if (!flyInView || document.hidden) return;
            const targetIdx = nearestSlideIndex(tl.time());
            mode = 'auto';
            currentSlide = targetIdx;
            if (flyProgress) gsap.set(flyProgress, { scaleX: 0 });

            const targetTime = SLIDE_TIMES[targetIdx];
            if (Math.abs(tl.time() - targetTime) > 0.02) {
                autoTween = gsap.to(tl, {
                    time: targetTime,
                    duration: 0.6,
                    ease: 'power2.out',
                    onComplete: () => {
                        autoTween = null;
                        if (mode === 'auto' && flyInView && !document.hidden) {
                            runSlideCycle(targetIdx);
                        }
                    },
                });
            } else {
                runSlideCycle(targetIdx);
            }
        }

        const flyST = ScrollTrigger.create({
            trigger: '#fly',
            start: 'top top',
            end: '+=360%',
            pin: true,
            anticipatePin: 1,
            onUpdate(self) {
                const p = self.progress;
                if (Math.abs(p - lastScrollProgress) < 0.0001) return;

                if (mode === 'auto') {
                    cueIntro.kill();
                    const curTl = wrapTl ? (wrapTl.progress() < 0.5 ? 1 : 0) : tl.progress();
                    stopAutoplay();
                    forceRenderTl(curTl);
                    anchorScroll = lastScrollProgress;
                    anchorTl = curTl;
                    mode = 'scroll';
                }

                lastScrollProgress = p;
                const mapped = mapScrollToTl(p);
                tl.progress(mapped);
                if (flyProgress) gsap.set(flyProgress, { scaleX: mapped });

                if (idleTimer) clearTimeout(idleTimer);
                if (flyInView && p < 0.995) {
                    idleTimer = setTimeout(resumeAutoplayFromCurrent, IDLE_RESUME_MS);
                }
            },
            onLeave() {
                flyInView = false;
                stopAutoplay();
                mode = 'scroll';
                anchorScroll = 0;
                anchorTl = 0;
                lastScrollProgress = 1;
                forceRenderTl(1);
                if (flyProgress) gsap.set(flyProgress, { scaleX: 1 });
            },
            onEnterBack() {
                flyInView = true;
                stopAutoplay();
                mode = 'scroll';
                anchorScroll = 0;
                anchorTl = 0;
                lastScrollProgress = 1;
            },
        });

        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                if (progressTween) progressTween.pause();
                if (autoTween) autoTween.pause();
                if (wrapTl) wrapTl.pause();
            } else if (mode === 'auto' && flyInView) {
                if (progressTween) progressTween.resume();
                else if (autoTween) autoTween.resume();
                else if (wrapTl) wrapTl.resume();
                else runSlideCycle(currentSlide);
            }
        });

        // Start looping autoplay immediately if the page opened inside #fly
        if (flyST.progress < 0.995) {
            lastScrollProgress = flyST.progress;
            if (lastScrollProgress > 0.001) {
                forceRenderTl(lastScrollProgress);
                currentSlide = nearestSlideIndex(tl.time());
            }
            runSlideCycle(currentSlide);
        } else {
            flyInView = false;
            mode = 'scroll';
            forceRenderTl(1);
        }

        // reveals
        gsap.utils.toArray('[data-rv]').forEach((el) =>
            gsap.fromTo(
                el,
                { opacity: 0, y: 44 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 1.15,
                    ease: 'power3.out',
                    scrollTrigger: { trigger: el, start: 'top 86%' },
                }
            )
        );

        // studio model image: slow parallax drift
        const sm = document.querySelector('.studio-media img');
        if (sm) {
            gsap.fromTo(
                sm,
                { yPercent: -8 },
                {
                    yPercent: 8,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: '.studio-media',
                        start: 'top bottom',
                        end: 'bottom top',
                        scrub: true,
                    },
                }
            );
        }

        // count-ups
        gsap.utils.toArray('[data-count]').forEach((el) => {
            const target = +el.getAttribute('data-count');
            const cv = el.querySelector('.cv');
            const node = cv || el;
            const o = { v: 0 };
            ScrollTrigger.create({
                trigger: el,
                start: 'top 85%',
                once: true,
                onEnter: () =>
                    gsap.to(o, {
                        v: target,
                        duration: 1.7,
                        ease: 'power2.out',
                        onUpdate: () => {
                            node.textContent = Math.round(o.v).toLocaleString();
                        },
                    }),
            });
        });

        if (document.fonts && document.fonts.ready) {
            document.fonts.ready.then(() => ScrollTrigger.refresh());
        }
        setTimeout(() => ScrollTrigger.refresh(), 300);
    }
})();
