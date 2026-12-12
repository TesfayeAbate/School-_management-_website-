document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("admission-form");
  const grade = document.getElementById("grade");
  const streamGroup = document.getElementById("stream-group");
  const stream = document.getElementById("stream");
  const status = document.getElementById("admission-status");

  function updateStream() {
    const visible = grade.value === "11" || grade.value === "12";
    streamGroup.classList.toggle("hidden", !visible);
    stream.required = visible;
  }
  grade.addEventListener("change", updateStream);

  form.addEventListener("reset", function () {
    setTimeout(function () {
      updateStream();
      status.textContent = "";
      form.querySelectorAll(".form-error").forEach(function (error) { error.textContent = ""; });
    }, 0);
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    let valid = true;
    form.querySelectorAll("[required]").forEach(function (field) {
      const error = form.querySelector('[data-error-for="' + field.id + '"]');
      if (error) error.textContent = "";
      if (!field.value.trim()) {
        valid = false;
        if (error) error.textContent = "This field is required.";
      } else if (field.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value)) {
        valid = false;
        if (error) error.textContent = "Enter a valid email address.";
      }
    });
    if (valid) {
      status.className = "notice";
      status.textContent = "Your admission inquiry passed frontend validation. No information was sent to a server.";
      form.reset();
    } else {
      status.className = "notice";
      status.textContent = "Please correct the highlighted fields.";
    }
  });
});
