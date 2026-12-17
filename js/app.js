const OWNER_PASSWORD = "Raza@9950$";
const OWNER_SESSION_KEY = "raza_owner_unlocked_v1";
// ============ Default Data ============
const DEFAULT_PROFILE = {
  shopName: "Raza Emporium",
  tagline: "Curated Fashion & Ethnic Wear",
  ownerName: "Mohd. Raza",
  phone: "+91 98765 43210",
  whatsapp: "+91 98765 43210",
  email: "raza.emporium@example.com",
  address: "Main Market Road, Udaipur, Rajasthan",
  about: "Discover handcrafted ethnic wear, tailored menswear, elegant womenswear, and festive outfits at transparent prices."
};

const DEFAULT_PRODUCTS = [
  {
    id: "p1",
    name: "Royal Silk Kurta Pajama",
    category: "Men",
    price: 2499,
    stock: 15,
    sizes: ["S", "M", "L", "XL", "XXL"],
    desc: "Rich festive silk blend kurta with subtle collar embroidery and matching pajama.",
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "p2",
    name: "Embroidered Anarkali Suit",
    category: "Women",
    price: 3899,
    stock: 10,
    sizes: ["S", "M", "L", "XL"],
    desc: "Floor-length georgette Anarkali suit with delicate zari border and dupatta.",
    image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "p3",
    name: "Classic Linen Formal Shirt",
    category: "Men",
    price: 1299,
    stock: 25,
    sizes: ["M", "L", "XL"],
    desc: "Breathable pure linen button-down shirt crafted for all-day comfort.",
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "p4",
    name: "Festive Kids Lehenga Choli",
    category: "Kids",
    price: 1799,
    stock: 12,
    sizes: ["2-4Y", "4-6Y", "6-8Y", "8-10Y"],
    desc: "Comfortable cotton-silk festive lehenga set with vibrant gota patti work.",
    image: "https://images.unsplash.com/photo-1596783074918-c84cb06531ca?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "p5",
    name: "Banarasi Silk Dupatta",
    category: "Ethnic",
    price: 999,
    stock: 30,
    sizes: ["Free Size"],
    desc: "Handwoven style Banarasi silk dupatta with gold zari motifs.",
    image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "p6",
    name: "Leather Dress Belt & Wallet Set",
    category: "Accessories",
    price: 899,
    stock: 18,
    sizes: ["Free Size"],
    desc: "Classic dark brown genuine leather gift set for everyday and formal wear.",
    image: "https://images.unsplash.com/photo-1624222247344-550fb60583dc?auto=format&fit=crop&w=600&q=80"
  }
];

const PLACEHOLDER_IMG =
  "data:image/svg+xml;charset=UTF-8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300">
      <rect width="400" height="300" fill="#f1ede6"/>
      <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#7c2d12" font-family="sans-serif" font-size="20">Raza Emporium</text>
    </svg>`
  );

// ============ Storage Helpers ============
const STORAGE_KEYS = {
  profile: "raza_profile_v1",
  products: "raza_products_v1",
  orders: "raza_orders_v1",
  cart: "raza_cart_v1"
};

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJSON(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

// ============ App State ============
let profile = loadJSON(STORAGE_KEYS.profile, DEFAULT_PROFILE);
let products = loadJSON(STORAGE_KEYS.products, DEFAULT_PRODUCTS);
let orders = loadJSON(STORAGE_KEYS.orders, []);
let cart = loadJSON(STORAGE_KEYS.cart, []);
let selectedCategory = "All";
let searchQuery = "";
let uploadedImageDataUrl = "";

// ============ Toast ============
let toastTimer;
function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.add("hidden"), 2600);
}

// ============ Profile Rendering ============
function renderProfile() {
  document.title = `${profile.shopName} | Fine Clothing & Boutique`;
  document.getElementById("headerShopName").textContent = profile.shopName;
  document.getElementById("headerTagline").textContent = profile.tagline;
  document.getElementById("heroShopName").textContent = profile.shopName;
  document.getElementById("heroAbout").textContent = profile.about;
  document.getElementById("heroPhone").textContent = profile.phone;
  document.getElementById("heroAddress").textContent = profile.address;
  document.getElementById("footerShopName").textContent = profile.shopName;
  document.getElementById("footerOwner").textContent = `Proprietor: ${profile.ownerName}`;
  document.getElementById("footerPhone").textContent = profile.phone;
  document.getElementById("footerEmail").textContent = profile.email;
  document.getElementById("footerAddress").textContent = profile.address;

  // Populate Owner Form
  document.getElementById("shopName").value = profile.shopName;
  document.getElementById("shopTagline").value = profile.tagline;
  document.getElementById("ownerName").value = profile.ownerName;
  document.getElementById("shopPhone").value = profile.phone;
  document.getElementById("shopWhatsapp").value = profile.whatsapp;
  document.getElementById("shopEmail").value = profile.email;
  document.getElementById("shopAddress").value = profile.address;
  document.getElementById("shopAbout").value = profile.about;
}

// ============ Products Rendering (User Console) ============
function renderProducts() {
  const grid = document.getElementById("productGrid");
  const emptyMsg = document.getElementById("emptyProductsMsg");
  const q = searchQuery.trim().toLowerCase();

  const filtered = products.filter((p) => {
    const matchCat = selectedCategory === "All" || p.category === selectedCategory;
    const matchText =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      (p.desc || "").toLowerCase().includes(q);
    return matchCat && matchText;
  });

  if (filtered.length === 0) {
    grid.innerHTML = "";
    emptyMsg.classList.remove("hidden");
    return;
  }

  emptyMsg.classList.add("hidden");
  grid.innerHTML = filtered
    .map((p) => {
      const sizes = p.sizes && p.sizes.length ? p.sizes : ["Free Size"];
      const sizeOptions = sizes.map((s) => `<option value="${escapeHtml(s)}">${escapeHtml(s)}</option>`).join("");
      const outOfStock = Number(p.stock) <= 0;
      return `
        <article class="product-card">
          <div class="product-img-wrap">
            <img src="${p.image || PLACEHOLDER_IMG}" alt="${escapeHtml(p.name)}" onerror="this.src='${PLACEHOLDER_IMG}'" />
            <span class="cat-pill">${escapeHtml(p.category)}</span>
          </div>
          <div class="product-body">
            <h3 class="product-title">${escapeHtml(p.name)}</h3>
            <p class="product-desc">${escapeHtml(p.desc || "")}</p>
            <div class="product-meta">
              <span class="product-price">₹${Number(p.price).toLocaleString("en-IN")}</span>
              <span class="product-stock">${outOfStock ? "Out of stock" : `In stock: ${p.stock}`}</span>
            </div>
            <div class="size-row">
              <select id="size-${p.id}" aria-label="Select size">${sizeOptions}</select>
              <button class="btn btn-primary full-btn" ${outOfStock ? "disabled" : ""} onclick="addToCart('${p.id}')">
                ${outOfStock ? "Sold Out" : "Add to Bag"}
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

// ============ Inventory Rendering (Owner Console) ============
function renderInventory() {
  const tbody = document.getElementById("inventoryTableBody");
  tbody.innerHTML = products
    .map(
      (p) => `
      <tr>
        <td><img class="thumb" src="${p.image || PLACEHOLDER_IMG}" alt="${escapeHtml(p.name)}" onerror="this.src='${PLACEHOLDER_IMG}'" /></td>
        <td><strong>${escapeHtml(p.name)}</strong></td>
        <td>${escapeHtml(p.category)}</td>
        <td>₹${Number(p.price).toLocaleString("en-IN")}</td>
        <td>${p.stock}</td>
        <td>
          <button class="btn btn-outline btn-sm" onclick="startEditItem('${p.id}')">Edit</button>
          <button class="btn btn-danger btn-sm" onclick="deleteItem('${p.id}')">Delete</button>
        </td>
      </tr>
    `
    )
    .join("");

  document.getElementById("statTotalItems").textContent = products.length;
}

// ============ Bookings Rendering (Owner Console) ============
function renderBookings() {
  const tbody = document.getElementById("bookingsTableBody");
  const emptyMsg = document.getElementById("emptyBookingsMsg");

  document.getElementById("statTotalOrders").textContent = orders.length;
  const revenue = orders.reduce((sum, o) => sum + Number(o.total || 0), 0);
  document.getElementById("statTotalRevenue").textContent = `₹${revenue.toLocaleString("en-IN")}`;

  if (orders.length === 0) {
    tbody.innerHTML = "";
    emptyMsg.classList.remove("hidden");
    return;
  }

  emptyMsg.classList.add("hidden");
  tbody.innerHTML = orders
    .map((o) => {
      const itemsText = o.items
        .map((i) => `${escapeHtml(i.name)} (${escapeHtml(i.size)}) × ${i.qty}`)
        .join("<br>");
      return `
        <tr>
          <td><strong>${escapeHtml(o.id)}</strong></td>
          <td>${escapeHtml(o.date)}</td>
          <td>${escapeHtml(o.customerName)}<br><small>${escapeHtml(o.address)}</small></td>
          <td>${escapeHtml(o.phone)}</td>
          <td>${itemsText}</td>
          <td><strong>₹${Number(o.total).toLocaleString("en-IN")}</strong></td>
          <td>
            <select class="status-select" onchange="updateOrderStatus('${o.id}', this.value)">
              <option value="Pending" ${o.status === "Pending" ? "selected" : ""}>Pending</option>
              <option value="Confirmed" ${o.status === "Confirmed" ? "selected" : ""}>Confirmed</option>
              <option value="Delivered" ${o.status === "Delivered" ? "selected" : ""}>Delivered</option>
              <option value="Cancelled" ${o.status === "Cancelled" ? "selected" : ""}>Cancelled</option>
            </select>
          </td>
          <td>
            <button class="btn btn-danger btn-sm" onclick="deleteOrder('${o.id}')">Remove</button>
          </td>
        </tr>
      `;
    })
    .join("");
}

// ============ Cart Functions ============
function addToCart(productId) {
  const prod = products.find((p) => p.id === productId);
  if (!prod) return;
  const sizeSelect = document.getElementById(`size-${productId}`);
  const size = sizeSelect ? sizeSelect.value : "Free Size";

  const existing = cart.find((c) => c.productId === productId && c.size === size);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      productId: prod.id,
      name: prod.name,
      price: Number(prod.price),
      image: prod.image || PLACEHOLDER_IMG,
      size,
      qty: 1
    });
  }

  saveJSON(STORAGE_KEYS.cart, cart);
  renderCart();
  showToast(`Added ${prod.name} (${size}) to bag`);
}

function changeCartQty(index, delta) {
  if (!cart[index]) return;
  cart[index].qty += delta;
  if (cart[index].qty <= 0) {
    cart.splice(index, 1);
  }
  saveJSON(STORAGE_KEYS.cart, cart);
  renderCart();
}

function renderCart() {
  const container = document.getElementById("cartItemsContainer");
  const totalEl = document.getElementById("cartTotal");
  const countEl = document.getElementById("cartCount");

  const totalQty = cart.reduce((sum, i) => sum + i.qty, 0);
  const totalPrice = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  countEl.textContent = totalQty;
  totalEl.textContent = `₹${totalPrice.toLocaleString("en-IN")}`;

  if (cart.length === 0) {
    container.innerHTML = `<div class="empty-state">Your bag is empty.</div>`;
    return;
  }

  container.innerHTML = cart
    .map(
      (item, idx) => `
      <div class="cart-item">
        <img src="${item.image || PLACEHOLDER_IMG}" alt="${escapeHtml(item.name)}" onerror="this.src='${PLACEHOLDER_IMG}'" />
        <div class="cart-item-info">
          <div class="cart-item-title">${escapeHtml(item.name)}</div>
          <div class="cart-item-meta">Size: ${escapeHtml(item.size)} · ₹${item.price.toLocaleString("en-IN")}</div>
          <div class="qty-controls">
            <button class="qty-btn" onclick="changeCartQty(${idx}, -1)">-</button>
            <span>${item.qty}</span>
            <button class="qty-btn" onclick="changeCartQty(${idx}, 1)">+</button>
          </div>
        </div>
      </div>
    `
    )
    .join("");
}

// ============ Owner Item CRUD ============
function startEditItem(id) {
  const prod = products.find((p) => p.id === id);
  if (!prod) return;
  document.getElementById("editItemId").value = prod.id;
  document.getElementById("itemName").value = prod.name;
  document.getElementById("itemCategory").value = prod.category;
  document.getElementById("itemPrice").value = prod.price;
  document.getElementById("itemStock").value = prod.stock;
  document.getElementById("itemSizes").value = (prod.sizes || []).join(", ");
  document.getElementById("itemDesc").value = prod.desc || "";
  document.getElementById("itemImageUrl").value = prod.image && prod.image.startsWith("http") ? prod.image : "";
  uploadedImageDataUrl = "";
  document.getElementById("itemFormTitle").textContent = "Edit Cloth Article";
  document.getElementById("saveItemBtn").textContent = "Update Article";
  document.getElementById("cancelEditBtn").classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function resetItemForm() {
  document.getElementById("itemForm").reset();
  document.getElementById("editItemId").value = "";
  uploadedImageDataUrl = "";
  document.getElementById("itemFormTitle").textContent = "Add New Cloth Article";
  document.getElementById("saveItemBtn").textContent = "Add Article";
  document.getElementById("cancelEditBtn").classList.add("hidden");
}

function deleteItem(id) {
  if (!confirm("Delete this clothing article?")) return;
  products = products.filter((p) => p.id !== id);
  saveJSON(STORAGE_KEYS.products, products);
  renderProducts();
  renderInventory();
  showToast("Article deleted");
}

function updateOrderStatus(orderId, status) {
  const order = orders.find((o) => o.id === orderId);
  if (order) {
    order.status = status;
    saveJSON(STORAGE_KEYS.orders, orders);
    showToast(`Order ${orderId} marked as ${status}`);
  }
}

function deleteOrder(orderId) {
  if (!confirm("Remove this booking record?")) return;
  orders = orders.filter((o) => o.id !== orderId);
  saveJSON(STORAGE_KEYS.orders, orders);
  renderBookings();
  showToast("Booking removed");
}

// ============ Utility ============
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// ============ Event Wiring ============
document.addEventListener("DOMContentLoaded", () => {
  // Helper to switch console views
  function activateView(view) {
    document.querySelectorAll(".tab-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.view === view);
    });
    document.getElementById("userConsole").classList.toggle("active", view === "user");
    document.getElementById("ownerConsole").classList.toggle("active", view === "owner");
  }

  const authModal = document.getElementById("ownerAuthModal");
  const authInput = document.getElementById("ownerPasswordInput");
  const authError = document.getElementById("authErrorMsg");

  function openAuthModal() {
    authError.classList.add("hidden");
    authInput.value = "";
    authModal.classList.remove("hidden");
    setTimeout(() => authInput.focus(), 50);
  }

  function closeAuthModal() {
    authModal.classList.add("hidden");
    authError.classList.add("hidden");
    authInput.value = "";
  }

  // Console switcher (Owner Console protected by password)
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const view = btn.dataset.view;
      if (view === "owner") {
        if (sessionStorage.getItem(OWNER_SESSION_KEY) === "true") {
          activateView("owner");
        } else {
          openAuthModal();
        }
      } else {
        activateView("user");
      }
    });
  });

  // Owner password modal events
  document.getElementById("closeAuthBtn").addEventListener("click", closeAuthModal);
  document.getElementById("closeAuthBackdrop").addEventListener("click", closeAuthModal);

  document.getElementById("ownerAuthForm").addEventListener("submit", (e) => {
    e.preventDefault();
    if (authInput.value === OWNER_PASSWORD) {
      sessionStorage.setItem(OWNER_SESSION_KEY, "true");
      closeAuthModal();
      activateView("owner");
      showToast("Owner Console unlocked");
    } else {
      authError.classList.remove("hidden");
      authInput.select();
    }
  });

  // Lock Owner Console button
  const lockBtn = document.getElementById("lockOwnerBtn");
  if (lockBtn) {
    lockBtn.addEventListener("click", () => {
      sessionStorage.removeItem(OWNER_SESSION_KEY);
      activateView("user");
      showToast("Owner Console locked");
    });
  }

  // Owner sub-tabs
  document.querySelectorAll(".owner-tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".owner-tab-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const tab = btn.dataset.otab;
      document.querySelectorAll(".owner-panel").forEach((p) => p.classList.remove("active"));
      document.getElementById(`otab-${tab}`).classList.add("active");
    });
  });

  // Category chips
  document.querySelectorAll(".filter-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      document.querySelectorAll(".filter-chip").forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      selectedCategory = chip.dataset.category;
      renderProducts();
    });
  });

  // Search input
  document.getElementById("searchInput").addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderProducts();
  });

  // Cart Drawer toggle
  const cartDrawer = document.getElementById("cartDrawer");
  document.getElementById("openCartBtn").addEventListener("click", () => cartDrawer.classList.remove("hidden"));
  document.getElementById("closeCartBtn").addEventListener("click", () => cartDrawer.classList.add("hidden"));
  document.getElementById("closeCartBackdrop").addEventListener("click", () => cartDrawer.classList.add("hidden"));

  // Image file upload -> base64
  document.getElementById("itemImageFile").addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      uploadedImageDataUrl = ev.target.result;
      showToast("Image loaded! Save the article to apply.");
    };
    reader.readAsDataURL(file);
  });

  // Save/Edit Item form
  document.getElementById("itemForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const editId = document.getElementById("editItemId").value;
    const name = document.getElementById("itemName").value.trim();
    const category = document.getElementById("itemCategory").value;
    const price = Number(document.getElementById("itemPrice").value);
    const stock = Number(document.getElementById("itemStock").value);
    const sizes = document
      .getElementById("itemSizes")
      .value.split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    const desc = document.getElementById("itemDesc").value.trim();
    const urlInput = document.getElementById("itemImageUrl").value.trim();

    if (editId) {
      const idx = products.findIndex((p) => p.id === editId);
      if (idx !== -1) {
        const finalImg = uploadedImageDataUrl || urlInput || products[idx].image;
        products[idx] = { ...products[idx], name, category, price, stock, sizes, desc, image: finalImg };
        showToast("Article updated");
      }
    } else {
      const newItem = {
        id: "p" + Date.now(),
        name,
        category,
        price,
        stock,
        sizes: sizes.length ? sizes : ["Free Size"],
        desc,
        image: uploadedImageDataUrl || urlInput || PLACEHOLDER_IMG
      };
      products.unshift(newItem);
      showToast("New article added");
    }

    saveJSON(STORAGE_KEYS.products, products);
    resetItemForm();
    renderProducts();
    renderInventory();
  });

  document.getElementById("cancelEditBtn").addEventListener("click", resetItemForm);

  // Checkout form
  document.getElementById("checkoutForm").addEventListener("submit", (e) => {
    e.preventDefault();
    if (cart.length === 0) {
      showToast("Add items to your bag first");
      return;
    }
    const customerName = document.getElementById("custName").value.trim();
    const phone = document.getElementById("custPhone").value.trim();
    const address = document.getElementById("custAddress").value.trim();
    const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

    const order = {
      id: "ORD-" + Math.floor(1000 + Math.random() * 9000),
      date: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }),
      customerName,
      phone,
      address,
      items: [...cart],
      total,
      status: "Pending"
    };

    orders.unshift(order);
    saveJSON(STORAGE_KEYS.orders, orders);

    cart = [];
    saveJSON(STORAGE_KEYS.cart, cart);
    e.target.reset();
    cartDrawer.classList.add("hidden");

    renderCart();
    renderBookings();
    showToast(`Order ${order.id} booked successfully!`);
  });

  // Profile form
  document.getElementById("profileForm").addEventListener("submit", (e) => {
    e.preventDefault();
    profile = {
      shopName: document.getElementById("shopName").value.trim(),
      tagline: document.getElementById("shopTagline").value.trim(),
      ownerName: document.getElementById("ownerName").value.trim(),
      phone: document.getElementById("shopPhone").value.trim(),
      whatsapp: document.getElementById("shopWhatsapp").value.trim(),
      email: document.getElementById("shopEmail").value.trim(),
      address: document.getElementById("shopAddress").value.trim(),
      about: document.getElementById("shopAbout").value.trim()
    };
    saveJSON(STORAGE_KEYS.profile, profile);
    renderProfile();
    showToast("Shop contact & personal details updated");
  });

  // Reset Demo Data
  document.getElementById("resetDemoBtn").addEventListener("click", () => {
    if (!confirm("Reset all products, bookings, and shop details back to demo defaults?")) return;
    profile = { ...DEFAULT_PROFILE };
    products = [...DEFAULT_PRODUCTS];
    orders = [];
    cart = [];
    saveJSON(STORAGE_KEYS.profile, profile);
    saveJSON(STORAGE_KEYS.products, products);
    saveJSON(STORAGE_KEYS.orders, orders);
    saveJSON(STORAGE_KEYS.cart, cart);
    renderProfile();
    renderProducts();
    renderInventory();
    renderBookings();
    renderCart();
    showToast("Demo data restored");
  });

  // Initial render
  renderProfile();
  renderProducts();
  renderInventory();
  renderBookings();
  renderCart();
});
