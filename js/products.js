function formatPrice(value) {
  return `${value.toLocaleString('ru-RU')} ${currency}`;
}

function calcDiscount(price, percent) {
  return price * percent / 100;
}

function getFinalPrice(price, percent) {
  return price - calcDiscount(price, percent);
}

function getRoomStatus(room) {
  if (!room.isAvailable) return 'Нет в наличии';
  if (room.discountPercent > 0) return `Скидка ${room.discountPercent}%`;
  return 'В наличии';
}

function getShortDescription(room) {
  return `${room.title} — ${formatPrice(room.price)}/час. ${getRoomStatus(room)}.`;
}

function filterByCategory(items, category) {
  if (category === 'all') return items;
  return items.filter(item => item.category === category);
}

function filterByPrice(items, range) {
  if (range === 'all') return items;
  if (range === 'low') return items.filter(item => item.price < 4000);
  if (range === 'mid') return items.filter(item => item.price >= 4000 && item.price <= 6000);
  if (range === 'high') return items.filter(item => item.price > 6000);
  return items;
}

function searchRooms(items, query) {
  const q = query.trim().toLowerCase();
  if (!q) return items;
  return items.filter(item => item.title.toLowerCase().includes(q));
}

function sortRooms(items, sortBy) {
  const copy = [...items];
  if (sortBy === 'price-asc') return copy.sort((a, b) => a.price - b.price);
  if (sortBy === 'price-desc') return copy.sort((a, b) => b.price - a.price);
  if (sortBy === 'rating') return copy.sort((a, b) => b.rating - a.rating);
  return copy;
}