// accessibility.js
document.addEventListener("DOMContentLoaded", () => {
  // Example: toggle high contrast with keyboard shortcut (Alt + H)
  document.addEventListener("keydown", (e) => {
    if (e.altKey && e.key.toLowerCase() === "h") {
      document.body.classList.toggle("high-contrast");
    }
    if (e.altKey && e.key.toLowerCase() === "f") {
      document.body.classList.toggle("font-large");
    }
  });

  // Add ARIA roles dynamically if needed
  const nav = document.querySelector("nav");
  if (nav) nav.setAttribute("role", "navigation");

  const main = document.querySelector("main");
  if (main) main.setAttribute("role", "main");

  const footer = document.querySelector("footer");
  if (footer) footer.setAttribute("role", "contentinfo");
});
