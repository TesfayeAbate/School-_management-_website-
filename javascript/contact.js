document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("contact-form");
  const status = document.getElementById("contact-status");
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    let valid = true;
    form.querySelectorAll("[required]").forEach(function (field) {
      const error = form.querySelector('[data-error-for="' + field.id + '"]');
      error.textContent = "";
      if (!field.value.trim()) {
        valid = false;
        error.textContent = "This field is required.";
      } else if (field.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value)) {
        valid = false;
        error.textContent = "Enter a valid email address.";
      }
    });
    status.className = "notice";
    status.textContent = valid
      ? "Thank you. Your message passed frontend validation and was not sent to a server."
      : "Please correct the highlighted fields.";
  });
  form.addEventListener("reset", function () {
    setTimeout(function () {
      status.textContent = "";
      form.querySelectorAll(".form-error").forEach(function (error) { error.textContent = ""; });
    }, 0);
  });
});
