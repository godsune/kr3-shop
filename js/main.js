function initProductPage() {
  const container = document.getElementById('productContainer');
  if (!container) return;

  const urlParams = new URLSearchParams(window.location.search);
  const productId = parseInt(urlParams.get('id'), 10);
  
  let room = rooms[0];
  if (!isNaN(productId)) {
    const found = rooms.find(r => r.id === productId);
    if (found) room = found;
  }

  const breadcrumb = document.getElementById('breadcrumbTitle');
  if (breadcrumb) breadcrumb.textContent = room.title;

  const isAvailableBadge = room.isAvailable ? 'bg-success' : 'bg-secondary';
  const finalPrice = getFinalPrice(room.price, room.discountPercent);
  
  container.innerHTML = `
    <div class="col-12 col-lg-6">
      <img src="${room.image}" alt="${room.title}" class="product-image shadow-sm">
    </div>
    <div class="col-12 col-lg-6">
      <span class="badge ${isAvailableBadge} mb-2">${getRoomStatus(room)}</span>
      <h1 class="h2">${room.title}</h1>
      <p class="lead text-muted">${room.description}</p>
      <p class="fs-3 fw-bold">${formatPrice(finalPrice)} / час</p>
      <div class="d-flex gap-2 mb-4">
        <a class="btn btn-primary btn-lg" href="order.html">Записаться</a>
        <a class="btn btn-outline-secondary btn-lg" href="catalog.html">Назад в каталог</a>
      </div>
    </div>
    <div class="col-12 mt-4">
      <h2 class="h4 mb-3">Технические характеристики</h2>
      <div class="table-responsive">
        <table class="table table-striped table-bordered align-middle">
          <tbody>
            <tr><th>Особенности</th><td>${room.features.join(', ')}</td></tr>
            <tr><th>Рейтинг</th><td>${room.rating} / 5</td></tr>
            <tr><th>Тип съёмки</th><td>${categories[room.category] || room.category}</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function updateCartBadge() {
  const badges = document.querySelectorAll('.js-cart-count');
  if (!badges.length) return;
  let cart = [];
  try {
    cart = JSON.parse(localStorage.getItem('cart')) || [];
  } catch {
    cart = [];
  }
  const total = cart.reduce((sum, entry) => sum + entry.qty, 0);
  badges.forEach(badge => badge.textContent = total);
}

document.addEventListener('DOMContentLoaded', () => {
  initProductPage();

  const messageElement = document.querySelector('.js-message');
  if (messageElement) {
    messageElement.textContent = getShortDescription(rooms[0]);
  }

  const orderForm = document.querySelector('form[action=""]') || document.querySelector('main form');
  if (orderForm) {
    orderForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = orderForm.querySelector('#order-name');
      const email = orderForm.querySelector('#order-email');
      const agree = orderForm.querySelector('#order-agree');
      const msg = document.querySelector('.js-order-message');

      if (!name.value.trim() || !email.value.trim() || !agree.checked) {
        if (msg) {
          msg.className = 'js-order-message alert alert-danger';
          msg.textContent = 'Заполните обязательные поля и подтвердите согласие.';
        }
        return;
      }

      localStorage.setItem('lastOrder', JSON.stringify({
        name: name.value.trim(),
        email: email.value.trim(),
        product: orderForm.querySelector('#order-product')?.value || '',
        comment: orderForm.querySelector('#order-comment')?.value || ''
      }));

      if (msg) {
        msg.className = 'js-order-message alert alert-success';
        msg.textContent = 'Заявка отправлена. Мы свяжемся с вами.';
      }
      orderForm.reset();
    });
  }
});