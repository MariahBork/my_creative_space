// contact.js
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("form-contact");

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = document.getElementById("name").value;
      const email = document.getElementById("email").value;
      const message = document.getElementById("message").value;

      // For now, just log the data (later can connect to backend/email service)
      console.log("Contact form submitted:", { name, email, message });

      alert("Thank you for your message, " + name + "! I’ll get back to you soon.");
      form.reset();
    });
  }
});
