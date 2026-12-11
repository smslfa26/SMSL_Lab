// ---------- Mobile menu ----------
const toggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".nav");
if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
}

// ---------- Spotlight hero ----------
// Add or remove <section class="spotlight-slide"> blocks in index.html;
// arrows and the progress bar appear automatically when there are 2 or more.
const spotlight = document.querySelector(".spotlight");
if (spotlight) {
  const slides = Array.from(spotlight.querySelectorAll(".spotlight-slide"));
  if (slides.length < 2) {
    spotlight.classList.add("single");
  } else {
    const INTERVAL = 8000; // ms between slides
    const fill = spotlight.querySelector(".progress-fill");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let current = 0;
    let timer = null;

    const restartBar = () => {
      if (!fill) return;
      fill.classList.remove("run", "static");
      if (reduceMotion) { fill.classList.add("static"); return; }
      void fill.offsetWidth; // restart the CSS animation
      fill.style.setProperty("--interval", INTERVAL / 1000 + "s");
      fill.classList.add("run");
    };

    const show = (n) => {
      current = (n + slides.length) % slides.length;
      slides.forEach((s, i) => {
        s.classList.toggle("is-active", i === current);
        s.setAttribute("aria-hidden", String(i !== current));
      });
      restartBar();
    };

    const start = () => {
      if (reduceMotion) return;
      stop();
      timer = setInterval(() => show(current + 1), INTERVAL);
    };
    const stop = () => { if (timer) clearInterval(timer); timer = null; };

    spotlight.querySelector(".arrow.prev")?.addEventListener("click", () => { show(current - 1); start(); });
    spotlight.querySelector(".arrow.next")?.addEventListener("click", () => { show(current + 1); start(); });
    spotlight.addEventListener("mouseenter", stop);
    spotlight.addEventListener("mouseleave", () => { restartBar(); start(); });
    spotlight.addEventListener("focusin", stop);
    spotlight.addEventListener("focusout", start);

    show(0);
    start();
  }
}

// ---------- "Show older news" ----------
// Shows the newest 5 items; the button reveals the rest.
const SHOW_NEWS = 5;
const newsItems = document.querySelectorAll(".news-list li");
const moreBtn = document.getElementById("more-news");
if (moreBtn) {
  if (newsItems.length > SHOW_NEWS) {
    newsItems.forEach((li, i) => { if (i >= SHOW_NEWS) li.classList.add("hidden"); });
    moreBtn.addEventListener("click", () => {
      newsItems.forEach((li) => li.classList.remove("hidden"));
      moreBtn.remove();
    });
  } else {
    moreBtn.remove();
  }
}
