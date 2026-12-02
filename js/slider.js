/* ==========================================================
   slider.js : slider du Hero (page d'accueil)
   HTML utilisé : .diapositive (les 3 slides), .slider-point (les points),
                  #slider-precedent et #slider-suivant (les flèches), #slider
   ========================================================== */

// Variables du slider
let indexActuel = 0;          // numéro de la diapositive affichée (0 = la première)
let minuteur = null;          // contiendra le défilement automatique
const DELAI = 5000;           // temps entre deux slides (5000 ms = 5 secondes)

// Affiche la diapositive demandée et cache les autres
function afficherDiapositive(numero) {
  const diapositives = document.querySelectorAll(".diapositive");
  const points = document.querySelectorAll(".slider-point");

  // Si on dépasse la fin, on revient au début. Si on recule trop, on va à la fin.
  if (numero >= diapositives.length) {
    numero = 0;
  } else if (numero < 0) {
    numero = diapositives.length - 1;
  }
  indexActuel = numero;

  // Boucle : on retire "active" partout, puis on l'ajoute à la bonne diapositive
  for (let i = 0; i < diapositives.length; i++) {
    diapositives[i].classList.remove("active");
    points[i].classList.remove("active");
    diapositives[i].setAttribute("aria-hidden", "true");
  }
  diapositives[indexActuel].classList.add("active");
  points[indexActuel].classList.add("active");
  diapositives[indexActuel].setAttribute("aria-hidden", "false");
}

function diapositiveSuivante() {
  afficherDiapositive(indexActuel + 1);
}

function diapositivePrecedente() {
  afficherDiapositive(indexActuel - 1);
}

// Défilement automatique
function demarrerDefilement() {
  arreterDefilement(); // sécurité : on évite d'avoir deux minuteurs
  minuteur = setInterval(diapositiveSuivante, DELAI);
}

function arreterDefilement() {
  if (minuteur !== null) {
    clearInterval(minuteur);
    minuteur = null;
  }
}

// Clic sur un point : on va à la diapositive correspondante
function cliquerSurPoint(evenement) {
  const numero = Number(evenement.currentTarget.getAttribute("data-index"));
  afficherDiapositive(numero);
}

function initialiserSlider() {
  const slider = document.getElementById("slider");
  const points = document.querySelectorAll(".slider-point");

  afficherDiapositive(0);

  document.getElementById("slider-suivant").addEventListener("click", diapositiveSuivante);
  document.getElementById("slider-precedent").addEventListener("click", diapositivePrecedente);

  for (let i = 0; i < points.length; i++) {
    points[i].addEventListener("click", cliquerSurPoint);
  }

  // Pause quand la souris est sur le slider ou quand on utilise le clavier
  slider.addEventListener("mouseenter", arreterDefilement);
  slider.addEventListener("mouseleave", demarrerDefilement);
  slider.addEventListener("focusin", arreterDefilement);
  slider.addEventListener("focusout", demarrerDefilement);

  // Pas de défilement automatique si l'utilisateur préfère réduire les animations
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    demarrerDefilement();
  }
}

document.addEventListener("DOMContentLoaded", initialiserSlider);
