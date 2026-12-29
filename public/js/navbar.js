// Sélectionner le menu de navigation
const navbar = document.querySelector(".navbar");

// Ajouter un effet au défilement de la page
window.addEventListener("scroll", function () {
    if (window.scrollY > 50) {
        navbar.classList.add("navbar-scrolled");
    } else {
        navbar.classList.remove("navbar-scrolled");
    }
});
