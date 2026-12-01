const motion = matchMedia("(prefers-reduced-motion: reduce)");
const hasDesktopPointer = matchMedia("(min-width: 801px) and (hover: hover) and (pointer: fine)");
const header = document.querySelector("[data-header]");
const menu = document.querySelector(".mobile-nav");
const hero = document.querySelector(".hero");
const parallax = document.querySelector("[data-parallax]");

menu.addEventListener("click", (event) => {
  if (event.target.closest("nav a")) menu.open = false;
});
menu.addEventListener("keydown", (event) => {
  if (event.key !== "Escape" || !menu.open) return;
  menu.open = false;
  menu.querySelector("summary").focus();
});

let scrollFrame = 0;
function paintScroll() {
  scrollFrame = 0;
  header.classList.toggle("scrolled", scrollY > 20);
  if (motion.matches) {
    parallax.style.removeProperty("--parallax");
  } else if (scrollY <= hero.offsetHeight) {
    const maxShift = parallax.parentElement.clientHeight * .12;
    parallax.style.setProperty("--parallax", `-${Math.min(scrollY * .12, maxShift)}px`);
  }
}
function queueScroll() {
  if (!scrollFrame) scrollFrame = requestAnimationFrame(paintScroll);
}
addEventListener("scroll", queueScroll, { passive: true });
addEventListener("resize", queueScroll, { passive: true });
motion.addEventListener("change", queueScroll);
paintScroll();

const countNodes = document.querySelectorAll("[data-count]");
const formatCount = (value) => String(value).padStart(2, "0");

function animateCount(node) {
  const end = Number(node.dataset.count);
  const start = performance.now();
  function tick(now) {
    const progress = motion.matches ? 1 : Math.min((now - start) / 1400, 1);
    node.textContent = formatCount(Math.floor(end * (1 - (1 - progress) ** 2)));
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

if (!motion.matches && "IntersectionObserver" in window) {
  document.documentElement.classList.add("js-motion");
  const revealObserver = new IntersectionObserver((entries, observer) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("in-view");
      observer.unobserve(entry.target);
    }
  }, { threshold: .12 });
  document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

  const metricsObserver = new IntersectionObserver((entries, observer) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      animateCount(entry.target);
      observer.unobserve(entry.target);
    }
  }, { threshold: .35 });
  countNodes.forEach((node) => {
    node.textContent = formatCount(0);
    metricsObserver.observe(node);
  });
  motion.addEventListener("change", () => {
    if (!motion.matches) return;
    revealObserver.disconnect();
    metricsObserver.disconnect();
    document.documentElement.classList.remove("js-motion");
    countNodes.forEach((node) => { node.textContent = formatCount(Number(node.dataset.count)); });
  });
}

const cursor = document.querySelector(".cursor");
function hideCursor() {
  cursor.classList.remove("active");
  document.body.classList.remove("cursor-enabled");
}
document.addEventListener("pointermove", (event) => {
  if (event.pointerType !== "mouse" || !hasDesktopPointer.matches || motion.matches ||
      !event.target.closest(".interactive")) {
    hideCursor();
    return;
  }
  cursor.style.setProperty("--x", `${event.clientX}px`);
  cursor.style.setProperty("--y", `${event.clientY}px`);
  cursor.classList.add("active");
  document.body.classList.add("cursor-enabled");
}, { passive: true });
document.documentElement.addEventListener("pointerleave", hideCursor);
hasDesktopPointer.addEventListener("change", hideCursor);
motion.addEventListener("change", hideCursor);
window.addEventListener("blur", hideCursor);

document.querySelectorAll("[data-tilt]").forEach((card) => {
  card.addEventListener("pointermove", (event) => {
    if (event.pointerType !== "mouse" || !hasDesktopPointer.matches || motion.matches) return;
    const { left, top, width, height } = card.getBoundingClientRect();
    const clamp = (value) => Math.max(-5, Math.min(value, 5));
    card.classList.add("tilting");
    card.style.setProperty("--tilt-x", `${clamp(5 - (event.clientY - top) / height * 10)}deg`);
    card.style.setProperty("--tilt-y", `${clamp((event.clientX - left) / width * 10 - 5)}deg`);
  });
  function clearTilt() {
    card.classList.remove("tilting");
    card.style.removeProperty("--tilt-x");
    card.style.removeProperty("--tilt-y");
  }
  card.addEventListener("pointerleave", clearTilt);
  motion.addEventListener("change", clearTilt);
  hasDesktopPointer.addEventListener("change", clearTilt);
});

function startParticles(canvas) {
  const context = canvas.getContext("2d");
  if (!context) return;

  let width = 0;
  let height = 0;
  let particles = [];
  let frame = 0;
  let previous = 0;
  let visible = true;
  const random = (min, max) => min + Math.random() * (max - min);

  function resize() {
    const ratio = Math.min(devicePixelRatio || 1, 2);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    particles = Array.from({ length: Math.min(100, Math.round(width / 12)) }, () => ({
      x: random(0, width), y: random(0, height), size: random(.3, 1.7),
      speed: random(3, 16), alpha: random(.15, .6), drift: random(-5, 5),
    }));
  }

  function draw(now) {
    const dt = previous ? Math.min((now - previous) / 1000, .04) : 0;
    previous = now;
    context.clearRect(0, 0, width, height);
    context.fillStyle = "#27766c";

    for (const dot of particles) {
      dot.x = (dot.x + dot.drift * dt + width) % width;
      dot.y = (dot.y - dot.speed * dt + height) % height;
      context.globalAlpha = dot.alpha;
      context.beginPath();
      context.arc(dot.x, dot.y, dot.size, 0, Math.PI * 2);
      context.fill();
    }
    frame = requestAnimationFrame(draw);
  }

  function sync() {
    if (!motion.matches && visible && !document.hidden) {
      if (!frame) frame = requestAnimationFrame(draw);
    } else {
      cancelAnimationFrame(frame);
      frame = 0;
      previous = 0;
      context.clearRect(0, 0, width, height);
    }
  }

  resize();
  sync();
  if ("ResizeObserver" in window) new ResizeObserver(resize).observe(canvas);
  else addEventListener("resize", resize, { passive: true });
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    }).observe(canvas);
  }
  motion.addEventListener("change", sync);
  document.addEventListener("visibilitychange", sync);
}

startParticles(document.querySelector(".particles"));
