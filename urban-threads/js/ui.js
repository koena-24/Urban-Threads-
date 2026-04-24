auth.onAuthStateChanged(user => {
  const nav = document.getElementById("user");

  if (nav) {
    nav.innerText = user ? user.email : "Guest";
  }
});