document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.textContent = open ? "✕" : "☰";
    });
  }

  const params = new URLSearchParams(window.location.search);
  const requestedType = params.get("type");
  const propertySelect = document.getElementById("propertyType");
  if (requestedType && propertySelect) {
    const match = [...propertySelect.options].find(o =>
      o.text.toLowerCase().includes(requestedType.toLowerCase()) ||
      requestedType.toLowerCase().includes(o.text.toLowerCase())
    );
    if (match) propertySelect.value = match.value || match.text;
  }

  const form = document.getElementById("enquiryForm");
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const config = window.GG_PROPERTIES_CONFIG || {};
      const email = config.enquiryEmail || "";
      if (!email || email.includes("REPLACE_WITH")) {
        document.getElementById("formStatus").textContent =
          "The form is ready, but the company enquiry email has not been configured yet. Please update assets/config.js before publishing.";
        return;
      }
      const data = new FormData(form);
      const lines = [
        "New G&G PROPERTIES website enquiry", "",
        ...[...data.entries()].map(([key, value]) => `${key}: ${value}`)
      ];
      const subject = encodeURIComponent(`Property Enquiry – ${data.get("property")}`);
      const body = encodeURIComponent(lines.join("\n"));
      window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
      document.getElementById("formStatus").textContent =
        "Your email application should open with the enquiry details. Please review and send the email to complete your enquiry.";
    });
  }
});