// Récupération du formulaire
const loginForm = document.getElementById("loginForm");
// Récupération du message
const message = document.getElementById("message");
// Vérification lors de l'envoi du formulaire
loginForm.addEventListener("submit", function(event) {

    // Empêcher le rechargement de la page
    event.preventDefault();

    // Récupération des valeurs saisies
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    // Vérification des champs
    if (email === "" || password === "") {
        message.textContent = "Veuillez remplir tous les champs.";
        message.style.color = "#e78351";
    } else {
        message.textContent = "Formulaire rempli avec succès !";
        message.style.color = "#2c6b52";
    }
});
