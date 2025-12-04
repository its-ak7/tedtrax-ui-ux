// Mobile menu toggle — simple and easy for fresher level
const hamb = document.getElementById("hambBtn");
const nav = document.getElementById("navLinks");

if (hamb) {
  hamb.addEventListener("click", () => {
    nav.style.display = nav.style.display === "flex" ? "none" : "flex";
  });
}

// Basic contact form message handling
const form = document.getElementById("contactForm");
if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const msg = document.getElementById("message").value.trim();
    const output = document.getElementById("formMsg");

    if (!name || !email || !msg) {
      output.textContent = "Please fill all required fields.";
      output.style.color = "red";
      return;
    }

    output.textContent = "Message sent successfully (demo).";
    output.style.color = "green";
    form.reset();
  });
}
