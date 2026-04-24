function searchProducts() {
  const term = document.getElementById("search").value.toLowerCase();

  const filtered = allProducts.filter(p =>
    p.name.toLowerCase().includes(term)
  );

  displayProducts(filtered);
}

function filterCategory(category) {
  if (category === "all") {
    displayProducts(allProducts);
    return;
  }

  const filtered = allProducts.filter(p =>
    p.category === category
  );

  displayProducts(filtered);
}