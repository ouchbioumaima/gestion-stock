function afficherTous() {
  console.log("===== LISTE DES PRODUITS =====");
  produits.forEach(p => {
    console.log([p.id, p.nom, p.marque, p.categorie, p.prix + " DH", "Stock: " + p.quantite].join(" | "));
  });
}
//afficherTous();



function rechercherProduit() {
  const mot = prompt("Nom ou marque :");
  if (mot === null || mot.trim() === "") {
    console.log("Recherche vide");
    return;
  }
  const m = mot.trim().toLowerCase();
  const resultat = produits.filter(p =>
    p.nom.toLowerCase().includes(m) || p.marque.toLowerCase().includes(m)
  );
  if (resultat.length === 0) {
    console.log("Aucun produit trouvé");
  } else {
    resultat.forEach(p => console.log(p.nom, "-", p.marque, "-", p.prix, "DH - stock:", p.quantite));
  }
}
//rechercherProduit();



function filtrerParCategorie() {
  const categories = Array.from(new Set(produits.map(p => p.categorie)));
  const liste = categories.map((c, i) => (i + 1) + " - " + c).join("\n");
  const choix = Number(prompt("Choisis une catégorie :\n" + liste));

  if (isNaN(choix) || choix < 1 || choix > categories.length) {
    console.log("Choix invalide");
    return;
  }
  const cat = categories[choix - 1];
  console.log("=== " + cat + " ===");
  produits.filter(p => p.categorie === cat)
          .forEach(p => console.log(p.nom, "-", p.prix, "DH - stock:", p.quantite));
}
//filtrerParCategorie();


function alertesStock() {
  const alertes = produits.filter(p => p.quantite < p.seuil);
  if (alertes.length === 0) {
    console.log("Aucune alerte, stock OK");
    return alertes;
  }
  alertes.forEach(p => {
    console.log("ALERTE ROUGE : " + p.nom + " (stock " + p.quantite + " < seuil " + p.seuil + ")");
  });
  return alertes;
}
//alertesStock();


function trierProduits() {
  const critere = prompt("Trier par : prix / quantite");
  const ordre = prompt("Ordre : croissant / decroissant");

  let cle;
  switch (critere) {
    case "prix":     cle = "prix"; break;
    case "quantite": cle = "quantite"; break;
    default:
      console.log("Critère invalide");
      return;
  }

  const copie = produits.slice(); // copie bach ma nbeddlu ch tableau l'asli
  if (ordre === "croissant") {
    copie.sort((a, b) => a[cle] - b[cle]);
  } else if (ordre === "decroissant") {
    copie.sort((a, b) => b[cle] - a[cle]);
  } else {
    console.log("Ordre invalide");
    return;
  }
  copie.forEach(p => console.log(p.nom, "-", p.prix, "DH - stock:", p.quantite));
}
//trierProduits()

function statistiques() {
  console.log("===== STATISTIQUES =====");
  console.log("Nombre de produits :", produits.length);

  const valeur = produits.reduce((s, p) => s + p.prix * p.quantite, 0);
  console.log("Valeur totale du stock :", valeur, "DH");

  const parCategorie = new Map();
  produits.forEach(p => {
    parCategorie.set(p.categorie, (parCategorie.get(p.categorie) || 0) + 1);
  });
  for (const [cat, nb] of parCategorie) {
    console.log(cat, ":", nb, "produit(s)");
  }

  const categories = new Set(produits.map(p => p.categorie));
  console.log("Catégories :", Array.from(categories).join(", "));

  const aReappro = produits.filter(p => p.quantite < p.seuil);
  console.log("À réapprovisionner :", aReappro.map(p => p.nom).join(", "));
}
//statistiques();


