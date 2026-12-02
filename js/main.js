/* ==========================================================
   main.js : fonctions communes à toutes les pages
   1. Numéro WhatsApp  2. Liens WhatsApp  3. Bouton retour en haut
   4. Animations au défilement  5. FAQ
   ========================================================== */

// 1. Numéro WhatsApp au format international, sans "+" ni espaces.
//    Pour changer de numéro, modifiez uniquement cette ligne.
const NUMERO_WHATSAPP = "+25762985257";

// Construit l'adresse WhatsApp avec un message prérempli
function creerLienWhatsApp(message) {
  // encodeURIComponent transforme le texte pour qu'il passe dans une adresse web
  return "https://wa.me/" + NUMERO_WHATSAPP + "?text=" + encodeURIComponent(message);
}

// 2. Chaque lien avec l'attribut data-whatsapp="..." reçoit son adresse WhatsApp
function preparerLiensWhatsApp() {
  const liens = document.querySelectorAll("[data-whatsapp]");

  for (let i = 0; i < liens.length; i++) {
    const message = liens[i].getAttribute("data-whatsapp");
    liens[i].setAttribute("href", creerLienWhatsApp(message));
    liens[i].setAttribute("target", "_blank");
    liens[i].setAttribute("rel", "noopener noreferrer");
  }
}

// 3. Bouton retour en haut : visible seulement quand on a défilé de plus de 400px
function gererBoutonRetourHaut() {
  const bouton = document.getElementById("retour-haut");

  if (window.scrollY > 400) {
    bouton.classList.add("visible");
  } else {
    bouton.classList.remove("visible");
  }
}

function remonterEnHaut() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// 4. Animations : un élément avec la classe "apparition" devient visible
//    quand il entre dans l'écran.
function afficherElementsVisibles() {
  const elements = document.querySelectorAll(".apparition");
  const hauteurEcran = window.innerHeight;

  for (let i = 0; i < elements.length; i++) {
    const position = elements[i].getBoundingClientRect().top;
    if (position < hauteurEcran - 60) {
      elements[i].classList.add("visible");
    }
  }
}

// 5. FAQ : un clic sur une question ouvre ou ferme sa réponse
function basculerReponseFaq(evenement) {
  const question = evenement.currentTarget;
  // La réponse est l'élément juste après le bouton de la question
  const reponse = question.nextElementSibling;

  if (reponse.classList.contains("ouvert")) {
    reponse.classList.remove("ouvert");
    question.setAttribute("aria-expanded", "false");
  } else {
    reponse.classList.add("ouvert");
    question.setAttribute("aria-expanded", "true");
  }
}

function initialiserFaq() {
  const questions = document.querySelectorAll(".faq-question");
  for (let i = 0; i < questions.length; i++) {
    questions[i].addEventListener("click", basculerReponseFaq);
  }
}

// Fonction principale
function initialiserPage() {
  preparerLiensWhatsApp();
  initialiserFaq();
  afficherElementsVisibles();

  document.getElementById("retour-haut").addEventListener("click", remonterEnHaut);

  // L'événement "scroll" se déclenche à chaque défilement de la page
  window.addEventListener("scroll", gererBoutonRetourHaut);
  window.addEventListener("scroll", afficherElementsVisibles);
}

document.addEventListener("DOMContentLoaded", initialiserPage);
