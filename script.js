// PRODUCT DATA
const products = [
  { id: 1, name: "Wireless Headphones", price: 4500, img: "images/headphones.jpg" },
  { id: 2, name: "Smart Fitness Watch", price: 7200, img: "images/smartwatch.jpg" },
  { id: 3, name: "20,000mAh Power Bank", price: 3800, img: "images/powerbank.jpg" },
  { id: 4, name: "RGB Gaming Mouse", price: 2900, img: "images/mouse.jpg" },
  { id: 5, name: "Mechanical Keyboard", price: 8500, img: "images/keyboard.jpg" },
  { id: 6, name: "Bluetooth Speaker", price: 2600, img: "images/speaker.jpg" }
];

// STATE
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// ELEMENTS
const grid = document.getElementById("productGrid");
const cartPanel = document.getElementById("cartPanel");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const cartCount = document.getElementById("cartCount");
const overlay = document.getElementById("overlay");

// RENDER PRODUCTS
products.forEach(p => {
  grid.innerHTML += `
    <div class="product">
      <img src="${p.img}">
      <div class="product-content">
        <h3>${p.name}</h3>
        <p class="price">KSh ${p.price.toLocaleString()}</p>
        <button class="add-btn" onclick="addToCart(${p.id})">Add to Cart</button>
      </div>
    </div>
  `;
});

// CART FUNCTIONS
function addToCart(id) {
  const item = cart.find(i => i.id === id);
  if (item) item.qty++;
  else {
    const product = products.find(p => p.id === id);
    cart.push({ ...product, qty: 1 });
  }
  saveCart();
}

function removeItem(id) {
  cart = cart.filter(i => i.id !== id);
  saveCart();
}

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCart();
}

function updateCart() {
  cartItems.innerHTML = "";
  let total = 0;
  let count = 0;

  cart.forEach(i => {
    total += i.price * i.qty;
    count += i.qty;

    cartItems.innerHTML += `
      <div class="cart-item">
        <span>${i.name} x${i.qty}</span>
        <button onclick="removeItem(${i.id})">Remove</button>
      </div>
    `;
  });

  cartTotal.textContent = `KSh ${total.toLocaleString()}`;
  cartCount.textContent = count;
}

// CART TOGGLE
document.getElementById("openCart").onclick = () => {
  cartPanel.classList.add("open");
  overlay.classList.add("show");
};

document.getElementById("closeCart").onclick = closeCart;
overlay.onclick = closeCart;

function closeCart() {
  cartPanel.classList.remove("open");
  overlay.classList.remove("show");
}

// INIT
updateCart();
