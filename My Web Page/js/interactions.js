// interactions.js
document.addEventListener("DOMContentLoaded", () => {
  // Smooth scroll for internal nav links
  const navLinks = document.querySelectorAll("nav a");
  navLinks.forEach(link => {
    link.addEventListener("click", (e) => {
      const href = link.getAttribute("href");
      if (href.startsWith("#")) {
        e.preventDefault();
        document.querySelector(href).scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  // Highlight active nav link
  const currentPage = window.location.pathname.split("/").pop();
  navLinks.forEach(link => {
    if (link.getAttribute("href") === currentPage) {
      link.classList.add("active");
    }
  });

  // Back-to-top button
  const backToTop = document.createElement("button");
  backToTop.textContent = "↑ Top";
  backToTop.classList.add("back-to-top");
  document.body.appendChild(backToTop);

  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  window.addEventListener("scroll", () => {
    backToTop.style.display = window.scrollY > 300 ? "block" : "none";
  });
});

// Modal system for project details
document.addEventListener("DOMContentLoaded", () => {
  const modal = document.getElementById("project-modal");
  const modalImage = document.getElementById("modal-image");
  const modalTitle = document.getElementById("modal-title");
  const modalDescription = document.getElementById("modal-description");
  const modalClose = document.getElementById("modal-close");

  // Attach to project cards
  const projectCards = document.querySelectorAll(".project-card");
  projectCards.forEach(card => {
    const link = card.querySelector("a");
    link.addEventListener("click", (e) => {
      e.preventDefault();
      modalImage.src = card.querySelector("img").src;
      modalTitle.textContent = card.querySelector("h3").textContent;
      modalDescription.textContent = card.querySelector("p").textContent;
      modal.style.display = "flex";
    });
  });

  // Close modal
  modalClose.addEventListener("click", () => {
    modal.style.display = "none";
  });

  // Close when clicking outside content
  window.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.style.display = "none";
    }
  });
});
