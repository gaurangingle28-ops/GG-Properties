/* ==========================================
   G&G PROPERTIES - WEBSITE JAVASCRIPT
========================================== */

/* CONTACT FORM */
var form = document.getElementById("f");

if (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();

    var data = new FormData(form);

    var fields = [
      ["Name", "name"],
      ["Company", "company"],
      ["Email", "email"],
      ["Phone", "phone"],
      ["Space type", "type"],
      ["Lease or rent", "term"],
      ["Area (sq ft)", "area"],
      ["Location", "loc"],
      ["Requirements", "details"]
    ];

    var body = fields.map(function (field) {
      return field[0] + ": " + (data.get(field[1]) || "-");
    }).join("\n");

    var message = document.getElementById("msg");

    if (message) {
      message.textContent =
        "Opening your email application to send the request...";
    }

    var subject = "Proposal request - " + data.get("type");

    window.location.href =
      "mailto:gginfrastructure21@gmail.com?subject=" +
      encodeURIComponent(subject) +
      "&body=" +
      encodeURIComponent(body);
  });
}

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
