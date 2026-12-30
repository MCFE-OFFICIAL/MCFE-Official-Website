// Memunculkan elemen secara halus saat masuk layar.
// Kelas .reveal dipasang dari sini, jadi tanpa JavaScript isi tetap terlihat.
(() => {
  const selector = [
    ".about-content",
    ".unit-section .section-title",
    ".unit-section .section-subtitle",
    ".unit-card",
    ".artist-logo",
    ".artists-text",
    ".audition-invite-section .container > *",
    "h1.section-title",
    ".story > *",
    ".generation-title",
    ".photocard",
    ".profile > *",
    ".section-heading",
    ".orchestra > *",
    ".work",
    ".section-head > *",
    ".panel",
    ".selection-steps li",
    ".schedule",
    ".faq details",
    ".departments li",
    ".cta",
    ".news-featured > *",
    ".news-card",
    ".gallery-item",
    ".footer-content > *",
  ].join(",");

  const observer = new IntersectionObserver(
    (entries) => {
      entries
        .filter((entry) => entry.isIntersecting)
        .forEach((entry, i) => {
          // Elemen yang muncul bersamaan diberi jeda berurutan
          entry.target.style.setProperty("--delay", `${Math.min(i, 5) * 80}ms`);
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
    },
    { rootMargin: "0px 0px -8% 0px" }
  );

  document.querySelectorAll(selector).forEach((el) => {
    el.classList.add("reveal");
    observer.observe(el);
  });
})();
