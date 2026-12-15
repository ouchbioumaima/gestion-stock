// Partie 1 : ajouter, supprimer, modifier, mouvement de stock, menu// Demande un nombre valide à l'utilisateur.
// minInclus indique la valeur minimale autorisée.
function demanderNombre(message, minInclus) {
  let valeur;
  let saisie;

  do {
      saisie = prompt(message);

    // L'utilisateur a appuyé sur Annuler
    if (saisie === null) {
      return null;
    }

    valeur = Number(saisie);

    if (saisie.trim() === "" || isNaN(valeur) || valeur < minInclus) {
      alert(`Veuillez entrer un nombre supérieur ou égal à ${minInclus}.`);
    }
    } while (
    saisie.trim() === "" ||
    isNaN(valeur) ||
    valeur < minInclus
  );

  return valeur;
}

// Demande un texte non vide.
function demanderTexte(message) {
  let valeur;

  do {
    valeur = prompt(message);

    if (valeur === null) {
      return null;
    }

    valeur = valeur.trim();

    if (valeur === "") {
      alert("Ce champ ne peut pas être vide.");
    }
  } while (valeur === "");

  return valeur;
}

// 1. Ajouter un produit
function ajouterProduit() {
  const nom = demanderTexte("Nom du produit :");
  if (nom === null) return;

  const marque = demanderTexte("Marque :");
  if (marque === null) return;

  const categorie = demanderTexte(
    "Catégorie (Smartphones, Laptops / PC, Accessoires...) :"
  );
  if (categorie === null) return;

  const prix = demanderNombre("Prix en DH (supérieur à 0) :", 0.01);
  if (prix === null) return;

  // 0 est autorisé pour la quantité initiale :
  // un produit peut être enregistré même s'il est en rupture.
  const quantite = demanderNombre("Quantité en stock (0 ou plus) :", 0);
  if (quantite === null) return;

  const seuil = demanderNombre("Seuil d'alerte (0 ou plus) :", 0);
  if (seuil === null) return;

  // Génère un nouvel identifiant supérieur aux identifiants existants.
  const nouvelId =
    produits.length === 0
      ? 1
      : Math.max(...produits.map(produit => produit.id)) + 1;

  const nouveauProduit = {
    id: nouvelId,
    nom: nom,
    marque: marque,
    categorie: categorie,
    prix: prix,
    quantite: quantite,
    seuil: seuil
  };

  produits.push(nouveauProduit);

  alert(`Le produit "${nom}" a été ajouté avec succès.`);
}

// Demande l'identifiant d'un produit existant et le retrouve.
function trouverProduitParId() {
  const id = demanderNombre("Entrez l'identifiant du produit :", 1);
  if (id === null) return null;

  const produit = produits.find(p => p.id === id);

  if (!produit) {
    alert("Aucun produit ne possède cet identifiant.");
    return null;
  }

  return produit;
}

// 2. Supprimer un produit
function supprimerProduit() {
  const produit = trouverProduitParId();
  if (produit === null) return;

  const index = produits.findIndex(p => p.id === produit.id);

  if (confirm(`Voulez-vous supprimer "${produit.nom}" ?`)) {
    produits.splice(index, 1);
    alert("Le produit a été supprimé.");
  }
}

// 3. Modifier un produit
function modifierProduit() {
  const produit = trouverProduitParId();
  if (produit === null) return;

  const choix = prompt(
    `Produit : ${produit.nom}\n` +
    "Quel champ voulez-vous modifier ?\n" +
    "1. Nom\n" +
    "2. Marque\n" +
    "3. Catégorie\n" +
    "4. Prix\n" +
    "5. Quantité\n" +
    "6. Seuil d'alerte"
  );

  if (choix === null) return;

  switch (choix) {
    case "1": {
      const valeur = demanderTexte("Nouveau nom :");
      if (valeur !== null) produit.nom = valeur;
      break;
    }

    case "2": {
      const valeur = demanderTexte("Nouvelle marque :");
      if (valeur !== null) produit.marque = valeur;
      break;
    }

    case "3": {
      const valeur = demanderTexte("Nouvelle catégorie :");
      if (valeur !== null) produit.categorie = valeur;
      break;
    }

    case "4": {
      const valeur = demanderNombre("Nouveau prix (supérieur à 0) :", 0.01);
      if (valeur !== null) produit.prix = valeur;
      break;
    }

    case "5": {
      const valeur = demanderNombre("Nouvelle quantité (0 ou plus) :", 0);
      if (valeur !== null) produit.quantite = valeur;
      break;
    }

    case "6": {
      const valeur = demanderNombre("Nouveau seuil (0 ou plus) :", 0);
      if (valeur !== null) produit.seuil = valeur;
      break;
    }

    default:
      alert("Choix invalide.");
      return;
  }

  alert("Le produit a été modifié.");
}

// 4. Enregistrer une entrée ou une sortie de stock
function mouvementStock() {
  const produit = trouverProduitParId();
  if (produit === null) return;

  const type = prompt(
    `Produit : ${produit.nom}\n` +
    `Stock actuel : ${produit.quantite}\n` +
    "Tapez 1 pour une entrée ou 2 pour une sortie :"
  );

  if (type === null) return;

  if (type !== "1" && type !== "2") {
    alert("Choix invalide.");
    return;
  }

  const quantiteMouvement = demanderNombre(
    "Quantité du mouvement (supérieure à 0) :",
    1
  );
  if (quantiteMouvement === null) return;

  if (type === "1") {
    produit.quantite += quantiteMouvement;
    alert(
      `Entrée enregistrée. Nouveau stock : ${produit.quantite}`
    );
  } else {
    if (quantiteMouvement > produit.quantite) {
      alert("Stock insuffisant pour cette sortie.");
      return;
    }

    produit.quantite -= quantiteMouvement;
    alert(
      `Sortie enregistrée. Nouveau stock : ${produit.quantite}`
    );
  }
}

// 5. Menu principal
function menuPrincipal() {
  let choix;

  do {
    choix = prompt(
      "=== Gestion du magasin ===\n" +
      "1. Ajouter un produit\n" +
      "2. Supprimer un produit\n" +
      "3. Modifier un produit\n" +
      "4. Mouvement de stock\n" +
      "5. Afficher tous les produits\n" +
      "6. Rechercher un produit\n" +
      "7. Filtrer par catégorie\n" +
      "8. Alertes de stock\n" +
      "9. Trier les produits\n" +
      "10. Statistiques\n" +
      "0. Quitter"
    );

    // Annuler le prompt ferme aussi le menu.
    if (choix === null) {
      choix = "0";
    }

    switch (choix) {
      case "1":
        ajouterProduit();
        break;

      case "2":
        supprimerProduit();
        break;

      case "3":
        modifierProduit();
        break;

      case "4":
        mouvementStock();
        break;

        case "5":
         afficherTous();
          break;

          case "6":
            rechercherProduit();
            break;

            case "7":
                filtrerParCategorie();
                break;

                case"8":
                alertesStock();
                break;

                case "9":
                    trierProduits();
                    break;
                    case "10":
                        statistiques();
                        break;

                        case "0":
                            alert("Au revoir !");
                            break;
                            
                            default:
                                  alert("Choix invalide. Choisissez 0, 1, 2, 3 ou 4.");
                                }
                             } while (choix !== "0");
                            }
      // Lance le menu quand la page est chargée.
      //menuPrincipal();