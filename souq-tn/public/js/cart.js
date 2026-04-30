// Cart management
function getCart() {
  return JSON.parse(localStorage.getItem('souqCart') || '[]');
}

function saveCart(cart) {
  localStorage.setItem('souqCart', JSON.stringify(cart));
  updateCartCount();
}

function addToCart(id, name, price, image) {
  const cart = getCart();
  const existing = cart.find(item => item.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id, name, price, image, qty: 1 });
  }
  saveCart(cart);
  showToast('✅ ' + name.slice(0, 25) + '... ajouté au panier!');
}

function updateCartCount() {
  const cart = getCart();
  const total = cart.reduce((sum, item) => sum + item.qty, 0);
  const el = document.getElementById('cartCount');
  const mEl = document.getElementById('cartCountMobile');
  if (el) el.textContent = total;
  if (mEl) mEl.textContent = total;
}

function showToast(message) {
  let toast = document.getElementById('globalToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'globalToast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}

// Initialize
document.addEventListener('DOMContentLoaded', updateCartCount);
