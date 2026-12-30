// Klik foto untuk melihat ukuran penuh.
// Foto baru cukup ditambahkan di Gallery.html, file ini tidak perlu diubah.
(() => {
  const photos = [...document.querySelectorAll(".gallery-item img")];
  const lightbox = document.getElementById("lightbox");
  const image = lightbox.querySelector(".lightbox-image");
  let current = 0;

  function show(index) {
    // Setelah foto terakhir kembali ke foto pertama, begitu juga sebaliknya
    current = (index + photos.length) % photos.length;
    image.src = photos[current].src;
    image.alt = photos[current].alt;
  }

  photos.forEach((photo, i) => {
    photo.closest(".gallery-item").addEventListener("click", () => {
      show(i);
      lightbox.showModal();
    });
  });

  lightbox.querySelector(".lightbox-prev").addEventListener("click", () => show(current - 1));
  lightbox.querySelector(".lightbox-next").addEventListener("click", () => show(current + 1));
  lightbox.querySelector(".lightbox-close").addEventListener("click", () => lightbox.close());

  // Klik area gelap di luar foto. Tombol Esc sudah ditangani oleh <dialog>.
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) lightbox.close();
  });

  lightbox.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") show(current - 1);
    if (event.key === "ArrowRight") show(current + 1);
  });
})();
