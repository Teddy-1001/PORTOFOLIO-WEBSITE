const header = document.getElementById("main-header");

window.addEventListener("scroll", () => {
  const scrolled = window.scrollY > 50;

  header.classList.toggle("opacity-70", scrolled);
  header.classList.toggle("opacity-100", !scrolled);
});