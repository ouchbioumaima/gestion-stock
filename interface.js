// Affiche les produits dans le tableau HTML.
function afficherTableau() {
  const corpsTableau = document.getElementById("liste-produits");

  corpsTableau.innerHTML = "";

  produits.forEach(produit => {
    const ligne = document.createElement("tr");

    if (produit.quantite < produit.seuil) {
      ligne.classList.add("alerte");
    }

    ligne.innerHTML = `
      <td>${produit.id}</td>
      <td>${produit.nom}</td>
      <td>${produit.marque}</td>
      <td>${produit.categorie}</td>
      <td>${produit.prix}</td>
      <td>${produit.quantite}</td>
      <td>${produit.seuil}</td>
    `;

    corpsTableau.appendChild(ligne);
  });
}

// Lance ta fonction d'ajout, puis rafraîchit le tableau.
function actionAjouter() {
  ajouterProduit();
  afficherTableau();
}

// Lance ta fonction de modification, puis rafraîchit le tableau.
function actionModifier() {
  modifierProduit();
  afficherTableau();
}

// Lance ta fonction de suppression, puis rafraîchit le tableau.
function actionSupprimer() {
  supprimerProduit();
  afficherTableau();
}

// Lance ta fonction de mouvement de stock, puis rafraîchit le tableau.
function actionMouvement() {
  mouvementStock();
  afficherTableau();
}

// Affiche les produits dès l'ouverture de la page.
function afficherTableau() {
  rafraichir();
}