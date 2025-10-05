document.addEventListener("DOMContentLoaded", () => {
  const themeToggle = document.getElementById("themeToggle");
  const contactForm = document.getElementById("contactForm");
  const loginForm = document.getElementById("adminLoginForm");
  const loginSection = document.getElementById("loginSection");
  const responsesSection = document.getElementById("responsesSection");
  const responsesContainer = document.getElementById("responsesContainer");
  const logoutBtn = document.getElementById("logoutBtn");

  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    themeToggle.textContent = document.body.classList.contains("dark")
      ? "☀️"
      : "🌙";
  });

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;
    const time = new Date().toLocaleString();

    const response = { name, email, message, time };
    const responses = JSON.parse(localStorage.getItem("responses")) || [];
    responses.push(response);
    localStorage.setItem("responses", JSON.stringify(responses));

    contactForm.reset();
    alert("Message sent successfully!");
  });

  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const username = document.getElementById("adminUser").value.trim();
    const password = document.getElementById("adminPass").value.trim();

    if (username === "admin" && password === "1234") {
      loginSection.classList.add("hidden");
      responsesSection.classList.remove("hidden");
      loadResponses();
    } else {
      alert("Invalid credentials! Try Username: admin, Password: 1234");
    }
  });

  function loadResponses() {
    responsesContainer.innerHTML = "";
    const responses = JSON.parse(localStorage.getItem("responses")) || [];

    if (responses.length === 0) {
      responsesContainer.innerHTML = "<p>No responses yet.</p>";
      return;
    }

    responses.forEach((res) => {
      const div = document.createElement("div");
      div.classList.add("response-card");
      div.innerHTML = `
        <strong>${res.name}</strong> (${res.email})<br>
        <p>${res.message}</p>
        <small>${res.time}</small>
      `;
      responsesContainer.appendChild(div);
    });
  }

  logoutBtn.addEventListener("click", () => {
    responsesSection.classList.add("hidden");
    loginSection.classList.remove("hidden");
  });
});

// username: admin , password: 1234 //
