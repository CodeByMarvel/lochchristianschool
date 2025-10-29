// Navbar scroll effect
window.addEventListener("scroll", () => {
  const nav = document.querySelector("nav");
  if (window.scrollY > 50) {
    nav.classList.add("scrolled");
  } else {
    nav.classList.remove("scrolled");
  }
});

// Mobile Menu Toggle
const menuToggle = document.getElementById("menutoggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {
  menuToggle.classList.toggle("active");
  navLinks.classList.toggle("show");
});

window.addEventListener("scroll", () => {
  const hero = document.querySelector(".hero");
  const opacity = 1 - window.scrollY / 500;
  hero.style.opacity = opacity > 0 ? opacity : 0;
});

// Event Carousel
document.addEventListener("DOMContentLoaded", () => {
  const eventImages = document.querySelectorAll("#event-carousel .carousel-images img");
  let current = 0;

  function showNextImage() {
    eventImages[current].classList.remove("active");
    current = (current + 1) % eventImages.length;
    eventImages[current].classList.add("active");
  }

  setInterval(showNextImage, 4000); // every 4 seconds
});

// Partnership Modal Controls
const partnershipBtn = document.getElementById('partnership-btn');
const partnershipModal = document.getElementById('partnership-modal');
const closeButton = document.getElementById('close-button');

partnershipBtn.addEventListener('click', (e) => {
  e.preventDefault();
  partnershipModal.style.display = 'flex';
});

closeButton.addEventListener('click', () => {
  partnershipModal.style.display = 'none';
});

window.addEventListener('click', (e) => {
  if (e.target === partnershipModal) {
    partnershipModal.style.display = 'none';
  }
});

// About Modal Control
const aboutBtn = document.getElementById('about-btn');
const aboutModal = document.getElementById('about-modal');
const closeButtons = document.querySelectorAll('.close-button');

aboutBtn.addEventListener('click', (e) => {
  e.preventDefault();
  aboutModal.style.display = 'flex';
});

closeButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    btn.closest('.modal').style.display = 'none';
  });
});

window.addEventListener('click', (e) => {
  if (e.target === aboutModal) {
    aboutModal.style.display = 'none';
  }
});

// Application Modal
const applyBtn = document.getElementById('apply-btn');
const applicationModal = document.getElementById('application-section-modal');

applyBtn.addEventListener('click', (e) => {
  e.preventDefault();
  applicationModal.style.display = 'flex';
});

window.addEventListener('click', (e) => {
  if (e.target === applicationModal) {
    applicationModal.style.display = 'none';
  }
});

// Expansion Modal
const expansionBtn = document.querySelector('a[href="#"][id="expansionplan-btn"]') || document.querySelector('.nav-links li:nth-child(4) a');
const expansionModal = document.getElementById('expansion-modal');

expansionBtn.addEventListener('click', (e) => {
  e.preventDefault();
  expansionModal.style.display = 'flex';
});

window.addEventListener('click', (e) => {
  if (e.target === expansionModal) {
    expansionModal.style.display = 'none';
  }
});

