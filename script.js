window.addEventListener("scroll", function () {
  const nav = document.querySelector("nav");
  if (window.scrollY > 50) {
    nav.classList.add("scrolled");
  } else {
    nav.classList.remove("scrolled");
  }
});

function toggleAC(header) {
  const item = header.closest(".ac-item");
  item.classList.toggle("open");
}
