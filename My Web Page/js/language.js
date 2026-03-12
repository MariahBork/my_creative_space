// language.js
document.addEventListener("DOMContentLoaded", () => {
  const langSwitch = document.getElementById("lang-switch");
  const body = document.body;

  // Load language data
  fetch("../data/lang.json")
    .then(response => response.json())
    .then(data => {
      let currentLang = localStorage.getItem("lang") || "en";
      body.setAttribute("data-lang", currentLang);
      applyLanguage(data, currentLang);

      langSwitch.addEventListener("click", () => {
        currentLang = currentLang === "en" ? "pt" : "en"; // toggle English/Portuguese
        body.setAttribute("data-lang", currentLang);
        localStorage.setItem("lang", currentLang);
        applyLanguage(data, currentLang);
      });
    });

  function applyLanguage(data, lang) {
    // Example: update welcome text
    const welcome = document.getElementById("welcome");
    if (welcome) {
      welcome.textContent = data[lang].welcome;
    }

    // Update nav links
    const navLinks = document.querySelectorAll("nav a");
    navLinks.forEach((link, index) => {
      link.textContent = data[lang].nav[index];
    });
  }
});
