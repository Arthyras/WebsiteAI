// Shared products and cart logic for multiple pages
// Use local SVG product images to ensure they load offline
const products = [
  { id: 1, name: 'Premium Wireless Headphones', price: 129.99, description: 'High-quality sound with noise cancellation', image: 'images/headphones.svg' },
  { id: 2, name: 'Ultra 4K Webcam', price: 89.99, description: 'Perfect for streaming and video calls', image: 'images/webcam.svg' },
  { id: 3, name: 'Mechanical Keyboard', price: 149.99, description: 'RGB backlit with custom switches', image: 'images/keyboard.svg' },
  { id: 4, name: 'Ergonomic Mouse', price: 59.99, description: 'Comfortable and precise tracking', image: 'images/mouse.svg' },
  { id: 5, name: 'USB-C Hub', price: 49.99, description: '7-in-1 multi-port adapter', image: 'images/usb-c-hub.svg' },
  { id: 6, name: 'Laptop Stand', price: 39.99, description: 'Adjustable height aluminum stand', image: 'images/laptop-stand.svg' }
];

let cart = [];

function init() {
  loadCart();
  renderCartCount();
  // If product lists exist on the page, render products
  if (document.getElementById('productsList')) renderProducts();
  if (document.getElementById('featuredList')) renderFeatured();
  if (document.getElementById('contactForm')) attachContactForm();
}

document.addEventListener('DOMContentLoaded', init);

function renderProducts() {
  const productsList = document.getElementById('productsList');
  productsList.innerHTML = '';
  products.forEach(p => {
    const card = document.createElement('div');
    card.className = 'product-card bg-white rounded-lg shadow p-4 flex flex-col';
    card.innerHTML = `
      <div class="h-48 flex items-center justify-center bg-gray-50 mb-4">
        <img src="${p.image}" alt="${p.name}" class="object-contain max-h-44">
      </div>
      <h3 class="text-lg font-semibold mb-1">${p.name}</h3>
      <p class="text-sm text-gray-600 mb-3">${p.description}</p>
      <div class="mt-auto flex items-center justify-between">
        <span class="text-xl font-bold text-blue-600">$${p.price}</span>
        <button class="bg-blue-600 text-white px-3 py-1 rounded" onclick="addToCart(${p.id})">Add</button>
      </div>
    `;
    productsList.appendChild(card);
  });
}

function renderFeatured() {
  const featured = document.getElementById('featuredList');
  if (!featured) return;
  // show first 3 as featured
  products.slice(0,3).forEach(p => {
    const el = document.createElement('div');
    el.className = 'bg-white p-4 rounded-lg shadow';
    el.innerHTML = `
      <div class="h-40 flex items-center justify-center mb-3 bg-gray-50">
        <img src="${p.image}" alt="${p.name}" class="object-contain max-h-36">
      </div>
      <h4 class="font-semibold mb-1">${p.name}</h4>
      <div class="flex items-center justify-between">
        <span class="text-blue-600 font-bold">$${p.price}</span>
        <a href="shop.html" class="text-sm text-gray-600">View</a>
      </div>
    `;
    featured.appendChild(el);
  });
}

function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  const existing = cart.find(i => i.id === productId);
  if (existing) existing.quantity++;
  else cart.push({ ...product, quantity: 1 });
  saveCart();
  renderCartCount();
  renderCartItems();
  showNotification(`${product.name} added to cart`);
}

function removeFromCart(productId) {
  cart = cart.filter(i => i.id !== productId);
  saveCart();
  renderCartCount();
  renderCartItems();
}

function updateQuantity(productId, qty) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;
  item.quantity = Math.max(1, qty);
  saveCart();
  renderCartCount();
  renderCartItems();
}

function renderCartCount() {
  const el = document.querySelectorAll('#cartCount');
  const total = cart.reduce((s, i) => s + i.quantity, 0);
  el.forEach(node => node.textContent = total);
}

function renderCartItems() {
  const container = document.getElementById('cartItems');
  if (!container) return;
  if (cart.length === 0) {
    container.innerHTML = '<p class="text-gray-500">Your cart is empty</p>';
    document.getElementById('cartTotal').textContent = '$0.00';
    return;
  }
  container.innerHTML = '';
  cart.forEach(item => {
    const row = document.createElement('div');
    row.className = 'flex items-center justify-between py-2 border-b';
    row.innerHTML = `
      <div class="flex-1">
        <div class="font-semibold">${item.name}</div>
        <div class="text-sm text-gray-600">$${item.price}</div>
      </div>
      <div class="flex items-center gap-2">
        <button onclick="updateQuantity(${item.id}, ${item.quantity - 1})" class="px-2 py-1 bg-gray-100 rounded">-</button>
        <div class="w-6 text-center">${item.quantity}</div>
        <button onclick="updateQuantity(${item.id}, ${item.quantity + 1})" class="px-2 py-1 bg-gray-100 rounded">+</button>
        <button onclick="removeFromCart(${item.id})" class="text-red-500 ml-2">✕</button>
      </div>
    `;
    container.appendChild(row);
  });
  const total = cart.reduce((s, i) => s + i.price * i.quantity, 0);
  document.getElementById('cartTotal').textContent = `$${total.toFixed(2)}`;
}

function toggleCart() {
  const sidebar = document.getElementById('cartSidebar');
  if (!sidebar) return;
  sidebar.classList.toggle('translate-x-full');
  renderCartItems();
}

function checkout() {
  if (cart.length === 0) { alert('Cart is empty'); return; }
  const total = cart.reduce((s, i) => s + i.price * i.quantity, 0);
  alert(`Demo checkout — total: $${total.toFixed(2)}`);
  cart = [];
  saveCart();
  renderCartCount();
  renderCartItems();
  toggleCart();
}

function saveCart() { localStorage.setItem('shoppingCart', JSON.stringify(cart)); }
function loadCart() { const s = localStorage.getItem('shoppingCart'); if (s) cart = JSON.parse(s); }

function showNotification(msg) {
  const n = document.createElement('div');
  n.className = 'fixed top-4 right-4 bg-green-500 text-white px-4 py-2 rounded shadow z-50';
  n.textContent = msg;
  document.body.appendChild(n);
  setTimeout(() => n.remove(), 2200);
}

function attachContactForm() {
  const form = document.getElementById('contactForm');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value;
    showNotification(`Thanks, ${name}. Message received (demo).`);
    form.reset();
  });
}

// Close cart on outside click (optional)
document.addEventListener('click', (e) => {
  const sidebar = document.getElementById('cartSidebar');
  if (!sidebar) return;
  const cartBtn = e.target.closest('button[onclick="toggleCart()"]');
  if (!sidebar.classList.contains('translate-x-full') && !sidebar.contains(e.target) && !cartBtn) {
    // don't auto-close to avoid annoyance
  }
});
