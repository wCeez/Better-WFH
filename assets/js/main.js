document.addEventListener("DOMContentLoaded", () => {
  const menuButton = document.querySelector(".menu");
  const navigation = document.querySelector(".navlinks");

  if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
      const isOpen = navigation.classList.toggle("show");
      menuButton.setAttribute("aria-expanded", String(isOpen));
    });

    navigation.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navigation.classList.remove("show");
        menuButton.setAttribute("aria-expanded", "false");
      });
    });
  }

  const form = document.querySelector("#project-inquiry-form");
  if (!form) return;

  const submitButton = form.querySelector('button[type="submit"]');
  const status = form.querySelector("#form-status");

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (!form.reportValidity()) return;

    // Web3Forms honeypot: silently discard submissions that fill this field.
    if (form.elements.namedItem("botcheck")?.checked) {
      form.reset();
      if (status) status.textContent = "Thank you. Your inquiry has been submitted.";
      return;
    }

    const name = form.elements.namedItem("name").value.trim();
    const email = form.elements.namedItem("email").value.trim();
    const projectType = form.elements.namedItem("type").value;
    const location = form.elements.namedItem("location").value.trim();
    const details = form.elements.namedItem("details").value.trim();

    // Match the standard Web3Forms email template: Name, Email, Company, Message.
    form.elements.namedItem("company").value = `${projectType} | ${location}`;
    form.elements.namedItem("message").value =
      `Project Type: ${projectType}\n` +
      `Project Location: ${location}\n\n` +
      `Project Details:\n${details}`;

    const formData = new FormData(form);
    // Only submit the four fields used by the selected Web3Forms email template.
    formData.delete("type");
    formData.delete("location");
    formData.delete("details");

    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = "SENDING...";
    }
    if (status) status.textContent = "Sending your inquiry...";

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" }
      });

      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error(result.message || "Web3Forms could not submit your inquiry.");
      }

      form.reset();
      if (status) {
        status.textContent = "Thank you! Your inquiry has been submitted successfully. We'll be in touch.";
      }
    } catch (error) {
      console.error("Better WFH form submission error:", error);
      if (status) {
        status.textContent = "We couldn't submit your inquiry. Please try again in a moment.";
      }
    } finally {
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.textContent = "SEND PROJECT INQUIRY ↗";
      }
    }
  });
});
