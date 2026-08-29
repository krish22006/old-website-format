const crops = [
  { id: 'rice', name: 'Basmati Paddy Rice', farmer: 'Gurpreet Singh', place: 'Punjab', price: '₹3,400', unit: '/ Quintal', category: 'grains', icon: '🌾', tag: 'Organic', tone: 'gold' },
  { id: 'potato', name: 'Golden Potatoes', farmer: 'Ramesh Patel', place: 'Gujarat', price: '₹18', unit: '/ Kg', category: 'vegetables', icon: '🥔', tag: 'Fresh harvest', tone: 'cream' },
  { id: 'onion', name: 'Red Hybrid Onions', farmer: 'Sanjay Shinde', place: 'Nashik', price: '₹24', unit: '/ Kg', category: 'vegetables', icon: '🧅', tag: 'Grade A', tone: 'rose' },
  { id: 'mango', name: 'Alphonso Mangoes', farmer: 'Meera Jadhav', place: 'Ratnagiri', price: '₹220', unit: '/ Kg', category: 'fruits', icon: '🥭', tag: 'In season', tone: 'orange' },
  { id: 'corn', name: 'Yellow Sweet Corn', farmer: 'Murugan K.', place: 'Tamil Nadu', price: '₹2,100', unit: '/ Quintal', category: 'grains', icon: '🌽', tag: 'Bulk ready', tone: 'yellow' },
  { id: 'tomato', name: 'Vine-Ripe Tomatoes', farmer: 'Nisha Verma', place: 'Maharashtra', price: '₹32', unit: '/ Kg', category: 'vegetables', icon: '🍅', tag: 'No chemicals', tone: 'red' }
];

const state = { filter: 'all', search: '', favorites: new Set(), basket: 0, role: 'buyer' };
const grid = document.querySelector('#crop-grid');
const emptyState = document.querySelector('#empty-state');
const toast = document.querySelector('#toast');
let toastTimer;

function renderCrops() {
  const query = state.search.trim().toLowerCase();
  const visible = crops.filter(crop => (state.filter === 'all' || crop.category === state.filter) && [crop.name, crop.farmer, crop.place].some(value => value.toLowerCase().includes(query)));
  grid.innerHTML = visible.map(crop => `<article class="crop-card ${crop.tone}"><div class="crop-image"><span class="crop-emoji">${crop.icon}</span><span class="crop-tag">${crop.tag}</span><button class="save-button ${state.favorites.has(crop.id) ? 'saved' : ''}" type="button" data-favorite="${crop.id}" aria-label="${state.favorites.has(crop.id) ? 'Remove' : 'Save'} ${crop.name}"><i class="fa-${state.favorites.has(crop.id) ? 'solid' : 'regular'} fa-heart"></i></button></div><div class="crop-info"><h3>${crop.name}</h3><p class="farmer"><i class="fa-solid fa-location-dot"></i> ${crop.farmer} · ${crop.place}</p><div class="crop-bottom"><p class="crop-price">${crop.price}<small>${crop.unit}</small></p><button class="add-button" type="button" data-add="${crop.id}" aria-label="Add ${crop.name} to basket"><i class="fa-solid fa-plus"></i></button></div></div></article>`).join('');
  emptyState.hidden = visible.length > 0;
}
function updateCounts() { document.querySelector('.favorites-count').textContent = state.favorites.size; document.querySelector('.cart-count').textContent = state.basket; }
function showToast(message) { toast.textContent = message; toast.classList.add('visible'); clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove('visible'), 2800); }
function openModal(role = 'buyer') { state.role = role; document.querySelector('#modal').hidden = false; document.body.classList.add('modal-open'); document.querySelector(`[data-role="${role}"]`).click(); setTimeout(() => document.querySelector('#modal input').focus(), 50); }
function closeModal() { document.querySelector('#modal').hidden = true; document.body.classList.remove('modal-open'); }
function copyCode(code) { navigator.clipboard?.writeText(code).then(() => showToast(`${code} copied. Your harvest is waiting.`)).catch(() => showToast(`Your code is ${code}.`)); }

renderCrops(); updateCounts();
document.addEventListener('click', event => {
  const favorite = event.target.closest('[data-favorite]');
  const add = event.target.closest('[data-add]');
  const modalTrigger = event.target.closest('[data-modal]');
  const action = event.target.closest('[data-action]');
  if (favorite) { state.favorites.has(favorite.dataset.favorite) ? state.favorites.delete(favorite.dataset.favorite) : state.favorites.add(favorite.dataset.favorite); renderCrops(); updateCounts(); showToast(state.favorites.has(favorite.dataset.favorite) ? 'Saved to your favourites.' : 'Removed from favourites.'); }
  if (add) { state.basket += 1; updateCounts(); showToast('Added to your basket.'); }
  if (modalTrigger) openModal(modalTrigger.dataset.modal);
  if (action?.dataset.action === 'copy') copyCode(action.dataset.code);
  if (action?.dataset.action === 'close-modal') closeModal();
  if (action?.dataset.action === 'favorites') showToast(state.favorites.size ? `${state.favorites.size} crop${state.favorites.size > 1 ? 's' : ''} saved.` : 'You have no saved crops yet.');
  if (action?.dataset.action === 'cart') showToast(state.basket ? `${state.basket} item${state.basket > 1 ? 's' : ''} in your basket.` : 'Your basket is empty.');
  if (action?.dataset.action === 'view-all') { state.filter = 'all'; document.querySelectorAll('.filter-tab').forEach(tab => tab.classList.toggle('active', tab.dataset.filter === 'all')); renderCrops(); document.querySelector('#marketplace').scrollIntoView({ behavior: 'smooth' }); }
});
document.querySelector('#crop-search').addEventListener('input', event => { state.search = event.target.value; renderCrops(); });
document.querySelectorAll('.filter-tab').forEach(tab => tab.addEventListener('click', () => { state.filter = tab.dataset.filter; document.querySelectorAll('.filter-tab').forEach(item => item.classList.toggle('active', item === tab)); renderCrops(); }));
document.querySelectorAll('[data-role]').forEach(button => button.addEventListener('click', () => { state.role = button.dataset.role; document.querySelectorAll('[data-role]').forEach(item => item.classList.toggle('active', item === button)); }));
document.querySelector('#signup-form').addEventListener('submit', event => { event.preventDefault(); closeModal(); showToast(`Welcome to KisanDirect, ${event.target.name.value}!`); event.target.reset(); });
document.querySelector('.menu-toggle').addEventListener('click', event => { const menu = document.querySelector('.nav-menu'); const open = menu.classList.toggle('open'); event.currentTarget.setAttribute('aria-expanded', open); });
document.querySelector('#modal').addEventListener('click', event => { if (event.target.id === 'modal') closeModal(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeModal(); });