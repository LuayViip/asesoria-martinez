document.documentElement.classList.add('js');
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const counters = document.querySelectorAll('[data-counter]');
if (!reduced) counters.forEach((el) => { el.textContent = '0'; });

function animate(el) {
  const target = parseInt(el.dataset.counter, 10);
  const duration = 900;
  const start = performance.now();
  (function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = String(Math.floor(eased * target));
    if (progress < 1) requestAnimationFrame(tick);
  })(start);
}

const io = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('is-visible');
    if (!reduced) entry.target.querySelectorAll('[data-counter]').forEach(animate);
    io.unobserve(entry.target);
  });
}, { threshold: 0.3 });

document.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el));
