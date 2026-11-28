const intro = document.getElementById("intro");
const contenido = document.getElementById("contenido");

document.getElementById("openBtn").addEventListener("click", () => {
  intro.style.display = "none";
  contenido.classList.remove("hidden");
  window.scrollTo({top: 0, behavior: "smooth"});
});

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");

document.querySelectorAll(".photo-grid img").forEach((foto) => {
  foto.addEventListener("click", () => {
    lightboxImg.src = foto.src;
    lightbox.classList.add("show");
  });
});

document.getElementById("closeLightbox").addEventListener("click", () => {
  lightbox.classList.remove("show");
});
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) lightbox.classList.remove("show");
});
