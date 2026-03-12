// loader.js
document.addEventListener("DOMContentLoaded", () => {
  const loader = document.createElement("div");
  loader.id = "page-loader";
  loader.innerHTML = "<div class='spinner'></div>";
  document.body.appendChild(loader);

  // Prevent scrolling while loading
  document.body.style.overflow = "hidden";

  window.addEventListener("load", () => {
    loader.classList.add("fade-out");
    setTimeout(() => {
      loader.remove();
      document.body.style.overflow = "auto";
    }, 800); // fade-out duration
  });
});
