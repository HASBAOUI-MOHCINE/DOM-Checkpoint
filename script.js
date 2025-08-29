// Selectors
const plusBtns = document.querySelectorAll(".fa-plus-circle");
const minusBtns = document.querySelectorAll(".fa-minus-circle");
const trashBtns = document.querySelectorAll(".fa-trash-alt");
const heartBtns = document.querySelectorAll(".fa-heart");
const totalDisplay = document.querySelector(".total");

// Update total function
function updateTotal() {
  let total = 0;
  const products = document.querySelectorAll(".card-body");
  products.forEach((product) => {
    const unitPrice = Number(product.querySelector(".unit-price").innerText.replace("$", ""));
    const quantity = Number(product.querySelector(".quantity").innerText);
    total += unitPrice * quantity;
  });
  totalDisplay.innerText = total + " $";
}

// Increase quantity
plusBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    let qty = btn.parentElement.querySelector(".quantity");
    qty.innerText = Number(qty.innerText) + 1;
    updateTotal();
  });
});

// Decrease quantity
minusBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    let qty = btn.parentElement.querySelector(".quantity");
    if (Number(qty.innerText) > 0) {
      qty.innerText = Number(qty.innerText) - 1;
      updateTotal();
    }
  });
});

// Delete product
trashBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    btn.closest(".card-body").remove();
    updateTotal();
  });
});

// Like / Unlike (toggle heart color)
heartBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    btn.classList.toggle("text-danger"); // turns red when liked
  });
});
