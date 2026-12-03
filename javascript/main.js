/**
 * Roséa Beauty — Storefront Controller (Brands, Search, Category Filters, 30 Products, Quick View, Contact)
 */

(function () {
  const state = {
    category: "All",
    brand: "All",
    search: "",
    sort: "featured"
  };

  function getCatalog() {
    return typeof window.getCatalogProducts === "function"
      ? window.getCatalogProducts()
      : window.ROSEA_PRODUCTS || [];
  }

  function renderBrands() {
    const grid = document.getElementById("brandsGrid");
    const brandSelect = document.getElementById("brandFilterSelect");
    const brands = window.ROSEA_BRANDS || [];
    const products = getCatalog();

    if (brandSelect) {
      brandSelect.innerHTML =
        `<option value="All">All Brands (${brands.length})</option>` +
        brands.map((b) => `<option value="${b.name}">${b.name}</option>`).join("");
    }

    if (!grid) return;
    grid.innerHTML = brands
      .map((brand) => {
        const count = products.filter((p) => p.brand === brand.name).length;
        const isActive = state.brand === brand.name;
        return `
          <button type="button" class="brand-card ${isActive ? "active" : ""}" data-brand-card="${brand.name}">
            <div class="brand-card-top">
              <span class="brand-monogram">${brand.monogram}</span>
              <span class="brand-count">${count} items</span>
            </div>
            <h3>${brand.name}</h3>
            <p>${brand.origin} • ${brand.tagline}</p>
          </button>
        `;
      })
      .join("");

    grid.querySelectorAll("[data-brand-card]").forEach((card) => {
      card.addEventListener("click", () => {
        const chosen = card.dataset.brandCard;
        state.brand = state.brand === chosen ? "All" : chosen;
        syncControls();
        renderBrands();
        renderProducts();
        document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" });
      });
    });
  }

  function getFilteredProducts() {
    const products = [...getCatalog()];
    const query = state.search.trim().toLowerCase();

    const filtered = products.filter((p) => {
      const catMatch = state.category === "All" || p.category === state.category;
      const brandMatch = state.brand === "All" || p.brand === state.brand;
      const searchMatch =
        !query ||
        p.name.toLowerCase().includes(query) ||
        p.brand.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query) ||
        p.variant.toLowerCase().includes(query) ||
        p.notes.toLowerCase().includes(query);
      return catMatch && brandMatch && searchMatch;
    });

    if (state.sort === "price-asc") {
      filtered.sort((a, b) => a.price - b.price);
    } else if (state.sort === "price-desc") {
      filtered.sort((a, b) => b.price - a.price);
    } else if (state.sort === "rating") {
      filtered.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
    }

    return filtered;
  }

  function syncControls() {
    document.querySelectorAll("[data-cat-tab]").forEach((tab) => {
      tab.classList.toggle("active", tab.dataset.catTab === state.category);
    });

    const brandSelect = document.getElementById("brandFilterSelect");
    if (brandSelect) brandSelect.value = state.brand;

    const searchInput = document.getElementById("productSearchInput");
    if (searchInput && searchInput.value !== state.search) {
      searchInput.value = state.search;
    }

    const headerSearch = document.getElementById("headerSearchInput");
    if (headerSearch && headerSearch.value !== state.search) {
      headerSearch.value = state.search;
    }

    const sortSelect = document.getElementById("sortSelect");
    if (sortSelect) sortSelect.value = state.sort;
  }

  function renderActiveMeta(count) {
    const countLabel = document.getElementById("resultsCountText");
    const chipsWrap = document.getElementById("activeFilterChips");
    const total = getCatalog().length;

    if (countLabel) {
      countLabel.innerHTML = `Showing <strong>${count}</strong> of <strong>${total}</strong> beauty products`;
    }

    if (!chipsWrap) return;
    const chips = [];
    if (state.category !== "All") {
      chips.push(`<span class="filter-chip">Category: ${state.category}</span>`);
    }
    if (state.brand !== "All") {
      chips.push(`<span class="filter-chip">Brand: ${state.brand}</span>`);
    }
    if (state.search.trim()) {
      chips.push(`<span class="filter-chip">Search: "${state.search.trim()}"</span>`);
    }

    if (chips.length > 0) {
      chips.push(`<button type="button" class="clear-filters-btn" id="clearAllFiltersBtn">Reset all</button>`);
    }
    chipsWrap.innerHTML = chips.join("");

    document.getElementById("clearAllFiltersBtn")?.addEventListener("click", resetFilters);
  }

  function resetFilters() {
    state.category = "All";
    state.brand = "All";
    state.search = "";
    state.sort = "featured";
    syncControls();
    renderBrands();
    renderProducts();
  }

  function formatPrice(amount) {
    if (window.RoseaStore && typeof window.RoseaStore.formatINR === "function") {
      return window.RoseaStore.formatINR(amount);
    }
    return "₹" + Math.round(Number(amount) || 0).toLocaleString("en-IN");
  }

  function openQuickView(productId) {
    const product = getCatalog().find((p) => p.id === Number(productId));
    const modal = document.getElementById("quickViewModal");
    const container = document.getElementById("quickViewContent");
    if (!product || !modal || !container) return;

    const imgSrc = window.getProductImageSrc(product);
    const safeFile = product.name.toLowerCase().replace(/[^a-z0-9]+/g, "-") + ".jpg";

    container.innerHTML = `
      <div class="quickview-layout">
        <div class="quickview-art">${window.getProductMediaHtml(product, "")}</div>
        <div class="quickview-info">
          <span class="eyebrow">${product.brand} • ${product.category}</span>
          <h2>${product.name}</h2>
          <div style="font-size:0.86rem;color:var(--ink-muted);">${product.variant} • ★ ${product.rating} (${product.reviews} reviews)</div>
          <div class="quickview-price">${formatPrice(product.price)}</div>
          <p class="quickview-desc">${product.description}</p>
          <div class="quickview-notes">${product.notes}</div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:auto;">
            <button type="button" class="btn btn-outline" id="qvAddBtn">Add to Cart</button>
            <button type="button" class="btn btn-primary" id="qvShopBtn">Shop Now</button>
          </div>
          <button type="button" id="qvDownloadBtn" class="btn btn-soft btn-sm btn-full" style="margin-top:10px;">
            Download Product Image
          </button>
        </div>
      </div>
    `;

    modal.classList.add("open");

    document.getElementById("qvAddBtn")?.addEventListener("click", () => {
      window.RoseaStore.addToCart(product.id, 1, false);
    });

    document.getElementById("qvShopBtn")?.addEventListener("click", () => {
      modal.classList.remove("open");
      window.RoseaStore.addToCart(product.id, 1, true);
    });

    document.getElementById("qvDownloadBtn")?.addEventListener("click", () => {
      window.RoseaStore.downloadImage(imgSrc, safeFile);
    });
  }

  function renderProducts() {
    const grid = document.getElementById("productsGrid");
    if (!grid) return;

    const list = getFilteredProducts();
    renderActiveMeta(list.length);

    if (list.length === 0) {
      grid.innerHTML = `
        <div class="empty-state">
          <h3>No matching beauty products</h3>
          <p>Try clearing a filter or searching another brand, category, or shade name.</p>
          <button type="button" class="btn btn-primary" id="emptyResetBtn">Show All 30 Products</button>
        </div>
      `;
      document.getElementById("emptyResetBtn")?.addEventListener("click", resetFilters);
      return;
    }

    grid.innerHTML = list
      .map((product) => {
        const imgSrc = window.getProductImageSrc(product);
        const safeFile = product.name.toLowerCase().replace(/[^a-z0-9]+/g, "-") + ".jpg";
        return `
        <article class="product-card" data-product-id="${product.id}">
          <div class="product-visual" data-quickview-id="${product.id}" title="View details">
            <span class="product-badge">${product.badge}</span>
            <span class="product-category-pill">${product.category}</span>
            ${window.getProductMediaHtml(product)}
            <button type="button" class="product-download-btn" data-download-id="${product.id}" title="Download Product Image" aria-label="Download ${product.name} image">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                <polyline points="7 10 12 15 17 10"></polyline>
                <line x1="12" y1="15" x2="12" y2="3"></line>
              </svg>
            </button>
          </div>
          <div class="product-body">
            <div class="product-brand">${product.brand}</div>
            <h3 class="product-title" data-quickview-id="${product.id}">${product.name}</h3>
            <p class="product-variant">${product.variant}</p>
            <div class="product-meta-row">
              <span class="product-rating"><span class="star-icon">★</span> ${product.rating} (${product.reviews})</span>
              <span class="product-price">${formatPrice(product.price)}</span>
            </div>
            <div class="product-actions">
              <button type="button" class="btn btn-outline btn-sm" data-add-cart="${product.id}">Add to Cart</button>
              <button type="button" class="btn btn-primary btn-sm" data-shop-now="${product.id}">Shop Now</button>
            </div>
          </div>
        </article>
      `;
      })
      .join("");

    grid.querySelectorAll("[data-add-cart]").forEach((btn) => {
      btn.addEventListener("click", () => {
        window.RoseaStore.addToCart(btn.dataset.addCart, 1, false);
      });
    });

    grid.querySelectorAll("[data-shop-now]").forEach((btn) => {
      btn.addEventListener("click", () => {
        window.RoseaStore.addToCart(btn.dataset.shopNow, 1, true);
      });
    });

    grid.querySelectorAll("[data-quickview-id]").forEach((el) => {
      el.addEventListener("click", () => {
        openQuickView(el.dataset.quickviewId);
      });
    });

    grid.querySelectorAll("[data-download-id]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const prod = getCatalog().find((p) => p.id === Number(btn.dataset.downloadId));
        if (!prod) return;
        const safeFile = prod.name.toLowerCase().replace(/[^a-z0-9]+/g, "-") + ".jpg";
        window.RoseaStore.downloadImage(window.getProductImageSrc(prod), safeFile);
      });
    });
  }

  function initStorefrontEvents() {
    if (!document.getElementById("productsGrid")) return;

    renderBrands();
    renderProducts();

    document.querySelectorAll("[data-cat-tab]").forEach((tab) => {
      tab.addEventListener("click", () => {
        state.category = tab.dataset.catTab;
        syncControls();
        renderProducts();
      });
    });

    document.querySelectorAll("[data-category-jump]").forEach((card) => {
      card.addEventListener("click", () => {
        state.category = card.dataset.categoryJump;
        syncControls();
        renderProducts();
        document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" });
      });
    });

    const brandSelect = document.getElementById("brandFilterSelect");
    brandSelect?.addEventListener("change", () => {
      state.brand = brandSelect.value;
      renderBrands();
      renderProducts();
    });

    const sortSelect = document.getElementById("sortSelect");
    sortSelect?.addEventListener("change", () => {
      state.sort = sortSelect.value;
      renderProducts();
    });

    const handleSearch = (value) => {
      state.search = value;
      syncControls();
      renderProducts();
    };

    const productSearch = document.getElementById("productSearchInput");
    productSearch?.addEventListener("input", (e) => handleSearch(e.target.value));

    const headerSearch = document.getElementById("headerSearchInput");
    headerSearch?.addEventListener("input", (e) => handleSearch(e.target.value));
    headerSearch?.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" });
      }
    });

    // Quick View modal close
    const qvModal = document.getElementById("quickViewModal");
    document.getElementById("closeQuickViewBtn")?.addEventListener("click", () => {
      qvModal?.classList.remove("open");
    });
    qvModal?.addEventListener("click", (e) => {
      if (e.target === qvModal) qvModal.classList.remove("open");
    });

    // Contact Form
    const contactForm = document.getElementById("contactForm");
    const contactFeedback = document.getElementById("contactFeedback");
    contactForm?.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("contactName").value.trim();
      const email = document.getElementById("contactEmail").value.trim();
      const topic = document.getElementById("contactTopic")?.value || "General";
      const message = document.getElementById("contactMessage").value.trim();

      if (!name || !email.includes("@") || message.length < 6) {
        contactFeedback.className = "form-feedback error";
        contactFeedback.textContent = "Please enter your name, a valid email address, and a message.";
        return;
      }

      try {
        const key = window.RoseaStore.MESSAGES_KEY;
        const msgs = JSON.parse(localStorage.getItem(key)) || [];
        msgs.unshift({
          id: Date.now(),
          name,
          email,
          topic,
          message,
          date: new Date().toLocaleString("en-IN")
        });
        localStorage.setItem(key, JSON.stringify(msgs));
      } catch {}

      contactFeedback.className = "form-feedback success";
      contactFeedback.textContent = `Thank you, ${name}! Our Roséa Beauty Concierge will reply to ${email} within 24 hours.`;
      contactForm.reset();
      window.RoseaStore.showToast("Message sent to Roséa Concierge");
    });

    // Newsletter Form
    const newsForm = document.getElementById("newsletterForm");
    newsForm?.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = newsForm.querySelector("input");
      if (input && input.value.trim().includes("@")) {
        window.RoseaStore.showToast("Welcome to the Rose Gold VIP Club!");
        input.value = "";
      }
    });
  }

  document.addEventListener("DOMContentLoaded", initStorefrontEvents);
})();
