// Simple client-side ecommerce store (no backend)
(function () {
  const PRODUCTS = window.PRODUCTS || [];
  const grid = document.getElementById("product-grid");
  const cartBtn = document.getElementById("cart-btn");
  const cartCountEl = document.getElementById("cart-count");
  const cartDrawer = document.getElementById("cart-drawer");
  const closeCart = document.getElementById("close-cart");
  const cartItemsEl = document.getElementById("cart-items");
  const cartTotalEl = document.getElementById("cart-total");
  const clearCartBtn = document.getElementById("clear-cart");
  const checkoutBtn = document.getElementById("checkout");
  const checkoutModal = document.getElementById("checkout-modal");
  const closeCheckout = document.getElementById("close-checkout");
  const checkoutForm = document.getElementById("checkout-form");
  const searchInput = document.getElementById("search");
  const categoriesEl = document.getElementById("categories");

  const STORAGE_KEY = "applite_cart_v1";

  // Cart state
  let cart = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");

  function saveCart() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    renderCart();
  }

  function formatPrice(n) {
    return "$" + n.toFixed(2);
  }

  function renderProducts(list) {
    grid.innerHTML = "";
    list.forEach((p) => {
      const el = document.createElement("div");
      el.className = "card";
      el.innerHTML = `
        <img src="${p.img}" alt="${p.name}">
        <h4>${p.name}</h4>
        <p>${p.desc}</p>
        <div class="price">${formatPrice(p.price)}</div>
        <div class="actions">
          <button class="btn" data-id="${p.id}" data-action="view">View</button>
          <button class="btn primary" data-id="${
            p.id
          }" data-action="add">Add to cart</button>
        </div>
      `;
      grid.appendChild(el);
    });
  }

  function renderCategories() {
    const cats = ["all", ...new Set(PRODUCTS.map((p) => p.category))];
    categoriesEl.innerHTML = "";
    cats.forEach((c) => {
      const li = document.createElement("li");
      li.textContent = c === "all" ? "All" : c;
      li.dataset.cat = c;
      if (c === "all") li.classList.add("active");
      categoriesEl.appendChild(li);
    });
  }

  function addToCart(id, qty = 1) {
    if (!cart[id]) cart[id] = 0;
    cart[id] += qty;
    saveCart();
  }

  function removeFromCart(id) {
    delete cart[id];
    saveCart();
  }

  function changeQty(id, qty) {
    if (qty <= 0) removeFromCart(id);
    else cart[id] = qty;
    saveCart();
  }

  function renderCart() {
    const ids = Object.keys(cart);
    cartItemsEl.innerHTML = "";
    if (ids.length === 0) {
      cartItemsEl.innerHTML = '<div class="muted">Cart is empty</div>';
      cartTotalEl.textContent = formatPrice(0);
      cartCountEl.textContent = "0";
      return;
    }
    let total = 0;
    let count = 0;
    ids.forEach((id) => {
      const prod = PRODUCTS.find((p) => p.id === id);
      if (!prod) return;
      const qty = cart[id] || 0;
      count += qty;
      const subtotal = prod.price * qty;
      total += subtotal;
      const item = document.createElement("div");
      item.className = "cart-item";
      item.innerHTML = `
        <img src="${prod.img}" alt="${prod.name}">
        <div style="flex:1">
          <div style="display:flex;justify-content:space-between"><strong>${
            prod.name
          }</strong><div>${formatPrice(subtotal)}</div></div>
          <div style="display:flex;gap:8px;align-items:center;margin-top:6px">
            <button class="btn" data-id="${id}" data-action="dec">-</button>
            <input type="number" min="0" value="${qty}" data-id="${id}" class="qty" style="width:64px;padding:6px;border-radius:6px;border:1px solid rgba(15,23,36,0.06)">
            <button class="btn" data-id="${id}" data-action="inc">+</button>
            <button class="btn ghost" data-id="${id}" data-action="remove">Remove</button>
          </div>
        </div>
      `;
      cartItemsEl.appendChild(item);
    });
    cartTotalEl.textContent = formatPrice(total);
    cartCountEl.textContent = String(count);
  }

  // Events
  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-action]");
    if (!a) return;
    const id = a.dataset.id;
    const action = a.dataset.action;
    if (action === "add") {
      addToCart(id, 1);
    }
    if (action === "view") {
      alert("Product: " + (PRODUCTS.find((p) => p.id === id) || {}).name);
    }
    if (action === "remove") {
      removeFromCart(id);
    }
    if (action === "inc") {
      addToCart(id, 1);
    }
    if (action === "dec") {
      changeQty(id, Math.max((cart[id] || 0) - 1, 0));
    }
  });

  cartItemsEl.addEventListener("input", (e) => {
    if (e.target.classList.contains("qty")) {
      const id = e.target.dataset.id;
      const v = parseInt(e.target.value || 0, 10);
      changeQty(id, isNaN(v) ? 0 : v);
    }
  });

  cartBtn.addEventListener("click", () => {
    cartDrawer.classList.remove("hidden");
    renderCart();
  });
  closeCart.addEventListener("click", () => cartDrawer.classList.add("hidden"));
  clearCartBtn.addEventListener("click", () => {
    cart = {};
    saveCart();
  });
  checkoutBtn.addEventListener("click", () => {
    checkoutModal.classList.remove("hidden");
  });
  closeCheckout.addEventListener("click", () =>
    checkoutModal.classList.add("hidden")
  );

  checkoutForm.addEventListener("submit", (ev) => {
    ev.preventDefault();
    const data = Object.fromEntries(new FormData(checkoutForm).entries());
    const order = {
      id: "ORD-" + Date.now(),
      date: new Date().toISOString(),
      customer: data,
      items: cart,
    };
    // store orders locally (simulated)
    const orders = JSON.parse(
      localStorage.getItem("applite_orders_v1") || "[]"
    );
    orders.push(order);
    localStorage.setItem("applite_orders_v1", JSON.stringify(orders));
    // clear cart
    cart = {};
    saveCart();
    checkoutModal.classList.add("hidden");
    cartDrawer.classList.add("hidden");
    alert("Order placed (simulated). Order ID: " + order.id);
  });

  // Search / categories
  searchInput.addEventListener("input", () => {
    applyFilters();
  });
  categoriesEl.addEventListener("click", (e) => {
    const li = e.target.closest("li");
    if (!li) return;
    categoriesEl
      .querySelectorAll("li")
      .forEach((x) => x.classList.remove("active"));
    li.classList.add("active");
    applyFilters();
  });

  function applyFilters() {
    const q = searchInput.value.trim().toLowerCase();
    const activeCat =
      (categoriesEl.querySelector("li.active") || {}).dataset.cat || "all";
    const list = PRODUCTS.filter((p) => {
      const matchQ =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.desc.toLowerCase().includes(q);
      const matchCat = activeCat === "all" || p.category === activeCat;
      return matchQ && matchCat;
    });
    renderProducts(list);
  }

  // Init
  renderCategories();
  applyFilters();
  renderCart();

  // Expose debug
  window._applite = { PRODUCTS, getCart: () => cart };
})();
// Smartwatch demo script
(() => {
  const timeEl = document.getElementById("time");
  const dateEl = document.getElementById("date");
  const bpmEl = document.getElementById("bpm");
  const heartWidget = document.getElementById("heart-widget");
  const heartIcon = heartWidget.querySelector(".heart");
  const stepsEl = document.getElementById("steps");
  const battEl = document.getElementById("batt-val");
  const batteryTop = document.getElementById("battery");
  const weatherEl = document.getElementById("weather");
  const measureBtn = document.getElementById("measure");
  const themeBtn = document.getElementById("toggle-theme");

  let simulatedBpm = 72;
  let steps = 1240;
  let battery = 100;
  let light = false;

  function fmt(n) {
    return n.toString().padStart(2, "0");
  }

  function updateTime() {
    const d = new Date();
    timeEl.textContent = `${fmt(d.getHours())}:${fmt(d.getMinutes())}`;
    const day = d.toLocaleDateString(undefined, {
      weekday: "short",
      month: "short",
      day: "numeric",
    });
    dateEl.textContent = day;
  }

  function simulateHeart() {
    // small smooth variation using sin + noise
    const t = Date.now() / 1000;
    const base = 66 + 6 * Math.sin(t / 6) + 3 * Math.sin(t / 2.2);
    simulatedBpm = Math.round(base + (Math.random() * 6 - 3));
    bpmEl.textContent = simulatedBpm + " bpm";
    // toggle pulse class intensity based on bpm
    if (simulatedBpm > 95) {
      heartIcon.classList.add("pulse");
      heartIcon.style.color = "#ff6b6b";
    } else if (simulatedBpm > 80) {
      heartIcon.classList.add("pulse");
      heartIcon.style.color = "#ff9b71";
    } else {
      heartIcon.classList.add("pulse");
      heartIcon.style.color = "#ffd1e1";
    }
  }

  function simulateSteps() {
    // steps slowly increase
    steps += Math.floor(Math.random() * 6);
    stepsEl.textContent = steps.toLocaleString();
  }

  function simulateBattery() {
    // battery slowly drains and occasionally charges
    battery = Math.max(6, battery - Math.random() * 0.4);
    battEl.textContent = Math.round(battery) + "%";
    batteryTop.textContent = Math.round(battery) + "%";
  }

  function simulateWeather() {
    // placeholder: small random variation
    const temp = 18 + Math.round(6 * Math.sin(Date.now() / 60000));
    weatherEl.textContent = temp + "°C";
  }

  function measureBurst() {
    // simulate a measurement burst when user hits measure
    measureBtn.disabled = true;
    measureBtn.textContent = "Measuring…";
    let count = 0;
    const interval = setInterval(() => {
      simulatedBpm =
        70 +
        Math.round(12 * Math.abs(Math.sin(Date.now() / 500 + Math.random())));
      bpmEl.textContent = simulatedBpm + " bpm";
      count++;
      if (count > 8) {
        clearInterval(interval);
        measureBtn.disabled = false;
        measureBtn.textContent = "Measure";
      }
    }, 450);
  }

  measureBtn.addEventListener("click", measureBurst);

  themeBtn.addEventListener("click", () => {
    light = !light;
    if (light) {
      document.documentElement.classList.add("light");
    } else document.documentElement.classList.remove("light");
  });

  // initial run
  updateTime();
  simulateHeart();
  simulateSteps();
  simulateBattery();
  simulateWeather();

  // intervals
  setInterval(updateTime, 1000); // time every second (coarse)
  setInterval(simulateHeart, 1200); // heart update
  setInterval(simulateSteps, 4000);
  setInterval(simulateBattery, 15000);
  setInterval(simulateWeather, 30000);

  // small initialization pulse effect loop (re-add class to retrigger)
  setInterval(() => {
    heartIcon.classList.remove("pulse");
    // re-add after tiny delay so animation restarts
    setTimeout(() => heartIcon.classList.add("pulse"), 80);
  }, 1200);

  // allow clicking the heart widget to simulate a quick read
  heartWidget.addEventListener("click", () => {
    measureBurst();
  });

  // Expose a small api for debugging if someone opens console
  window._watch = {
    getBpm: () => simulatedBpm,
    getSteps: () => steps,
    getBattery: () => Math.round(battery),
  };
})();
