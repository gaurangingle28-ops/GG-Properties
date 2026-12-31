import { submitEnquiry } from "./firebase.js";

const form = document.getElementById("f");
const message = document.getElementById("msg");

if (form && message) {
  let messageTimer;

  // Clear previous validation errors while the user types.
  form.querySelectorAll("input, select, textarea").forEach((field) => {
    field.addEventListener("input", () => {
      field.setCustomValidity("");
    });

    field.addEventListener("change", () => {
      field.setCustomValidity("");
    });
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    clearTimeout(messageTimer);

    message.className = "form-status";
    message.textContent = "";

    // Reject fields containing only spaces.
    const fields = form.querySelectorAll(
      "input[required], select[required], textarea[required]"
    );

    fields.forEach((field) => {
      field.setCustomValidity("");

      if (!field.value.trim()) {
        field.setCustomValidity("Please fill in this field.");
      }
    });

    // Browser highlights and scrolls to the first invalid field.
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const button = form.querySelector('button[type="submit"]');
    const originalText = button ? button.textContent : "Submit";

    if (button) {
      button.disabled = true;
      button.textContent = "Submitting...";
    }

    const data = new FormData(form);

    try {
      await submitEnquiry({
        name: data.get("name")?.trim(),
        company: data.get("company")?.trim(),
        email: data.get("email")?.trim(),
        phone: data.get("phone")?.trim(),
        requirement: data.get("requirement"),
        areaRequired: data.get("areaRequired")?.trim(),
        location: data.get("location")?.trim(),
        leaseDuration: data.get("leaseDuration"),
        message: data.get("message")?.trim(),
        source: "contact"
      });

      message.className = "form-status success";
      message.textContent =
        "✓ Enquiry Submitted Successfully! Thank you for contacting G&G Properties. Our team will get in touch with you shortly.";

      form.reset();

      // Automatically hide success message after 6 seconds.
      messageTimer = setTimeout(() => {
        message.textContent = "";
        message.className = "form-status";
      }, 6000);

    } catch (error) {
      console.error("Firebase submission error:", error);

      message.className = "form-status error";
      message.textContent =
        "Unable to submit your enquiry. Please check your connection and try again.";
    } finally {
      if (button) {
        button.disabled = false;
        button.textContent = originalText;
      }
    }
  });
}

