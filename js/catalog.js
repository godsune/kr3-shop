document.addEventListener('DOMContentLoaded', () => {
  const catalogGrid = document.querySelector('#catalogGrid');
  if (!catalogGrid) return;

  let state = { category: 'all', price: 'all', query: '', sort: 'default' };

  const filterType = document.querySelector('#filterType');
  const filterPrice = document.querySelector('#filterPrice');
  const sortSelect = document.querySelector('#sortSelect');
  const searchInput = document.querySelector('#searchInput');
  const applyBtn = document.querySelector('#applyFilters');

  function applyAll() {
    let result = rooms;
    result = filterByCategory(result, state.category);
    result = filterByPrice(result, state.price);
    result = searchRooms(result, state.query);
    result = sortRooms(result, state.sort);
    
    renderRooms(result, '#catalogGrid');
    renderComparisonTable(result, '#comparisonTable');
  }

  if (filterType) {
    filterType.addEventListener('change', () => {
      const map = { 'Все': 'all', 'Портрет': 'portrait', 'Love Story': 'lovestory', 'Семейная': 'family', 'Контент': 'content' };
      state.category = map[filterType.value] || 'all';
      applyAll();
    });
  }

  if (filterPrice) {
    filterPrice.addEventListener('change', () => {
      const map = { 'Любая': 'all', 'до 4000 ₽': 'low', '4000–6000 ₽': 'mid', 'от 6000 ₽': 'high' };
      state.price = map[filterPrice.value] || 'all';
      applyAll();
    });
  }

  if (sortSelect) {
    sortSelect.addEventListener('change', () => {
      state.sort = sortSelect.value;
      applyAll();
    });
  }

  if (searchInput) {
    searchInput.addEventListener('input', () => {
      state.query = searchInput.value;
      applyAll();
    });
  }

  if (applyBtn) {
    applyBtn.addEventListener('click', applyAll);
  }

  applyAll();
});