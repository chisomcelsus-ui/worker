const productGrid = document.getElementById('product-grid');
const cartCount = document.getElementById('cart-count');
const cartTotal = document.getElementById('cart-total');
const cartItems = document.getElementById('cart-items');
const checkoutButton = document.getElementById('checkout-button');
const emptyCart = document.getElementById('empty-cart');

let cart = JSON.parse(localStorage.getItem('pixelplayCart') || '[]');

function saveCart() {
  localStorage.setItem('pixelplayCart', JSON.stringify(cart));
  renderCart();
}

function formatPrice(cents) {
  return `$${(cents / 100).toFixed(2)}`;
}

function addToCart(productId) {
  const existing = cart.find((item) => item.id === productId);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ id: productId, quantity: 1 });
  }
  saveCart();
}

function removeFromCart(productId) {
  cart = cart.filter((item) => item.id !== productId);
  saveCart();
}

function changeQuantity(productId, delta) {
  const item = cart.find((entry) => entry.id === productId);
  if (!item) return;
  item.quantity += delta;
  if (item.quantity <= 0) {
    removeFromCart(productId);
  } else {
    saveCart();
  }
}

async function fetchProducts() {
  const response = await fetch('/api/products');
  return response.json();
}

async function renderProducts() {
  const products = await fetchProducts();
  productGrid.innerHTML = products
    .map(
      (product) => `
      <article class="product-card">
        <div class="product-icon">${product.category === 'game' ? '🎮' : '💾'}</div>
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <div class="price-row">
          <span>${formatPrice(product.price)}</span>
          <div class="product-actions">
            <button class="btn small" data-product-id="${product.id}">Add</button>
          </div>
        </div>
      </article>`
    )
    .join('');

  document.querySelectorAll('.product-actions button').forEach((button) => {
    button.addEventListener('click', () => addToCart(button.dataset.productId));
  });
}

async function renderCart() {
  const products = await fetchProducts();
  if (cart.length === 0) {
    emptyCart.style.display = 'block';
    cartItems.innerHTML = '';
    cartCount.textContent = '0';
    cartTotal.textContent = '$0.00';
    checkoutButton.disabled = true;
    return;
  }

  emptyCart.style.display = 'none';
  let total = 0;
  cartItems.innerHTML = cart
    .map((item) => {
      const product = products.find((product) => product.id === item.id);
      if (!product) return '';
      const itemTotal = item.quantity * product.price;
      total += itemTotal;
      return `
        <div class="cart-row">
          <div>
            <strong>${product.name}</strong>
            <div class="quantity-controls">
              <button data-action="decrease" data-id="${item.id}">-</button>
              <span>${item.quantity}</span>
              <button data-action="increase" data-id="${item.id}">+</button>
            </div>
          </div>
          <span>${formatPrice(itemTotal)}</span>
        </div>`;
    })
    .join('');

  cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartTotal.textContent = formatPrice(total);
  checkoutButton.disabled = false;

  cartItems.querySelectorAll('button').forEach((button) => {
    button.addEventListener('click', () => {
      const id = button.dataset.id;
      if (button.dataset.action === 'decrease') changeQuantity(id, -1);
      if (button.dataset.action === 'increase') changeQuantity(id, 1);
    });
  });
}

async function handleCheckout() {
  const response = await fetch('/create-checkout-session', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ items: cart })
  });

  const body = await response.json();
  if (body.url) {
    window.location = body.url;
  } else {
    alert('Unable to create checkout session.');
  }
}

document.addEventListener('DOMContentLoaded', async () => {
  await renderProducts();
  await renderCart();
  checkoutButton.addEventListener('click', handleCheckout);
});
