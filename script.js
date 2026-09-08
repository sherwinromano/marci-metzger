const menuToggle = document.querySelector(".menu-toggle"),
  nav = document.querySelector(".main-nav");
menuToggle?.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", open);
});
document
  .querySelectorAll(".main-nav a")
  .forEach((a) =>
    a.addEventListener("click", () => nav.classList.remove("open")),
  );

const searchForm = document.getElementById("listingSearch"),
  searchNote = document.getElementById("searchNote");
searchForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  const data = new FormData(searchForm);
  searchNote.textContent = `Search ready: ${data.get("location")} · ${data.get("type")} · ${data.get("beds")} bedrooms · ${data.get("baths")} baths. Connect this form to your MLS/search endpoint for live listings.`;
});

const contactForm = document.getElementById("contactForm"),
  contactNote = document.getElementById("contactNote");
contactForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  contactNote.textContent =
    "Thanks! This front-end demo is ready to connect to the site's email/form service.";
});

const lightbox = document.getElementById("lightbox"),
  lightboxImage = document.getElementById("lightboxImage"),
  lightboxTitle = document.getElementById("lightboxTitle");
document.querySelectorAll(".gallery-item").forEach((item) =>
  item.addEventListener("click", () => {
    const bg = getComputedStyle(item).backgroundImage;
    lightboxImage.style.backgroundImage = bg;
    lightboxTitle.textContent = item.dataset.title;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
  }),
);
document
  .querySelector(".lightbox-close")
  ?.addEventListener("click", closeLightbox);
lightbox?.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});
function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
}
document.getElementById("year").textContent = new Date().getFullYear();
