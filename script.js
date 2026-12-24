const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle?.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
  });
});

document.querySelector("#year").textContent = new Date().getFullYear();

document.querySelector("#order-form")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);
  const message = [
    "Hello Zia's Bakery!",
    `My name is ${data.get("name")}.`,
    `I am interested in: ${data.get("occasion")}.`,
    `Event date: ${data.get("date")}.`,
    `Phone: ${data.get("phone")}.`,
    `Details: ${data.get("message") || "No extra details yet."}`
  ].join("\n");

  window.open(`https://wa.me/256745537440?text=${encodeURIComponent(message)}`, "_blank", "noopener");
});
