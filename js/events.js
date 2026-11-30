// Search by title + filter by category
const input = document.getElementById('searchInput');
const select = document.getElementById('categoryFilter');
const items = document.querySelectorAll('.event-item');
const empty = document.getElementById('noResults');
function applyFilters() {
  const q = input.value.trim().toLowerCase();
  const cat = select.value;
  let shown = 0;
  items.forEach(el => {
    const ok = el.dataset.title.includes(q) && (cat === 'all' || el.dataset.cat === cat);
    el.classList.toggle('d-none', !ok);
    if (ok) shown++;
  });
  empty.classList.toggle('d-none', shown > 0);
}
input.addEventListener('input', applyFilters);
select.addEventListener('change', applyFilters);
