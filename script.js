const PRODUCTS = {
  "petit-jura": {
    name: "Le Petit Jura",
    tag: "LE CLASSIQUE",
    badge: "Best-seller",
    category: "classique",
    price: 3.20,
    weight: "180g (12 sachets)",
    emoji: "🍪",
    image: "images/petit-jura.jpg",
    shortDesc: "Le sablé doré et délicatement croustillant qui accompagne parfaitement la pause-café.",
    fullDesc: "Notre recette historique née à Dole. Un sablé pur beurre de Franche-Comté au goût authentique, légèrement caramélisé sur les bords — exactement comme la personne qui a codé ce site un vendredi soir.",
    ingredients: "Farine de blé du Jura (54%), beurre frais de baratte (26%), sucre de canne blond, œufs entiers de plein air, pointe de sel de Salins-les-Bains, poudre à lever.",
    allergens: "Gluten, Lait, Œufs. Traces possibles de fruits à coque.",
    nutrition: "482 kcal / 100g · Matières grasses : 21g · Sucres : 24g"
  },
  "choco-mont": {
    name: "Le Choco-Mont",
    tag: "LE GOURMAND",
    badge: "Coup de cœur",
    category: "chocolat",
    price: 3.80,
    weight: "200g (10 sachets)",
    emoji: "🍫",
    image: "images/choco-mont.jpg",
    shortDesc: "Une rencontre croustillante avec de généreuses pépites de chocolat noir 70%.",
    fullDesc: "Pensé pour les randonneurs des crêtes du Jura et ceux qui prétendent ne prendre « qu'un seul biscuit » avant de finir le paquet en quatre minutes.",
    ingredients: "Farine de blé, pépites de chocolat noir 70% (28%), beurre frais, cassonade, œufs frais, cacao maigre en poudre, vanille naturelle.",
    allergens: "Gluten, Lait, Œufs, Soja (lécithine). Traces de noisettes.",
    nutrition: "504 kcal / 100g · Matières grasses : 25g · Sucres : 29g"
  },
  "miel-sapins": {
    name: "Le Miel des Sapins",
    tag: "LA DOUCEUR",
    badge: "Spécialité 39",
    category: "douceur",
    price: 3.50,
    weight: "175g (10 sachets)",
    emoji: "🍯",
    image: "images/miel-sapins.jpg",
    shortDesc: "Une note boisée et parfumée qui rappelle les balades dans les forêts du Haut-Jura.",
    fullDesc: "Élaboré avec du miel de sapin récolté dans le massif jurassien. Tellement boisé qu'on entend presque un cerf bramer à chaque bouchée.",
    ingredients: "Farine de blé, beurre doux, miel de sapin du Jura (16%), sucre blond, œufs, pincée de cannelle douce, bicarbonate.",
    allergens: "Gluten, Lait, Œufs.",
    nutrition: "468 kcal / 100g · Matières grasses : 19g · Sucres : 27g"
  },
  "croquants": {
    name: "Les P'tits Croquants",
    tag: "À PARTAGER",
    badge: "Format Famille",
    category: "classique",
    price: 2.90,
    weight: "220g (vrac sachet)",
    emoji: "🥨",
    image: "images/croquants.jpg",
    shortDesc: "De petites bouchées dorées et ultra-croustillantes pour les grandes pauses.",
    fullDesc: "Des mini-biscuits secs et légers, officiellement « à partager », officieusement gardés sous le bureau loin des regards.",
    ingredients: "Farine de blé T65, sucre roux, beurre, éclats d'amandes grillées (9%), blancs d'œufs, extrait naturel de vanille.",
    allergens: "Gluten, Lait, Œufs, Fruits à coque (amandes).",
    nutrition: "459 kcal / 100g · Matières grasses : 17g · Sucres : 31g"
  },
  "eclats-cacao": {
    name: "Les Éclats Cacao",
    tag: "INTENSE",
    badge: "Nouveau",
    category: "chocolat",
    price: 3.90,
    weight: "190g (10 sachets)",
    emoji: "🍪",
    image: "images/eclats-cacao.jpg",
    shortDesc: "Tout chocolat avec fèves de cacao torréfiées et pointe de fleur de sel.",
    fullDesc: "Pour ceux qui pensent que le chocolat n'est jamais de trop et que les bonnes résolutions commenceront de toute façon en janvier.",
    ingredients: "Farine de blé, beurre, chocolat noir (22%), cacao pur (8%), grué de cacao torréfié (6%), sucre, œufs, sel de Salins.",
    allergens: "Gluten, Lait, Œufs.",
    nutrition: "512 kcal / 100g · Matières grasses : 27g · Sucres : 26g"
  },
  "sables-comtois": {
    name: "Les Sablés Comtois",
    tag: "LA TRADITION",
    badge: "Recette d'antan",
    category: "douceur",
    price: 3.40,
    weight: "180g (12 sachets)",
    emoji: "🌼",
    image: "images/sables-comtois.jpg",
    shortDesc: "Une douceur fondante parfumée à la vanille Bourbon et au beurre frais.",
    fullDesc: "Inspirés des goûters d'enfance en Franche-Comté : la seule recette capable de réconcilier tout le monde autour de la table, même après un débat sur le Comté.",
    ingredients: "Farine de blé, beurre frais (28%), sucre glace, jaunes d'œufs, gousses de vanille Bourbon broyées, sel fin.",
    allergens: "Gluten, Lait, Œufs.",
    nutrition: "490 kcal / 100g · Matières grasses : 23g · Sucres : 25g"
  },
  "noisettes-loue": {
    name: "Les Noisettes de la Loue",
    tag: "CROQUANT",
    badge: "Édition Automne",
    category: "douceur",
    price: 4.10,
    weight: "185g (10 sachets)",
    emoji: "🌰",
    image: "images/noisettes-loue.jpg",
    shortDesc: "Sablés rustiques aux noisettes torréfiées entières et sucre roux.",
    fullDesc: "Des noisettes lentement torréfiées au four : approuvé à l'unanimité par les écureuils de la forêt de Chaux.",
    ingredients: "Farine de blé, noisettes torréfiées (21%), beurre frais, sucre de canne, œufs entiers, sel.",
    allergens: "Gluten, Lait, Œufs, Fruits à coque (noisettes).",
    nutrition: "525 kcal / 100g · Matières grasses : 29g · Sucres : 23g"
  },
  "coffret-decouverte": {
    name: "Le Coffret Découverte du Jura",
    tag: "COFFRET CADEAU",
    badge: "Idée Cadeau",
    category: "coffret",
    price: 14.90,
    weight: "650g (Assortiment 4 boîtes)",
    emoji: "🎁",
    image: "images/coffret-jura.jpg",
    shortDesc: "L'assortiment complet de nos 4 recettes emblématiques dans un écrin illustré.",
    fullDesc: "Le cadeau parfait quand on n'a pas d'idée mais qu'on veut quand même passer pour quelqu'un de très attentionné.",
    ingredients: "Assortiment complet des 4 recettes Delipack (voir fiches individuelles).",
    allergens: "Gluten, Lait, Œufs. Traces possibles de fruits à coque et soja.",
    nutrition: "486 kcal / 100g (moyenne assortiment)"
  },
  "coffret-entreprise": {
    name: "La Boîte Pause-Café Pro (40 sachets)",
    tag: "FORMAT PARTAGE",
    badge: "Bureau & Café",
    category: "coffret",
    price: 18.50,
    weight: "800g (40 sachets individuels)",
    emoji: "☕",
    image: "images/coffret-pro.jpg",
    shortDesc: "Distributeur pratique de 40 sachets fraîcheur assortis pour vos pauses café.",
    fullDesc: "Idéal pour calmer une réunion qui aurait pu être un simple e-mail. À poser sur le comptoir ou à cacher dans un tiroir verrouillé.",
    ingredients: "Assortiment Petit Jura, Choco-Mont et Sablés Comtois en sachets individuels.",
    allergens: "Gluten, Lait, Œufs, Soja.",
    nutrition: "488 kcal / 100g"
  }
};

const FREE_SHIPPING_THRESHOLD = 25.00;
const SHIPPING_COST = 4.90;

let cart = {};
try {
  cart = JSON.parse(localStorage.getItem("delipack-cart") || "{}");
} catch (e) {
  cart = {};
}

const money = n => n.toLocaleString("fr-FR", { style: "currency", currency: "EUR" });

function saveCart() {
  localStorage.setItem("delipack-cart", JSON.stringify(cart));
  renderCart();
  if (typeof renderCheckoutSummary === "function") {
    renderCheckoutSummary();
  }
}

function toast(message) {
  const el = document.querySelector(".toast");
  if (!el) return;
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
}

function getCartSubtotal() {
  return Object.entries(cart).reduce((sum, [id, qty]) => sum + (PRODUCTS[id]?.price || 0) * qty, 0);
}

function renderCart() {
  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  document.querySelectorAll(".cart-count").forEach(el => (el.textContent = count));

  const subtotal = getCartSubtotal();
  const shipping = subtotal === 0 ? 0 : (subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_COST);
  const total = subtotal + shipping;

  document.querySelectorAll(".shipping-bar-wrap").forEach(wrap => {
    const textEl = wrap.querySelector(".shipping-text");
    const fillEl = wrap.querySelector(".shipping-progress-fill");
    if (!textEl || !fillEl) return;
    if (subtotal === 0) {
      textEl.innerHTML = `Livraison offerte dès <strong>${money(FREE_SHIPPING_THRESHOLD)}</strong> d'achats !`;
      fillEl.style.width = "0%";
    } else if (subtotal >= FREE_SHIPPING_THRESHOLD) {
      textEl.innerHTML = `🎉 Félicitations ! Vous bénéficiez de la <strong>livraison gratuite</strong> !`;
      fillEl.style.width = "100%";
    } else {
      const remaining = FREE_SHIPPING_THRESHOLD - subtotal;
      const pct = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);
      textEl.innerHTML = `Plus que <strong>${money(remaining)}</strong> pour profiter de la livraison offerte !`;
      fillEl.style.width = `${pct}%`;
    }
  });

  document.querySelectorAll(".cart-items").forEach(container => {
    container.innerHTML = "";
    Object.entries(cart).forEach(([id, qty]) => {
      const p = PRODUCTS[id];
      if (!p) return;
      const row = document.createElement("div");
      row.className = "cart-row";
      row.innerHTML = `
        <div>
          <strong>${p.emoji} ${p.name}</strong>
          <small>${money(p.price)} l'unité · Sous-total : ${money(p.price * qty)}</small>
        </div>
        <div class="qty-controls">
          <button type="button" data-cart-action="minus" data-id="${id}" aria-label="Retirer">−</button>
          <b>${qty}</b>
          <button type="button" data-cart-action="plus" data-id="${id}" aria-label="Ajouter">+</button>
        </div>
      `;
      container.appendChild(row);
    });
    if (!count) {
      container.innerHTML = '<p class="small-note" style="text-align:center;padding:30px 10px;">Ton panier est encore vide. C’est le moment de choisir tes biscuits jurassiens ! 🍪</p>';
    }
  });

  document.querySelectorAll(".cart-subtotal").forEach(el => (el.textContent = money(subtotal)));
  document.querySelectorAll(".cart-shipping").forEach(el => (el.textContent = subtotal === 0 ? "—" : (shipping === 0 ? "Offerte" : money(shipping))));
  document.querySelectorAll(".cart-total b").forEach(el => (el.textContent = money(total)));
}

function openCart() {
  document.body.classList.add("cart-visible");
}

function closeCart() {
  document.body.classList.remove("cart-visible");
}

document.querySelectorAll(".menu-toggle").forEach(btn =>
  btn.addEventListener("click", () => document.querySelector(".nav")?.classList.toggle("open"))
);
document.querySelectorAll(".cart-open").forEach(btn => btn.addEventListener("click", openCart));
document.querySelectorAll(".cart-close, .cart-backdrop").forEach(el => el.addEventListener("click", closeCart));

document.addEventListener("click", e => {
  const add = e.target.closest(".add-to-cart");
  if (add) {
    const id = add.dataset.id;
    if (PRODUCTS[id]) {
      cart[id] = (cart[id] || 0) + 1;
      saveCart();
      toast(`🍪 ${PRODUCTS[id].name} ajouté au panier !`);
    }
  }

  const control = e.target.closest("[data-cart-action]");
  if (control) {
    const id = control.dataset.id;
    cart[id] = (cart[id] || 0) + (control.dataset.cartAction === "plus" ? 1 : -1);
    if (cart[id] <= 0) delete cart[id];
    saveCart();
  }

  const detailBtn = e.target.closest(".btn-detail");
  if (detailBtn) {
    openProductModal(detailBtn.dataset.id);
  }
});

function openProductModal(id) {
  const p = PRODUCTS[id];
  const modal = document.getElementById("product-modal");
  if (!p || !modal) return;

  modal.querySelector(".modal-body").innerHTML = `
    <div class="modal-header-info">
      <div class="modal-emoji">${p.emoji}</div>
      <div>
        <span class="tag">${p.tag}</span>
        <h2 style="font:600 28px 'Playfair Display',serif;margin:4px 0;">${p.name}</h2>
        <div style="font-size:13px;color:var(--muted);">${p.weight} · <strong style="color:var(--red);font-size:16px;">${money(p.price)}</strong></div>
      </div>
    </div>
    <p style="font-size:14px;color:var(--ink);">${p.fullDesc}</p>
    <div class="modal-grid-info">
      <div>
        <strong style="display:block;margin-bottom:4px;color:var(--red);">🌾 Ingrédients</strong>
        <span>${p.ingredients}</span>
      </div>
      <div>
        <strong style="display:block;margin-bottom:4px;color:var(--red);">⚠️ Allergènes & Valeurs</strong>
        <span>${p.allergens}<br><br><em>${p.nutrition}</em></span>
      </div>
    </div>
    <div style="display:flex;justify-content:flex-end;gap:10px;margin-top:20px;">
      <button type="button" class="button button-outline" onclick="document.getElementById('product-modal').classList.remove('open')">Fermer</button>
      <button type="button" class="button add-to-cart" data-id="${id}" onclick="document.getElementById('product-modal').classList.remove('open')">Ajouter au panier (${money(p.price)}) +</button>
    </div>
  `;
  modal.classList.add("open");
}

document.getElementById("product-modal")?.addEventListener("click", e => {
  if (e.target.id === "product-modal" || e.target.closest(".modal-close")) {
    e.currentTarget.classList.remove("open");
  }
});

document.querySelectorAll(".checkout-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const count = Object.values(cart).reduce((a, b) => a + b, 0);
    if (!count) {
      toast("⚠️ Ajoutez au moins un biscuit avant de passer commande !");
      return;
    }
    window.location.href = "paiement.html";
  });
});

document.querySelectorAll(".newsletter-form").forEach(form =>
  form.addEventListener("submit", e => {
    e.preventDefault();
    form.querySelector(".form-feedback").textContent = "Merci ! Tu es bien inscrit·e à la gazette des gourmands du Jura 🍪";
    form.reset();
  })
);

document.querySelectorAll(".contact-form").forEach(form =>
  form.addEventListener("submit", e => {
    e.preventDefault();
    const feedback = form.querySelector(".form-feedback");
    if (feedback) {
      feedback.textContent = "✅ Merci pour votre message ! Notre équipe doloise vous répondra sous 24h ouvrées.";
    }
    toast("Message envoyé à la biscuiterie !");
    form.reset();
  })
);

const filters = document.querySelectorAll(".filter");
let activeFilter = "all";

function filterProducts() {
  const query = (document.querySelector("#product-search")?.value || "").toLowerCase().trim();
  const sortVal = document.querySelector("#product-sort")?.value || "default";
  const grid = document.querySelector(".catalog-grid");
  if (!grid) return;

  const cards = Array.from(grid.querySelectorAll(".product-card"));

  cards.sort((a, b) => {
    const pa = parseFloat(a.dataset.price || "0");
    const pb = parseFloat(b.dataset.price || "0");
    if (sortVal === "price-asc") return pa - pb;
    if (sortVal === "price-desc") return pb - pa;
    return 0;
  });
  cards.forEach(card => grid.appendChild(card));

  let shown = 0;
  cards.forEach(card => {
    const matchCat = activeFilter === "all" || card.dataset.category === activeFilter;
    const matchText = !query || (card.dataset.name || "").toLowerCase().includes(query);
    const ok = matchCat && matchText;
    card.hidden = !ok;
    if (ok) shown++;
  });

  const no = document.querySelector(".no-results");
  if (no) no.hidden = shown !== 0;
}

filters.forEach(btn =>
  btn.addEventListener("click", () => {
    filters.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    activeFilter = btn.dataset.filter;
    filterProducts();
  })
);

document.querySelector("#product-search")?.addEventListener("input", filterProducts);
document.querySelector("#product-sort")?.addEventListener("change", filterProducts);

// Easter-egg : 5 clics sur le logo DELIPACK
let logoClickCount = 0;
let logoClickTimer = null;

document.querySelectorAll(".header .logo").forEach(logo => {
  logo.addEventListener("click", e => {
    logoClickCount++;
    clearTimeout(logoClickTimer);
    logoClickTimer = setTimeout(() => { logoClickCount = 0; }, 1800);

    if (logoClickCount === 5) {
      e.preventDefault();
      logoClickCount = 0;
      toast("🍪 Tu cherches un bouton secret ? Il n'y a que des biscuits ici.");
    }
  });
});

renderCart();
