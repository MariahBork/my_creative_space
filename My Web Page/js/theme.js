// theme.js
document.addEventListener("DOMContentLoaded", () => {
  const themeToggle = document.getElementById("theme-toggle");
  const body = document.body;

  // Load saved theme from localStorage
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme) {
    body.className = savedTheme;
  }

  themeToggle.addEventListener("click", () => {
    if (body.classList.contains("theme-night")) {
      body.classList.remove("theme-night");
      body.classList.add("theme-day");
      localStorage.setItem("theme", "theme-day");
    } else {
      body.classList.remove("theme-day");
      body.classList.add("theme-night");
      localStorage.setItem("theme", "theme-night");
    }
  });
});
