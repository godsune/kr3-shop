function getCart() {
  try {
    return JSON.parse(localStorage.getItem('cart')) || [];
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartBadge();
}

function addToCart(id) {
  const cart = getCart();
  const existing = cart.find(entry => entry.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id, qty: 1 });
  }
  saveCart(cart);
}

function updateCartBadge() {
  const badges = document.querySelectorAll('.js-cart-count');
  if (!badges.length) return;
  const cart = getCart();
  const total = cart.reduce((sum, entry) => sum + entry.qty, 0);
  badges.forEach(badge => badge.textContent = total);
}