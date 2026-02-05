// PRODUCT 
const PRODUCT_CATALOG = {
  Onion: {
    price: 26,
    image: "images/vegitables/onion1.webp"
  },
  Tomato: {
    price: 42,
    image: "images/vegitables/Tomato.webp"
  },
  Cucumber: {
    price: 35,
    image: "images/vegitables/Cucumber1.webp"
  },
  "Garam Masala": {
    price: 90,
    image: "images/spices/garammasala1.webp"
  }
  // add more products here when needed
};

// STORAGE
let cart = JSON.parse(localStorage.getItem("cart")) || [];
let orders = JSON.parse(localStorage.getItem("orders")) || [];

// SAVECART
function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
}

function updateCartCount() {
  const count = document.getElementById("cart-count");
  if (count) count.innerText = cart.reduce((s, i) => s + i.qty, 0);
}

updateCartCount();

// ADD TO CART 
function addToCart(name, price, image) {
  const existing = cart.find(item => item.name === name);

  if (existing) {
    existing.qty++;
  } else {
    cart.push({ name, price, image, qty: 1 });
  }

  saveCart();
  alert(name + " added to cart 🛒");
}

// BUY NOW 
function buyNow(message) {
  // Extract product name after "You Ordered"
  const nameMatch = message.match(/You\s+Ordered\s+(.*?)\s+for\s+₹/i);
  const priceMatch = message.match(/₹(\d+)/);

  if (!nameMatch || !priceMatch) {
    alert("Unable to process Buy Now");
    return;
  }

  const name = nameMatch[1].trim();
  const price = Number(priceMatch[1]);

  const product = PRODUCT_CATALOG[name];

  cart = [{
    name,
    price,
    image: product ? product.image : "",
    qty: 1
  }];

  saveCart();
  window.location.href = "cart.html";
}


// CART 
function loadCart() {
  const cartDiv = document.getElementById("cartItems");
  const totalSpan = document.getElementById("total");
  if (!cartDiv || !totalSpan) return;

  cartDiv.innerHTML = "";
  let total = 0;

  if (cart.length === 0) {
    cartDiv.innerHTML = "<p class='text-center'>Your cart is empty</p>";
    totalSpan.innerText = "0";
    return;
  }

  cart.forEach((item, index) => {
    total += item.price * item.qty;

    cartDiv.innerHTML += `
      <div class="card mb-3">
        <div class="card-body d-flex align-items-center justify-content-between">

          <div class="d-flex align-items-center">
            ${item.image ? `<img src="${item.image}" width="60" class="me-3">` : ""}
            <div>
              <h6 class="mb-1">${item.name}</h6>
              <small>₹${item.price} each</small>
            </div>
          </div>

          <div class="d-flex align-items-center">
            <button class="btn btn-outline-secondary btn-sm"
              onclick="changeQty(${index}, -1)">−</button>

            <span class="mx-2">${item.qty}</span>

            <button class="btn btn-outline-secondary btn-sm"
              onclick="changeQty(${index}, 1)">+</button>
          </div>

          <div>
            <b>₹${item.price * item.qty}</b><br>
            <button class="btn btn-link text-danger p-0"
              onclick="removeItem(${index})">Remove</button>
          </div>

        </div>
      </div>
    `;
  });

  totalSpan.innerText = total;
}

loadCart();

//  QUANTITY
function changeQty(index, delta) {
  cart[index].qty += delta;

  if (cart[index].qty <= 0) {
    cart.splice(index, 1);
  }

  saveCart();
  loadCart();
}

// REMOVE 
function removeItem(index) {
  cart.splice(index, 1);
  saveCart();
  loadCart();
}

// PLACE ORDER
function placeOrderFromCart() {
  if (cart.length === 0) {
    alert("Your cart is empty");
    return;
  }

  const name = document.getElementById("custName")?.value;
  const phone = document.getElementById("custPhone")?.value;
  const address = document.getElementById("custAddress")?.value;
  const payment = document.querySelector('input[name="payment"]:checked');

  if (!name || !phone || !address || !payment) {
    alert("Please fill all details");
    return;
  }

  const order = {
    id: Date.now(),
    items: cart,
    customer: { name, phone, address },
    payment: payment.value,
    status: "Ordered",
    date: new Date().toLocaleString()
  };

  orders.push(order);
  localStorage.setItem("orders", JSON.stringify(orders));

  cart = [];
  localStorage.removeItem("cart");
  updateCartCount();

  alert("Order placed successfully 🎉");
  window.location.href = "orders.html";
}

//  LOCATION CHANGE ALERT
  
  function locationChanged() {
    var location = document.getElementById("locationSelect").value;

    if (location !== "") {
      alert("Your Delivery Region Changed to  " + location);
    }
  }