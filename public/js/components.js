
// Charger le menu de navigation
fetch("navbar.html")
    .then(response => {
        if (!response.ok) {
            throw new Error("Impossible de charger le menu");
        }
        return response.text();
    })
    .then(data => {
        document.getElementById("navbar-container").innerHTML = data;

        // Activer l'effet au défilement
        const navbar = document.querySelector(".navbar");

        if (navbar) {
            window.addEventListener("scroll", function () {
                if (window.scrollY > 50) {
                    navbar.classList.add("navbar-scrolled");
                } else {
                    navbar.classList.remove("navbar-scrolled");
                }
            });
        }
    })
    .catch(error => console.error(error));

// Charger le footer
fetch("footer.html")
    .then(response => {
        if (!response.ok) {
            throw new Error("Impossible de charger le footer");
        }
        return response.text();
    })
    .then(data => {
        document.getElementById("footer-container").innerHTML = data;
    })
    .catch(error => console.error(error));
