/* ==========================================================
   contact.js : validation du formulaire + envoi via WhatsApp
   HTML utilisé : #formulaire-contact, et les champs #nom, #telephone,
                  #email, #service, #message
   Chaque champ est dans un <div class="champ"> qui contient un
   <span class="message-erreur"> pour afficher l'erreur.
   NB : le formulaire n'envoie rien à un serveur. Il ouvre WhatsApp.
   Dépend de main.js (fonction creerLienWhatsApp).
   ========================================================== */

// Affiche une erreur sous un champ
function afficherErreur(idChamp, texte) {
  const champ = document.getElementById(idChamp);
  const bloc = champ.parentElement;
  bloc.classList.add("erreur");
  bloc.querySelector(".message-erreur").textContent = texte;
}

// Efface l'erreur d'un champ
function effacerErreur(idChamp) {
  const champ = document.getElementById(idChamp);
  const bloc = champ.parentElement;
  bloc.classList.remove("erreur");
  bloc.querySelector(".message-erreur").textContent = "";
}

// Vérifie tous les champs. Retourne true si tout est correct, false sinon.
function verifierFormulaire() {
  let formulaireValide = true;

  const nom = document.getElementById("nom").value.trim();
  const telephone = document.getElementById("telephone").value.trim();
  const email = document.getElementById("email").value.trim();
  const service = document.getElementById("service").value;
  const message = document.getElementById("message").value.trim();

  // Nom : au moins 2 caractères
  if (nom.length < 2) {
    afficherErreur("nom", "Entrez votre nom (2 caractères minimum).");
    formulaireValide = false;
  } else {
    effacerErreur("nom");
  }

  // Téléphone : au moins 8 chiffres (on accepte +, espaces et tirets)
  const chiffres = telephone.replace(/[^0-9]/g, "");
  if (chiffres.length < 8) {
    afficherErreur("telephone", "Entrez un numéro valide (8 chiffres minimum).");
    formulaireValide = false;
  } else {
    effacerErreur("telephone");
  }

  // Email : facultatif, mais s'il est rempli il doit contenir @ et un point
  if (email !== "" && (email.indexOf("@") === -1 || email.indexOf(".") === -1)) {
    afficherErreur("email", "Entrez une adresse email valide (ex : nom@exemple.com).");
    formulaireValide = false;
  } else {
    effacerErreur("email");
  }

  // Service : il faut en choisir un
  if (service === "") {
    afficherErreur("service", "Choisissez un service.");
    formulaireValide = false;
  } else {
    effacerErreur("service");
  }

  // Message : au moins 10 caractères
  if (message.length < 10) {
    afficherErreur("message", "Écrivez un message (10 caractères minimum).");
    formulaireValide = false;
  } else {
    effacerErreur("message");
  }

  return formulaireValide;
}

// Construit le texte du message WhatsApp à partir des champs
function construireMessageWhatsApp() {
  const nom = document.getElementById("nom").value.trim();
  const telephone = document.getElementById("telephone").value.trim();
  const email = document.getElementById("email").value.trim();
  const service = document.getElementById("service").value;
  const message = document.getElementById("message").value.trim();

  let texte = "Bonjour ARCHITECH DIGITAL,\n";

  texte = texte + "Nom : " + nom + "\n";
  texte = texte + "Téléphone : " + telephone + "\n";

  if (email !== "") {
    texte = texte + "Email : " + email + "\n";
  }

  texte = texte + "Service : " + service + "\n";
  texte = texte + "Message : " + message;
  return texte;
}

// Appelée quand on clique sur "Envoyer"
function envoyerFormulaire(evenement) {
  evenement.preventDefault(); // empêche le rechargement de la page

  if (verifierFormulaire()) {
    const lien = creerLienWhatsApp(construireMessageWhatsApp());

    window.open(lien, "_blank", "noopener");
    
    document.getElementById("info-envoi").textContent =
      "WhatsApp s'ouvre avec votre message. Appuyez sur Envoyer dans WhatsApp pour le transmettre.";
  } else {
    document.getElementById("info-envoi").textContent =
      "Corrigez les champs signalés en rouge.";
  }
}

function initialiserContact() {
  document.getElementById("formulaire-contact").addEventListener("submit", envoyerFormulaire);
}

document.addEventListener("DOMContentLoaded", initialiserContact);
