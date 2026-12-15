// ===== PARTIE 2 : fonctions console (version l9dima) =====

function afficherTous() {
  console.log("===== LISTE DES PRODUITS =====");
  produits.forEach(p => {
    console.log([p.id, p.nom, p.marque, p.categorie, p.prix + " DH", "Stock: " + p.quantite].join(" | "));
  });
}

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

  const copie = produits.slice();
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


// ===== PARTIE 2 : version DOM (page web) =====

function afficherStats() {
  document.getElementById("stat-nb").textContent = produits.length;

  const valeur = produits.reduce((s, p) => s + p.prix * p.quantite, 0);
  document.getElementById("stat-valeur").textContent = valeur.toLocaleString("fr-FR") + " DH";

  document.getElementById("stat-alertes").textContent =
    produits.filter(p => p.quantite < p.seuil).length;
}

// Dessine le tableau à partir d'une liste de produits
function afficherListe(liste) {
  const corps = document.getElementById("liste-produits");
  corps.innerHTML = "";

  liste.forEach(p => {
    const ligne = document.createElement("tr");
    if (p.quantite < p.seuil) ligne.classList.add("alerte");

    ligne.innerHTML = `
      <td>${p.id}</td><td>${p.nom}</td><td>${p.marque}</td><td>${p.categorie}</td>
      <td>${p.prix}</td><td>${p.quantite}</td><td>${p.seuil}</td>`;
    corps.appendChild(ligne);
  });
}

// Remplit le <select> avec les catégories (Set = sans doublons)
function remplirCategories() {
  const select = document.getElementById("filtre-categorie");
  new Set(produits.map(p => p.categorie)).forEach(cat => {
    const option = document.createElement("option");
    option.value = cat;
    option.textContent = cat;
    select.appendChild(option);
  });
}

// Zone "À réapprovisionner"
function afficherAlertes() {
  const ul = document.getElementById("liste-alertes");
  ul.innerHTML = "";

  const alertes = produits.filter(p => p.quantite < p.seuil);

  if (alertes.length === 0) {
    ul.innerHTML = "<li>Aucune alerte, stock OK</li>";
    return;
  }

  alertes.forEach(p => {
    const li = document.createElement("li");
    li.textContent = p.nom + " : stock " + p.quantite + " (seuil " + p.seuil + ")" +
      (p.quantite === 0 ? " - RUPTURE" : "");
    ul.appendChild(li);
  });
}

// Applique filtre + recherche + tri, puis redessine tout
function rafraichir() {
  let liste = produits.slice();

  const cat = document.getElementById("filtre-categorie").value;
  if (cat !== "") liste = liste.filter(p => p.categorie === cat);

  const mot = document.getElementById("recherche").value.trim().toLowerCase();
  if (mot !== "") {
    liste = liste.filter(p =>
      p.nom.toLowerCase().includes(mot) || p.marque.toLowerCase().includes(mot));
  }

  switch (document.getElementById("tri").value) {
    case "prix-asc":   liste.sort((a, b) => a.prix - b.prix); break;
    case "prix-desc":  liste.sort((a, b) => b.prix - a.prix); break;
    case "stock-asc":  liste.sort((a, b) => a.quantite - b.quantite); break;
    case "stock-desc": liste.sort((a, b) => b.quantite - a.quantite); break;
  }

  afficherListe(liste);
  afficherStats();
  afficherAlertes();
}

// Événements
document.getElementById("recherche").addEventListener("input", rafraichir);
document.getElementById("filtre-categorie").addEventListener("change", rafraichir);
document.getElementById("tri").addEventListener("change", rafraichir);

// Démarrage
remplirCategories();
rafraichir();