let allProducts = [];

function loadProducts() {
  const container = document.getElementById("products");

  db.collection("products").get()
    .then(snapshot => {

      allProducts = [];

      snapshot.forEach(doc => {
        allProducts.push({
          id: doc.id,
          ...doc.data()
        });
      });

      displayProducts(allProducts);
    })
    .catch(error => {
      console.error("Error loading products:", error);
    });
}

function displayProducts(products) {
  const container = document.getElementById("products");
  container.innerHTML = "";

  products.forEach(p => {
    container.innerHTML += `
      <div class="card">
        <img src="${p.imageURL}" alt="${p.name}">
        <h3>${p.name}</h3>
        <p>R${p.price}</p>
        <button onclick="addToCart('${p.id}')">Add to Cart</button>
      </div>
    `;
  });
}

window.onload = loadProducts;