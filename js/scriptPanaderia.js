// Preloader
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('preloader').style.opacity = '0';
    setTimeout(() => {
      document.getElementById('preloader').style.display = 'none';
      initApp();
    }, 600);
  }, 2000);
});

function initApp() {
  renderProducts();
  setupEventListeners();
  loadCart();
  setupScrollEffects();
}

function setupScrollEffects() {
  window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
}

// 25 PRODUCTOS VARIADOS (panes, tortas, postres) con rutas de imagen local
const productos = [
  { id: 1, title: "Pan de Miel", price: 4.50, img: "img/panmiel.webp", cat: "pan", desc: "Amasado con miel natural, horneado hasta lograr un dorado que brilla como el sol." },
  { id: 2, title: "Torta Chocolate", price: 48.00, img: "img/tortachocolate.avif", cat: "torta", desc: "70% cacao de origen, ganache sedoso y fresas que saben a verano." },
  { id: 3, title: "Cheesecake", price: 14.00, img: "img/cheesekate.jpg", cat: "postre", desc: "Tan ligero que flota, con coulis de frambuesa que explota en tu boca." },
  { id: 4, title: "Croissant", price: 4.00, img: "img/croissant.jpg", cat: "pan", desc: "32 capas de perfección, crujiente como un susurro, mantecoso como un abrazo." },
  { id: 5, title: "Torta Tres Leches", price: 52.00, img: "img/torta3leches.jpg", cat: "torta", desc: "Tres leches, tres abrazos, una experiencia que te hará llorar de felicidad." },
  { id: 6, title: "Brownie", price: 9.00, img: "img/brownie.jpg", cat: "postre", desc: "Dulce como un recuerdo, denso como un secreto, con nueces que crujen de alegría." },
  { id: 7, title: "Baguette", price: 5.50, img: "img/baguette.jpg", cat: "pan", desc: "Corteza que canta, miga que susurra, traída directamente del Sena a tu mesa." },
  { id: 8, title: "Torta Zanahoria", price: 42.00, img: "img/tortazanahoria.jpeg", cat: "torta", desc: "Zanahorias ralladas con amor, frosting de queso crema y nueces que besan tu paladar." },
  { id: 9, title: "Tiramisú", price: 16.00, img: "img/tiramisu.jpg", cat: "postre", desc: "Capas de café, mascarpone y cacao que te transportan a un gondolero cantando." },
  { id: 10, title: "Pan de Ajo", price: 6.50, img: "img/panajo.jpg", cat: "pan", desc: "Ajo confitado, perejil fresco y mantequilla que derrite cualquier tristeza." },
  { id: 11, title: "Torta Frutas", price: 58.00, img: "img/tortafrutas.jpg", cat: "torta", desc: "Frutas frescas recogidas al amanecer, crema que sabe a nubes y base de vainilla soñada." },
  { id: 12, title: "Flan", price: 8.00, img: "img/flan.jpg", cat: "postre", desc: "Textura que acaricia, caramelo que abraza, vainilla que te susurra dulces secretos." },
  { id: 13, title: "Pan Integral", price: 5.00, img: "img/panintegral.jpg", cat: "pan", desc: "Hecho con harina integral, semillas y cocción lenta para máxima fibra y sabor." },
  { id: 14, title: "Torta Limón", price: 45.00, img: "img/tortalimon.webp", cat: "torta", desc: "Bizcocho esponjoso con crema de limón y merengue italiano." },
  { id: 15, title: "Donut Glaseado", price: 3.50, img: "img/donut.jpg", cat: "postre", desc: "Donut suave con glaseado brillante y espolvoreado de azúcar." },
  { id: 16, title: "Pan de Queso", price: 4.00, img: "img/panqueso.jpg", cat: "pan", desc: "Queso derretido en cada bocado, ideal para acompañar café." },
  { id: 17, title: "Torta Vainilla", price: 40.00, img: "img/tortavainilla.jpg", cat: "torta", desc: "Clásica torta de vainilla con crema batida y fresas frescas." },
  { id: 18, title: "Pastelito", price: 3.00, img: "img/pastelito.jpg", cat: "postre", desc: "Pequeño pero poderoso: relleno de crema y cubierto con chocolate." },
  { id: 19, title: "Pan Francés", price: 5.00, img: "img/panfrances.jpg", cat: "pan", desc: "Tostado con mantequilla y azúcar, perfecto para el desayuno." },
  { id: 20, title: "Torta Fresa", price: 46.00, img: "img/tortafresa.jpg", cat: "torta", desc: "Capas de bizcocho con crema y fresas frescas, decorada con glaseado." },
  { id: 21, title: "Muffin", price: 4.00, img: "img/muffin.jpg", cat: "postre", desc: "Suave, esponjoso y con trozos de chocolate o frutas." },
  { id: 22, title: "Pan de Plátano", price: 5.00, img: "img/panplatano.jpg", cat: "pan", desc: "Plátano maduro, canela y nueces en un pan húmedo y aromático." },
  { id: 23, title: "Torta Manzana", price: 44.00, img: "img/tortamanzana.webp", cat: "torta", desc: "Manzanas caramelizadas sobre bizcocho esponjoso con canela." },
  { id: 24, title: "Churro", price: 3.00, img: "img/churro.jpg", cat: "postre", desc: "Crujiente por fuera, suave por dentro, con chocolate caliente." },
  { id: 25, title: "Pan de Centeno", price: 5.50, img: "img/pancenteno.avif", cat: "pan", desc: "Con sabor intenso y textura densa, ideal para sándwiches." }
];

let cart = JSON.parse(localStorage.getItem('cart')) || [];

function renderProducts(filter = 'all', search = '') {
  const grid = document.getElementById('gridProductos');
  grid.innerHTML = '';

  const filtered = productos.filter(p => 
    (filter === 'all' || p.cat === filter) &&
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="col-12"><div class="alert alert-light text-center py-5" style="border-radius: 30px; background: rgba(255,255,255,0.6); backdrop-filter: blur(10px);">No se encontraron productos.</div></div>`;
    grid.classList.add('loaded');
    return;
  }

  filtered.forEach((p, index) => {
    const col = document.createElement('div');
    col.className = `col-sm-6 col-md-4 col-lg-3`;
    col.innerHTML = `
      <div class="product-card">
        <div class="card">
          <img src="${p.img}" class="card-img-top" alt="${p.title}">
          <div class="card-body">
            <h5 class="card-title">${p.title}</h5>
            <div class="d-flex justify-content-between align-items-center mt-auto">
              <div class="price-container">
                <span class="price-tag">S/ ${p.price.toFixed(2)}</span>
              </div>
              <button class="btn btn-view"
                data-bs-toggle="modal" 
                data-bs-target="#modalProducto"
                data-id="${p.id}"
                data-title="${p.title}" 
                data-price="${p.price}" 
                data-img="${p.img}"
                data-desc="${p.desc}">
                Ver detalles
              </button>
            </div>
          </div>
        </div>
      </div>`;
    grid.appendChild(col);
  });

  setTimeout(() => {
    grid.classList.add('loaded');
    document.querySelectorAll('.product-card').forEach((card, index) => {
      setTimeout(() => {
        card.classList.add('visible');
      }, index * 150);
    });
  }, 100);
}

function setupEventListeners() {
  // Filtros y búsqueda
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderProducts(btn.dataset.filter, document.getElementById('searchInput').value);
    });
  });

  document.getElementById('searchInput').addEventListener('input', (e) => {
    renderProducts(document.querySelector('.filter-btn.active')?.dataset.filter || 'all', e.target.value);
  });

  // Modal
  const modal = document.getElementById('modalProducto');
  modal.addEventListener('show.bs.modal', e => {
    const btn = e.relatedTarget;
    document.getElementById('modalTitle').textContent = btn.dataset.title;
    document.getElementById('modalDesc').textContent = btn.dataset.desc;
    document.getElementById('modalPrice').textContent = `S/ ${parseFloat(btn.dataset.price).toFixed(2)}`;
    document.getElementById('modalImg').src = btn.dataset.img;
    document.getElementById('modalQuantity').value = 1;
    document.getElementById('modalMessage').style.display = 'none';
    document.getElementById('addToCartBtn').dataset.id = btn.dataset.id;
    document.getElementById('addToCartBtn').dataset.price = btn.dataset.price;
  });

  // Control de cantidad en modal
  document.getElementById('modalQtyPlus').addEventListener('click', () => {
    let qty = parseInt(document.getElementById('modalQuantity').value) || 1;
    document.getElementById('modalQuantity').value = qty + 1;
    updateModalTotal();
  });

  document.getElementById('modalQtyMinus').addEventListener('click', () => {
    let qty = parseInt(document.getElementById('modalQuantity').value) || 1;
    if (qty > 1) {
      document.getElementById('modalQuantity').value = qty - 1;
      updateModalTotal();
    }
  });

  document.getElementById('modalQuantity').addEventListener('input', updateModalTotal);

  function updateModalTotal() {
    const qty = parseInt(document.getElementById('modalQuantity').value) || 1;
    const unitPrice = parseFloat(document.getElementById('addToCartBtn').dataset.price);
    const total = (unitPrice * qty).toFixed(2);
    document.getElementById('modalPrice').textContent = `S/ ${total}`;
  }

  // Agregar al carrito SIN cerrar modal
  document.getElementById('addToCartBtn').addEventListener('click', function() {
    const btn = this;
    const cartIcon = btn.querySelector('.cart-icon-animated');
    const qty = parseInt(document.getElementById('modalQuantity').value) || 1;
    const id = parseInt(btn.dataset.id);
    const product = productos.find(p => p.id === id);

    cartIcon.classList.add('cart-icon-bounce', 'cart-icon-glow');
    setTimeout(() => {
      cartIcon.classList.remove('cart-icon-bounce', 'cart-icon-glow');
    }, 600);

    // Agregar al carrito (con cantidad)
    for (let i = 0; i < qty; i++) {
      cart.push(product);
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartUI();

    // Mostrar mensaje en modal
    const message = document.getElementById('modalMessage');
    message.style.display = 'block';

    createFlyingAnimation();
    createConfetti();
  });

  // Formulario sin recarga
  document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const message = document.getElementById('formMessage');
    message.style.display = 'block';
    this.reset();
  });

  document.getElementById('checkoutBtn').addEventListener('click', () => {
    if (cart.length === 0) return;
    showToast('¡Compra realizada! Gracias por tu pedido.');
    cart = [];
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartUI();
  });
}

// Funciones de animación
function createFlyingAnimation() {
  const cartIcon = document.querySelector('.cart-icon-wrapper');
  const flyingItem = document.createElement('div');
  flyingItem.className = 'flying-item';

  const cartRect = cartIcon.getBoundingClientRect();
  const modalRect = document.querySelector('.modal-content').getBoundingClientRect();

  const startX = modalRect.right - 60;
  const startY = modalRect.bottom - 120;
  const endX = cartRect.left + cartRect.width / 2 - startX;
  const endY = cartRect.top + cartRect.height / 2 - startY;

  flyingItem.style.left = `${startX}px`;
  flyingItem.style.top = `${startY}px`;
  flyingItem.style.setProperty('--x', `${endX}px`);
  flyingItem.style.setProperty('--y', `${endY}px`);

  document.body.appendChild(flyingItem);

  flyingItem.addEventListener('animationend', () => {
    flyingItem.remove();
    const cartBadge = document.getElementById('cartCount');
    cartBadge.style.animation = 'none';
    setTimeout(() => {
      cartBadge.style.animation = 'bounceGently 0.5s ease-in-out';
    }, 10);
  });
}

function createConfetti() {
  const cartIcon = document.querySelector('.cart-icon-wrapper');
  const rect = cartIcon.getBoundingClientRect();
  
  for (let i = 0; i < 30; i++) {
    const confetti = document.createElement('div');
    confetti.className = 'confetti';
    confetti.style.left = `${rect.left + Math.random() * 60 - 30}px`;
    confetti.style.top = `${rect.top + Math.random() * 60 - 30}px`;
    confetti.style.background = ['#ffafcc', '#ffc3a0', '#feca57', '#ff9ff3'][Math.floor(Math.random() * 4)];
    confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
    document.body.appendChild(confetti);

    confetti.style.animation = `
      confettiFall ${0.5 + Math.random()}s ease-in forwards,
      confettiSpin ${1 + Math.random()}s linear infinite
    `;
    
    const style = document.createElement('style');
    style.textContent = `
      @keyframes confettiFall {
        0% { transform: translate(0, 0) rotate(0); opacity: 1; }
        100% { transform: translate(${Math.random() * 100 - 50}px, ${50 + Math.random() * 50}px) rotate(${Math.random() * 360}deg); opacity: 0; }
      }
      @keyframes confettiSpin {
        0% { transform: rotate(0); }
        100% { transform: rotate(360deg); }
      }
    `;
    document.head.appendChild(style);

    setTimeout(() => {
      confetti.remove();
      style.remove();
    }, 2000);
  }
}

// Carrito mejorado
function updateCartUI() {
  const count = document.getElementById('cartCount');
  const itemsDiv = document.getElementById('cartItems');
  const totalSpan = document.getElementById('cartTotal');
  const checkoutBtn = document.getElementById('checkoutBtn');

  count.textContent = cart.length;
  checkoutBtn.disabled = cart.length === 0;

  if (cart.length === 0) {
    itemsDiv.innerHTML = `
      <div class="text-center py-5">
        <div style="font-size: 5rem; margin-bottom: 20px;">🥹</div>
        <p class="text-muted fs-5">Tu carrito está vacío</p>
      </div>`;
    totalSpan.textContent = 'S/ 0.00';
    return;
  }

  // Agrupar productos por ID
  const grouped = {};
  cart.forEach(item => {
    if (grouped[item.id]) {
      grouped[item.id].quantity++;
    } else {
      grouped[item.id] = { ...item, quantity: 1 };
    }
  });

  let total = 0;
  let html = '';

  Object.values(grouped).forEach((item, index) => {
    const subtotal = (item.price * item.quantity).toFixed(2);
    total += parseFloat(subtotal);
    html += `
      <div class="cart-item" style="animation-delay: ${index * 0.1}s;">
        <div class="d-flex justify-content-between align-items-start">
          <div>
            <h6 class="fw-bold mb-1">${item.title}</h6>
            <div class="d-flex align-items-center mt-2">
              <small class="text-muted me-3">S/ ${item.price.toFixed(2)} c/u</small>
              <div class="d-flex align-items-center">
                <button class="quantity-btn" onclick="updateCartItem(${item.id}, -1)">-</button>
                <span class="mx-2">${item.quantity}</span>
                <button class="quantity-btn" onclick="updateCartItem(${item.id}, 1)">+</button>
              </div>
            </div>
            <div class="mt-2 fw-bold">Subtotal: S/ ${subtotal}</div>
          </div>
          <button class="btn remove-btn" onclick="removeItem(${item.id})">
            <i class="bi bi-trash"></i>
          </button>
        </div>
      </div>`;
  });

  itemsDiv.innerHTML = html;

  setTimeout(() => {
    document.querySelectorAll('.cart-item').forEach(item => {
      item.classList.add('show');
    });
  }, 10);

  totalSpan.textContent = `S/ ${total.toFixed(2)}`;
}

// Actualizar cantidad en carrito
window.updateCartItem = function(id, change) {
  const item = cart.find(p => p.id === id);
  if (!item) return;

  if (change === -1) {
    const index = cart.findIndex(p => p.id === id);
    if (index !== -1 && cart[index].quantity > 1) {
      cart.splice(index, 1);
    } else if (cart[index].quantity === 1) {
      cart = cart.filter(p => p.id !== id);
    }
  } else if (change === 1) {
    const product = productos.find(p => p.id === id);
    cart.push(product);
  }

  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartUI();
};

// Eliminar todo un producto del carrito
window.removeItem = function(id) {
  cart = cart.filter(item => item.id !== id);
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartUI();
  showToast('Producto eliminado');
};

function loadCart() {
  updateCartUI();
}

function showToast(message) {
  document.getElementById('toastMessage').textContent = message;
  const toast = new bootstrap.Toast(document.getElementById('toast'), {
    delay: 3000
  });
  toast.show();
}