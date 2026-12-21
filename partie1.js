// ==========================================
// PARTIE 1 : Gestion des produits et du stock
// ==========================================

// Sélection des éléments du DOM
const formulaireProduit = document.getElementById("formProduit");
const formulaireStock = document.getElementById("formStock");
const selectionStock = document.getElementById("produitStock");
const zoneMessage = document.getElementById("message");

let idModification = null;

// Afficher un message dans la page
function afficherMessagePartie1(texte) {
  zoneMessage.textContent = texte;
}

// Lire la valeur d'un champ HTML
function lireChampPartie1(id) {
  return document.getElementById(id).value;
}

// ==========================================
// 1. Ajouter un produit
// ==========================================

function ajouterProduit() {
  idModification = null;
  formulaireProduit.reset();

  formulaireProduit.scrollIntoView({ behavior: "smooth" });
  document.getElementById("nom").focus();

  afficherMessagePartie1("Remplissez les informations du produit.");
}

// ==========================================
// 2. Supprimer un produit
// ==========================================

function supprimerProduit(id) {
  const index = produits.findIndex(p => p.id === id);

  if (index === -1) {
    afficherMessagePartie1("Produit introuvable.");
    return;
  }

  const produit = produits[index];

  if (confirm(`Voulez-vous supprimer "${produit.nom}" ?`)) {
    produits.splice(index, 1);

    if (idModification === id) {
      idModification = null;
      formulaireProduit.reset();
    }

    actualiserDOMPartie1();
    afficherMessagePartie1("Produit supprimé avec succès.");
  }
}

// ==========================================
// 3. Modifier un produit
// ==========================================

function modifierProduit(id) {
  const produit = produits.find(p => p.id === id);

  if (!produit) {
    afficherMessagePartie1("Produit introuvable.");
    return;
  }

  idModification = id;

  document.getElementById("nom").value = produit.nom;
  document.getElementById("marque").value = produit.marque;
  document.getElementById("categorie").value = produit.categorie;
  document.getElementById("prix").value = produit.prix;
  document.getElementById("quantite").value = produit.quantite;
  document.getElementById("seuil").value = produit.seuil;

  formulaireProduit.scrollIntoView({ behavior: "smooth" });

  afficherMessagePartie1(
    "Modifiez les informations puis cliquez sur Enregistrer."
  );
}

// ==========================================
// 4. Mouvement de stock
// ==========================================

function mouvementStock(id) {
  formulaireStock.scrollIntoView({ behavior: "smooth" });

  if (id !== undefined) {
    selectionStock.value = String(id);
  }

  afficherMessagePartie1(
    "Choisissez le produit, le type et la quantité."
  );
}

// ==========================================
// 5. Boutons principaux
// ==========================================

function actionAjouter() {
  ajouterProduit();
}

function actionModifier() {
  afficherMessagePartie1(
    "Cliquez sur Modifier dans la ligne du produit."
  );
}

function actionSupprimer() {
  afficherMessagePartie1(
    "Cliquez sur Supprimer dans la ligne du produit."
  );
}

function actionMouvement() {
  mouvementStock();
}

// ==========================================
// 6. Enregistrer un produit
// Événement submit du formulaire
// ==========================================

formulaireProduit.addEventListener("submit", function(event) {
  event.preventDefault();

  const nom = lireChampPartie1("nom").trim();
  const marque = lireChampPartie1("marque").trim();
  const categorie = lireChampPartie1("categorie").trim();

  const prix = Number(lireChampPartie1("prix"));
  const quantite = Number(lireChampPartie1("quantite"));
  const seuil = Number(lireChampPartie1("seuil"));

  // Validation des champs texte
  if (nom === "" || marque === "" || categorie === "") {
    afficherMessagePartie1("Veuillez remplir tous les champs.");
    return;
  }

  // Validation du prix
  if (!Number.isFinite(prix) || prix <= 0) {
    afficherMessagePartie1("Le prix doit être supérieur à 0.");
    return;
  }

  // Validation de la quantité et du seuil
  if (!Number.isInteger(quantite) || quantite < 0 ||
      !Number.isInteger(seuil) || seuil < 0) {
    afficherMessagePartie1(
      "La quantité et le seuil doivent être des entiers positifs ou nuls."
    );
    return;
  }

  if (idModification === null) {

    // Générer un nouvel identifiant
    const nouvelId = produits.length === 0
      ? 1
      : Math.max(...produits.map(p => p.id)) + 1;

    // Créer le produit
    const nouveauProduit = {
      id: nouvelId,
      nom: nom,
      marque: marque,
      categorie: categorie,
      prix: prix,
      quantite: quantite,
      seuil: seuil
    };

    // Ajouter au tableau
    produits.push(nouveauProduit);

    afficherMessagePartie1("Produit ajouté avec succès.");

  } else {

    // Rechercher le produit à modifier
    const produit = produits.find(p => p.id === idModification);

    if (!produit) {
      afficherMessagePartie1("Produit introuvable.");
      return;
    }

    // Modifier les informations
    produit.nom = nom;
    produit.marque = marque;
    produit.categorie = categorie;
    produit.prix = prix;
    produit.quantite = quantite;
    produit.seuil = seuil;

    afficherMessagePartie1("Produit modifié avec succès.");
  }

  idModification = null;
  formulaireProduit.reset();

  actualiserDOMPartie1();
});

// ==========================================
// 7. Bouton Annuler
// ==========================================

document.getElementById("annuler").addEventListener("click", function() {
  idModification = null;
  formulaireProduit.reset();

  afficherMessagePartie1("Opération annulée.");
});

// ==========================================
// 8. Enregistrer une entrée ou une sortie
// ==========================================

formulaireStock.addEventListener("submit", function(event) {
  event.preventDefault();

  const id = Number(selectionStock.value);
  const type = lireChampPartie1("typeStock");
  const quantite = Number(lireChampPartie1("qteStock"));

  const produit = produits.find(p => p.id === id);

  if (!produit) {
    afficherMessagePartie1("Choisissez un produit valide.");
    return;
  }

  if (!Number.isInteger(quantite) || quantite <= 0) {
    afficherMessagePartie1("La quantité doit être un entier supérieur à 0.");
    return;
  }

  if (type === "entree") {

    produit.quantite += quantite;

    afficherMessagePartie1(
      `Entrée enregistrée. Nouveau stock : ${produit.quantite}`
    );

  } else if (type === "sortie") {

    if (quantite > produit.quantite) {
      afficherMessagePartie1("Stock insuffisant pour cette sortie.");
      return;
    }

    produit.quantite -= quantite;

    afficherMessagePartie1(
      `Sortie enregistrée. Nouveau stock : ${produit.quantite}`
    );

  } else {
    afficherMessagePartie1("Type de mouvement invalide.");
    return;
  }

  formulaireStock.reset();
  actualiserDOMPartie1();
});

// ==========================================
// 9. Actualiser le DOM
// ==========================================

function actualiserDOMPartie1() {

  // Liste déroulante du mouvement de stock
  const choixActuel = selectionStock.value;
  selectionStock.replaceChildren();

  const optionVide = document.createElement("option");
  optionVide.value = "";
  optionVide.textContent = "Choisir un produit";
  selectionStock.appendChild(optionVide);

  produits.forEach(function(produit) {
    const option = document.createElement("option");
    option.value = produit.id;
    option.textContent = produit.nom;
    selectionStock.appendChild(option);
  });

  selectionStock.value = choixActuel;

  // Le tableau, les statistiques, les alertes et les filtres
  // sont redessinés par la Partie 2
  rafraichir();
}

// Premier affichage des produits
actualiserDOMPartie1();