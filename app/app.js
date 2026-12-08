
const VALID_USER = { username: 'student', password: 'playwright123' };

const PRODUCTS = [
  { id: 'backpack', name: 'Backpack', price: 30 },
  { id: 'tshirt', name: 'T-shirt', price: 15 },
  { id: 'mug', name: 'Coffee mug', price: 10 },
];

let cart = [];

function login() {
  const username = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value;
  const error = document.getElementById('login-error');

  if (username === VALID_USER.username && password === VALID_USER.password) {
    error.textContent = '';
    document.getElementById('login-section').classList.add('hidden');
    document.getElementById('shop-section').classList.remove('hidden');
    document.getElementById('welcome').textContent = `Welcome, ${username}!`;
  } else {
    error.textContent = 'Invalid username or password';
  }
}

function renderProducts() {
  const container = document.getElementById('products');
  container.innerHTML = '';
  for (const product of PRODUCTS) {
    const row = document.createElement('div');
    row.className = 'card product';
    row.innerHTML = `
      <span>${product.name} - $${product.price}</span>
      <button data-id="${product.id}">Add ${product.name} to cart</button>`;
    row.querySelector('button').addEventListener('click', () => addToCart(product));
    container.appendChild(row);
  }
}

function addToCart(product) {
  cart.push(product);
  updateCart();
}

function calculateTotal(items) {
  let total = 0;
  for (const item of items) {
    total += item.price; 
  }
  return total;
}

function updateCart() {
  document.getElementById('cart-count').textContent = cart.length;
  document.getElementById('cart-total').textContent = calculateTotal(cart);
}

function clearCart() {
  cart = [];
  updateCart();
}

document.getElementById('login-button').addEventListener('click', login);
document.getElementById('clear-cart').addEventListener('click', clearCart);
renderProducts();
