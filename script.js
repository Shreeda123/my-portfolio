document.getElementById("year").textContent = new Date().getFullYear();
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
menuToggle.addEventListener("click", () => navMenu.classList.toggle("open"));
document.querySelectorAll(".nav-links a").forEach((l) => l.addEventListener("click", () => navMenu.classList.remove("open")));
document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  document.getElementById("formStatus").textContent = `Thank you, ${document.getElementById("name").value.trim()}! Your message has been received.`;
  e.target.reset();
});
