
import { submitEnquiry } from "./firebase.js";

const form = document.getElementById("f");
const message = document.getElementById("msg");

form.addEventListener("submit", async function (event) {

  event.preventDefault();

  const button = form.querySelector('button[type="submit"]');
  const originalText = button.textContent;

  button.disabled = true;
  button.textContent = "Submitting...";

  message.className = "form-status";
  message.textContent = "";

  const data = new FormData(form);

  try {

    await submitEnquiry({
      name: data.get("name"),
      company: data.get("company"),
      email: data.get("email"),
      phone: data.get("phone"),
      requirement: data.get("requirement"),
      areaRequired: data.get("areaRequired"),
      location: data.get("location"),
      leaseDuration: data.get("leaseDuration"),
      message: data.get("message"),
      source: "contact"
    });

    message.className = "form-status success";

    message.textContent =
      "✓ Enquiry Submitted Successfully! Thank you for contacting G&G Properties. Our team will get in touch with you shortly.";

    form.reset();

  } catch (error) {

    console.error("Firebase error:", error);

    message.className = "form-status error";

    message.textContent =
      "Unable to submit your enquiry. Please try again.";

  } finally {

    button.disabled = false;
    button.textContent = originalText;

  }

});
