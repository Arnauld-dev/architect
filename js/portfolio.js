/* ==========================================================
   portfolio.js : filtrage des réalisations par catégorie
   HTML utilisé : .filtre (boutons, attribut data-categorie)
                  .projet (cartes, attribut data-categorie)
   Pour ajouter une catégorie : ajoutez un bouton .filtre dans le HTML
   avec la même valeur data-categorie que vos cartes.
   ========================================================== */

// Affiche seulement les projets de la catégorie choisie ("tous" = tout afficher)
function filtrerProjets(categorie) {
  const projets = document.querySelectorAll(".projet");

  for (let i = 0; i < projets.length; i++) {
    const categorieProjet = projets[i].getAttribute("data-categorie");

    if (categorie === "tous" || categorieProjet === categorie) {
      projets[i].classList.remove("cache");
    } else {
      projets[i].classList.add("cache");
    }
  }
}

// Appelée à chaque clic sur un bouton de filtre
function cliquerSurFiltre(evenement) {
  const boutonClique = evenement.currentTarget;
  const boutons = document.querySelectorAll(".filtre");

  // On retire "active" de tous les boutons, puis on le met sur celui cliqué
  for (let i = 0; i < boutons.length; i++) {
    boutons[i].classList.remove("active");
    boutons[i].setAttribute("aria-pressed", "false");
  }
  boutonClique.classList.add("active");
  boutonClique.setAttribute("aria-pressed", "true");

  filtrerProjets(boutonClique.getAttribute("data-categorie"));
}

function initialiserPortfolio() {
  const boutons = document.querySelectorAll(".filtre");
  for (let i = 0; i < boutons.length; i++) {
    boutons[i].addEventListener("click", cliquerSurFiltre);
  }
}

document.addEventListener("DOMContentLoaded", initialiserPortfolio);
