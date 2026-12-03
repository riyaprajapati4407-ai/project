/**
 * Roséa Beauty — Admin Access Portal & Store Management Controller
 */

(function () {
  const ADMIN_SESSION_KEY = "rosea_admin_session_v1";
  const VALID_ACCESS_ID = "ROSEA-ADMIN-01";
  const VALID_ADMIN_PASS = "Admin@Rose2026";

  function formatINR(amount) {
    return window.RoseaStore
      ? window.RoseaStore.formatINR(amount)
      : "₹" + Math.round(Number(amount) || 0).toLocaleString("en-IN");
  }

  function getCatalog() {
    return typeof window.getCatalogProducts === "function"
      ? [...window.getCatalogProducts()]
      : [...(window.ROSEA_PRODUCTS || [])];
  }

  function saveCatalog(list) {
    localStorage.setItem(window.ADMIN_PRODUCTS_KEY, JSON.stringify(list));
  }

  function getOrders() {
    try {
      return JSON.parse(localStorage.getItem(window.RoseaStore.ORDERS_KEY)) || [];
    } catch {
      return [];
    }
  }

  function saveOrders(list) {
    localStorage.setItem(window.RoseaStore.ORDERS_KEY, JSON.stringify(list));
  }

  function getUsers() {
    try {
      return JSON.parse(localStorage.getItem(window.RoseaStore.USERS_KEY)) || [];
    } catch {
      return [];
    }
  }

  function getMessages() {
    try {
      return JSON.parse(localStorage.getItem(window.RoseaStore.MESSAGES_KEY)) || [];
    } catch {
      return [];
    }
  }

  function isAdminLoggedIn() {
    return sessionStorage.getItem(ADMIN_SESSION_KEY) === "authorized";
  }

  function setAdminSession(active) {
    if (active) {
      sessionStorage.setItem(ADMIN_SESSION_KEY, "authorized");
    } else {
      sessionStorage.removeItem(ADMIN_SESSION_KEY);
    }
    togglePortalView();
  }

  function togglePortalView() {
    const gate = document.getElementById("adminLoginGate");
    const dash = document.getElementById("adminDashboard");
    const logoutBtn = document.getElementById("adminLogoutBtn");
    const authed = isAdminLoggedIn();

    if (gate) gate.style.display = authed ? "none" : "block";
    if (dash) dash.style.display = authed ? "block" : "none";
    if (logoutBtn) logoutBtn.style.display = authed ? "inline-flex" : "none";

    if (authed) {
      renderAllDashboard();
    }
  }

  function renderKpis() {
    const kpiGrid = document.getElementById("adminKpiGrid");
    if (!kpiGrid) return;

    const products = getCatalog();
    const orders = getOrders();
    const users = getUsers();
    const avgPrice = products.length
      ? Math.round(products.reduce((s, p) => s + Number(p.price || 0), 0) / products.length)
      : 0;
    const totalRevenue = orders.reduce((s, o) => s + Number(o.total || 0), 0);

    kpiGrid.innerHTML = `
      <div class="admin-kpi-card">
        <span>Catalog Products</span>
        <strong>${products.length}</strong>
      </div>
      <div class="admin-kpi-card">
        <span>Avg Product Price</span>
        <strong>${formatINR(avgPrice)}</strong>
      </div>
      <div class="admin-kpi-card">
        <span>Orders (${orders.length})</span>
        <strong>${formatINR(totalRevenue)}</strong>
      </div>
      <div class="admin-kpi-card">
        <span>Members &amp; Messages</span>
        <strong>${users.length} / ${getMessages().length}</strong>
      </div>
    `;
  }

  function populateBrandDropdown() {
    const select = document.getElementById("prodBrand");
    if (!select) return;
    const brands = window.ROSEA_BRANDS || [];
    select.innerHTML = brands
      .map((b) => `<option value="${b.name}">${b.name}</option>`)
      .join("");
  }

  function renderProductsTable() {
    const tbody = document.getElementById("adminProductsTbody");
    if (!tbody) return;
    const query = (document.getElementById("adminSearchInput")?.value || "").trim().toLowerCase();
    const products = getCatalog().filter((p) => {
      if (!query) return true;
      return (
        p.name.toLowerCase().includes(query) ||
        p.brand.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query)
      );
    });

    if (products.length === 0) {
      tbody.innerHTML = `<tr><td colspan="7" style="text-align:center;color:var(--ink-muted);padding:24px;">No matching products in inventory.</td></tr>`;
      return;
    }

    tbody.innerHTML = products
      .map(
        (p) => `
      <tr>
        <td><img src="${window.getProductImageSrc(p)}" alt="${p.name}" class="admin-thumb"></td>
        <td>
          <strong>${p.name}</strong><br>
          <span style="font-size:0.76rem;color:var(--ink-muted);">${p.variant}</span>
        </td>
        <td>${p.brand}</td>
        <td>${p.category}</td>
        <td><strong>${formatINR(p.price)}</strong></td>
        <td><span class="status-pill">${p.badge}</span></td>
        <td>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button type="button" class="btn btn-soft btn-sm" data-admin-edit="${p.id}">Edit</button>
            <button type="button" class="btn btn-outline btn-sm" data-admin-dl="${p.id}" title="Download product image">Download</button>
            <button type="button" class="btn btn-outline btn-sm" data-admin-del="${p.id}">Delete</button>
          </div>
        </td>
      </tr>
    `
      )
      .join("");

    tbody.querySelectorAll("[data-admin-edit]").forEach((btn) => {
      btn.addEventListener("click", () => startEditProduct(Number(btn.dataset.adminEdit)));
    });

    tbody.querySelectorAll("[data-admin-dl]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const prod = getCatalog().find((x) => x.id === Number(btn.dataset.adminDl));
        if (!prod) return;
        const safeFile = prod.name.toLowerCase().replace(/[^a-z0-9]+/g, "-") + ".jpg";
        window.RoseaStore.downloadImage(window.getProductImageSrc(prod), safeFile);
      });
    });

    tbody.querySelectorAll("[data-admin-del]").forEach((btn) => {
      btn.addEventListener("click", () => deleteProduct(Number(btn.dataset.adminDel)));
    });
  }

  function startEditProduct(id) {
    const p = getCatalog().find((item) => item.id === id);
    if (!p) return;

    document.getElementById("editProductId").value = p.id;
    document.getElementById("prodName").value = p.name;
    document.getElementById("prodBrand").value = p.brand;
    document.getElementById("prodCategory").value = p.category;
    document.getElementById("prodPrice").value = p.price;
    document.getElementById("prodVariant").value = p.variant;
    document.getElementById("prodBadge").value = p.badge;
    document.getElementById("prodImage").value = p.image || "";
    document.getElementById("prodNotes").value = p.notes || "";
    document.getElementById("prodDesc").value = p.description || "";

    document.getElementById("productFormTitle").textContent = `Edit Product #${p.id}`;
    document.getElementById("saveProductBtn").textContent = "Update Product";
    document.getElementById("cancelEditBtn").style.display = "inline-flex";
    window.scrollTo({ top: 180, behavior: "smooth" });
  }

  function resetProductForm() {
    document.getElementById("adminProductForm").reset();
    document.getElementById("editProductId").value = "";
    document.getElementById("productFormTitle").textContent = "Add New Beauty Product";
    document.getElementById("saveProductBtn").textContent = "Add Product to Store";
    document.getElementById("cancelEditBtn").style.display = "none";
  }

  function deleteProduct(id) {
    const updated = getCatalog().filter((p) => p.id !== id);
    saveCatalog(updated);
    renderKpis();
    renderProductsTable();
    window.RoseaStore.showToast("Product removed from catalog");
  }

  function renderOrdersTable() {
    const tbody = document.getElementById("adminOrdersTbody");
    if (!tbody) return;
    const orders = getOrders();

    if (orders.length === 0) {
      tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;color:var(--ink-muted);padding:24px;">No orders placed yet. Place an order from the storefront to view it here.</td></tr>`;
      return;
    }

    tbody.innerHTML = orders
      .map(
        (o, idx) => `
      <tr>
        <td><strong>#${o.orderId}</strong></td>
        <td>${o.customer}<br><span style="font-size:0.75rem;color:var(--ink-muted);">${o.email || ""}</span></td>
        <td>${o.date}</td>
        <td>${o.items.map((it) => `${it.qty}× ${it.name}`).join("<br>")}</td>
        <td><strong>${formatINR(o.total)}</strong></td>
        <td>
          <select class="select-pill" style="min-width:130px;padding:6px 10px;" data-order-status="${idx}">
            ${["Confirmed", "Packed", "Shipped", "Delivered"]
              .map((s) => `<option value="${s}" ${o.status === s ? "selected" : ""}>${s}</option>`)
              .join("")}
          </select>
        </td>
      </tr>
    `
      )
      .join("");

    tbody.querySelectorAll("[data-order-status]").forEach((sel) => {
      sel.addEventListener("change", () => {
        const list = getOrders();
        const i = Number(sel.dataset.orderStatus);
        if (list[i]) {
          list[i].status = sel.value;
          saveOrders(list);
          window.RoseaStore.showToast(`Order #${list[i].orderId} updated to ${sel.value}`);
        }
      });
    });
  }

  function renderUsersTable() {
    const tbody = document.getElementById("adminUsersTbody");
    if (!tbody) return;
    const users = getUsers();
    if (users.length === 0) {
      tbody.innerHTML = `<tr><td colspan="3" style="text-align:center;color:var(--ink-muted);padding:24px;">No registered users yet.</td></tr>`;
      return;
    }
    tbody.innerHTML = users
      .map(
        (u) => `
      <tr>
        <td><strong>${u.name}</strong></td>
        <td>${u.email}</td>
        <td><span class="status-pill">${u.interest || "Beauty"}</span></td>
      </tr>
    `
      )
      .join("");
  }

  function renderMessagesTable() {
    const tbody = document.getElementById("adminMessagesTbody");
    if (!tbody) return;
    const msgs = getMessages();
    if (msgs.length === 0) {
      tbody.innerHTML = `<tr><td colspan="5" style="text-align:center;color:var(--ink-muted);padding:24px;">No concierge messages yet.</td></tr>`;
      return;
    }
    tbody.innerHTML = msgs
      .map(
        (m) => `
      <tr>
        <td>${m.date}</td>
        <td><strong>${m.name}</strong></td>
        <td>${m.email}</td>
        <td><span class="status-pill">${m.topic}</span></td>
        <td>${m.message}</td>
      </tr>
    `
      )
      .join("");
  }

  function renderAllDashboard() {
    populateBrandDropdown();
    renderKpis();
    renderProductsTable();
    renderOrdersTable();
    renderUsersTable();
    renderMessagesTable();
  }

  function exportCatalogCsv() {
    const products = getCatalog();
    const esc = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const rows = [
      ["ID", "Name", "Brand", "Category", "Variant", "Price_INR", "Rating", "Badge"].join(","),
      ...products.map((p) =>
        [p.id, esc(p.name), esc(p.brand), esc(p.category), esc(p.variant), p.price, p.rating, esc(p.badge)].join(",")
      )
    ];
    const blob = new Blob([rows.join("\n")], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "rosea-beauty-catalog.csv";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    window.RoseaStore.showToast("Catalog CSV downloaded");
  }

  function initAdminPage() {
    togglePortalView();

    document.getElementById("toggleAdminPass")?.addEventListener("click", () => {
      const inp = document.getElementById("adminPassword");
      const btn = document.getElementById("toggleAdminPass");
      if (!inp) return;
      const isPwd = inp.type === "password";
      inp.type = isPwd ? "text" : "password";
      btn.textContent = isPwd ? "Hide" : "Show";
    });

    document.getElementById("adminLoginForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const accessId = document.getElementById("adminAccessId").value.trim().toUpperCase();
      const pass = document.getElementById("adminPassword").value;
      const feedback = document.getElementById("adminLoginFeedback");

      if (accessId === VALID_ACCESS_ID && pass === VALID_ADMIN_PASS) {
        feedback.className = "form-feedback success";
        feedback.textContent = "Access ID verified. Opening Admin Studio...";
        setTimeout(() => setAdminSession(true), 400);
      } else {
        feedback.className = "form-feedback error";
        feedback.textContent = "Invalid Admin Access ID or Password.";
      }
    });

    document.getElementById("adminLogoutBtn")?.addEventListener("click", () => {
      setAdminSession(false);
      window.RoseaStore.showToast("Admin portal locked");
    });

    // Admin Tabs
    document.querySelectorAll("[data-admin-tab]").forEach((tab) => {
      tab.addEventListener("click", () => {
        document.querySelectorAll("[data-admin-tab]").forEach((t) => t.classList.remove("active"));
        tab.classList.add("active");
        const target = tab.dataset.adminTab;
        document.getElementById("adminTabProducts").style.display = target === "products" ? "block" : "none";
        document.getElementById("adminTabOrders").style.display = target === "orders" ? "block" : "none";
        document.getElementById("adminTabUsers").style.display = target === "users" ? "block" : "none";
        document.getElementById("adminTabMessages").style.display = target === "messages" ? "block" : "none";
      });
    });

    // Image file upload -> Data URL
    document.getElementById("prodImageFile")?.addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        document.getElementById("prodImage").value = reader.result;
      };
      reader.readAsDataURL(file);
    });

    document.getElementById("cancelEditBtn")?.addEventListener("click", resetProductForm);

    document.getElementById("adminProductForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const editId = Number(document.getElementById("editProductId").value);
      const name = document.getElementById("prodName").value.trim();
      const brand = document.getElementById("prodBrand").value;
      const category = document.getElementById("prodCategory").value;
      const price = Number(document.getElementById("prodPrice").value);
      const variant = document.getElementById("prodVariant").value.trim();
      const badge = document.getElementById("prodBadge").value.trim() || "New";
      const imageInput = document.getElementById("prodImage").value.trim();
      const notes = document.getElementById("prodNotes").value.trim() || "Dermatologically Tested Formula";
      const description = document.getElementById("prodDesc").value.trim();
      const feedback = document.getElementById("adminProductFeedback");

      if (!name || !price || price <= 0 || !description) {
        feedback.className = "form-feedback error";
        feedback.textContent = "Please fill in product name, valid INR price, and description.";
        return;
      }

      const list = getCatalog();
      const fallbackCatImg = {
        Makeup: "images/cat-makeup.jpg",
        Skincare: "images/cat-skincare.jpg",
        Haircare: "images/cat-haircare.jpg",
        "Face Wash": "images/cat-facewash.jpg",
        "Lip Care": "images/cat-lipcare.jpg",
        Perfumes: "images/cat-perfumes.jpg",
        "Beauty Tools": "images/cat-tools.jpg",
        "Bath & Body": "images/cat-bathbody.jpg"
      };
      const image = imageInput || fallbackCatImg[category] || "images/products/p1.jpg";

      if (editId) {
        const idx = list.findIndex((p) => p.id === editId);
        if (idx !== -1) {
          list[idx] = { ...list[idx], name, brand, category, price, variant, badge, image, notes, description };
        }
        window.RoseaStore.showToast(`Updated "${name}"`);
      } else {
        const nextId = list.reduce((max, p) => Math.max(max, Number(p.id) || 0), 0) + 1;
        list.unshift({
          id: nextId,
          name,
          brand,
          category,
          variant,
          price,
          rating: 4.8,
          reviews: 1,
          badge,
          description,
          notes,
          image,
          art: { shape: "cleanser", body: "#FCE4EC", cap: "#B76E79", tint: "#F497B0" }
        });
        window.RoseaStore.showToast(`Added "${name}" to catalog`);
      }

      saveCatalog(list);
      resetProductForm();
      renderKpis();
      renderProductsTable();
      feedback.className = "form-feedback success";
      feedback.textContent = "Catalog saved! Changes are live on the storefront.";
    });

    document.getElementById("adminSearchInput")?.addEventListener("input", renderProductsTable);
    document.getElementById("exportCatalogCsvBtn")?.addEventListener("click", exportCatalogCsv);
    document.getElementById("resetCatalogBtn")?.addEventListener("click", () => {
      localStorage.removeItem(window.ADMIN_PRODUCTS_KEY);
      renderKpis();
      renderProductsTable();
      window.RoseaStore.showToast("Catalog reset to default 30 products");
    });
  }

  document.addEventListener("DOMContentLoaded", initAdminPage);
})();
