/* ============================================================================
   SL PRODUCT FACTS — Frontend Application Logic
   Zero-dependency ES6+ • Works statically on GitHub Pages / Cloudflare / Local
   ============================================================================ */

(() => {
    'use strict';

    const LS_THEME_KEY = 'SL_FACTS_THEME';
    const LS_CATS_KEY = 'SL_FACTS_CUSTOM_CATEGORIES';

    const DEFAULT_CATEGORIES = [
        'Grocery',
        'Beverages',
        'Biscuits & Bakery',
        'Dairy',
        'Snacks',
        'Confectionery',
        'Noodles & Pasta',
        'Spices',
        'Sauces & Spreads',
        'Cooking Oils',
        'Personal Care',
        'Household',
        'Baby Care',
        'Frozen Foods',
        'Stationery',
        'Electronics',
        'General'
    ];

    const state = {
        products: [],
        categories: [...DEFAULT_CATEGORIES],
        offset: 0,
        hasMore: false,
        loading: false,
        category: 'ALL',
        search: '',
        sort: 'created_at.desc',
        selectedProduct: null,
        compressedImageBlob: null,
        compressedImageExt: 'webp',
        scannerInstance: null,
        scannerTarget: 'search',
        barcodeCheckTimer: null,
        barcodeExists: false
    };

    // ================= CONFIG & THEME HELPERS =================
    function getConfig() {
        const base = window.SL_FACTS_CONFIG || {};
        const url = String(base.SUPABASE_URL || '').trim().replace(/\/rest\/v1\/?$/i, '').replace(/\/+$/, '');
        const key = String(base.SUPABASE_ANON_KEY || '').trim();
        const isConfigured = Boolean(
            url &&
            key &&
            !url.includes('YOUR_PROJECT_ID') &&
            !key.includes('YOUR_SUPABASE_ANON_KEY') &&
            /^https?:\/\//i.test(url)
        );

        return {
            SITE_NAME: base.SITE_NAME || 'SL Product Facts',
            SUPABASE_URL: url,
            SUPABASE_ANON_KEY: key,
            STORAGE_BUCKET: base.STORAGE_BUCKET || 'product-images',
            PAGE_SIZE: Number(base.PAGE_SIZE) || 24,
            IMAGE_MAX_WIDTH: Number(base.IMAGE_MAX_WIDTH) || 720,
            IMAGE_MAX_HEIGHT: Number(base.IMAGE_MAX_HEIGHT) || 720,
            IMAGE_QUALITY: Number(base.IMAGE_QUALITY) || 0.82,
            isConfigured
        };
    }

    function applyTheme(theme) {
        const t = theme === 'light' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', t);
        localStorage.setItem(LS_THEME_KEY, t);
    }

    window.toggleTheme = function toggleTheme() {
        const current = document.documentElement.getAttribute('data-theme') || 'dark';
        applyTheme(current === 'dark' ? 'light' : 'dark');
    };

    // ================= SECURITY / SANITIZATION =================
    function escapeHtml(str) {
        return String(str ?? '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function safeImageUrl(url) {
        const s = String(url || '').trim();
        if (!s) return '';
        if (/^https?:\/\//i.test(s)) return s;
        return '';
    }

    function validateBarcode(raw) {
        const clean = String(raw || '').trim();
        if (!/^[0-9]{8,14}$/.test(clean)) {
            return {
                valid: false,
                barcode: clean,
                message: 'Barcode must be 8 to 14 numeric digits (EAN-8, UPC-A, EAN-13, GTIN-14).'
            };
        }
        return { valid: true, barcode: clean, isSL: clean.startsWith('479') };
    }

    // ================= TOASTS & MODALS =================
    function showToast(msg, type = 'success') {
        const container = document.getElementById('toast-container');
        if (!container) return;
        const el = document.createElement('div');
        el.className = `toast ${type === 'error' ? 'error' : type === 'warn' ? 'warn' : ''}`;
        el.textContent = msg;
        container.appendChild(el);
        setTimeout(() => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(8px)';
            el.style.transition = 'all 0.2s ease';
            setTimeout(() => el.remove(), 220);
        }, 3600);
    }

    function syncModalBodyLock() {
        const hasOpenModal = document.querySelector('.modal-backdrop.open') !== null;
        document.body.classList.toggle('modal-open', hasOpenModal);
    }

    window.openModal = function openModal(id) {
        const el = document.getElementById(id);
        if (el) el.classList.add('open');
        syncModalBodyLock();
    };

    window.closeModal = function closeModal(id) {
        const el = document.getElementById(id);
        if (el) el.classList.remove('open');
        syncModalBodyLock();
    };

    // Close modal on backdrop click or Escape key
    document.addEventListener('click', (e) => {
        if (e.target && e.target.classList && e.target.classList.contains('modal-backdrop')) {
            if (e.target.id === 'scanner-modal') {
                window.closeScannerModal();
            } else {
                e.target.classList.remove('open');
                syncModalBodyLock();
            }
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            const openModals = document.querySelectorAll('.modal-backdrop.open');
            if (openModals.length > 0) {
                const top = openModals[openModals.length - 1];
                if (top.id === 'scanner-modal') {
                    window.closeScannerModal();
                } else {
                    top.classList.remove('open');
                    syncModalBodyLock();
                }
            }
        }
    });

    // ================= SUPABASE REST HELPERS =================
    async function supaFetch(path, options = {}) {
        const cfg = getConfig();
        if (!cfg.isConfigured) {
            throw new Error('Supabase is not configured yet.');
        }

        const headers = {
            apikey: cfg.SUPABASE_ANON_KEY,
            Authorization: `Bearer ${cfg.SUPABASE_ANON_KEY}`,
            ...(options.headers || {})
        };

        const resp = await fetch(`${cfg.SUPABASE_URL}${path}`, {
            ...options,
            headers
        });

        const text = await resp.text();
        let data = null;
        try {
            data = text ? JSON.parse(text) : null;
        } catch (e) {
            data = text;
        }

        if (!resp.ok) {
            const errMsg = (data && (data.message || data.error_description || data.error || data.hint)) || `HTTP ${resp.status}`;
            const err = new Error(errMsg);
            err.status = resp.status;
            err.data = data;
            throw err;
        }

        return { data, headers: resp.headers };
    }

    // ================= STATS & CATALOG LOADING =================
    async function loadStats() {
        const cfg = getConfig();
        if (!cfg.isConfigured) {
            setStats({ total_products: 0, sri_lanka_prefix: 0, with_images: 0, categories_count: 0 });
            return;
        }

        try {
            const { data } = await supaFetch('/rest/v1/rpc/get_sl_products_stats', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: '{}'
            });
            if (data && typeof data === 'object') {
                setStats(data);
            }
        } catch (err) {
            console.warn('Stats fetch warning:', err.message);
        }
    }

    function setStats(stats) {
        const fmt = (n) => Number(n || 0).toLocaleString('en-US');
        document.getElementById('stat-total').textContent = fmt(stats.total_products);
        document.getElementById('stat-sl').textContent = fmt(stats.sri_lanka_prefix);
        document.getElementById('stat-images').textContent = fmt(stats.with_images);
        document.getElementById('stat-cats').textContent = fmt(stats.categories_count);
    }

    function renderSkeletons(count = 8) {
        const grid = document.getElementById('products-grid');
        grid.innerHTML = Array.from({ length: count }).map(() => '<div class="skeleton"></div>').join('');
    }

    window.reloadProducts = async function reloadProducts(reset = true) {
        const cfg = getConfig();
        if (!cfg.isConfigured) {
            renderUnconfiguredState();
            return;
        }

        if (state.loading) return;
        state.loading = true;

        if (reset) {
            state.offset = 0;
            state.products = [];
            renderSkeletons(8);
        }

        const sortVal = document.getElementById('sort-select')?.value || 'created_at.desc';
        state.sort = sortVal;

        const params = new URLSearchParams();
        params.set('select', 'barcode,name,brand,category,size,unit,description,image_url,mrp,country,source,verified,created_at');
        params.set('order', state.sort);
        params.set('limit', String(cfg.PAGE_SIZE));
        params.set('offset', String(state.offset));

        if (state.category === 'SL479') {
            params.set('barcode', 'like.479*');
        } else if (state.category !== 'ALL') {
            params.set('category', `eq.${state.category}`);
        }

        const q = state.search.trim();
        if (q) {
            const safeQ = q.replace(/[(),]/g, ' ').trim();
            if (/^\d+$/.test(safeQ)) {
                params.set('or', `(barcode.like.*${safeQ}*,name.ilike.*${safeQ}*)`);
            } else {
                params.set('or', `(name.ilike.*${safeQ}*,brand.ilike.*${safeQ}*,barcode.ilike.*${safeQ}*)`);
            }
        }

        try {
            const { data } = await supaFetch(`/rest/v1/sl_products?${params.toString()}`, {
                method: 'GET'
            });
            const rows = Array.isArray(data) ? data : [];
            state.products = reset ? rows : [...state.products, ...rows];
            state.offset += rows.length;
            state.hasMore = rows.length === cfg.PAGE_SIZE;
            renderProducts();
        } catch (err) {
            console.error('Catalog load error:', err);
            showToast(`Failed to load products: ${err.message}`, 'error');
            renderErrorState(err.message);
        } finally {
            state.loading = false;
        }
    };

    window.loadMoreProducts = function loadMoreProducts() {
        window.reloadProducts(false);
    };

    function getSavedCustomCategories() {
        try {
            const list = JSON.parse(localStorage.getItem(LS_CATS_KEY) || '[]');
            return Array.isArray(list) ? list : [];
        } catch (e) {
            return [];
        }
    }

    function mergeCategories(extraList = []) {
        const seen = new Set();
        const merged = [];
        [...DEFAULT_CATEGORIES, ...getSavedCustomCategories(), ...extraList].forEach((c) => {
            const clean = String(c || '').trim().replace(/\s+/g, ' ');
            if (!clean) return;
            const key = clean.toLowerCase();
            if (!seen.has(key)) {
                seen.add(key);
                merged.push(clean);
            }
        });
        state.categories = merged;
        populateCategorySelect(document.getElementById('f-category')?.value || 'Grocery');
        renderCategoryPills();
    }

    async function loadCategoriesFromDB() {
        mergeCategories();
        const cfg = getConfig();
        if (!cfg.isConfigured) return;
        try {
            const { data } = await supaFetch('/rest/v1/sl_products?select=category&limit=1000', { method: 'GET' });
            if (Array.isArray(data)) {
                mergeCategories(data.map((r) => r && r.category));
            }
        } catch (e) {}
    }

    function populateCategorySelect(selectedVal = 'Grocery') {
        const sel = document.getElementById('f-category');
        if (!sel) return;
        const targetLower = String(selectedVal || 'Grocery').trim().toLowerCase();
        let matchedValue = 'Grocery';
        const optionsHtml = state.categories.map((cat) => {
            if (cat.toLowerCase() === targetLower) matchedValue = cat;
            return `<option value="${escapeHtml(cat)}">${escapeHtml(cat)}</option>`;
        }).join('');
        sel.innerHTML = optionsHtml + '<option value="__ADD_NEW__">+ Add New Category...</option>';
        sel.value = matchedValue;
    }

    function renderCategoryPills() {
        const bar = document.getElementById('category-pills');
        if (!bar) return;
        const fixed = [
            { val: 'ALL', label: 'All Products' },
            { val: 'SL479', label: '🇱🇰 Sri Lanka (479)' }
        ];
        const fixedHtml = fixed.map((item) => {
            const active = state.category === item.val ? 'active' : '';
            return `<button type="button" class="pill ${active}" data-cat="${escapeHtml(item.val)}" onclick="selectCategory(this.dataset.cat, this)">${item.label}</button>`;
        }).join('');
        const catHtml = state.categories.map((cat) => {
            const active = state.category === cat ? 'active' : '';
            return `<button type="button" class="pill ${active}" data-cat="${escapeHtml(cat)}" onclick="selectCategory(this.dataset.cat, this)">${escapeHtml(cat)}</button>`;
        }).join('');
        bar.innerHTML = fixedHtml + catHtml;
    }

    window.toggleNewCategoryInput = function toggleNewCategoryInput(show) {
        const wrap = document.getElementById('f-new-category-wrap');
        const input = document.getElementById('f-new-category-input');
        if (!wrap) return;
        wrap.style.display = show ? 'flex' : 'none';
        if (show && input) {
            input.value = '';
            setTimeout(() => input.focus(), 40);
        } else {
            const sel = document.getElementById('f-category');
            if (sel && sel.value === '__ADD_NEW__') sel.value = 'Grocery';
        }
    };

    window.handleCategorySelectChange = function handleCategorySelectChange(val) {
        if (val === '__ADD_NEW__') {
            window.toggleNewCategoryInput(true);
        }
    };

    window.confirmNewCategory = function confirmNewCategory() {
        const input = document.getElementById('f-new-category-input');
        const raw = (input ? input.value : '').trim().replace(/\s+/g, ' ');
        if (raw.length < 2) {
            showToast('Category name must be at least 2 characters.', 'warn');
            if (input) input.focus();
            return null;
        }
        const existing = state.categories.find((c) => c.toLowerCase() === raw.toLowerCase());
        const finalCat = existing || raw;
        if (!existing) {
            const custom = getSavedCustomCategories();
            custom.push(finalCat);
            localStorage.setItem(LS_CATS_KEY, JSON.stringify(custom));
            mergeCategories([finalCat]);
        }
        populateCategorySelect(finalCat);
        window.toggleNewCategoryInput(false);
        showToast(existing ? `Selected existing category "${finalCat}"` : `Added new category "${finalCat}"`);
        return finalCat;
    };

    window.refreshAll = function refreshAll() {
        loadStats();
        loadCategoriesFromDB();
        window.reloadProducts(true);
    };

    function renderUnconfiguredState() {
        document.getElementById('load-more-wrap').style.display = 'none';
        document.getElementById('products-grid').innerHTML = `
            <div class="empty-state">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="1.8"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>
                <h3>Service Temporarily Unavailable</h3>
                <p>Registry configuration is currently unavailable. Please try again later.</p>
            </div>
        `;
    }

    function renderErrorState(message) {
        document.getElementById('load-more-wrap').style.display = 'none';
        document.getElementById('products-grid').innerHTML = `
            <div class="empty-state">
                <h3>Unable to Connect to Registry</h3>
                <p>${escapeHtml(message)}</p>
                <button type="button" class="btn btn-ghost" onclick="refreshAll()">Try Again</button>
            </div>
        `;
    }

    function renderProducts() {
        const grid = document.getElementById('products-grid');
        const loadMoreWrap = document.getElementById('load-more-wrap');
        loadMoreWrap.style.display = state.hasMore ? 'block' : 'none';

        if (!state.products.length) {
            const q = state.search.trim();
            const isBarcodeQuery = /^[0-9]{8,14}$/.test(q);
            grid.innerHTML = `
                <div class="empty-state">
                    <svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" stroke-width="1.8"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
                    <h3>${q ? `No product found for "${escapeHtml(q)}"` : 'No products in this catalog yet'}</h3>
                    <p>${isBarcodeQuery
                        ? 'This barcode is not in SL Product Facts yet. Add it once and every Rupix PRO POS store will auto-fill it automatically!'
                        : 'Be the first to contribute retail products with barcodes and photos.'}</p>
                    <button type="button" class="btn btn-primary" onclick="openAddModal('${isBarcodeQuery ? escapeHtml(q) : ''}')">
                        ${isBarcodeQuery ? `+ Add Barcode ${escapeHtml(q)}` : '+ Add First Product'}
                    </button>
                </div>
            `;
            return;
        }

        grid.innerHTML = state.products.map((p, idx) => {
            const img = safeImageUrl(p.image_url);
            const isSL = String(p.barcode || '').startsWith('479');
            const verifiedBadge = p.verified
                ? `<span class="badge badge-verified">✓ Verified</span>`
                : (p.source === 'rupix_pos' ? `<span class="badge badge-source">POS Synced</span>` : '');
            return `
                <article class="product-card" onclick="openProductDetail(${idx})" tabindex="0" onkeydown="if(event.key==='Enter')openProductDetail(${idx})">
                    <div class="product-thumb">
                        <div class="card-badges">
                            <div>${isSL ? '<span class="badge badge-sl">🇱🇰 479 SL</span>' : ''}</div>
                            <div>${verifiedBadge}</div>
                        </div>
                        ${img
                            ? `<img src="${escapeHtml(img)}" alt="${escapeHtml(p.name)}" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" />
                               <div class="product-placeholder" style="display:none;"><span>No Photo</span></div>`
                            : `<div class="product-placeholder">
                                   <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>
                                   <span>No Photo Yet</span>
                               </div>`
                        }
                    </div>
                    <div class="product-body">
                        <div class="product-meta-top">
                            <span class="product-brand">${escapeHtml(p.brand || 'Unbranded')}</span>
                            <span class="product-cat">${escapeHtml(p.category || 'General')}</span>
                        </div>
                        <h3 class="product-title">${escapeHtml(p.name)}</h3>
                        <div class="product-footer">
                            <span class="barcode-chip">${escapeHtml(p.barcode)}</span>
                            <span class="size-chip">${escapeHtml(p.size || p.unit || 'Pcs')}</span>
                        </div>
                    </div>
                </article>
            `;
        }).join('');
    }

    // ================= SEARCH & FILTERING =================
    window.handleSearchSubmit = function handleSearchSubmit(e) {
        if (e) e.preventDefault();
        const input = document.getElementById('search-input');
        state.search = (input ? input.value : '').trim();
        document.getElementById('clear-search-btn').style.display = state.search ? 'inline-flex' : 'none';
        window.reloadProducts(true);
    };

    window.clearSearch = function clearSearch() {
        const input = document.getElementById('search-input');
        if (input) input.value = '';
        state.search = '';
        document.getElementById('clear-search-btn').style.display = 'none';
        window.reloadProducts(true);
    };

    window.selectCategory = function selectCategory(cat, btnEl) {
        state.category = cat;
        document.querySelectorAll('#category-pills .pill').forEach((el) => el.classList.remove('active'));
        if (btnEl) btnEl.classList.add('active');
        window.reloadProducts(true);
    };

    // ================= BARCODE SVG GENERATOR =================
    function generateBarcodeSvg(code) {
        const str = String(code || '00000000');
        let x = 4;
        const bars = [];
        // Guard bars
        bars.push(`<rect x="${x}" y="0" width="2" height="48" fill="#0f172a"/>`);
        x += 4;
        bars.push(`<rect x="${x}" y="0" width="2" height="48" fill="#0f172a"/>`);
        x += 4;

        for (let i = 0; i < str.length; i++) {
            const digit = str.charCodeAt(i) % 10;
            const w1 = (digit % 3) + 1;
            const g1 = ((digit + 1) % 2) + 1;
            const w2 = ((digit + 2) % 3) + 1;
            const g2 = ((digit + 3) % 2) + 1;
            bars.push(`<rect x="${x}" y="0" width="${w1}" height="44" fill="#0f172a"/>`);
            x += w1 + g1;
            bars.push(`<rect x="${x}" y="0" width="${w2}" height="44" fill="#0f172a"/>`);
            x += w2 + g2;
        }

        bars.push(`<rect x="${x}" y="0" width="2" height="48" fill="#0f172a"/>`);
        x += 4;
        bars.push(`<rect x="${x}" y="0" width="2" height="48" fill="#0f172a"/>`);
        x += 6;

        return `<svg viewBox="0 0 ${x} 48" preserveAspectRatio="none" aria-hidden="true">${bars.join('')}</svg>`;
    }

    // ================= PRODUCT DETAIL & REPORT =================
    window.openProductDetail = function openProductDetail(idx) {
        const p = state.products[idx];
        if (!p) return;
        state.selectedProduct = p;

        document.getElementById('d-title').textContent = p.name;
        const img = safeImageUrl(p.image_url);
        const mrpDisplay = p.mrp ? `Rs. ${Number(p.mrp).toFixed(2)}` : 'Not specified';

        document.getElementById('detail-body').innerHTML = `
            <div class="detail-layout">
                <div class="detail-img-box">
                    ${img
                        ? `<img src="${escapeHtml(img)}" alt="${escapeHtml(p.name)}" />`
                        : `<div class="product-placeholder">
                               <svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>
                               <span>No Photo Available</span>
                           </div>`
                    }
                    <div class="barcode-visual">
                        ${generateBarcodeSvg(p.barcode)}
                        <span>${escapeHtml(p.barcode)}</span>
                    </div>
                </div>
                <div>
                    <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:10px;">
                        ${String(p.barcode).startsWith('479') ? '<span class="badge badge-sl">🇱🇰 Sri Lanka GS1 (479)</span>' : ''}
                        ${p.verified ? '<span class="badge badge-verified">✓ Verified Product</span>' : '<span class="badge badge-source">Community Entry</span>'}
                        <span class="badge badge-source">Source: ${escapeHtml(p.source || 'web')}</span>
                    </div>
                    <h3 style="margin:0 0 6px; font-size:1.35rem;">${escapeHtml(p.name)}</h3>
                    <p style="margin:0; color:var(--text-secondary); font-size:0.9rem;">
                        ${escapeHtml(p.description || 'Registered in SL Product Facts for instant POS barcode auto-fill.')}
                    </p>
                    <div class="spec-list">
                        <div class="spec-item">
                            <small>Brand</small>
                            <strong>${escapeHtml(p.brand || '—')}</strong>
                        </div>
                        <div class="spec-item">
                            <small>Category</small>
                            <strong>${escapeHtml(p.category || 'General')}</strong>
                        </div>
                        <div class="spec-item">
                            <small>Pack Size / Weight</small>
                            <strong>${escapeHtml(p.size || '—')}</strong>
                        </div>
                        <div class="spec-item">
                            <small>Default POS Unit</small>
                            <strong>${escapeHtml(p.unit || 'Pcs')}</strong>
                        </div>
                        <div class="spec-item">
                            <small>Printed MRP</small>
                            <strong>${escapeHtml(mrpDisplay)}</strong>
                        </div>
                        <div class="spec-item">
                            <small>Market / Origin</small>
                            <strong>${escapeHtml(p.country || 'Sri Lanka')}</strong>
                        </div>
                    </div>
                </div>
            </div>
        `;
        window.openModal('detail-modal');
    };

    window.copyDetailBarcode = async function copyDetailBarcode() {
        if (!state.selectedProduct) return;
        try {
            await navigator.clipboard.writeText(state.selectedProduct.barcode);
            showToast(`Copied barcode ${state.selectedProduct.barcode}`);
        } catch (e) {
            showToast(`Barcode: ${state.selectedProduct.barcode}`);
        }
    };

    window.openReportFromDetail = function openReportFromDetail() {
        if (!state.selectedProduct) return;
        document.getElementById('r-barcode').value = state.selectedProduct.barcode;
        document.getElementById('r-suggested').value = '';
        document.getElementById('r-notes').value = '';
        window.openModal('report-modal');
    };

    window.submitProductReport = async function submitProductReport(e) {
        e.preventDefault();
        const btn = document.getElementById('r-submit-btn');
        btn.disabled = true;
        try {
            await supaFetch('/rest/v1/sl_product_reports', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    barcode: document.getElementById('r-barcode').value,
                    reason: document.getElementById('r-reason').value,
                    suggested_name: document.getElementById('r-suggested').value.trim(),
                    notes: document.getElementById('r-notes').value.trim(),
                    reported_by: 'web_user'
                })
            });
            window.closeModal('report-modal');
            showToast('Thank you! Your correction report has been logged.');
        } catch (err) {
            showToast(`Report failed: ${err.message}`, 'error');
        } finally {
            btn.disabled = false;
        }
    };

    // ================= ADD / CONTRIBUTE PRODUCT =================
    window.openAddModal = function openAddModal(prefillBarcode = '') {
        const cfg = getConfig();
        if (!cfg.isConfigured) {
            showToast('Registry service is currently unavailable.', 'warn');
            return;
        }

        const form = document.getElementById('add-product-form');
        if (form) form.reset();
        document.getElementById('f-country').value = 'Sri Lanka';
        populateCategorySelect('Grocery');
        window.toggleNewCategoryInput(false);
        state.compressedImageBlob = null;
        state.barcodeExists = false;
        document.getElementById('f-submit-btn').disabled = false;
        document.getElementById('f-image-preview').innerHTML = `
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" style="color:var(--text-muted)"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
        `;
        document.getElementById('f-image-meta').textContent = 'JPG, PNG, WebP • Resized automatically before upload';

        const statusBox = document.getElementById('f-barcode-status');
        statusBox.className = 'barcode-status-box';
        statusBox.textContent = '';

        if (prefillBarcode) {
            document.getElementById('f-barcode').value = prefillBarcode;
            window.checkBarcodeAvailability(prefillBarcode);
        }

        window.openModal('add-modal');
        setTimeout(() => {
            const target = prefillBarcode ? document.getElementById('f-name') : document.getElementById('f-barcode');
            if (target) target.focus();
        }, 120);
    };

    window.debouncedBarcodeCheck = function debouncedBarcodeCheck(val) {
        clearTimeout(state.barcodeCheckTimer);
        state.barcodeCheckTimer = setTimeout(() => {
            const clean = String(val || '').trim();
            if (clean.length >= 8) {
                window.checkBarcodeAvailability(clean);
            } else {
                const box = document.getElementById('f-barcode-status');
                box.className = 'barcode-status-box';
                box.textContent = '';
                state.barcodeExists = false;
                document.getElementById('f-submit-btn').disabled = false;
            }
        }, 380);
    };

    window.checkBarcodeAvailability = async function checkBarcodeAvailability(rawCode) {
        const box = document.getElementById('f-barcode-status');
        const submitBtn = document.getElementById('f-submit-btn');
        const check = validateBarcode(rawCode);

        if (!check.valid) {
            box.className = 'barcode-status-box err';
            box.textContent = check.message;
            state.barcodeExists = false;
            return false;
        }

        try {
            const { data } = await supaFetch(`/rest/v1/sl_products?barcode=eq.${encodeURIComponent(check.barcode)}&select=barcode,name,brand,size&limit=1`);
            if (Array.isArray(data) && data.length > 0) {
                const existing = data[0];
                state.barcodeExists = true;
                submitBtn.disabled = true;
                box.className = 'barcode-status-box warn';
                box.textContent = `Already in database: "${existing.name}" (${existing.brand || 'No brand'}). Duplicate entries are blocked to keep the registry clean.`;
                return false;
            }
            state.barcodeExists = false;
            submitBtn.disabled = false;
            box.className = 'barcode-status-box ok';
            box.textContent = `Barcode ${check.barcode} is available!${check.isSL ? ' (Sri Lanka GS1 479 prefix detected)' : ''} Ready to add.`;
            return true;
        } catch (err) {
            box.className = 'barcode-status-box err';
            box.textContent = `Could not check barcode: ${err.message}`;
            return false;
        }
    };

    window.handleImageSelected = async function handleImageSelected(inputEl) {
        const file = inputEl && inputEl.files && inputEl.files[0];
        if (!file) return;

        const cfg = getConfig();
        const metaEl = document.getElementById('f-image-meta');
        const previewEl = document.getElementById('f-image-preview');
        metaEl.textContent = 'Compressing image...';

        try {
            const compressed = await compressImageFile(file, cfg.IMAGE_MAX_WIDTH, cfg.IMAGE_MAX_HEIGHT, cfg.IMAGE_QUALITY);
            state.compressedImageBlob = compressed.blob;
            state.compressedImageExt = compressed.ext;
            const kb = (compressed.blob.size / 1024).toFixed(1);
            metaEl.textContent = `Ready: ${compressed.width}×${compressed.height}px (${kb} KB ${compressed.ext.toUpperCase()})`;
            const objUrl = URL.createObjectURL(compressed.blob);
            previewEl.innerHTML = `<img src="${objUrl}" alt="Preview" />`;
        } catch (err) {
            metaEl.textContent = `Image error: ${err.message}`;
            state.compressedImageBlob = null;
        }
    };

    function compressImageFile(file, maxW, maxH, quality) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onerror = () => reject(new Error('Failed to read file'));
            reader.onload = () => {
                const img = new Image();
                img.onerror = () => reject(new Error('Unsupported image format'));
                img.onload = () => {
                    let w = img.naturalWidth || img.width;
                    let h = img.naturalHeight || img.height;
                    const ratio = Math.min(maxW / w, maxH / h, 1);
                    w = Math.max(1, Math.round(w * ratio));
                    h = Math.max(1, Math.round(h * ratio));

                    const canvas = document.createElement('canvas');
                    canvas.width = w;
                    canvas.height = h;
                    const ctx = canvas.getContext('2d');
                    ctx.fillStyle = '#ffffff';
                    ctx.fillRect(0, 0, w, h);
                    ctx.drawImage(img, 0, 0, w, h);

                    const tryMime = (mime, ext) => {
                        canvas.toBlob((blob) => {
                            if (blob) {
                                resolve({ blob, ext, width: w, height: h });
                            } else if (mime === 'image/webp') {
                                tryMime('image/jpeg', 'jpg');
                            } else {
                                reject(new Error('Compression failed'));
                            }
                        }, mime, quality);
                    };
                    tryMime('image/webp', 'webp');
                };
                img.src = reader.result;
            };
            reader.readAsDataURL(file);
        });
    }

    async function uploadProductImage(barcode, blob, ext) {
        const cfg = getConfig();
        const objectPath = `${barcode}_${Date.now()}.${ext}`;
        const uploadUrl = `${cfg.SUPABASE_URL}/storage/v1/object/${cfg.STORAGE_BUCKET}/${objectPath}`;
        const mime = ext === 'png' ? 'image/png' : ext === 'webp' ? 'image/webp' : 'image/jpeg';

        const resp = await fetch(uploadUrl, {
            method: 'POST',
            headers: {
                apikey: cfg.SUPABASE_ANON_KEY,
                Authorization: `Bearer ${cfg.SUPABASE_ANON_KEY}`,
                'Content-Type': mime,
                'x-upsert': 'false'
            },
            body: blob
        });

        if (!resp.ok) {
            const txt = await resp.text();
            throw new Error(`Image upload failed (${resp.status}): ${txt}`);
        }

        return `${cfg.SUPABASE_URL}/storage/v1/object/public/${cfg.STORAGE_BUCKET}/${objectPath}`;
    }

    window.submitNewProduct = async function submitNewProduct(e) {
        e.preventDefault();
        if (state.barcodeExists) {
            showToast('This barcode already exists in the database.', 'warn');
            return;
        }

        const barcodeRaw = document.getElementById('f-barcode').value;
        const check = validateBarcode(barcodeRaw);
        if (!check.valid) {
            showToast(check.message, 'error');
            return;
        }

        const btn = document.getElementById('f-submit-btn');
        btn.disabled = true;
        btn.textContent = 'Saving...';

        try {
            // Re-verify barcode does not exist before uploading any image
            const { data: preCheck } = await supaFetch(`/rest/v1/sl_products?barcode=eq.${encodeURIComponent(check.barcode)}&select=barcode,name&limit=1`);
            if (Array.isArray(preCheck) && preCheck.length > 0) {
                showToast(`Duplicate blocked: "${preCheck[0].name}" already exists.`, 'warn');
                window.checkBarcodeAvailability(check.barcode);
                return;
            }

            let imageUrl = '';
            if (state.compressedImageBlob) {
                btn.textContent = 'Uploading photo...';
                imageUrl = await uploadProductImage(check.barcode, state.compressedImageBlob, state.compressedImageExt);
            }

            btn.textContent = 'Registering...';
            let chosenCategory = document.getElementById('f-category').value.trim();
            const newCatWrap = document.getElementById('f-new-category-wrap');
            const newCatInp = document.getElementById('f-new-category-input');
            if ((chosenCategory === '__ADD_NEW__' || (newCatWrap && newCatWrap.style.display !== 'none')) && newCatInp && newCatInp.value.trim()) {
                chosenCategory = window.confirmNewCategory() || newCatInp.value.trim();
            }
            if (!chosenCategory || chosenCategory === '__ADD_NEW__') {
                chosenCategory = 'General';
            }

            const mrpVal = parseFloat(document.getElementById('f-mrp').value);
            const payload = {
                p_barcode: check.barcode,
                p_name: document.getElementById('f-name').value.trim(),
                p_brand: document.getElementById('f-brand').value.trim(),
                p_category: chosenCategory,
                p_size: document.getElementById('f-size').value.trim(),
                p_unit: document.getElementById('f-unit').value || 'Pcs',
                p_description: document.getElementById('f-desc').value.trim(),
                p_image_url: imageUrl,
                p_mrp: Number.isFinite(mrpVal) && mrpVal > 0 ? mrpVal : null,
                p_country: document.getElementById('f-country').value.trim() || 'Sri Lanka',
                p_source: 'web'
            };

            const { data: res } = await supaFetch('/rest/v1/rpc/contribute_sl_product', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (res && res.duplicate) {
                showToast(`Duplicate skipped: "${res.product?.name || check.barcode}" already registered.`, 'warn');
            } else if (res && res.ok) {
                showToast(`Added "${payload.p_name}" to SL Product Facts!`);
                window.closeModal('add-modal');
                window.refreshAll();
            } else {
                throw new Error((res && res.message) || 'Insert failed');
            }
        } catch (err) {
            showToast(`Save failed: ${err.message}`, 'error');
        } finally {
            btn.disabled = false;
            btn.textContent = 'Save to Global Database';
        }
    };

    // ================= CAMERA BARCODE SCANNER =================
    window.openScannerModal = async function openScannerModal(target = 'search') {
        state.scannerTarget = target;
        window.openModal('scanner-modal');

        const hint = document.getElementById('scanner-hint');
        if (typeof window.Html5Qrcode === 'undefined') {
            hint.textContent = 'Camera scanner library could not load (check internet) — type the barcode manually instead.';
            return;
        }

        hint.textContent = 'Starting camera... Point at EAN-13, EAN-8, or UPC barcode.';
        try {
            if (!state.scannerInstance) {
                state.scannerInstance = new window.Html5Qrcode('camera-reader');
            }
            await state.scannerInstance.start(
                { facingMode: 'environment' },
                { fps: 12, qrbox: { width: 260, height: 130 } },
                (decodedText) => {
                    const clean = String(decodedText || '').trim();
                    if (!clean) return;
                    window.closeScannerModal();
                    if (state.scannerTarget === 'form') {
                        const input = document.getElementById('f-barcode');
                        if (input) {
                            input.value = clean;
                            window.checkBarcodeAvailability(clean);
                        }
                    } else {
                        const sInput = document.getElementById('search-input');
                        if (sInput) {
                            sInput.value = clean;
                            window.handleSearchSubmit();
                        }
                    }
                    showToast(`Scanned barcode: ${clean}`);
                },
                () => {}
            );
        } catch (err) {
            hint.textContent = `Camera unavailable (${err.message || 'permission denied'}). Enter barcode manually.`;
        }
    };

    window.closeScannerModal = async function closeScannerModal() {
        window.closeModal('scanner-modal');
        if (state.scannerInstance) {
            try {
                await state.scannerInstance.stop();
            } catch (e) {}
        }
    };

    // ================= API DOCS =================
    window.openApiModal = function openApiModal() {
        const cfg = getConfig();
        const url = cfg.isConfigured ? cfg.SUPABASE_URL : 'https://YOUR_PROJECT_ID.supabase.co';
        document.getElementById('api-doc-get').textContent =
`GET ${url}/rest/v1/sl_products?barcode=eq.4791234567890&select=*
Headers:
  apikey: <YOUR_SUPABASE_ANON_KEY>
  Authorization: Bearer <YOUR_SUPABASE_ANON_KEY>`;

        document.getElementById('api-doc-post').textContent =
`POST ${url}/rest/v1/rpc/contribute_sl_product
Headers:
  apikey: <YOUR_SUPABASE_ANON_KEY>
  Authorization: Bearer <YOUR_SUPABASE_ANON_KEY>
  Content-Type: application/json
Body:
  {
    "p_barcode": "4791234567890",
    "p_name": "Maliban Cream Cracker 190g",
    "p_brand": "Maliban",
    "p_category": "Biscuits & Bakery",
    "p_size": "190g",
    "p_unit": "Pack",
    "p_image_url": "https://...",
    "p_source": "rupix_pos"
  }`;
        window.openModal('api-modal');
    };

    // ================= BOOTSTRAP =================
    document.addEventListener('DOMContentLoaded', () => {
        try { localStorage.removeItem('SL_FACTS_RUNTIME_CONFIG'); } catch (e) {}
        const savedTheme = localStorage.getItem(LS_THEME_KEY) || 'dark';
        applyTheme(savedTheme);
        window.refreshAll();
    });
})();
