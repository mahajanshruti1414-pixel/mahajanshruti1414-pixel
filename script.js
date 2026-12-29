// Update these values with your own contact details before publishing.
const CONTACT_EMAIL = "mahajanshruti1414@gmail.com";

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector("#nav-links");

menuToggle?.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation" : "Close navigation");
  navLinks?.classList.toggle("is-open", !isExpanded);
});

navLinks?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("is-open");
    menuToggle?.setAttribute("aria-expanded", "false");
    menuToggle?.setAttribute("aria-label", "Open navigation");
  });
});

document.querySelector("#year").textContent = new Date().getFullYear();

const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealElements.forEach((element) => observer.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

const form = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");
const fields = ["name", "email", "subject", "message"];

function validateField(field) {
  const input = form.elements[field];
  const error = document.querySelector(`#${field}-error`);
  let message = "";

  if (!input.value.trim()) {
    message = "This field is required.";
  } else if (field === "email" && !input.validity.valid) {
    message = "Enter a valid email address.";
  } else if (field === "name" && input.value.trim().length < 2) {
    message = "Enter at least 2 characters.";
  } else if (field === "subject" && input.value.trim().length < 3) {
    message = "Enter at least 3 characters.";
  } else if (field === "message" && input.value.trim().length < 10) {
    message = "Enter at least 10 characters.";
  }

  input.setAttribute("aria-invalid", String(Boolean(message)));
  error.textContent = message;
  return !message;
}

fields.forEach((field) => {
  form.elements[field].addEventListener("blur", () => validateField(field));
  form.elements[field].addEventListener("input", () => {
    if (form.elements[field].getAttribute("aria-invalid") === "true") validateField(field);
  });
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  formStatus.className = "form-status";
  formStatus.textContent = "";
  const isValid = fields.map(validateField).every(Boolean);

  if (!isValid) {
    formStatus.classList.add("is-error");
    formStatus.textContent = "Please correct the highlighted fields.";
    form.querySelector('[aria-invalid="true"]')?.focus();
    return;
  }

  if (!CONTACT_EMAIL) {
    formStatus.classList.add("is-error");
    formStatus.textContent = "Your message is valid. Add your email address in script.js to enable sending.";
    return;
  }

  const data = new FormData(form);
  const subject = encodeURIComponent(data.get("subject").trim());
  const body = encodeURIComponent(
    `From: ${data.get("name").trim()} (${data.get("email").trim()})\n\n${data.get("message").trim()}`
  );
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  formStatus.classList.add("is-success");
  formStatus.textContent = "Opening your email app with the message details.";
});

