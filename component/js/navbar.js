const navbar = document.querySelector(".navbar-container");
const toggle = document.querySelector(".menu-toggle");
const menu = document.querySelector(".navbar-menu");

// BURGER TOGGLE
const setMenu = (open) => {
  toggle.classList.toggle("active", open);
  menu.classList.toggle("active", open);
  navbar.classList.toggle("menu-open", open);
  toggle.setAttribute("aria-expanded", open);
  toggle.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
};

toggle.addEventListener("click", () => {
  setMenu(!menu.classList.contains("active"));
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && menu.classList.contains("active")) {
    setMenu(false);
    toggle.focus();
  }
});

// TANDAI HALAMAN AKTIF
const currentPage = (location.pathname.split("/").pop() || "index.html").toLowerCase();
menu.querySelectorAll("a").forEach((link) => {
  if (link.pathname.split("/").pop().toLowerCase() === currentPage) {
    link.setAttribute("aria-current", "page");
  }
});

// NAVBAR SCROLL EFFECT
const updateNavbar = () => {
  navbar.classList.toggle("scrolled", window.scrollY > 50);
};
window.addEventListener("scroll", updateNavbar, { passive: true });
updateNavbar();