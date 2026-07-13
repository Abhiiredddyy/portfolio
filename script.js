const menuButton = document.getElementById("menuButton");
const navLinks = document.getElementById("navLinks");

menuButton.addEventListener("click", function () {
navLinks.classList.toggle("show");
});

const menuLinks = document.querySelectorAll(".nav-links a");

menuLinks.forEach(function (link) {
link.addEventListener("click", function () {
navLinks.classList.remove("show");
});
});