// Récupération des éléments
const plusBtns = document.querySelectorAll(".fa-plus-circle");
const minusBtns = document.querySelectorAll(".fa-minus-circle");
const quantities = document.querySelectorAll(".quantity");
const deleteBtns = document.querySelectorAll(".fa-trash-alt");
const likeBtns = document.querySelectorAll(".fa-heart");
const totalElement = document.querySelector(".total");

// Fonction pour calculer le total
function updateTotal() {
  let total = 0;
  const products = document.querySelectorAll(".card-body");
  products.forEach(product => {
    const unitPrice = parseFloat(product.querySelector(".unit-price").textContent);
    const qty = parseInt(product.querySelector(".quantity").textContent);
    total += unitPrice * qty;
  });
  totalElement.textContent = total + " $";
}

// Gestion des boutons +
plusBtns.forEach((btn, index) => {
  btn.addEventListener("click", () => {
    let qty = parseInt(quantities[index].textContent);
    quantities[index].textContent = qty + 1;
    updateTotal();
  });
});

// Gestion des boutons -
minusBtns.forEach((btn, index) => {
  btn.addEventListener("click", () => {
    let qty = parseInt(quantities[index].textContent);
    if (qty > 0) {
      quantities[index].textContent = qty - 1;
      updateTotal();
    }
  });
});

// Gestion du bouton supprimer
deleteBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    btn.closest(".card-body").remove();
    updateTotal();
  });
});

// Gestion du like (cœur)
likeBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    btn.classList.toggle("text-danger"); // devient rouge
  });
});

// Initialisation du total
updateTotal();
