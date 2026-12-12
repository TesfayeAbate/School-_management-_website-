document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("login-form");
  const status = document.getElementById("login-status");
  form.addEventListener("submit", function (event) {
      event.preventDefault();
      let valid = true;
      form.querySelectorAll("[required]").forEach(function (field) {
        const error = form.querySelector('[data-error-for="' + field.id + '"]');
        error.textContent = "";
        if (!field.value.trim()) {
          valid = false;
          error.textContent = "This field is required.";
        }
      });
      status.className = "notice";
      if (!valid) {
        status.textContent = "Please enter a username and password.";
        return;
      }
      const username = document.getElementById("username").value.trim();
      const password = document.getElementById("login-password").value;
      const stored = localStorage.getItem("nbss-demo-account");
      let account = null;
      if (stored) {
        try { account = JSON.parse(stored); } catch (error) { account = null; }
      }
      if (account && (username !== account.email && username !== account.name)) {
        status.textContent = "The username does not match the locally stored demo account.";
        return;
      }
      if (account && password !== account.password) {
        status.textContent = "The password does not match the locally stored demo account.";
        return;
      }
      localStorage.setItem("nbss-demo-session", JSON.stringify({
        username: username,
        loggedIn: true,
        loginTime: new Date().toISOString()
      }));
      status.textContent = "Login successful. A frontend demonstration session was created.";
    });
  });
});
