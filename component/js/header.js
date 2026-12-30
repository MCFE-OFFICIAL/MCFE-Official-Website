(() => {
  const hero = document.querySelector(".hero");
  const video = document.querySelector(".bg-video");
  const content = document.querySelector(".hero-content");

  // Video latar selalu berputar, juga saat pengunjung kembali ke tab ini
  // atau menekan tombol Back di browser.
  const playVideo = () => {
    if (!document.hidden && video.paused) video.play().catch(() => {});
  };
  document.addEventListener("visibilitychange", playVideo);
  window.addEventListener("pageshow", playVideo);
  playVideo();

  // Efek parallax dilewati jika perangkat disetel mengurangi animasi.
  // Videonya sendiri tetap berputar.
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  // Parallax hero: video bergerak lebih lambat dari halaman, teks memudar.
  let ticking = false;

  const update = () => {
    ticking = false;
    const progress = Math.min(window.scrollY / hero.offsetHeight, 1);
    video.style.transform = `translateY(${progress * 25}%)`;
    content.style.opacity = 1 - progress * 1.2;
  };

  window.addEventListener(
    "scroll",
    () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    },
    { passive: true }
  );
  update();
})();
