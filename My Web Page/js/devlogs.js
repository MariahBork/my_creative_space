// devlogs.js
document.addEventListener("DOMContentLoaded", () => {
  const logsContainer = document.getElementById("logs-container");

  if (logsContainer) {
    fetch("../data/logs.json")
      .then(response => response.json())
      .then(logs => {
        logsContainer.innerHTML = ""; // clear placeholder
        logs.forEach(log => {
          const entry = document.createElement("article");
          entry.classList.add("log-entry");
          entry.innerHTML = `
            <h3>${log.title}</h3>
            <p>${log.content}</p>
            <small>${log.date}</small>
          `;
          logsContainer.appendChild(entry);
        });
      })
      .catch(err => {
        logsContainer.innerHTML = "<p>Could not load logs.</p>";
        console.error(err);
      });
  }
});
