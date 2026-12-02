const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");
menuToggle.addEventListener("click", () => nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => nav.classList.remove("open")));
document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("enquiryForm").addEventListener("submit", function (event) {
  event.preventDefault();
  const name = document.getElementById("name").value.trim();
  const service = document.getElementById("service").value;
  const message = document.getElementById("message").value.trim();
  const text = `Hello RMJ Infotech,%0AName: ${encodeURIComponent(name)}%0AService: ${encodeURIComponent(service)}%0ARequirement: ${encodeURIComponent(message || "Please contact me.")}`;
  window.open(`https://wa.me/919550945388?text=${text}`, "_blank", "noopener");
});
