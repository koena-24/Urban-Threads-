function addToCart(id) {
  const user = auth.currentUser;

  if (!user) {
    alert("Please login first");
    window.location.href = "login.html";
    return;
  }

  const ref = db.collection("users").doc(user.uid);

  ref.get().then(doc => {
    let cart = doc.data()?.cart || {};

    if (cart[id]) {
      cart[id] += 1;
    } else {
      cart[id] = 1;
    }

    ref.set({ cart }, { merge: true });
    alert("Added to cart");
  });
}

function loadCart() {
  const user = auth.currentUser;

  if (!user) {
    alert("Login first");
    window.location.href = "login.html";
    return;
  }

  db.collection("users").doc(user.uid).get().then(doc => {
    const cart = doc.data()?.cart || {};
    const container = document.getElementById("cart");
    let total = 0;

    container.innerHTML = "";

    Object.keys(cart).forEach(id => {
      db.collection("products").doc(id).get().then(pDoc => {
        const p = pDoc.data();
        const qty = cart[id];

        total += p.price * qty;

        container.innerHTML += `
          <div>
            ${p.name} - R${p.price} x ${qty}
            <button onclick="changeQty('${id}', 1)">+</button>
            <button onclick="changeQty('${id}', -1)">-</button>
          </div>
        `;

        document.getElementById("total").innerText = "Total: R" + total;
      });
    });
  });
}

function changeQty(id, change) {
  const user = auth.currentUser;
  const ref = db.collection("users").doc(user.uid);

  ref.get().then(doc => {
    let cart = doc.data().cart;

    cart[id] += change;

    if (cart[id] <= 0) {
      delete cart[id];
    }

    ref.update({ cart });
    loadCart();
  });
}

window.onload = function () {
  if (document.getElementById("cart")) {
    loadCart();
  }
};