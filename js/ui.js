function createRoomCard(room) {
  const col = document.createElement('div');
  col.className = 'col-12 col-md-6 col-lg-4';

  const card = document.createElement('div');
  card.className = 'card h-100 shadow-sm room-card';

  const img = document.createElement('img');
  img.src = room.image;
  img.className = 'card-img-top';
  img.alt = room.title;

  const body = document.createElement('div');
  body.className = 'card-body d-flex flex-column';

  const header = document.createElement('div');
  header.className = 'd-flex justify-content-between align-items-start mb-2';

  const title = document.createElement('h2');
  title.className = 'card-title h5 mb-0';
  title.textContent = room.title;

  const badge = document.createElement('span');
  badge.className = room.isAvailable ? 'badge bg-success' : 'badge bg-secondary';
  badge.textContent = getRoomStatus(room);

  header.append(title, badge);

  const desc = document.createElement('p');
  desc.className = 'card-text text-muted';
  desc.textContent = room.description;

  const price = document.createElement('p');
  price.className = 'fw-bold fs-5 mt-auto mb-2';
  price.textContent = formatPrice(getFinalPrice(room.price, room.discountPercent)) + ' / час';

  const actions = document.createElement('div');
  actions.className = 'd-flex gap-2';

  const more = document.createElement('a');
  more.className = 'btn btn-outline-dark w-50';
  more.href = `product.html?id=${room.id}`;
  more.textContent = 'Подробнее';

  const book = document.createElement('button');
  book.className = 'btn btn-primary w-50';
  book.type = 'button';
  book.textContent = 'Записаться';
  book.addEventListener('click', () => {
    addToCart(room.id);
    book.textContent = 'Добавлено';
    setTimeout(() => { book.textContent = 'Записаться'; }, 1200);
  });

  actions.append(more, book);

  body.append(header, desc, price, actions);
  card.append(img, body);
  col.append(card);

  return col;
}

function renderRooms(items, containerSelector) {
  const container = document.querySelector(containerSelector);
  if (!container) return;
  container.innerHTML = '';
  if (items.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'text-muted text-center w-100 my-5';
    empty.textContent = 'По вашему запросу ничего не найдено.';
    container.append(empty);
    return;
  }
  items.forEach(item => container.append(createRoomCard(item)));
}

function renderComparisonTable(items, containerSelector) {
  const container = document.querySelector(containerSelector);
  if (!container) return;
  container.innerHTML = '';
  
  items.forEach(item => {
    const tr = document.createElement('tr');
    
    const tdTitle = document.createElement('td');
    tdTitle.textContent = item.title;
    
    const tdCategory = document.createElement('td');
    tdCategory.textContent = categories[item.category] || item.category;
    
    const tdPrice = document.createElement('td');
    tdPrice.textContent = formatPrice(getFinalPrice(item.price, item.discountPercent));
    
    const tdStatus = document.createElement('td');
    tdStatus.textContent = getRoomStatus(item);
    
    tr.append(tdTitle, tdCategory, tdPrice, tdStatus);
    container.append(tr);
  });
}