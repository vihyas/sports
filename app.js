const WHATSAPP_NUMBER = "918189846535";

const PRODUCTS = [
  {
    id: "cr-bat-01",
    name: "Nesan Pro Grade-1 English Willow Cricket Bat",
    category: "Cricket",
    price: 8990,
    mrp: 10499,
    badge: "Bestseller",
    stock: "In Stock",
    image: "assets/cat-cricket.jpg",
    spec: "Short Handle • 1160g–1200g • 7+ Straight Grains • Full Padded Cover",
    highlights: [
      "Hand-selected Grade-1 English willow with thick sweet spot",
      "Pre-fitted toe guard & complimentary machine knocking available",
      "Balanced pickup ideal for club and tournament players"
    ]
  },
  {
    id: "cr-ball-02",
    name: "Tournament 4-Piece Alum-Tanned Leather Cricket Ball",
    category: "Cricket",
    price: 790,
    mrp: 950,
    badge: "Match Grade",
    stock: "In Stock",
    image: "assets/cat-cricket.jpg",
    spec: "156g Senior Size • Hand-Stitched Linen Seam • 50-Over Durability",
    highlights: [
      "Waterproofed alum-tanned leather for consistent swing and bounce",
      "High-density Portuguese cork core wrapped in fine worsted wool",
      "Available individually or in 6-ball team boxes"
    ]
  },
  {
    id: "cr-glove-03",
    name: "Impact Pro Split-Finger Batting Gloves",
    category: "Cricket",
    price: 1650,
    mrp: 1999,
    badge: "Pro Protection",
    stock: "In Stock",
    image: "assets/cat-cricket.jpg",
    spec: "Pittards Leather Palm • High-Density Foam • Airflow Gussets",
    highlights: [
      "Reinforced fiber shield on lead two fingers",
      "Sweat-wicking cotton toweling wristband with hook-and-loop closure",
      "Available in Youth and Adult sizes (RH & LH)"
    ]
  },
  {
    id: "cr-kit-04",
    name: "Complete Academy Cricket Kit Bag (Wheelie)",
    category: "Cricket",
    price: 3450,
    mrp: 4100,
    badge: "Value Bundle",
    stock: "Low Stock",
    image: "assets/cat-cricket.jpg",
    spec: "Heavy-Duty 1680D Ripstop • Dual Bat Sleeves • Tractor Wheels",
    highlights: [
      "Dedicated ventilated shoe compartment & helmet pocket",
      "Smooth heavy-duty zippers built for daily academy travel",
      "Fits full senior batting pads, thigh guards, and 2 bats"
    ]
  },
  {
    id: "fb-ball-01",
    name: "Apex Thermo-Bonded FIFA Quality Match Football (Size 5)",
    category: "Football",
    price: 1890,
    mrp: 2299,
    badge: "Match Ball",
    stock: "In Stock",
    image: "assets/cat-football.jpg",
    spec: "Size 5 • Zero-Water-Absorption PU • Textured Flight Panels",
    highlights: [
      "Thermally bonded seamless panels for true aerial trajectory",
      "High-retention butyl bladder maintains pressure match after match",
      "Engineered for natural grass and artificial turf pitches"
    ]
  },
  {
    id: "fb-cleat-02",
    name: "Velocity FG/AG Molded Stud Football Boots",
    category: "Football",
    price: 3290,
    mrp: 3899,
    badge: "New Arrival",
    stock: "In Stock",
    image: "assets/cat-football.jpg",
    spec: "UK 6 to UK 11 • Micro-Textured Knit Upper • TPU Speed Outsole",
    highlights: [
      "Lockdown knitted collar for quick directional cuts",
      "Conical & bladed stud configuration for firm ground and turf",
      "Lightweight 230g single-boot profile"
    ]
  },
  {
    id: "fb-glove-03",
    name: "KeeperGrip Latex Goalkeeper Gloves",
    category: "Football",
    price: 1350,
    mrp: 1650,
    badge: "High Grip",
    stock: "In Stock",
    image: "assets/cat-football.jpg",
    spec: "4mm German Contact Latex • Removable Finger Spines • Sizes 7–10",
    highlights: [
      "All-weather sticky latex palm for confident catches",
      "Double-wrap elastic wrist strap for firm joint stability",
      "Breathable mesh body keeps hands cool in humid matches"
    ]
  },
  {
    id: "rq-bad-01",
    name: "CarbonStrike 82g Badminton Racquet (4U G5)",
    category: "Racquet Sports",
    price: 3690,
    mrp: 4400,
    badge: "Top Rated",
    stock: "In Stock",
    image: "assets/cat-racquet.jpg",
    spec: "High-Modulus Graphite • Max Tension 30 lbs • Free Custom Stringing",
    highlights: [
      "Aerodynamic box-frame head boosts smash speed and control",
      "Includes complimentary stringing at your preferred tension (22–28 lbs)",
      "Comes with full thermal zip cover"
    ]
  },
  {
    id: "rq-shu-02",
    name: "AeroFlight Pro Goose Feather Shuttlecocks (Tube of 12)",
    category: "Racquet Sports",
    price: 1290,
    mrp: 1550,
    badge: "Tournament",
    stock: "In Stock",
    image: "assets/cat-racquet.jpg",
    spec: "Speed 77 • Grade-A Goose Feather • Composite Cork Base",
    highlights: [
      "Consistent flight trajectory tested for indoor wooden & synthetic courts",
      "Reinforced feather shafts resist splitting during intense rallies",
      "Bulk club carton pricing available via WhatsApp"
    ]
  },
  {
    id: "rq-ten-03",
    name: "ProSpin 300g Graphite Tennis Racquet (100 sq in)",
    category: "Racquet Sports",
    price: 5490,
    mrp: 6490,
    badge: "Pro Series",
    stock: "In Stock",
    image: "assets/cat-racquet.jpg",
    spec: "16x19 Open String Pattern • Grip L2/L3 • Vibration Dampener Included",
    highlights: [
      "Spin-friendly 16x19 string bed with generous sweet spot",
      "Ideal for intermediate and competitive singles/doubles players",
      "Factory pre-strung or custom tension upgrade on request"
    ]
  },
  {
    id: "rq-bag-04",
    name: "Dual-Compartment Thermal Racquet Kit Bag (6-Pack)",
    category: "Racquet Sports",
    price: 1990,
    mrp: 2450,
    badge: "Club Favorite",
    stock: "Low Stock",
    image: "assets/cat-racquet.jpg",
    spec: "Holds up to 6 Racquets • Foil-Lined Pocket • Padded Backpack Straps",
    highlights: [
      "Thermal lining shields racquet strings from heat fluctuation",
      "Separate zippered pocket for shoes, towel, and grips",
      "Water-resistant matte exterior fabric"
    ]
  },
  {
    id: "fc-dumb-01",
    name: "Rubber-Encased Hex Dumbbell Pair (10kg x 2)",
    category: "Fitness & Court",
    price: 2890,
    mrp: 3400,
    badge: "Home Gym",
    stock: "In Stock",
    image: "assets/cat-fitness.jpg",
    spec: "20kg Total Set • Anti-Roll Hex Heads • Chrome Knurled Handle",
    highlights: [
      "Low-odor virgin rubber coating protects home and studio floors",
      "Ergonomic contoured steel handle prevents palm slip",
      "Available from 2.5kg to 25kg pairs on inquiry"
    ]
  },
  {
    id: "fc-bball-02",
    name: "CourtMaster Composite Leather Basketball (Size 7)",
    category: "Fitness & Court",
    price: 1450,
    mrp: 1799,
    badge: "Indoor / Outdoor",
    stock: "In Stock",
    image: "assets/cat-fitness.jpg",
    spec: "Official Size 7 • Deep Pebble Channels • Includes Air Pump & Needle",
    highlights: [
      "Tackified microfiber composite cover for superior wet/dry control",
      "Nylon-wound carcass preserves roundness on concrete or hardwood",
      "Ships with complimentary dual-action hand pump"
    ]
  },
  {
    id: "fc-shoe-03",
    name: "StrideCore Responsive Running & Training Shoes",
    category: "Fitness & Court",
    price: 3890,
    mrp: 4599,
    badge: "Lightweight",
    stock: "In Stock",
    image: "assets/cat-fitness.jpg",
    spec: "UK 6 to UK 11 • Dual-Density EVA Midsole • Engineered Mesh",
    highlights: [
      "High-rebound cushioning absorbs heel strike on road runs and track",
      "High-abrasion carbon rubber outsole for multi-surface traction",
      "7-day size exchange guarantee through Nesan Sports Gallery Customer Service"
    ]
  },
  {
    id: "ac-grip-01",
    name: "TackyPU Overgrip & Sweatband Combo Pack (6+2)",
    category: "Accessories",
    price: 490,
    mrp: 650,
    badge: "Essential",
    stock: "In Stock",
    image: "assets/cat-racquet.jpg",
    spec: "6 Perforated PU Grips + 2 Cotton Wristbands • Multi-Sport",
    highlights: [
      "Moisture-wicking perforated grip tape for badminton, tennis, and cricket",
      "Soft high-absorbency wrist sweatbands keep hands dry",
      "Quick add-on for any equipment order"
    ]
  },
  {
    id: "ac-agility-02",
    name: "Pro Speed Agility Ladder & 12-Cone Training Kit",
    category: "Accessories",
    price: 990,
    mrp: 1299,
    badge: "Coach Pick",
    stock: "In Stock",
    image: "assets/cat-fitness.jpg",
    spec: "6m 12-Rung Flat Ladder + 12 Flexible Marker Cones + Carry Pouch",
    highlights: [
      "Shatter-resistant flat rungs adjust easily for footwork drills",
      "Essential conditioning kit for football, cricket, and athletics academies",
      "Includes compact drawstring travel bag"
    ]
  }
];

const state = {
  category: "All",
  search: "",
  sort: "featured",
  bag: JSON.parse(localStorage.getItem("nesan_sports_bag") || "[]")
};

// Elements
const productGrid = document.getElementById("product-grid");
const emptyState = document.getElementById("empty-state");
const resultsCount = document.getElementById("results-count");
const resetFiltersBtn = document.getElementById("reset-filters-btn");
const emptyResetBtn = document.getElementById("empty-reset-btn");
const searchInput = document.getElementById("product-search");
const sortSelect = document.getElementById("product-sort");
const filterPills = document.querySelectorAll(".pill");
const categoryJumpCards = document.querySelectorAll("[data-filter-jump]");

const bagCountEl = document.getElementById("bag-count");
const bagBackdrop = document.getElementById("bag-backdrop");
const bagItemsEl = document.getElementById("bag-items");
const bagTotalEl = document.getElementById("bag-total");
const bagWhatsappBtn = document.getElementById("bag-whatsapp-btn");
const openBagBtn = document.getElementById("open-bag-btn");
const closeBagBtn = document.getElementById("close-bag-btn");
const clearBagBtn = document.getElementById("clear-bag-btn");

const modalBackdrop = document.getElementById("product-modal-backdrop");
const modalContent = document.getElementById("modal-content");
const closeModalBtn = document.getElementById("close-modal-btn");

const mobileMenuBtn = document.getElementById("mobile-menu-btn");
const mobileNav = document.getElementById("mobile-nav");
const toastEl = document.getElementById("toast");

const serviceForm = document.getElementById("service-form");
const saveTicketBtn = document.getElementById("save-ticket-btn");
const formFeedback = document.getElementById("form-feedback");

let toastTimer = null;

function formatINR(amount) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

function buildWhatsAppUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function showToast(message) {
  toastEl.textContent = message;
  toastEl.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.hidden = true;
  }, 2600);
}

function saveBag() {
  localStorage.setItem("nesan_sports_bag", JSON.stringify(state.bag));
}

function getFilteredProducts() {
  const query = state.search.trim().toLowerCase();

  let list = PRODUCTS.filter((item) => {
    const matchesCategory = state.category === "All" || item.category === state.category;
    const matchesSearch =
      !query ||
      item.name.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query) ||
      item.spec.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });

  if (state.sort === "price-asc") {
    list = [...list].sort((a, b) => a.price - b.price);
  } else if (state.sort === "price-desc") {
    list = [...list].sort((a, b) => b.price - a.price);
  } else if (state.sort === "name-asc") {
    list = [...list].sort((a, b) => a.name.localeCompare(b.name));
  }

  return list;
}

function renderProducts() {
  const list = getFilteredProducts();
  const isFiltered = state.category !== "All" || state.search.trim() !== "";

  resetFiltersBtn.hidden = !isFiltered;
  resultsCount.textContent = `Showing ${list.length} of ${PRODUCTS.length} products${
    state.category !== "All" ? ` in ${state.category}` : ""
  }`;

  if (list.length === 0) {
    productGrid.innerHTML = "";
    emptyState.hidden = false;
    return;
  }

  emptyState.hidden = true;
  productGrid.innerHTML = list
    .map((product) => {
      const waInquiry = buildWhatsAppUrl(
        `Hello Nesan Sports Gallery, I'm interested in: ${product.name} (${formatINR(product.price)}). Is it available?`
      );
      const stockClass = product.stock === "Low Stock" ? "stock-pill low" : "stock-pill";

      return `
        <article class="product-card tilt-surface" data-id="${product.id}">
          <div class="product-thumb" data-quick-view="${product.id}">
            <img src="${product.image}" alt="${product.name}" loading="lazy" />
            <span class="product-badge">${product.badge}</span>
            <span class="${stockClass}">${product.stock}</span>
          </div>
          <div class="product-body">
            <span class="product-cat">${product.category}</span>
            <h3 class="product-title" data-quick-view="${product.id}">${product.name}</h3>
            <p class="product-spec">${product.spec}</p>
            <div class="product-price-row">
              <span class="product-price">${formatINR(product.price)}</span>
              <span class="product-mrp">${formatINR(product.mrp)}</span>
            </div>
            <div class="product-actions">
              <button class="btn-card-add" type="button" data-add-bag="${product.id}">
                + Order List
              </button>
              <a class="btn-card-wa" href="${waInquiry}" target="_blank" rel="noopener noreferrer" title="Inquire on WhatsApp">
                WhatsApp
              </a>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  init3DTilt(productGrid.querySelectorAll(".tilt-surface"));
}

function addToBag(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const existing = state.bag.find((entry) => entry.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    state.bag.push({ id: productId, qty: 1 });
  }

  saveBag();
  renderBag();
  showToast(`Added "${product.name}" to your Order List`);
}

function updateBagQty(productId, delta) {
  const item = state.bag.find((entry) => entry.id === productId);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    state.bag = state.bag.filter((entry) => entry.id !== productId);
  }

  saveBag();
  renderBag();
}

function removeFromBag(productId) {
  state.bag = state.bag.filter((entry) => entry.id !== productId);
  saveBag();
  renderBag();
}

function renderBag() {
  const totalCount = state.bag.reduce((sum, entry) => sum + entry.qty, 0);
  bagCountEl.textContent = String(totalCount);

  if (state.bag.length === 0) {
    bagItemsEl.innerHTML = `
      <div class="bag-empty">
        <p><strong>Your Order List is empty.</strong></p>
        <p>Add sports gear from our product list to send a quick WhatsApp order or price check.</p>
      </div>
    `;
    bagTotalEl.textContent = "₹0";
    bagWhatsappBtn.href = buildWhatsAppUrl("Hello Nesan Sports Gallery, I would like help choosing sports equipment.");
    return;
  }

  let totalAmount = 0;
  const lines = ["Hello Nesan Sports Gallery, I would like to order / inquire about these items:"];

  bagItemsEl.innerHTML = state.bag
    .map((entry) => {
      const product = PRODUCTS.find((p) => p.id === entry.id);
      if (!product) return "";
      const lineTotal = product.price * entry.qty;
      totalAmount += lineTotal;
      lines.push(`- ${product.name} x${entry.qty} (${formatINR(lineTotal)})`);

      return `
        <div class="bag-item">
          <img src="${product.image}" alt="${product.name}" />
          <div>
            <div class="bag-item-top">
              <h4 class="bag-item-title">${product.name}</h4>
              <button class="bag-remove" type="button" data-remove-bag="${product.id}">Remove</button>
            </div>
            <div class="bag-item-bottom">
              <div class="qty-control">
                <button type="button" data-qty-minus="${product.id}" aria-label="Decrease quantity">-</button>
                <span>${entry.qty}</span>
                <button type="button" data-qty-plus="${product.id}" aria-label="Increase quantity">+</button>
              </div>
              <strong>${formatINR(lineTotal)}</strong>
            </div>
          </div>
        </div>
      `;
    })
    .join("");

  lines.push(`Estimated Total: ${formatINR(totalAmount)}`);
  lines.push("Please confirm availability and delivery details.");

  bagTotalEl.textContent = formatINR(totalAmount);
  bagWhatsappBtn.href = buildWhatsAppUrl(lines.join("\n"));
}

function openBag() {
  bagBackdrop.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeBag() {
  bagBackdrop.hidden = true;
  document.body.style.overflow = "";
}

function openProductModal(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const waInquiry = buildWhatsAppUrl(
    `Hello Nesan Sports Gallery, please share availability & sizing details for ${product.name} (${formatINR(product.price)}).`
  );

  modalContent.innerHTML = `
    <div class="modal-img">
      <img src="${product.image}" alt="${product.name}" />
    </div>
    <div class="modal-info">
      <span class="product-cat">${product.category} &bull; ${product.stock}</span>
      <h2 id="modal-product-title">${product.name}</h2>
      <div class="product-price-row">
        <span class="product-price">${formatINR(product.price)}</span>
        <span class="product-mrp">${formatINR(product.mrp)}</span>
      </div>
      <p class="product-spec">${product.spec}</p>
      <ul class="modal-highlights">
        ${product.highlights.map((h) => `<li>${h}</li>`).join("")}
      </ul>
      <div class="form-actions">
        <button class="btn btn-lime" type="button" id="modal-add-btn">Add to Order List</button>
        <a class="btn btn-outline-lime" href="${waInquiry}" target="_blank" rel="noopener noreferrer">
          Ask on WhatsApp
        </a>
      </div>
    </div>
  `;

  modalBackdrop.hidden = false;
  document.body.style.overflow = "hidden";

  document.getElementById("modal-add-btn").addEventListener("click", () => {
    addToBag(product.id);
    closeModal();
  });
}

function closeModal() {
  modalBackdrop.hidden = true;
  if (bagBackdrop.hidden) {
    document.body.style.overflow = "";
  }
}

function setCategory(category) {
  state.category = category;
  filterPills.forEach((pill) => {
    pill.classList.toggle("active", pill.dataset.category === category);
  });
  renderProducts();
}

function resetFilters() {
  state.category = "All";
  state.search = "";
  state.sort = "featured";
  searchInput.value = "";
  sortSelect.value = "featured";
  setCategory("All");
}

function validateServiceForm() {
  const name = document.getElementById("cs-name").value.trim();
  const phone = document.getElementById("cs-phone").value.trim();
  const topic = document.getElementById("cs-topic").value.trim();
  const orderRef = document.getElementById("cs-order").value.trim();
  const message = document.getElementById("cs-message").value.trim();

  if (!name || !phone || !topic || !message) {
    formFeedback.className = "form-feedback error";
    formFeedback.textContent = "Please fill in your name, phone number, service topic, and message.";
    formFeedback.hidden = false;
    return null;
  }

  return { name, phone, topic, orderRef, message };
}

// Event Listeners
filterPills.forEach((pill) => {
  pill.addEventListener("click", () => setCategory(pill.dataset.category));
});

categoryJumpCards.forEach((card) => {
  card.addEventListener("click", () => {
    setCategory(card.dataset.filterJump);
    document.getElementById("products").scrollIntoView({ behavior: "smooth" });
  });
});

searchInput.addEventListener("input", (event) => {
  state.search = event.target.value;
  renderProducts();
});

sortSelect.addEventListener("change", (event) => {
  state.sort = event.target.value;
  renderProducts();
});

resetFiltersBtn.addEventListener("click", resetFilters);
emptyResetBtn.addEventListener("click", resetFilters);

productGrid.addEventListener("click", (event) => {
  const addBtn = event.target.closest("[data-add-bag]");
  if (addBtn) {
    addToBag(addBtn.dataset.addBag);
    return;
  }

  const quickViewEl = event.target.closest("[data-quick-view]");
  if (quickViewEl) {
    openProductModal(quickViewEl.dataset.quickView);
  }
});

openBagBtn.addEventListener("click", openBag);
closeBagBtn.addEventListener("click", closeBag);

bagBackdrop.addEventListener("click", (event) => {
  if (event.target === bagBackdrop) closeBag();
});

bagItemsEl.addEventListener("click", (event) => {
  const minus = event.target.closest("[data-qty-minus]");
  if (minus) return updateBagQty(minus.dataset.qtyMinus, -1);

  const plus = event.target.closest("[data-qty-plus]");
  if (plus) return updateBagQty(plus.dataset.qtyPlus, 1);

  const remove = event.target.closest("[data-remove-bag]");
  if (remove) return removeFromBag(remove.dataset.removeBag);
});

clearBagBtn.addEventListener("click", () => {
  state.bag = [];
  saveBag();
  renderBag();
  showToast("Order List cleared");
});

closeModalBtn.addEventListener("click", closeModal);
modalBackdrop.addEventListener("click", (event) => {
  if (event.target === modalBackdrop) closeModal();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeBag();
    closeModal();
  }
});

mobileMenuBtn.addEventListener("click", () => {
  const isOpen = !mobileNav.hidden;
  mobileNav.hidden = isOpen;
  mobileMenuBtn.setAttribute("aria-expanded", String(!isOpen));
});

mobileNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileNav.hidden = true;
    mobileMenuBtn.setAttribute("aria-expanded", "false");
  });
});

// FAQ Accordion
document.getElementById("faq-list").addEventListener("click", (event) => {
  const btn = event.target.closest(".faq-q");
  if (!btn) return;
  const answer = btn.nextElementSibling;
  const expanded = btn.getAttribute("aria-expanded") === "true";

  btn.setAttribute("aria-expanded", String(!expanded));
  btn.querySelector(".faq-icon").textContent = expanded ? "+" : "−";
  answer.hidden = expanded;
});

// Customer Service Form
serviceForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = validateServiceForm();
  if (!data) return;

  const waText = [
    "Hello Nesan Sports Gallery Customer Service,",
    `Name: ${data.name}`,
    `Phone: ${data.phone}`,
    `Topic: ${data.topic}`,
    data.orderRef ? `Order/Product: ${data.orderRef}` : null,
    `Message: ${data.message}`
  ]
    .filter(Boolean)
    .join("\n");

  formFeedback.className = "form-feedback success";
  formFeedback.textContent = "Opening WhatsApp (+91 81898 46535) with your pre-filled support message...";
  formFeedback.hidden = false;

  window.open(buildWhatsAppUrl(waText), "_blank", "noopener,noreferrer");
});

saveTicketBtn.addEventListener("click", () => {
  const data = validateServiceForm();
  if (!data) return;

  const ticketId = `NSG-${Math.floor(100000 + Math.random() * 900000)}`;
  const tickets = JSON.parse(localStorage.getItem("nesan_support_tickets") || "[]");
  tickets.push({ ticketId, ...data, createdAt: new Date().toISOString() });
  localStorage.setItem("nesan_support_tickets", JSON.stringify(tickets));

  formFeedback.className = "form-feedback success";
  formFeedback.innerHTML = `Support ticket <strong>${ticketId}</strong> logged for ${data.name}. For faster resolution, message us on WhatsApp at <strong>+91 81898 46535</strong> with your ticket ID.`;
  formFeedback.hidden = false;
  serviceForm.reset();
});

function init3DTilt(elements) {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isTouch = window.matchMedia("(pointer: coarse)").matches;
  if (prefersReduced || isTouch) return;

  elements.forEach((el) => {
    if (el.dataset.tiltBound === "true") return;
    el.dataset.tiltBound = "true";

    let rafId = null;
    const maxTilt = el.classList.contains("hero-3d-card") ? 10 : 7;

    el.addEventListener("pointermove", (event) => {
      const rect = el.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;
      const rotateY = (x - 0.5) * maxTilt * 2;
      const rotateX = (0.5 - y) * maxTilt * 2;

      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        el.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
        el.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
        el.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`;
      });
    });

    el.addEventListener("pointerleave", () => {
      if (rafId) cancelAnimationFrame(rafId);
      el.style.transform = "";
    });
  });
}

// Initialize
document.getElementById("current-year").textContent = String(new Date().getFullYear());
init3DTilt(document.querySelectorAll(".tilt-surface"));
renderProducts();
renderBag();
