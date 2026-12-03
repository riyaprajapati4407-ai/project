/**
 * Roséa Beauty — Shared Cart, Auth Header, Drawer, Checkout & Cart Page Logic (INR ₹)
 */

(function () {
  const CART_KEY = "rosea_cart_v1";
  const USERS_KEY = "rosea_users_v1";
  const SESSION_KEY = "rosea_current_user_v1";
  const PROMO_KEY = "rosea_promo_v1";
  const ORDERS_KEY = "rosea_orders_v1";
  const MESSAGES_KEY = "rosea_messages_v1";
  const FREE_SHIPPING_THRESHOLD = 999;
  const STANDARD_SHIPPING = 79;

  function routePath(p) {
    return typeof window.roseaPath === "function" ? window.roseaPath(p) : p;
  }

  function formatINR(amount) {
    return "₹" + Math.round(Number(amount) || 0).toLocaleString("en-IN");
  }

  function ensureDemoUser() {
    let users = [];
    try {
      users = JSON.parse(localStorage.getItem(USERS_KEY)) || [];
    } catch {
      users = [];
    }
    if (!users.some((u) => u.email.toLowerCase() === "aria@roseabeauty.com")) {
      users.push({
        name: "Aria Vance",
        email: "aria@roseabeauty.com",
        password: "RoseGold123",
        interest: "Skincare & Makeup"
      });
      localStorage.setItem(USERS_KEY, JSON.stringify(users));
    }
  }

  function getCart() {
    try {
      return JSON.parse(localStorage.getItem(CART_KEY)) || [];
    } catch {
      return [];
    }
  }

  function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    renderCartState();
  }

  function getPromoCode() {
    return localStorage.getItem(PROMO_KEY) || "";
  }

  function setPromoCode(code) {
    if (code) {
      localStorage.setItem(PROMO_KEY, code);
    } else {
      localStorage.removeItem(PROMO_KEY);
    }
    renderCartState();
  }

  function getCurrentUser() {
    try {
      return JSON.parse(localStorage.getItem(SESSION_KEY));
    } catch {
      return null;
    }
  }

  function setCurrentUser(user) {
    if (user) {
      localStorage.setItem(SESSION_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(SESSION_KEY);
    }
    renderAuthNav();
  }

  function showToast(message) {
    let container = document.getElementById("toastContainer");
    if (!container) {
      container = document.createElement("div");
      container.id = "toastContainer";
      container.className = "toast-container";
      document.body.appendChild(container);
    }
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.innerHTML = `<span style="color:#E6C1B8;">✦</span><span>${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(8px)";
      toast.style.transition = "all 0.25s ease";
      setTimeout(() => toast.remove(), 260);
    }, 2800);
  }

  function findProduct(productId) {
    const list =
      typeof window.getCatalogProducts === "function"
        ? window.getCatalogProducts()
        : window.ROSEA_PRODUCTS || [];
    return list.find((p) => p.id === Number(productId));
  }

  function addToCart(productId, qty = 1, openDrawerAfter = false) {
    const product = findProduct(productId);
    if (!product) return;
    const cart = getCart();
    const existing = cart.find((item) => item.id === product.id);
    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({ id: product.id, qty });
    }
    saveCart(cart);
    showToast(`Added <strong>${product.name}</strong> to your bag`);
    if (openDrawerAfter) {
      openCartDrawer();
    }
  }

  function updateQuantity(productId, delta) {
    const cart = getCart();
    const idx = cart.findIndex((item) => item.id === Number(productId));
    if (idx === -1) return;
    cart[idx].qty += delta;
    if (cart[idx].qty <= 0) {
      cart.splice(idx, 1);
    }
    saveCart(cart);
  }

  function removeFromCart(productId) {
    const cart = getCart().filter((item) => item.id !== Number(productId));
    saveCart(cart);
  }

  function clearCart() {
    saveCart([]);
    setPromoCode("");
  }

  function calculateTotals(cart) {
    let subtotal = 0;
    let totalItems = 0;
    const detailed = [];

    cart.forEach((entry) => {
      const product = findProduct(entry.id);
      if (!product) return;
      const lineTotal = product.price * entry.qty;
      subtotal += lineTotal;
      totalItems += entry.qty;
      detailed.push({ product, qty: entry.qty, lineTotal });
    });

    const promo = getPromoCode().toUpperCase();
    const discount = promo === "ROSEGOLD10" ? Math.round(subtotal * 0.1) : 0;
    const discountedSubtotal = Math.max(0, subtotal - discount);
    const shipping = subtotal === 0 || discountedSubtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING;
    const total = discountedSubtotal + shipping;

    return { detailed, totalItems, subtotal, discount, shipping, total, promo };
  }

  function openCartDrawer() {
    const drawer = document.getElementById("cartDrawer");
    const backdrop = document.getElementById("drawerBackdrop");
    if (drawer && backdrop) {
      drawer.classList.add("open");
      backdrop.classList.add("open");
      document.body.style.overflow = "hidden";
    }
  }

  function closeCartDrawer() {
    const drawer = document.getElementById("cartDrawer");
    const backdrop = document.getElementById("drawerBackdrop");
    if (drawer && backdrop) {
      drawer.classList.remove("open");
      backdrop.classList.remove("open");
      document.body.style.overflow = "";
    }
  }

  function saveOrderRecord(orderRecord) {
    let orders = [];
    try {
      orders = JSON.parse(localStorage.getItem(ORDERS_KEY)) || [];
    } catch {
      orders = [];
    }
    orders.unshift(orderRecord);
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  }

  function downloadReceiptFile(orderRecord) {
    const lines = [
      "==========================================",
      "           ROSEA BEAUTY BOUTIQUE          ",
      "             OFFICIAL RECEIPT             ",
      "==========================================",
      `Order ID   : #${orderRecord.orderId}`,
      `Date       : ${orderRecord.date}`,
      `Customer   : ${orderRecord.customer}`,
      `Status     : ${orderRecord.status}`,
      "------------------------------------------",
      ...orderRecord.items.map(
        (it) => `${it.qty}x ${it.name} (${it.brand}) - ${formatINR(it.lineTotal)}`
      ),
      "------------------------------------------",
      `Subtotal   : ${formatINR(orderRecord.subtotal)}`,
      `Discount   : -${formatINR(orderRecord.discount)}`,
      `Shipping   : ${orderRecord.shipping === 0 ? "Complimentary" : formatINR(orderRecord.shipping)}`,
      `TOTAL PAID : ${formatINR(orderRecord.total)}`,
      "==========================================",
      "Thank you for shopping with Rosea Beauty!"
    ];
    const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `Rosea-Receipt-${orderRecord.orderId}.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function openCheckoutSuccess(summary) {
    const modal = document.getElementById("checkoutModal");
    const orderText = document.getElementById("checkoutOrderSummary");
    const orderNum = "RB-" + Math.floor(100000 + Math.random() * 900000);
    const user = getCurrentUser();
    const recipient = user ? user.name : "Valued Guest";

    const orderRecord = {
      orderId: orderNum,
      date: new Date().toLocaleString("en-IN"),
      customer: recipient,
      email: user ? user.email : "guest@roseabeauty.com",
      totalItems: summary.totalItems,
      subtotal: summary.subtotal,
      discount: summary.discount,
      shipping: summary.shipping,
      total: summary.total,
      status: "Confirmed",
      items: summary.detailed.map((d) => ({
        id: d.product.id,
        name: d.product.name,
        brand: d.product.brand,
        qty: d.qty,
        lineTotal: d.lineTotal
      }))
    };
    saveOrderRecord(orderRecord);

    if (!modal || !orderText) {
      showToast(`Order placed! Total paid: ${formatINR(summary.total)}`);
      clearCart();
      return;
    }

    orderText.innerHTML = `
      Thank you, <strong>${recipient}</strong>! Order <strong>#${orderNum}</strong> (${summary.totalItems} item${summary.totalItems > 1 ? "s" : ""})
      totaling <strong>${formatINR(summary.total)}</strong> is confirmed and being gift-wrapped in rose-gold tissue.
    `;

    const dlBtn = document.getElementById("downloadReceiptBtn");
    if (dlBtn) {
      dlBtn.onclick = () => downloadReceiptFile(orderRecord);
    }

    clearCart();
    closeCartDrawer();
    modal.classList.add("open");
  }

  function renderCartDrawer(totals) {
    const body = document.getElementById("cartDrawerBody");
    const footer = document.getElementById("cartDrawerFooter");
    const shippingBar = document.getElementById("shippingProgressText");
    const shippingFill = document.getElementById("shippingProgressFill");

    if (shippingBar && shippingFill) {
      if (totals.subtotal === 0) {
        shippingBar.innerHTML = `Complimentary shipping on orders over <strong>${formatINR(FREE_SHIPPING_THRESHOLD)}</strong>`;
        shippingFill.style.width = "0%";
      } else if (totals.subtotal >= FREE_SHIPPING_THRESHOLD) {
        shippingBar.innerHTML = `✦ You unlocked <strong>Complimentary Express Shipping</strong> &amp; Rose-Gold Gift Wrap!`;
        shippingFill.style.width = "100%";
      } else {
        const remaining = FREE_SHIPPING_THRESHOLD - totals.subtotal;
        const pct = Math.min(100, Math.round((totals.subtotal / FREE_SHIPPING_THRESHOLD) * 100));
        shippingBar.innerHTML = `Add <strong>${formatINR(remaining)}</strong> more for complimentary shipping`;
        shippingFill.style.width = `${pct}%`;
      }
    }

    if (!body || !footer) return;

    if (totals.detailed.length === 0) {
      body.innerHTML = `
        <div class="cart-empty-box">
          <h4>Your Beauty Bag is Empty</h4>
          <p>Explore makeup, skincare, haircare, face wash, lip care, perfumes, beauty tools &amp; bath essentials.</p>
          <button type="button" class="btn btn-primary btn-sm" id="drawerExploreBtn">Discover Products</button>
        </div>
      `;
      footer.innerHTML = "";
      const exploreBtn = document.getElementById("drawerExploreBtn");
      if (exploreBtn) {
        exploreBtn.addEventListener("click", () => {
          closeCartDrawer();
          const shopEl = document.getElementById("shop");
          if (shopEl) {
            shopEl.scrollIntoView({ behavior: "smooth" });
          } else {
            window.location.href = routePath("index.html#shop");
          }
        });
      }
      return;
    }

    body.innerHTML = totals.detailed
      .map(
        ({ product, qty, lineTotal }) => `
        <div class="cart-item-row">
          <div class="cart-item-thumb">${window.getProductMediaHtml(product, "")}</div>
          <div>
            <div class="cart-item-top">
              <div>
                <div class="cart-item-brand">${product.brand}</div>
                <div class="cart-item-name">${product.name}</div>
                <div style="font-size:0.75rem;color:var(--ink-muted);margin-top:2px;">${formatINR(product.price)} each</div>
              </div>
              <button type="button" class="remove-item-btn" data-remove-id="${product.id}">Remove</button>
            </div>
            <div class="cart-item-bottom">
              <div class="qty-stepper">
                <button type="button" aria-label="Decrease quantity" data-qty-id="${product.id}" data-delta="-1">−</button>
                <span>${qty}</span>
                <button type="button" aria-label="Increase quantity" data-qty-id="${product.id}" data-delta="1">+</button>
              </div>
              <div class="cart-item-subtotal">${formatINR(lineTotal)}</div>
            </div>
          </div>
        </div>
      `
      )
      .join("");

    footer.innerHTML = `
      <div class="summary-line">
        <span>Subtotal (${totals.totalItems} item${totals.totalItems > 1 ? "s" : ""})</span>
        <span>${formatINR(totals.subtotal)}</span>
      </div>
      <div class="summary-line">
        <span>Shipping</span>
        <span>${totals.shipping === 0 ? "Complimentary" : formatINR(totals.shipping)}</span>
      </div>
      <div class="summary-line total">
        <span>Estimated Total</span>
        <span>${formatINR(totals.total)}</span>
      </div>
      <div class="drawer-footer-actions">
        <button type="button" class="btn btn-primary btn-full" id="drawerCheckoutBtn">Checkout Now • ${formatINR(totals.total)}</button>
        <div style="display:flex;gap:8px;">
          <a href="${routePath("html/cart.html")}" class="btn btn-outline btn-sm" style="flex:1;">Full Cart Page</a>
          <button type="button" class="btn btn-soft btn-sm" id="drawerClearBtn" style="flex:1;">Clear Bag</button>
        </div>
      </div>
    `;

    body.querySelectorAll("[data-qty-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        updateQuantity(btn.dataset.qtyId, Number(btn.dataset.delta));
      });
    });

    body.querySelectorAll("[data-remove-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        removeFromCart(btn.dataset.removeId);
      });
    });

    const checkoutBtn = document.getElementById("drawerCheckoutBtn");
    if (checkoutBtn) {
      checkoutBtn.addEventListener("click", () => openCheckoutSuccess(totals));
    }

    const clearBtn = document.getElementById("drawerClearBtn");
    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        clearCart();
        showToast("Shopping bag cleared");
      });
    }
  }

  function renderCartPage(totals) {
    const listWrap = document.getElementById("cartPageItems");
    const summaryWrap = document.getElementById("cartPageSummary");
    if (!listWrap || !summaryWrap) return;

    if (totals.detailed.length === 0) {
      listWrap.innerHTML = `
        <div class="cart-empty-box">
          <h4>Your Roséa Beauty Bag is Empty</h4>
          <p>Browse our 30 curated beauty essentials across 8 categories and top Indian &amp; global brands.</p>
          <a href="${routePath("index.html#shop")}" class="btn btn-primary">Shop All Beauty</a>
        </div>
      `;
      summaryWrap.innerHTML = `
        <h3 style="font-family:var(--font-display);font-size:1.6rem;margin-bottom:12px;">Order Summary</h3>
        <div class="summary-line"><span>Subtotal</span><span>₹0</span></div>
        <div class="summary-line"><span>Shipping</span><span>₹0</span></div>
        <div class="summary-line total"><span>Total</span><span>₹0</span></div>
        <a href="${routePath("index.html#shop")}" class="btn btn-outline btn-full">Continue Shopping</a>
      `;
      return;
    }

    listWrap.innerHTML = totals.detailed
      .map(
        ({ product, qty, lineTotal }) => `
        <div class="cart-item-row" style="grid-template-columns:84px 1fr;">
          <div class="cart-item-thumb" style="width:84px;height:94px;">${window.getProductMediaHtml(product, "")}</div>
          <div>
            <div class="cart-item-top">
              <div>
                <div class="cart-item-brand">${product.brand} • ${product.category}</div>
                <div class="cart-item-name" style="font-size:1.25rem;">${product.name}</div>
                <div style="font-size:0.82rem;color:var(--ink-muted);margin-top:3px;">${product.variant} • ${formatINR(product.price)} each</div>
              </div>
              <button type="button" class="remove-item-btn" data-page-remove="${product.id}">Remove</button>
            </div>
            <div class="cart-item-bottom" style="margin-top:14px;">
              <div class="qty-stepper">
                <button type="button" data-page-qty="${product.id}" data-delta="-1">−</button>
                <span>${qty}</span>
                <button type="button" data-page-qty="${product.id}" data-delta="1">+</button>
              </div>
              <div class="cart-item-subtotal" style="font-size:1.05rem;">${formatINR(lineTotal)}</div>
            </div>
          </div>
        </div>
      `
      )
      .join("");

    summaryWrap.innerHTML = `
      <h3 style="font-family:var(--font-display);font-size:1.65rem;margin-bottom:6px;">Order Summary</h3>
      <p style="font-size:0.82rem;color:var(--ink-muted);margin-bottom:14px;">Use code <strong>ROSEGOLD10</strong> for 10% off your bag.</p>
      <div class="promo-row">
        <input type="text" id="promoInput" class="form-control" placeholder="Promo code (ROSEGOLD10)" value="${totals.promo}">
        <button type="button" class="btn btn-soft btn-sm" id="applyPromoBtn">Apply</button>
      </div>
      <div class="summary-line"><span>Subtotal (${totals.totalItems} items)</span><span>${formatINR(totals.subtotal)}</span></div>
      ${totals.discount > 0 ? `<div class="summary-line" style="color:var(--success);"><span>Promo (ROSEGOLD10)</span><span>−${formatINR(totals.discount)}</span></div>` : ""}
      <div class="summary-line"><span>Shipping</span><span>${totals.shipping === 0 ? "Complimentary" : formatINR(totals.shipping)}</span></div>
      <div class="summary-line total"><span>Total Price</span><span>${formatINR(totals.total)}</span></div>
      <button type="button" class="btn btn-primary btn-full" id="pageCheckoutBtn">Complete Order • ${formatINR(totals.total)}</button>
      <button type="button" class="btn btn-soft btn-full" id="pageClearBtn" style="margin-top:10px;">Clear Shopping Bag</button>
    `;

    listWrap.querySelectorAll("[data-page-qty]").forEach((btn) => {
      btn.addEventListener("click", () => updateQuantity(btn.dataset.pageQty, Number(btn.dataset.delta)));
    });
    listWrap.querySelectorAll("[data-page-remove]").forEach((btn) => {
      btn.addEventListener("click", () => removeFromCart(btn.dataset.pageRemove));
    });

    document.getElementById("applyPromoBtn")?.addEventListener("click", () => {
      const val = (document.getElementById("promoInput")?.value || "").trim().toUpperCase();
      if (!val) {
        setPromoCode("");
        return;
      }
      if (val === "ROSEGOLD10") {
        setPromoCode(val);
        showToast("10% Rose Gold VIP discount applied!");
      } else {
        showToast("Try code ROSEGOLD10 for 10% off");
      }
    });

    document.getElementById("pageCheckoutBtn")?.addEventListener("click", () => openCheckoutSuccess(totals));
    document.getElementById("pageClearBtn")?.addEventListener("click", () => {
      clearCart();
      showToast("Shopping bag cleared");
    });
  }

  function renderCartState() {
    const cart = getCart();
    const totals = calculateTotals(cart);

    document.querySelectorAll("[data-cart-count]").forEach((el) => {
      el.textContent = totals.totalItems;
    });

    renderCartDrawer(totals);
    renderCartPage(totals);
  }

  function renderAuthNav() {
    const slot = document.getElementById("authNavSlot");
    const mobileSlot = document.getElementById("mobileAuthSlot");
    const user = getCurrentUser();

    if (slot) {
      if (user) {
        const initials = user.name
          .split(" ")
          .map((p) => p[0])
          .join("")
          .slice(0, 2)
          .toUpperCase();
        slot.innerHTML = `
          <div class="user-chip">
            <span class="user-avatar">${initials}</span>
            <span>${user.name.split(" ")[0]}</span>
            <button type="button" class="logout-link" id="headerLogoutBtn">Log out</button>
          </div>
        `;
        document.getElementById("headerLogoutBtn")?.addEventListener("click", () => {
          setCurrentUser(null);
          showToast("Signed out of your beauty account");
        });
      } else {
        slot.innerHTML = `
          <a href="${routePath("html/login.html")}" class="icon-pill-btn hide-sm">Log In</a>
          <a href="${routePath("html/signup.html")}" class="btn btn-primary btn-sm hide-sm">Sign Up</a>
        `;
      }
    }

    if (mobileSlot) {
      if (user) {
        mobileSlot.innerHTML = `
          <div style="display:flex;align-items:center;justify-content:space-between;padding-top:10px;border-top:1px solid var(--border);">
            <span style="font-weight:600;">Signed in as ${user.name}</span>
            <button type="button" class="btn btn-soft btn-sm" id="mobileLogoutBtn">Log Out</button>
          </div>
        `;
        document.getElementById("mobileLogoutBtn")?.addEventListener("click", () => {
          setCurrentUser(null);
          showToast("Signed out");
        });
      } else {
        mobileSlot.innerHTML = `
          <div style="display:flex;gap:10px;padding-top:10px;border-top:1px solid var(--border);">
            <a href="${routePath("html/login.html")}" class="btn btn-outline btn-sm" style="flex:1;">Log In</a>
            <a href="${routePath("html/signup.html")}" class="btn btn-primary btn-sm" style="flex:1;">Sign Up</a>
          </div>
        `;
      }
    }
  }

  function initSharedShell() {
    ensureDemoUser();
    renderAuthNav();
    renderCartState();

    document.querySelectorAll("[data-open-cart]").forEach((btn) => {
      btn.addEventListener("click", openCartDrawer);
    });

    document.getElementById("closeCartBtn")?.addEventListener("click", closeCartDrawer);
    document.getElementById("drawerBackdrop")?.addEventListener("click", closeCartDrawer);

    document.getElementById("closeCheckoutModal")?.addEventListener("click", () => {
      document.getElementById("checkoutModal")?.classList.remove("open");
    });
    document.getElementById("checkoutDoneBtn")?.addEventListener("click", () => {
      document.getElementById("checkoutModal")?.classList.remove("open");
    });

    const mobileBtn = document.getElementById("mobileMenuBtn");
    const mobilePanel = document.getElementById("mobileNavPanel");
    if (mobileBtn && mobilePanel) {
      mobileBtn.addEventListener("click", () => {
        mobilePanel.classList.toggle("open");
      });
      mobilePanel.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => mobilePanel.classList.remove("open"));
      });
    }
  }

  function downloadImage(url, filename) {
    if (window.location.protocol === "file:") {
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      showToast(`Downloading <strong>${filename}</strong>`);
      return;
    }
    fetch(url)
      .then((res) => res.blob())
      .then((blob) => {
        const objUrl = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = objUrl;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(objUrl);
        showToast(`Downloaded <strong>${filename}</strong>`);
      })
      .catch(() => {
        const a = document.createElement("a");
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        a.remove();
      });
  }

  window.RoseaStore = {
    USERS_KEY,
    ORDERS_KEY,
    MESSAGES_KEY,
    formatINR,
    downloadImage,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    getCart,
    getCurrentUser,
    setCurrentUser,
    openCartDrawer,
    closeCartDrawer,
    showToast
  };

  document.addEventListener("DOMContentLoaded", initSharedShell);
})();
