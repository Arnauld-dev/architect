/* ==========================================================
   navigation.js : menu mobile + navigation fluide
   HTML utilisé : #bouton-menu (le bouton hamburger)
                  #menu-principal (la liste des liens)
   ========================================================== */

// Cette fonction ouvre le menu s'il est fermé, et le ferme s'il est ouvert
function basculerMenu() {
  const bouton = document.getElementById("bouton-menu");
  const menu = document.getElementById("menu-principal");

  // classList.toggle ajoute la classe si elle n'existe pas, la retire sinon
  menu.classList.toggle("ouvert");
  bouton.classList.toggle("ouvert");

  // On prévient les lecteurs d'écran de l'état du menu
  if (menu.classList.contains("ouvert")) {
    bouton.setAttribute("aria-expanded", "true");
  } else {
    bouton.setAttribute("aria-expanded", "false");
  }
}

// Cette fonction ferme le menu (utile après un clic sur un lien)
function fermerMenu() {
  const bouton = document.getElementById("bouton-menu");
  const menu = document.getElementById("menu-principal");
  menu.classList.remove("ouvert");
  bouton.classList.remove("ouvert");
  bouton.setAttribute("aria-expanded", "false");
}

// Défilement fluide pour les liens internes (ex : href="#services")
function allerVersSection(evenement) {
  const lien = evenement.currentTarget;
  const adresse = lien.getAttribute("href");

  // On ne traite que les liens du type "#nom" (pas "#" tout seul)
  if (adresse.length > 1) {
    const section = document.querySelector(adresse);
    if (section) {
      evenement.preventDefault(); // on bloque le saut brutal
      section.scrollIntoView({ behavior: "smooth" });
    }
  }
}

// Fonction principale : elle branche tous les événements
function initialiserNavigation() {
  const bouton = document.getElementById("bouton-menu");
  const liensMenu = document.querySelectorAll("#menu-principal a");
  const liensInternes = document.querySelectorAll('a[href^="#"]');

  // Événement click sur le bouton hamburger
  bouton.addEventListener("click", basculerMenu);

  // Boucle : chaque lien du menu ferme le menu quand on clique dessus
  for (let i = 0; i < liensMenu.length; i++) {
    liensMenu[i].addEventListener("click", fermerMenu);
  }

  // Boucle : chaque lien interne déclenche le défilement fluide
  for (let i = 0; i < liensInternes.length; i++) {
    liensInternes[i].addEventListener("click", allerVersSection);
  }
}

// On attend que la page soit chargée avant de lancer le code
document.addEventListener("DOMContentLoaded", initialiserNavigation);
