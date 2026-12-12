document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("register-form");
  const status = document.getElementById("register-status");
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
      } else if (field.id === "register-password" && field.value.length < 6) {
        valid = false;
        error.textContent = "Use at least 6 characters.";
      }
    });
    const password = document.getElementById("register-password");
    const confirm = document.getElementById("confirm-password");
    if (valid && password.value !== confirm.value) {
      valid = false;
      form.querySelector('[data-error-for="confirm-password"]').textContent = "Passwords do not match.";
    }
    status.className = "notice";
    if (!valid) {
      status.textContent = "Please correct the highlighted fields.";
      return;
    }
    const account = {
      name: document.getElementById("register-name").value.trim(),
      email: document.getElementById("register-email").value.trim(),
      password: password.value
    };
    localStorage.setItem("nbss-demo-account", JSON.stringify(account));
    status.textContent = "Demo account created in this browser. Continue to the login page.";
    form.reset();
  });
});
