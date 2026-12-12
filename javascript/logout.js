document.addEventListener("DOMContentLoaded", function () {
  const status = document.getElementById("logout-status");
  document.getElementById("confirm-logout").addEventListener("click", function () {
    localStorage.removeItem("nbss-demo-session");
    status.className = "notice";
    status.textContent = "The frontend demo session was cleared. Redirecting to login...";
    setTimeout(function () {
      window.location.href = "login.html";
    }, 900);
  });
  document.getElementById("cancel-logout").addEventListener("click", function () {
    status.className = "notice";
    status.textContent = "Logout cancelled.";
  });
});
