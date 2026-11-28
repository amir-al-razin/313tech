// Reveal sections as they scroll into view, and run the Ismah phone demo.
(() => {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Fade sections in once.
  const items = document.querySelectorAll(".reveal");
  if (reduce || !("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("in"));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
    items.forEach((el) => io.observe(el));
  }

  // Year in the footer.
  document.querySelectorAll("[data-year]").forEach((el) => { el.textContent = new Date().getFullYear(); });

  // The phone demo: tap an app, the Dhikr pause slides up, three taps, the app opens.
  const phone = document.querySelector("[data-demo]");
  if (!phone) return;
  const ring = phone.querySelector(".ring-fill");
  const count = phone.querySelector(".pause-count");
  const finger = phone.querySelector(".finger");
  const circumference = 2 * Math.PI * 46;
  ring.style.strokeDasharray = circumference;

  const LOOP = 8000;
  const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
  const phase = (now, a, b) => ease(Math.min(1, Math.max(0, (now - a) / (b - a))));
  const taps = [2500, 3300, 4100];

  // Positions, as percentages of the screen.
  const start = { x: 78, y: 88 };
  const app = { x: 50, y: 42 };
  const below = { x: 50, y: 84 };

  function render(t) {
    const toApp = phase(t, 500, 1200);
    const toRing = phase(t, 2000, 2400);
    const sheet = phase(t, 1500, 1950) * (1 - phase(t, 5000, 5450));
    const feed = phase(t, 5000, 5450) * (1 - phase(t, 7400, 7900));
    const done = phase(t, 4400, 4700);
    const n = taps.filter((x) => t >= x).length;
    const progress = taps.reduce((s, x) => s + phase(t, x, x + 300) / 3, 0);
    const fingerAlpha = phase(t, 300, 600) * (1 - phase(t, 4400, 4700));
    const pressed = [1250, ...taps].some((x) => t >= x && t < x + 220);

    phone.style.setProperty("--sheet", sheet);
    phone.style.setProperty("--feed", feed);
    phone.style.setProperty("--done", done);
    phone.classList.toggle("app-pressed", t >= 1250 && t < 1500);
    ring.style.strokeDashoffset = circumference * (1 - progress);
    count.textContent = 3 - n;

    const fx = start.x + (app.x - start.x) * toApp + (below.x - app.x) * toRing;
    const fy = start.y + (app.y - start.y) * toApp + (below.y - app.y) * toRing;
    finger.style.left = fx + "%";
    finger.style.top = fy + "%";
    finger.style.opacity = fingerAlpha;
    finger.classList.toggle("tap", pressed);
  }

  if (reduce) {
    render(3700); // A still frame: the pause, mid-count.
    return;
  }
  let t0 = null;
  let visible = true;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(phone);
  function frame(now) {
    if (t0 === null) t0 = now;
    if (visible) render((now - t0) % LOOP);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
