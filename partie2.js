// ==========================================
// PARTIE 2 : affichage, recherche, filtre,
// tri, alertes et statistiques (DOM)
// ==========================================

// Statistiques : nombre, valeur du stock, alertes, produits par catégorie
function afficherStats() {
  document.getElementById("stat-nb").textContent = produits.length;

  const valeur = produits.reduce((s, p) => s + p.prix * p.quantite, 0);
  document.getElementById("stat-valeur").textContent =
    valeur.toLocaleString("fr-FR") + " DH";

  document.getElementById("stat-alertes").textContent =
    produits.filter(p => p.quantite < p.seuil).length;

  // Map : catégorie -> nombre de produits
  const parCategorie = new Map();
  produits.forEach(p => {
    parCategorie.set(p.categorie, (parCategorie.get(p.categorie) || 0) + 1);
  });

  const zone = document.getElementById("stats-categories");
  zone.replaceChildren();
  for (const [cat, nb] of parCategorie) {
    const badge = document.createElement("span");
    badge.className = "badge";
    badge.textContent = cat + " : " + nb;
    zone.appendChild(badge);
  }
}

// Dessine le tableau (avec les boutons Modifier / Supprimer)
function afficherListe(liste) {
  const corps = document.getElementById("liste-produits");
  corps.replaceChildren();

  if (liste.length === 0) {
    const ligne = document.createElement("tr");
    const cellule = document.createElement("td");
    cellule.colSpan = 8;
    cellule.textContent = "Aucun produit trouvé.";
    ligne.appendChild(cellule);
    corps.appendChild(ligne);
    return;
  }

  liste.forEach(p => {
    const ligne = document.createElement("tr");
    if (p.quantite < p.seuil) ligne.classList.add("alerte");

    [p.id, p.nom, p.marque, p.categorie, p.prix, p.quantite, p.seuil].forEach(valeur => {
      const cellule = document.createElement("td");
      cellule.textContent = valeur;
      ligne.appendChild(cellule);
    });

    const actions = document.createElement("td");

    const btnModifier = document.createElement("button");
    btnModifier.textContent = "Modifier";
    btnModifier.addEventListener("click", () => modifierProduit(p.id));

    const btnSupprimer = document.createElement("button");
    btnSupprimer.textContent = "Supprimer";
    btnSupprimer.addEventListener("click", () => supprimerProduit(p.id));

    actions.append(btnModifier, btnSupprimer);
    ligne.appendChild(actions);
    corps.appendChild(ligne);
  });
}

// Remplit la liste des catégories (Set = sans doublons)
// et garde le choix actuel de l'utilisateur
function remplirCategories() {
  const select = document.getElementById("filtre-categorie");
  const choix = select.value;

  select.replaceChildren();
  const toutes = document.createElement("option");
  toutes.value = "";
  toutes.textContent = "Toutes catégories";
  select.appendChild(toutes);

  new Set(produits.map(p => p.categorie)).forEach(cat => {
    const option = document.createElement("option");
    option.value = cat;
    option.textContent = cat;
    select.appendChild(option);
  });

  select.value = choix;
}

// Zone "À réapprovisionner"
function afficherAlertes() {
  const ul = document.getElementById("liste-alertes");
  ul.replaceChildren();

  const alertes = produits.filter(p => p.quantite < p.seuil);

  if (alertes.length === 0) {
    const li = document.createElement("li");
    li.textContent = "Aucune alerte, stock OK";
    ul.appendChild(li);
    return;
  }

  alertes.forEach(p => {
    const li = document.createElement("li");
    li.textContent = p.nom + " : stock " + p.quantite + " (seuil " + p.seuil + ")" +
      (p.quantite === 0 ? " - RUPTURE" : "");
    ul.appendChild(li);
  });
}

// Applique filtre + recherche + tri, puis redessine toute la page
function rafraichir() {
  remplirCategories();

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

// Mode clair / sombre
const btnTheme = document.getElementById("theme-toggle");

function appliquerTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  btnTheme.textContent = theme === "light" ? "🌙" : "☀️";
  localStorage.setItem("theme", theme);
}

btnTheme.addEventListener("click", () => {
  const actuel = document.documentElement.getAttribute("data-theme");
  appliquerTheme(actuel === "light" ? "dark" : "light");
});

// Démarrage
appliquerTheme(localStorage.getItem("theme") || "dark");
rafraichir();