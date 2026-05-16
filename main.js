// ─── CONSTANTS ──────────────────────────────────────────────────────────────

const BRAND_ICONS = {
  Tesla: '⚡', BMW: '🔵', Mercedes: '⭐', Ferrari: '🐎', Lamborghini: '🐂',
  Ford: '🦅', Toyota: '🔷', Audi: '⭕', Honda: '🔴', Porsche: '🏎',
  'Range Rover': '🦁', Bugatti: '💎', Chevrolet: '⚡', Dodge: '💪',
  Jaguar: '🐆', Kia: '🔹', Innoson: '🇳🇬', Mini: '🇬🇧',
};

const GRADIENTS = [
  'linear-gradient(135deg,#0d1117,#1a1a2e)',
  'linear-gradient(135deg,#1a0d0d,#2e1616)',
  'linear-gradient(135deg,#0d1a0d,#162e16)',
  'linear-gradient(135deg,#1a190d,#2e2b16)',
  'linear-gradient(135deg,#0d0d1a,#16162e)',
  'linear-gradient(135deg,#1a0d1a,#2e162e)',
];

const DEFAULT_CARS = [
  { id:1,  make:'Tesla',       model:'Model S',          year:2023, price:89990,   category:'Electric', featured:true,  image:'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800&q=80',  description:'Ludicrous performance. 396-mile range. Autopilot included. The electric benchmark.' },
  { id:2,  make:'BMW',         model:'M5 Competition',   year:2023, price:109995,  category:'Luxury',   featured:true,  image:'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&q=80',  description:'617hp twin-turbo V8. 0–60 in 3.1s. The ultimate sports saloon.' },
  { id:3,  make:'Mercedes',    model:'AMG G63',           year:2023, price:156450,  category:'SUV',      featured:true,  image:'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&q=80',  description:'Handcrafted V8 biturbo. Brutal off-road capability meets lavish interior.' },
  { id:4,  make:'Lamborghini', model:'Huracán Evo',       year:2023, price:261274,  category:'Sports',   featured:true,  image:'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&q=80',  description:'640hp naturally-aspirated V10. Raw, visceral, utterly unmistakable.' },
  { id:5,  make:'Porsche',     model:'911 Carrera S',     year:2023, price:133300,  category:'Sports',   featured:false, image:'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80',  description:'443hp flat-six. Rear-engine icon. Track-ready, road-legal perfection.' },
  { id:6,  make:'Audi',        model:'RS6 Avant',         year:2023, price:118500,  category:'Luxury',   featured:false, image:'https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?w=800&q=80',  description:'591hp V8 estate. The family car that embarrasses supercars.' },
  { id:7,  make:'Range Rover', model:'SVAutobiography',   year:2023, price:198000,  category:'SUV',      featured:false, image:'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=800&q=80',  description:'Ultimate luxury SUV. Long-wheelbase, massage seats, 565hp supercharged V8.' },
  { id:8,  make:'Ford',        model:'Mustang GT500',     year:2023, price:74995,   category:'Sports',   featured:false, image:'https://images.unsplash.com/photo-1584345604476-8ec5f82d37e0?w=800&q=80',  description:'760hp supercharged V8. The most powerful street-legal Mustang ever.' },
  { id:9,  make:'Toyota',      model:'Land Cruiser 300',  year:2023, price:85000,   category:'SUV',      featured:false, image:'https://images.unsplash.com/photo-1559416523-140ddc3d238c?w=800&q=80',  description:'Legendary reliability. Twin-turbo V6. Goes anywhere, lasts forever.' },
  { id:10, make:'Honda',       model:'Civic Type R',      year:2023, price:44895,   category:'Sports',   featured:false, image:'https://images.unsplash.com/photo-1590362891991-f776e747a588?w=800&q=80',  description:'315hp front-drive fury. The benchmark hot hatch, redefined.' },
  { id:11, make:'Bugatti',     model:'Chiron',            year:2023, price:3200000, category:'Luxury',   featured:false, image:'https://images.unsplash.com/photo-1566055909643-a51b4271d54e?w=800&q=80',  description:'1,500hp quad-turbo W16. 304mph top speed. The pinnacle of engineering.' },
  { id:12, make:'Jaguar',      model:'F-Type R',          year:2023, price:101500,  category:'Sports',   featured:false, image:'https://images.unsplash.com/photo-1616788494672-ec7ca25fdda9?w=800&q=80',  description:'575hp supercharged V8. British blood with all-wheel-drive bite.' },
  { id:13, make:'Kia',         model:'EV6 GT',            year:2023, price:61600,   category:'Electric', featured:false, image:'https://images.unsplash.com/photo-1617887985450-af9c0e05fe71?w=800&q=80',  description:'576hp dual-motor electric. 0–60 in 3.4s. Korean precision, global ambitions.' },
  { id:14, make:'Innoson',     model:'IVM Fox',           year:2023, price:18500,   category:'Sedan',    featured:false, image:'', description:'Made in Nigeria. Rugged, affordable, and built for local roads.' },
];

// ─── STORAGE ─────────────────────────────────────────────────────────────────

function getCars() {
  try {
    const raw = localStorage.getItem('23autos_v2');
    return raw ? JSON.parse(raw) : DEFAULT_CARS;
  } catch { return DEFAULT_CARS; }
}

function saveCars(cars) {
  localStorage.setItem('23autos_v2', JSON.stringify(cars));
}

// ─── STATE ────────────────────────────────────────────────────────────────────

let heroIdx = 0;
let heroTimer = null;
let deleteTargetId = null;

// ─── HERO SLIDER ─────────────────────────────────────────────────────────────
// Used by: index.html

function buildHero() {
  const slidesEl = document.getElementById('heroSlides');
  const dotsEl   = document.getElementById('heroDots');
  if (!slidesEl) return;

  const featured = getCars().filter(c => c.featured);
  if (!featured.length) return;

  slidesEl.innerHTML = featured.map(car => `
    <div class="hero-slide">
      ${car.image
        ? `<img src="${car.image}" alt="${car.make} ${car.model}"
               onerror="this.style.display='none';this.nextElementSibling.style.display='block'">`
        : ''}
      <div class="hero-slide-bg" style="${car.image ? 'display:none' : ''}"></div>
      <div class="hero-content">
        <div class="hero-tag">${car.category} &middot; ${car.year}</div>
        <h1 class="hero-title">${car.make}<br><em>${car.model}</em></h1>
        <p class="hero-desc">${car.description}</p>
        <div class="hero-price">$${car.price.toLocaleString()}</div>
        <div class="hero-actions">
          <a href="catalog.html" class="btn-primary">View Inventory</a>
          <a href="catalog.html" class="btn-secondary">Learn More</a>
        </div>
      </div>
    </div>`).join('');

  dotsEl.innerHTML = featured
    .map((_, i) => `<div class="hero-dot${i === 0 ? ' active' : ''}" onclick="goHero(${i})"></div>`)
    .join('');

  heroIdx = 0;
  updateHeroPos();
  clearInterval(heroTimer);
  heroTimer = setInterval(() => moveHero(1), 5500);
}

function moveHero(dir) {
  const count = document.querySelectorAll('.hero-slide').length;
  if (!count) return;
  heroIdx = (heroIdx + dir + count) % count;
  updateHeroPos();
}

function goHero(i) {
  heroIdx = i;
  updateHeroPos();
}

function updateHeroPos() {
  const slidesEl = document.getElementById('heroSlides');
  if (slidesEl) slidesEl.style.transform = `translateX(-${heroIdx * 100}%)`;
  document.querySelectorAll('.hero-dot').forEach((d, i) =>
    d.classList.toggle('active', i === heroIdx));
}

// ─── BRANDS GRID ─────────────────────────────────────────────────────────────
// Used by: index.html

function buildBrands() {
  const el = document.getElementById('brandsGrid');
  if (!el) return;
  const brands = [...new Set(getCars().map(c => c.make))].sort();
  el.innerHTML = brands.map(b => `
    <div class="brand-tile" onclick="filterByBrand('${b}')">
      <span class="brand-icon">${BRAND_ICONS[b] || '🚗'}</span>${b}
    </div>`).join('');
}

function filterByBrand(brand) {
  // Pass the brand filter through URL param to catalog page
  window.location.href = `catalog.html?make=${encodeURIComponent(brand)}`;
}

// ─── FEATURED GRID ───────────────────────────────────────────────────────────
// Used by: index.html

function buildFeatured() {
  const el = document.getElementById('featuredGrid');
  if (!el) return;
  const cars = getCars().filter(c => c.featured).slice(0, 3);
  el.innerHTML = cars.map(c => carCardHTML(c, true)).join('');
}

// ─── STATS ───────────────────────────────────────────────────────────────────
// Used by: index.html

function buildStats() {
  const cars = getCars();
  const carsEl   = document.getElementById('stat-cars');
  const brandsEl = document.getElementById('stat-brands');
  if (carsEl)   carsEl.textContent   = cars.length;
  if (brandsEl) brandsEl.textContent = new Set(cars.map(c => c.make)).size;
}

// ─── CATALOG ─────────────────────────────────────────────────────────────────
// Used by: catalog.html

function buildCatalog() {
  const cars  = getCars();
  const makes = [...new Set(cars.map(c => c.make))].sort();
  const sel   = document.getElementById('filterMake');
  if (!sel) return;

  // Pre-select from URL param (e.g., ?make=BMW)
  const urlMake = new URLSearchParams(window.location.search).get('make') || '';
  sel.innerHTML = '<option value="">All Makes</option>' +
    makes.map(m => `<option value="${m}"${m === urlMake ? ' selected' : ''}>${m}</option>`).join('');

  filterCatalog();
}

function filterCatalog() {
  let cars = getCars();
  const q    = (document.getElementById('catalogSearch')?.value || '').toLowerCase();
  const make = document.getElementById('filterMake')?.value || '';
  const cat  = document.getElementById('filterCategory')?.value || '';
  const sort = document.getElementById('sortBy')?.value || 'default';

  if (q)    cars = cars.filter(c => `${c.make} ${c.model} ${c.year}`.toLowerCase().includes(q));
  if (make) cars = cars.filter(c => c.make === make);
  if (cat)  cars = cars.filter(c => c.category === cat);
  if (sort === 'price-asc')  cars.sort((a, b) => a.price - b.price);
  if (sort === 'price-desc') cars.sort((a, b) => b.price - a.price);
  if (sort === 'year-desc')  cars.sort((a, b) => b.year - a.year);

  const countEl = document.getElementById('resultsCount');
  const gridEl  = document.getElementById('catalogGrid');
  if (countEl) countEl.textContent = `${cars.length} vehicle${cars.length !== 1 ? 's' : ''} found`;
  if (gridEl) {
    gridEl.innerHTML = cars.length
      ? cars.map(c => carCardHTML(c, false)).join('')
      : `<div class="no-results">
          <div class="ni">🔍</div>
          <h3>No Vehicles Found</h3>
          <p>Try adjusting your search or filters.</p>
         </div>`;
  }
}

// ─── CAR CARD HTML ───────────────────────────────────────────────────────────

function carCardHTML(car, showBadge) {
  const bg = GRADIENTS[car.id % GRADIENTS.length];
  return `
    <a class="car-card" href="car.html?id=${car.id}" style="text-decoration:none;color:inherit;display:block">
      ${showBadge && car.featured ? '<div class="featured-badge">Featured</div>' : ''}
      ${car.image
        ? `<img class="car-card-img" src="${car.image}" alt="${car.make} ${car.model}"
               onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">`
        : ''}
      <div class="car-card-img-placeholder" style="background:${bg};${car.image ? 'display:none' : ''}">🚗</div>
      <div class="car-card-body">
        <div class="car-card-meta">${car.make} &middot; ${car.year}</div>
        <h3 class="car-card-title">${car.make} ${car.model}</h3>
        <p class="car-card-desc">${car.description}</p>
        <div class="car-card-footer">
          <span class="car-price">$${car.price.toLocaleString()}</span>
          <span class="car-badge">${car.category}</span>
        </div>
      </div>
    </a>`;
}

// ─── BIND CARD CLICKS ────────────────────────────────────────────────────────
// Re-usable: call after dynamically rendering cards so links work correctly.
// Cards are now <a> tags so this is a no-op — kept for compatibility.
function bindCardClicks() {}

// ─── ADMIN ───────────────────────────────────────────────────────────────────
// Used by: admin.html

function buildAdmin() {
  const statsEl = document.getElementById('adminStats');
  const tableEl = document.getElementById('adminTableBody');
  if (!statsEl || !tableEl) return;

  const cars = getCars();
  const totalVal = cars.reduce((s, c) => s + c.price, 0);

  statsEl.innerHTML = `
    <div class="admin-stat">
      <div class="admin-stat-label">Total Listings</div>
      <div class="admin-stat-value">${cars.length}</div>
    </div>
    <div class="admin-stat">
      <div class="admin-stat-label">Featured</div>
      <div class="admin-stat-value">${cars.filter(c => c.featured).length}</div>
    </div>
    <div class="admin-stat">
      <div class="admin-stat-label">Brands</div>
      <div class="admin-stat-value">${new Set(cars.map(c => c.make)).size}</div>
    </div>
    <div class="admin-stat">
      <div class="admin-stat-label">Inventory Value</div>
      <div class="admin-stat-value">$${(totalVal / 1e6).toFixed(1)}M</div>
    </div>`;

  tableEl.innerHTML = cars.map((car, i) => `
    <tr>
      <td style="color:var(--text-dim);font-size:0.75rem">${i + 1}</td>
      <td class="td-name">${car.make} ${car.model}</td>
      <td>${car.year}</td>
      <td><span class="car-badge">${car.category}</span></td>
      <td class="td-price">$${car.price.toLocaleString()}</td>
      <td style="color:${car.featured ? 'var(--gold)' : 'var(--text-dim)'}">${car.featured ? '★ Yes' : '—'}</td>
      <td class="td-actions">
        <button class="btn-edit"   onclick="openEditModal(${car.id})">Edit</button>
        <button class="btn-delete" onclick="openDeleteConfirm(${car.id})">Delete</button>
      </td>
    </tr>`).join('');
}

// ─── MODAL ───────────────────────────────────────────────────────────────────

function openAddModal() {
  document.getElementById('modalTitle').textContent = 'Add New Vehicle';
  ['editId', 'fMake', 'fModel', 'fImage', 'fDesc'].forEach(id =>
    document.getElementById(id).value = '');
  document.getElementById('fYear').value     = new Date().getFullYear();
  document.getElementById('fPrice').value    = '';
  document.getElementById('fCategory').value = 'Sedan';
  document.getElementById('fFeatured').checked = false;
  document.getElementById('carModal').classList.add('open');
}

function openEditModal(id) {
  const car = getCars().find(c => c.id === id);
  if (!car) return;
  document.getElementById('modalTitle').textContent  = 'Edit Vehicle';
  document.getElementById('editId').value            = id;
  document.getElementById('fMake').value             = car.make;
  document.getElementById('fModel').value            = car.model;
  document.getElementById('fYear').value             = car.year;
  document.getElementById('fPrice').value            = car.price;
  document.getElementById('fCategory').value         = car.category;
  document.getElementById('fImage').value            = car.image || '';
  document.getElementById('fDesc').value             = car.description;
  document.getElementById('fFeatured').checked       = car.featured;
  document.getElementById('carModal').classList.add('open');
}

function closeModal() {
  document.getElementById('carModal')?.classList.remove('open');
}

function saveCar() {
  const make  = document.getElementById('fMake').value.trim();
  const model = document.getElementById('fModel').value.trim();
  const year  = parseInt(document.getElementById('fYear').value);
  const price = parseFloat(document.getElementById('fPrice').value);

  if (!make || !model || !year || !price) {
    showToast('Please fill in all required fields.', 'error');
    return;
  }

  const cars   = getCars();
  const editId = document.getElementById('editId').value;
  const data   = {
    make, model, year, price,
    category:    document.getElementById('fCategory').value,
    image:       document.getElementById('fImage').value.trim(),
    description: document.getElementById('fDesc').value.trim(),
    featured:    document.getElementById('fFeatured').checked,
  };

  if (editId) {
    const idx = cars.findIndex(c => c.id === parseInt(editId));
    if (idx !== -1) cars[idx] = { ...cars[idx], ...data };
    showToast('Vehicle updated.', 'success');
  } else {
    const newId = Math.max(0, ...cars.map(c => c.id)) + 1;
    cars.push({ id: newId, ...data });
    showToast('Vehicle added to inventory.', 'success');
  }

  saveCars(cars);
  closeModal();
  buildAdmin();
}

// ─── DELETE ──────────────────────────────────────────────────────────────────

function openDeleteConfirm(id) {
  deleteTargetId = id;
  document.getElementById('confirmModal').classList.add('open');
}

function closeConfirm() {
  deleteTargetId = null;
  document.getElementById('confirmModal')?.classList.remove('open');
}

function confirmDelete() {
  if (!deleteTargetId) return;
  saveCars(getCars().filter(c => c.id !== deleteTargetId));
  closeConfirm();
  buildAdmin();
  showToast('Vehicle removed from inventory.', 'success');
}

// ─── TOAST ───────────────────────────────────────────────────────────────────

function showToast(msg, type = '') {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.className   = 'toast show' + (type ? ' ' + type : '');
  setTimeout(() => t.classList.remove('show'), 3000);
}

// ─── CLOSE MODALS ON OVERLAY CLICK ──────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
  ['carModal', 'confirmModal'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('click', e => {
      if (e.target === e.currentTarget) { closeModal(); closeConfirm(); }
    });
  });
});
