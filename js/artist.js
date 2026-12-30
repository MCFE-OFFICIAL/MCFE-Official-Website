// Buka/tutup biodata lewat klik, Enter, atau Spasi.
// Kartu berupa <a> dilewati karena langsung membuka halaman profil.
document.querySelectorAll("div.photocard").forEach((card) => {
  card.tabIndex = 0;
  card.setAttribute("role", "button");
  card.setAttribute("aria-expanded", "false");

  const toggleBio = () => {
    const open = card.classList.toggle("open");
    card.setAttribute("aria-expanded", open);
  };

  card.addEventListener("click", toggleBio);
  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleBio();
    }
  });
});