window.addEventListener("load", () => {
  const preloader = document.getElementById("preloader-active");

  setTimeout(() => {
    preloader.style.opacity = "0";
    preloader.style.visibility = "hidden";
    preloader.style.transition = "all 0.5s ease";
  }, 1200); // 1.5s delay
});



document.addEventListener("DOMContentLoaded", function() {
  const toggle = document.querySelector(".mobile-toggle");
  const nav = document.querySelector(".main-nav");

  toggle.addEventListener("click", () => {
    if (nav.style.display === "flex") {
      nav.style.display = "none";
    } else {
      nav.style.display = "flex";
    }
  });
});



const slides = document.querySelectorAll(".single-slider");
let currentSlide = 0;

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.style.display = i === index ? "flex" : "none";
  });
}

function nextSlide() {
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
}

// Init
showSlide(currentSlide);
setInterval(nextSlide, 5000); // change slide every 5s


// Optional: add hover animation to service icons
document.querySelectorAll(".service-card").forEach(card => {
  card.addEventListener("mouseenter", () => {
    let icon = card.querySelector(".service-icon img");
    icon.style.transform = "scale(1.2)";
    icon.style.transition = "0.3s";
  });
  card.addEventListener("mouseleave", () => {
    let icon = card.querySelector(".service-icon img");
    icon.style.transform = "scale(1)";
  });
});





document.addEventListener("DOMContentLoaded", function() { const filterButtons = document.querySelectorAll("#projectTabs .nav-link"); const projects = document.querySelectorAll(".project-item"); filterButtons.forEach(btn => { btn.addEventListener("click", function() {  filterButtons.forEach(b => b.classList.remove("active")); this.classList.add("active"); let filter = this.getAttribute("data-filter"); projects.forEach(p => { if (filter === "all" || p.classList.contains(filter)) { p.style.display = "block"; } else { p.style.display = "none"; } }); }); }); });





