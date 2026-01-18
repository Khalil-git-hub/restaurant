let allProducts = [];

const productsDiv = document.getElementById("products");
const searchInput = document.getElementById("search");

/* 🔄 Charger les produits */
fetch("/products")
  .then(res => res.json())
  .then(products => {
    allProducts = products;
    displayProducts(products);
  });

/* 🧱 Affichage produits */
function displayProducts(products) {
  productsDiv.innerHTML = "";

  if (products.length === 0) {
    productsDiv.innerHTML = `
      <div class="text-center text-gray-500">
        Aucun produit trouvé
      </div>`;
    return;
  }

  products.forEach(p => {
    productsDiv.innerHTML += `
      <div class="bg-white p-4 rounded shadow">
        <div class="font-bold text-lg">${p.name}</div>
        <div class="text-sm text-gray-600">
          Prix : ${p.price} FCFA | Stock : ${p.stock}
        </div>

        <div class="flex gap-3 mt-3">
          <button
            onclick="sell(${p.id}, 1)"
            class="flex-1 bg-green-600 text-white py-2 rounded">
            Vendre 1
          </button>

          <button
            onclick="sell(${p.id}, 0.5)"
            class="flex-1 bg-yellow-500 text-white py-2 rounded">
            Vendre ½
          </button>
        </div>
      </div>
    `;
  });
}

/* 🔍 Recherche instantanée */
searchInput.addEventListener("input", () => {
  const value = searchInput.value.toLowerCase();

  const filtered = allProducts.filter(p =>
    p.name.toLowerCase().includes(value)
  );

  displayProducts(filtered);
});

/* 💸 Vente */
function sell(id, quantity) {
  fetch("/sell", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id, quantity })
  })
  .then(res => {
    if (!res.ok) {
      alert("Stock insuffisant");
      return;
    }
    location.reload();
  });
}
