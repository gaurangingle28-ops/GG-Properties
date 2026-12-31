/* ==========================================
   G&G PROPERTIES - WEBSITE JAVASCRIPT
========================================== */

/* Contact form submission is handled by contact-firebase.js. */

/* MOBILE HAMBURGER MENU */
var menuButton = document.getElementById("menuBtn");
var mainNav = document.getElementById("mainNav");

if (menuButton && mainNav) {

  menuButton.addEventListener("click", function () {

    var isOpen = mainNav.classList.toggle("open");

    menuButton.setAttribute("aria-expanded", String(isOpen));

    menuButton.setAttribute(
      "aria-label",
      isOpen ? "Close menu" : "Open menu"
    );

  });

  /* Close menu after selecting a navigation link */
  mainNav.querySelectorAll("a").forEach(function (link) {

    link.addEventListener("click", function () {

      mainNav.classList.remove("open");

      menuButton.setAttribute("aria-expanded", "false");

      menuButton.setAttribute("aria-label", "Open menu");

    });

  });

  /* Close menu with Escape key */
  document.addEventListener("keydown", function (event) {

    if (event.key === "Escape" && mainNav.classList.contains("open")) {

      mainNav.classList.remove("open");

      menuButton.setAttribute("aria-expanded", "false");

      menuButton.setAttribute("aria-label", "Open menu");

      menuButton.focus();

    }

  });

}



/* ==========================================
   FEATURED PROPERTY IMAGE SLIDER
   G&G PROPERTIES
   Automatic slide every 4 seconds
========================================== */

const featuredWarehousePhotos = [
  "Warehouse-1.jpeg",
  "Warehouse-2.jpeg",
  "Warehouse-3.jpeg",
  "Warehouse-4.jpeg",
  "Warehouse-5.jpeg"
];

let featuredWarehouseIndex = 0;
let featuredWarehouseTimer = null;

function selectFeaturedWarehouse(index) {
  const image = document.getElementById("featuredWarehouseImage");
  const count = document.getElementById("featuredWarehouseCount");
  const dots = document.querySelectorAll(
    "#featuredWarehouseDots .property-dot"
  );

  if (!image || !count) return;

  featuredWarehouseIndex =
    (index + featuredWarehousePhotos.length) %
    featuredWarehousePhotos.length;

  image.classList.add("fade-image");

  const nextImage = new Image();

  nextImage.onload = function () {
    image.src = nextImage.src;
    image.classList.remove("fade-image");
  };

  nextImage.onerror = function () {
    image.classList.remove("fade-image");
    console.error("Could not load:", featuredWarehousePhotos[featuredWarehouseIndex]);
  };

  nextImage.src = featuredWarehousePhotos[featuredWarehouseIndex];

  count.textContent =
    String(featuredWarehouseIndex + 1).padStart(2, "0") + " / 05";

  dots.forEach((dot, dotIndex) => {
    dot.classList.toggle("active", dotIndex === featuredWarehouseIndex);
  });

  // Restart the automatic timer after manual navigation
  startFeaturedWarehouseSlideshow();
}

function moveFeaturedWarehouse(direction) {
  selectFeaturedWarehouse(featuredWarehouseIndex + direction);
}

// Automatically change image every 4 seconds
function startFeaturedWarehouseSlideshow() {
  clearInterval(featuredWarehouseTimer);

  featuredWarehouseTimer = setInterval(function () {
    selectFeaturedWarehouse(featuredWarehouseIndex + 1);
  }, 4000);
}

// Start slideshow when the page is ready
document.addEventListener("DOMContentLoaded", function () {
  const image = document.getElementById("featuredWarehouseImage");

  if (!image) return;

  // Preload all five photos for smoother transitions
  featuredWarehousePhotos.forEach(function (photo) {
    const preload = new Image();
    preload.src = photo;
  });

  // Start automatic slideshow
  startFeaturedWarehouseSlideshow();
});

/* =================================
   RENTAL IMAGE FULLSCREEN VIEWER
================================= */

document.addEventListener("DOMContentLoaded", function () {

  const warehouseImage = document.getElementById("featuredWarehouseImage");
  const viewer = document.getElementById("rentalImageViewer");
  const expandedImage = document.getElementById("rentalExpandedImage");
  const closeButton = document.getElementById("closeRentalViewer");

  if (!warehouseImage || !viewer || !expandedImage || !closeButton) return;

  function openRentalViewer() {
    expandedImage.src = warehouseImage.src;

    viewer.classList.add("active");
    viewer.setAttribute("aria-hidden", "false");

    // Pause slideshow while image is enlarged
    clearInterval(featuredWarehouseTimer);

    document.body.style.overflow = "hidden";
    closeButton.focus();
  }

  function closeRentalViewerWindow() {
    viewer.classList.remove("active");
    viewer.setAttribute("aria-hidden", "true");

    expandedImage.src = "";

    document.body.style.overflow = "";

    // Resume automatic slideshow
    startFeaturedWarehouseSlideshow();

    warehouseImage.focus();
  }

  warehouseImage.setAttribute("tabindex", "0");
  warehouseImage.setAttribute("role", "button");
  warehouseImage.setAttribute("aria-label", "Enlarge warehouse image");

  warehouseImage.addEventListener("click", openRentalViewer);

  warehouseImage.addEventListener("keydown", function (event) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openRentalViewer();
    }
  });

  closeButton.addEventListener("click", closeRentalViewerWindow);

  // Close when clicking outside the enlarged image
  viewer.addEventListener("click", function (event) {
    if (event.target === viewer) {
      closeRentalViewerWindow();
    }
  });

  // Close using Escape key
  document.addEventListener("keydown", function (event) {
    if (
      event.key === "Escape" &&
      viewer.classList.contains("active")
    ) {
      closeRentalViewerWindow();
    }
  });

});

