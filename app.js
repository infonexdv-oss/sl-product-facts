/* ============================================================================
   SL PRODUCT FACTS — Frontend Application Logic
   Zero-dependency ES6+ • Works statically on GitHub Pages / Cloudflare / Local
   ============================================================================ */

(() => {
    'use strict';

    const LS_THEME_KEY = 'SL_FACTS_THEME';
    const LS_CATS_KEY = 'SL_FACTS_CUSTOM_CATEGORIES';
    const LS_BRANDS_KEY = 'SL_FACTS_CUSTOM_BRANDS';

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

    const DEFAULT_BRANDS = [
        'Maliban',
        'Munchee',
        'Anchor',
        'Ratthi',
        'Nestomalt',
        'Milo',
        'Nescafe',
        'Maggi',
        'Prima',
        'Kist',
        'MD',
        'Elephant House',
        'Kotmale',
        'Highland',
        'Ambewela',
        'Astra',
        'Sunlight',
        'Lifebuoy',
        'Signal',
        'Clogard',
        'Lux',
        'Sunsilk',
        'Dettol',
        'Harpic',
        'Coca-Cola',
        'Pepsi',
        'Sprite'
    ];

    const state = {
        products: [],
        categories: [...DEFAULT_CATEGORIES],
        brands: [...DEFAULT_BRANDS],
        offset: 0,
        hasMore: false,
        loading: false,
        category: 'ALL',
        search: '',
        sort: 'created_at.desc',
        selectedProduct: null,
        compressedImageBlob: null,
        compressedImageExt: 'webp',
        addOrigBlob: null,
        addOrigExt: 'webp',
        addOrigPreviewUrl: '',
        addImageJobId: 0,
        addImagePromise: null,
        editCompressedImageBlob: null,
        editCompressedImageExt: 'webp',
        editOrigBlob: null,
        editOrigExt: 'webp',
        editOrigImageUrl: '',
        editImageJobId: 0,
        editImagePromise: null,
        scannerInstance: null,
        scannerTarget: 'search',
        scannerTorchOn: false,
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
                message: 'Barcode must be 8–14 numeric digits.'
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

    let savedModalScrollY = 0;

    function syncModalBodyLock() {
        const hasOpenModal = document.querySelector('.modal-backdrop.open') !== null;
        const wasOpen = document.body.classList.contains('modal-open');

        if (hasOpenModal && !wasOpen) {
            savedModalScrollY = window.scrollY || window.pageYOffset || document.documentElement.scrollTop || 0;
            const scrollbarW = Math.max(0, (window.innerWidth || 0) - (document.documentElement.clientWidth || 0));
            document.body.classList.add('modal-open');
            document.body.style.position = 'fixed';
            document.body.style.top = `-${savedModalScrollY}px`;
            document.body.style.left = '0';
            document.body.style.right = '0';
            document.body.style.width = '100%';
            if (scrollbarW > 0) document.body.style.paddingRight = `${scrollbarW}px`;
        } else if (!hasOpenModal && wasOpen) {
            const restoreY = savedModalScrollY || 0;
            document.body.classList.remove('modal-open');
            document.body.style.position = '';
            document.body.style.top = '';
            document.body.style.left = '';
            document.body.style.right = '';
            document.body.style.width = '';
            document.body.style.paddingRight = '';

            const prevBehavior = document.documentElement.style.scrollBehavior;
            document.documentElement.style.scrollBehavior = 'auto';
            window.scrollTo(0, restoreY);
            document.documentElement.style.scrollBehavior = prevBehavior;
        }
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

    // Modals close strictly via explicit Close / Cancel / Done buttons (or Escape key), never on outside backdrop click

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (activePortalInfo) {
                closeActivePremiumSelect();
                return;
            }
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

    function getSavedCustomList(lsKey) {
        try {
            const list = JSON.parse(localStorage.getItem(lsKey) || '[]');
            return Array.isArray(list) ? list : [];
        } catch (e) {
            return [];
        }
    }

    function buildMergedList(defaults, lsKey, extraList = [], sortAlpha = false) {
        const seen = new Set();
        const merged = [];
        [...defaults, ...getSavedCustomList(lsKey), ...extraList].forEach((item) => {
            const clean = String(item || '').trim().replace(/\s+/g, ' ');
            if (!clean) return;
            const key = clean.toLowerCase();
            if (!seen.has(key)) {
                seen.add(key);
                merged.push(clean);
            }
        });
        if (sortAlpha) merged.sort((a, b) => a.localeCompare(b));
        return merged;
    }

    function mergeCategories(extraList = []) {
        state.categories = buildMergedList(DEFAULT_CATEGORIES, LS_CATS_KEY, extraList, false);
        populateCategorySelect(document.getElementById('f-category')?.value || 'Grocery', 'f-category');
        populateCategorySelect(document.getElementById('e-category')?.value || 'Grocery', 'e-category');
        renderCategoryPills();
    }

    function mergeBrands(extraList = []) {
        state.brands = buildMergedList(DEFAULT_BRANDS, LS_BRANDS_KEY, extraList, true);
        populateBrandSelect(document.getElementById('f-brand')?.value || '', 'f-brand');
        populateBrandSelect(document.getElementById('e-brand')?.value || '', 'e-brand');
    }

    async function loadCategoriesFromDB() {
        mergeCategories();
        mergeBrands();
        const cfg = getConfig();
        if (!cfg.isConfigured) return;
        try {
            const { data } = await supaFetch('/rest/v1/sl_products?select=category,brand&limit=1000', { method: 'GET' });
            if (Array.isArray(data)) {
                mergeCategories(data.map((r) => r && r.category));
                mergeBrands(data.map((r) => r && r.brand));
            }
        } catch (e) {}
    }

    function populateTaxonomySelect({ list, selectedVal, defaultVal, selectId, emptyLabel, addLabel }) {
        const sel = document.getElementById(selectId);
        if (!sel) return;
        const rawTarget = String(selectedVal ?? defaultVal).trim();
        const targetLower = rawTarget.toLowerCase();
        let matchedValue = defaultVal;
        const emptyOpt = emptyLabel ? `<option value="">${escapeHtml(emptyLabel)}</option>` : '';
        const optionsHtml = list.map((item) => {
            if (targetLower && item.toLowerCase() === targetLower) matchedValue = item;
            return `<option value="${escapeHtml(item)}">${escapeHtml(item)}</option>`;
        }).join('');
        sel.innerHTML = emptyOpt + optionsHtml + `<option value="__ADD_NEW__">${escapeHtml(addLabel)}</option>`;
        sel.value = matchedValue;
        refreshPremiumSelect(sel);
    }

    function populateCategorySelect(selectedVal = 'Grocery', selectId = 'f-category') {
        populateTaxonomySelect({
            list: state.categories,
            selectedVal,
            defaultVal: 'Grocery',
            selectId,
            emptyLabel: '',
            addLabel: '+ New Category...'
        });
    }

    function populateBrandSelect(selectedVal = '', selectId = 'f-brand') {
        populateTaxonomySelect({
            list: state.brands,
            selectedVal,
            defaultVal: '',
            selectId,
            emptyLabel: '— No Brand —',
            addLabel: '+ New Brand...'
        });
    }

    const SHORT_CATEGORY_LABELS = {
        'Biscuits & Bakery': 'Biscuits',
        'Noodles & Pasta': 'Noodles',
        'Sauces & Spreads': 'Sauces',
        'Frozen Foods': 'Frozen',
        'Cooking Oils': 'Oils'
    };

    function getShortCategoryLabel(cat) {
        const clean = String(cat || 'General').trim();
        return SHORT_CATEGORY_LABELS[clean] || clean;
    }

    function renderCategoryPills() {
        const bar = document.getElementById('category-pills');
        if (!bar) return;
        const fixed = [
            { val: 'ALL', label: 'All' },
            { val: 'SL479', label: '🇱🇰 SL (479)' }
        ];
        const fixedHtml = fixed.map((item) => {
            const active = state.category === item.val ? 'active' : '';
            return `<button type="button" class="pill ${active}" data-cat="${escapeHtml(item.val)}" onclick="selectCategory(this.dataset.cat, this)">${item.label}</button>`;
        }).join('');
        const catHtml = state.categories.map((cat) => {
            const active = state.category === cat ? 'active' : '';
            const label = getShortCategoryLabel(cat);
            return `<button type="button" class="pill ${active}" data-cat="${escapeHtml(cat)}" onclick="selectCategory(this.dataset.cat, this)">${escapeHtml(label)}</button>`;
        }).join('');
        bar.innerHTML = fixedHtml + catHtml;
    }

    function toggleNewTaxonomyInput(kind, show, prefix = 'f') {
        const isBrand = kind === 'brand';
        const wrap = document.getElementById(`${prefix}-new-${kind}-wrap`);
        const input = document.getElementById(`${prefix}-new-${kind}-input`);
        if (!wrap) return;
        wrap.style.display = show ? 'flex' : 'none';
        if (show && input) {
            input.value = '';
            setTimeout(() => input.focus(), 40);
        } else {
            const sel = document.getElementById(`${prefix}-${kind}`);
            if (sel && sel.value === '__ADD_NEW__') {
                sel.value = isBrand ? '' : 'Grocery';
                refreshPremiumSelect(sel);
            }
        }
    }

    function confirmNewTaxonomy(kind, prefix = 'f') {
        const isBrand = kind === 'brand';
        const input = document.getElementById(`${prefix}-new-${kind}-input`);
        const raw = (input ? input.value : '').trim().replace(/\s+/g, ' ');
        if (raw.length < 2) {
            showToast(`${isBrand ? 'Brand' : 'Category'} name must be at least 2 characters.`, 'warn');
            if (input) input.focus();
            return null;
        }
        const list = isBrand ? state.brands : state.categories;
        const lsKey = isBrand ? LS_BRANDS_KEY : LS_CATS_KEY;
        const existing = list.find((item) => item.toLowerCase() === raw.toLowerCase());
        const finalVal = existing || raw;
        if (!existing) {
            const custom = getSavedCustomList(lsKey);
            custom.push(finalVal);
            localStorage.setItem(lsKey, JSON.stringify(custom));
            if (isBrand) mergeBrands([finalVal]);
            else mergeCategories([finalVal]);
        }
        if (isBrand) populateBrandSelect(finalVal, `${prefix}-brand`);
        else populateCategorySelect(finalVal, `${prefix}-category`);
        toggleNewTaxonomyInput(kind, false, prefix);
        showToast(existing ? `Selected existing ${kind} "${finalVal}"` : `Added new ${kind} "${finalVal}"`);
        return finalVal;
    }

    function resolveTaxonomyValue(kind, prefix = 'f', fallback = '') {
        const selEl = document.getElementById(`${prefix}-${kind}`);
        const wrap = document.getElementById(`${prefix}-new-${kind}-wrap`);
        const inp = document.getElementById(`${prefix}-new-${kind}-input`);
        let chosen = (selEl ? selEl.value : '').trim();
        if ((chosen === '__ADD_NEW__' || (wrap && wrap.style.display !== 'none')) && inp && inp.value.trim()) {
            chosen = confirmNewTaxonomy(kind, prefix) || inp.value.trim();
        }
        if (!chosen || chosen === '__ADD_NEW__') return fallback;
        return chosen;
    }

    window.toggleNewCategoryInput = (show, prefix = 'f') => toggleNewTaxonomyInput('category', show, prefix);
    window.handleCategorySelectChange = (val, prefix = 'f') => { if (val === '__ADD_NEW__') toggleNewTaxonomyInput('category', true, prefix); };
    window.confirmNewCategory = (prefix = 'f') => confirmNewTaxonomy('category', prefix);

    window.toggleNewBrandInput = (show, prefix = 'f') => toggleNewTaxonomyInput('brand', show, prefix);
    window.handleBrandSelectChange = (val, prefix = 'f') => { if (val === '__ADD_NEW__') toggleNewTaxonomyInput('brand', true, prefix); };
    window.confirmNewBrand = (prefix = 'f') => confirmNewTaxonomy('brand', prefix);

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
                        ? 'This barcode is not in SL Product Facts yet. Add it once so it is available across the public product database and 1-Way POS Sync API!'
                        : 'Be the first to contribute retail products with barcodes and photos.'}</p>
                    <button type="button" class="btn btn-primary" onclick="openAddModal('${isBarcodeQuery ? escapeHtml(q) : ''}')">
                        ${isBarcodeQuery ? `+ Add ${escapeHtml(q)}` : '+ Add Product'}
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
                : (String(p.source || '').toLowerCase().includes('pos') ? `<span class="badge badge-source">POS Sync</span>` : '');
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
                                   <span>No Photo</span>
                               </div>`
                        }
                    </div>
                    <div class="product-body">
                        <div class="product-meta-top">
                            <span class="product-brand">${escapeHtml(p.brand || 'No Brand')}</span>
                            <span class="product-cat" title="${escapeHtml(p.category || 'General')}">${escapeHtml(getShortCategoryLabel(p.category || 'General'))}</span>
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

    // ================= PRODUCT DETAIL, EDIT & REPORT =================
    function renderProductDetailModal(p) {
        if (!p) return;
        state.selectedProduct = p;

        document.getElementById('d-title').textContent = p.name;
        const img = safeImageUrl(p.image_url);
        const mrpDisplay = p.mrp ? `Rs. ${Number(p.mrp).toFixed(2)}` : '—';

        document.getElementById('detail-body').innerHTML = `
            <div class="detail-layout">
                <div class="detail-img-box">
                    ${img
                        ? `<img src="${escapeHtml(img)}" alt="${escapeHtml(p.name)}" />`
                        : `<div class="product-placeholder">
                               <svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>
                               <span>No Photo</span>
                           </div>`
                    }
                    <div class="barcode-visual">
                        ${generateBarcodeSvg(p.barcode)}
                        <span>${escapeHtml(p.barcode)}</span>
                    </div>
                </div>
                <div>
                    <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:10px;">
                        ${String(p.barcode).startsWith('479') ? '<span class="badge badge-sl">🇱🇰 SL GS1 (479)</span>' : ''}
                        ${p.verified ? '<span class="badge badge-verified">✓ Verified</span>' : '<span class="badge badge-source">Community</span>'}
                        <span class="badge badge-source">${escapeHtml(p.source || 'web')}</span>
                    </div>
                    <h3 style="margin:0 0 6px; font-size:1.25rem;">${escapeHtml(p.name)}</h3>
                    <p style="margin:0; color:var(--text-secondary); font-size:0.88rem;">
                        ${escapeHtml(p.description || 'Registered in SL Product Facts for POS auto-fill.')}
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
                            <small>Size / Weight</small>
                            <strong>${escapeHtml(p.size || '—')}</strong>
                        </div>
                        <div class="spec-item">
                            <small>POS Unit</small>
                            <strong>${escapeHtml(p.unit || 'Pcs')}</strong>
                        </div>
                        <div class="spec-item">
                            <small>MRP</small>
                            <strong>${escapeHtml(mrpDisplay)}</strong>
                        </div>
                        <div class="spec-item">
                            <small>Origin</small>
                            <strong>${escapeHtml(p.country || 'Sri Lanka')}</strong>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    window.openProductDetail = function openProductDetail(idx) {
        const p = state.products[idx];
        if (!p) return;
        renderProductDetailModal(p);
        window.openModal('detail-modal');
    };

    window.openEditFromDetail = function openEditFromDetail() {
        const p = state.selectedProduct;
        if (!p) return;

        state.editCompressedImageBlob = null;
        state.editCompressedImageExt = 'webp';
        state.editOrigBlob = null;
        state.editOrigExt = 'webp';
        if (state.editOrigImageUrl && state.editOrigImageUrl.startsWith('blob:')) {
            try { URL.revokeObjectURL(state.editOrigImageUrl); } catch (e) {}
        }
        state.editOrigImageUrl = safeImageUrl(p.image_url);
        state.editImageJobId += 1;
        state.editImagePromise = null;
        const fileInp = document.getElementById('e-image-file');
        if (fileInp) fileInp.value = '';

        document.getElementById('e-barcode').value = p.barcode || '';
        document.getElementById('e-name').value = p.name || '';
        document.getElementById('e-size').value = p.size || '';
        document.getElementById('e-mrp').value = (p.mrp !== null && p.mrp !== undefined && Number(p.mrp) > 0) ? String(p.mrp) : '';
        document.getElementById('e-country').value = p.country || 'Sri Lanka';
        document.getElementById('e-desc').value = p.description || '';

        const brandVal = String(p.brand || '').trim();
        if (brandVal && !state.brands.some(b => b.toLowerCase() === brandVal.toLowerCase())) {
            mergeBrands([brandVal]);
        }
        populateBrandSelect(brandVal, 'e-brand');
        window.toggleNewBrandInput(false, 'e');

        const catVal = p.category || 'General';
        if (catVal && !state.categories.some(c => c.toLowerCase() === catVal.toLowerCase())) {
            mergeCategories([catVal]);
        }
        populateCategorySelect(catVal, 'e-category');
        window.toggleNewCategoryInput(false, 'e');

        const unitSel = document.getElementById('e-unit');
        if (unitSel) {
            const targetUnit = String(p.unit || 'Pcs').trim();
            const hasOpt = Array.from(unitSel.options).some(o => o.value.toLowerCase() === targetUnit.toLowerCase());
            if (hasOpt) {
                unitSel.value = Array.from(unitSel.options).find(o => o.value.toLowerCase() === targetUnit.toLowerCase()).value;
            } else {
                unitSel.value = 'Pcs';
            }
            refreshPremiumSelect(unitSel);
        }

        const previewEl = document.getElementById('e-image-preview');
        const metaEl = document.getElementById('e-image-meta');
        const existingImg = safeImageUrl(p.image_url);
        if (previewEl) {
            previewEl.classList.remove('transparent-bg');
            previewEl.innerHTML = existingImg
                ? `<img src="${escapeHtml(existingImg)}" alt="${escapeHtml(p.name)}" />`
                : `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" style="color:var(--text-muted)"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>`;
        }
        if (metaEl) {
            metaEl.textContent = existingImg
                ? 'Keeps current photo if unchanged'
                : 'No photo • Tap to upload';
        }
        updatePhotoButtons('edit', { hasImage: Boolean(existingImg), canUndo: false });

        const btn = document.getElementById('e-submit-btn');
        if (btn) {
            btn.disabled = false;
            btn.textContent = 'Save Changes';
        }

        window.openModal('edit-modal');
        setTimeout(() => document.getElementById('e-name')?.focus(), 90);
    };

    window.submitEditProduct = async function submitEditProduct(e) {
        e.preventDefault();
        const p = state.selectedProduct;
        if (!p || !p.barcode) return;

        // Always enforce locked barcode from selectedProduct (never trust mutable input)
        const lockedBarcode = String(p.barcode).trim();
        const btn = document.getElementById('e-submit-btn');
        btn.disabled = true;
        btn.textContent = 'Saving...';

        try {
            if (state.editImagePromise) {
                btn.textContent = 'Processing photo...';
                await state.editImagePromise.catch(() => null);
            }
            let newImageUrl = null;
            if (state.editCompressedImageBlob) {
                btn.textContent = 'Uploading photo...';
                newImageUrl = await uploadProductImage(lockedBarcode, state.editCompressedImageBlob, state.editCompressedImageExt);
            }

            const chosenCategory = resolveTaxonomyValue('category', 'e', 'General');
            const cleanBrand = resolveTaxonomyValue('brand', 'e', '');

            const mrpVal = parseFloat(document.getElementById('e-mrp').value);
            const cleanName = document.getElementById('e-name').value.trim();
            const cleanSize = document.getElementById('e-size').value.trim();
            const cleanUnit = document.getElementById('e-unit').value || 'Pcs';
            const cleanDesc = document.getElementById('e-desc').value.trim();
            const cleanCountry = document.getElementById('e-country').value.trim() || 'Sri Lanka';
            const cleanMrp = Number.isFinite(mrpVal) && mrpVal > 0 ? mrpVal : null;

            btn.textContent = 'Updating...';
            let updatedProduct = null;

            try {
                const { data: rpcRes } = await supaFetch('/rest/v1/rpc/update_sl_product', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        p_barcode: lockedBarcode,
                        p_name: cleanName,
                        p_brand: cleanBrand,
                        p_category: chosenCategory,
                        p_size: cleanSize,
                        p_unit: cleanUnit,
                        p_description: cleanDesc,
                        p_image_url: newImageUrl,
                        p_mrp: cleanMrp,
                        p_country: cleanCountry
                    })
                });
                if (rpcRes && rpcRes.ok && rpcRes.product) {
                    updatedProduct = rpcRes.product;
                } else {
                    throw new Error((rpcRes && rpcRes.message) || 'Update rejected');
                }
            } catch (rpcErr) {
                // Fallback to direct PATCH if RLS permits, otherwise inform admin to run supabase-enable-edit.sql
                if (rpcErr.status === 404 || String(rpcErr.message || '').includes('PGRST202') || String(rpcErr.message || '').includes('update_sl_product')) {
                    const patchBody = {
                        name: cleanName,
                        brand: cleanBrand,
                        category: chosenCategory,
                        size: cleanSize,
                        unit: cleanUnit,
                        description: cleanDesc,
                        mrp: cleanMrp,
                        country: cleanCountry
                    };
                    if (newImageUrl) patchBody.image_url = newImageUrl;
                    const { data: patchRows } = await supaFetch(`/rest/v1/sl_products?barcode=eq.${encodeURIComponent(lockedBarcode)}`, {
                        method: 'PATCH',
                        headers: {
                            'Content-Type': 'application/json',
                            'Prefer': 'return=representation'
                        },
                        body: JSON.stringify(patchBody)
                    });
                    if (Array.isArray(patchRows) && patchRows.length > 0) {
                        updatedProduct = patchRows[0];
                    } else {
                        throw new Error('Edit permission not enabled in Supabase yet. Run sl-product-facts/supabase-enable-edit.sql in Supabase SQL Editor once.');
                    }
                } else {
                    throw rpcErr;
                }
            }

            const idx = state.products.findIndex(item => String(item.barcode) === lockedBarcode);
            if (idx !== -1) {
                state.products[idx] = updatedProduct;
            }
            renderProductDetailModal(updatedProduct);
            renderProducts();
            loadStats();
            loadCategoriesFromDB();
            window.closeModal('edit-modal');
            showToast(`Updated "${updatedProduct.name}"! New POS additions will receive these details.`);
        } catch (err) {
            showToast(`Update failed: ${err.message}`, 'error');
        } finally {
            btn.disabled = false;
            btn.textContent = 'Save Changes';
        }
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
        populateBrandSelect('', 'f-brand');
        populateCategorySelect('Grocery', 'f-category');
        refreshPremiumSelect(document.getElementById('f-unit'));
        window.toggleNewBrandInput(false, 'f');
        window.toggleNewCategoryInput(false, 'f');
        state.compressedImageBlob = null;
        state.addOrigBlob = null;
        if (state.addOrigPreviewUrl && state.addOrigPreviewUrl.startsWith('blob:')) {
            try { URL.revokeObjectURL(state.addOrigPreviewUrl); } catch (e) {}
        }
        state.addOrigPreviewUrl = '';
        state.addImageJobId += 1;
        state.addImagePromise = null;
        state.barcodeExists = false;
        document.getElementById('f-submit-btn').disabled = false;
        const fPreview = document.getElementById('f-image-preview');
        if (fPreview) {
            fPreview.classList.remove('transparent-bg');
            fPreview.innerHTML = `
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" style="color:var(--text-muted)"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
            `;
        }
        document.getElementById('f-image-meta').textContent = 'All photo formats (JPG, PNG, HEIC, WebP...) • Auto-compressed';
        updatePhotoButtons('add', { hasImage: false, canUndo: false });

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
                box.textContent = `Already exists: "${existing.name}" (${existing.brand || 'No brand'}). Duplicates blocked.`;
                return false;
            }
            state.barcodeExists = false;
            submitBtn.disabled = false;
            box.className = 'barcode-status-box ok';
            box.textContent = `Available! ${check.barcode}${check.isSL ? ' (SL 479)' : ''} — Ready to add.`;
            return true;
        } catch (err) {
            box.className = 'barcode-status-box err';
            box.textContent = `Could not check barcode: ${err.message}`;
            return false;
        }
    };

    function updatePhotoButtons(mode, { hasImage, canUndo }) {
        const prefix = mode === 'edit' ? 'e' : 'f';
        const aiBtn = document.getElementById(`${prefix}-ai-bg-btn`);
        const undoBtn = document.getElementById(`${prefix}-undo-bg-btn`);
        if (aiBtn) aiBtn.style.display = hasImage ? 'inline-flex' : 'none';
        if (undoBtn) undoBtn.style.display = canUndo ? 'inline-flex' : 'none';
    }

    const MAX_UPLOAD_IMAGE_BYTES = 900 * 1024; // Keep safely below Supabase 1 MB bucket limit
    const HEIC_TO_URLS = [
        'https://cdn.jsdelivr.net/npm/heic-to@1.6.7/dist/iife/heic-to.js',
        'https://unpkg.com/heic-to@1.6.7/dist/iife/heic-to.js'
    ];
    const UTIF_URLS = [
        'https://cdn.jsdelivr.net/npm/utif@3.1.0/UTIF.js',
        'https://unpkg.com/utif@3.1.0/UTIF.js'
    ];
    const HEIC_FTYP_BRANDS = new Set([
        'heic', 'heix', 'hevc', 'hevx', 'mif1', 'msf1', 'heim', 'heis', 'hevm', 'hevs', 'mif2'
    ]);
    const externalScriptCache = new Map();

    function loadExternalScript(cacheKey, urls, getExport) {
        const existing = getExport();
        if (existing) return Promise.resolve(existing);
        if (externalScriptCache.has(cacheKey)) return externalScriptCache.get(cacheKey);

        const promise = (async () => {
            let lastErr = null;
            for (const url of urls) {
                try {
                    await new Promise((resolve, reject) => {
                        const script = document.createElement('script');
                        script.src = url;
                        script.async = true;
                        script.crossOrigin = 'anonymous';
                        script.onload = () => resolve();
                        script.onerror = () => {
                            script.remove();
                            reject(new Error(`Failed to load ${url}`));
                        };
                        document.head.appendChild(script);
                    });
                    const exported = getExport();
                    if (exported) return exported;
                } catch (err) {
                    lastErr = err;
                }
            }
            externalScriptCache.delete(cacheKey);
            throw lastErr || new Error(`Unable to load ${cacheKey} decoder`);
        })();

        externalScriptCache.set(cacheKey, promise);
        return promise;
    }

    function getHeicToGlobal() {
        if (typeof window.HeicTo === 'function') return window.HeicTo;
        if (window.HeicTo && typeof window.HeicTo.default === 'function') return window.HeicTo.default;
        return null;
    }

    function ensureHeicDecoder() {
        return loadExternalScript('heic-to', HEIC_TO_URLS, getHeicToGlobal);
    }

    function ensureUtifDecoder() {
        return loadExternalScript('utif', UTIF_URLS, () => window.UTIF || null);
    }

    async function inspectImageBlob(blob) {
        const mime = String(blob.type || '').toLowerCase();
        const name = String(blob.name || '').toLowerCase();
        const headerBuf = await blob.slice(0, 64).arrayBuffer();
        const bytes = new Uint8Array(headerBuf);

        let isFtyp = false;
        let isHeicByBytes = false;
        if (bytes.length >= 12 && bytes[4] === 0x66 && bytes[5] === 0x74 && bytes[6] === 0x79 && bytes[7] === 0x70) {
            isFtyp = true;
            const readBrand = (offset) => {
                if (offset + 4 > bytes.length) return '';
                return String.fromCharCode(bytes[offset], bytes[offset + 1], bytes[offset + 2], bytes[offset + 3]).toLowerCase();
            };
            const major = readBrand(8);
            if (HEIC_FTYP_BRANDS.has(major)) isHeicByBytes = true;
            for (let off = 16; off + 4 <= bytes.length; off += 4) {
                if (HEIC_FTYP_BRANDS.has(readBrand(off))) {
                    isHeicByBytes = true;
                    break;
                }
            }
        }

        const isTiffByBytes = bytes.length >= 4 && (
            (bytes[0] === 0x49 && bytes[1] === 0x49 && bytes[2] === 0x2A && bytes[3] === 0x00) ||
            (bytes[0] === 0x4D && bytes[1] === 0x4D && bytes[2] === 0x00 && bytes[3] === 0x2A)
        );

        let isSvgByText = false;
        if (bytes.length >= 4) {
            const headText = new TextDecoder('utf-8', { fatal: false }).decode(bytes).trimStart().toLowerCase();
            if (headText.startsWith('<svg') || (headText.startsWith('<?xml') && (mime.includes('svg') || name.endsWith('.svg')))) {
                isSvgByText = true;
            }
        }

        const isHeic = isHeicByBytes ||
            /image\/hei[cf]/i.test(mime) ||
            /\.(heic|heif|hif)$/i.test(name);
        const isTiff = isTiffByBytes ||
            /image\/tif{1,2}/i.test(mime) ||
            /\.(tiff?|dng)$/i.test(name);
        const isSvg = isSvgByText || mime.includes('svg') || /\.svg$/i.test(name);

        return { mime, name, isFtyp, isHeic, isTiff, isSvg };
    }

    function loadImageElement(src, { isSvg = false, maxW = 720, maxH = 720 } = {}) {
        return new Promise((resolve, reject) => {
            const img = new Image();
            if (typeof src === 'string' && /^https?:\/\//i.test(src)) {
                img.crossOrigin = 'anonymous';
            }
            img.onerror = () => reject(new Error('Unsupported image format'));
            img.onload = () => {
                let w = img.naturalWidth || img.width || 0;
                let h = img.naturalHeight || img.height || 0;
                if ((!w || !h) && isSvg) {
                    w = maxW || 720;
                    h = maxH || 720;
                }
                if (!w || !h) {
                    reject(new Error('Image has empty dimensions'));
                    return;
                }
                resolve({
                    source: img,
                    width: w,
                    height: h,
                    cleanup: () => {}
                });
            };
            img.src = src;
        });
    }

    async function decodeBlobNatively(blob, maxW, maxH, isSvg = false) {
        if (!isSvg && typeof createImageBitmap === 'function') {
            let bitmap = null;
            try {
                try {
                    bitmap = await createImageBitmap(blob, { imageOrientation: 'from-image' });
                } catch (optErr) {
                    bitmap = await createImageBitmap(blob);
                }

                const origW = bitmap.width;
                const origH = bitmap.height;
                if (!origW || !origH) {
                    bitmap.close();
                    throw new Error('Empty image dimensions');
                }

                // Downsample huge camera photos (e.g., 48MP/108MP) in native memory before canvas draw
                if (origW > maxW * 2 || origH > maxH * 2) {
                    const ratio = Math.min(maxW / origW, maxH / origH, 1);
                    const targetW = Math.max(1, Math.round(origW * ratio));
                    const targetH = Math.max(1, Math.round(origH * ratio));
                    try {
                        const resized = await createImageBitmap(bitmap, {
                            resizeWidth: targetW,
                            resizeHeight: targetH,
                            resizeQuality: 'high'
                        });
                        bitmap.close();
                        return {
                            source: resized,
                            width: resized.width || targetW,
                            height: resized.height || targetH,
                            cleanup: () => { try { resized.close(); } catch (e) {} }
                        };
                    } catch (resizeErr) {
                        // Fall through with original bitmap for canvas downscaling
                    }
                }

                return {
                    source: bitmap,
                    width: origW,
                    height: origH,
                    cleanup: () => { try { bitmap.close(); } catch (e) {} }
                };
            } catch (bitmapErr) {
                if (bitmap) {
                    try { bitmap.close(); } catch (e) {}
                }
            }
        }

        const objUrl = URL.createObjectURL(blob);
        try {
            const loaded = await loadImageElement(objUrl, { isSvg, maxW, maxH });
            const origCleanup = loaded.cleanup;
            loaded.cleanup = () => {
                origCleanup();
                try { URL.revokeObjectURL(objUrl); } catch (e) {}
            };
            return loaded;
        } catch (err) {
            try { URL.revokeObjectURL(objUrl); } catch (e) {}
            throw err;
        }
    }

    async function decodeHeicBlob(blob, maxW, maxH, onStatus) {
        if (onStatus) onStatus('Converting HEIC / iPhone photo...');
        const heicTo = await ensureHeicDecoder();

        if (typeof createImageBitmap === 'function') {
            try {
                const bitmap = await heicTo({ blob, type: 'bitmap' });
                if (bitmap && bitmap.width && bitmap.height) {
                    if (bitmap.width > maxW * 2 || bitmap.height > maxH * 2) {
                        const ratio = Math.min(maxW / bitmap.width, maxH / bitmap.height, 1);
                        const targetW = Math.max(1, Math.round(bitmap.width * ratio));
                        const targetH = Math.max(1, Math.round(bitmap.height * ratio));
                        try {
                            const resized = await createImageBitmap(bitmap, {
                                resizeWidth: targetW,
                                resizeHeight: targetH,
                                resizeQuality: 'high'
                            });
                            bitmap.close();
                            return {
                                source: resized,
                                width: resized.width || targetW,
                                height: resized.height || targetH,
                                cleanup: () => { try { resized.close(); } catch (e) {} }
                            };
                        } catch (resizeErr) {
                            // Keep full bitmap and downscale via canvas
                        }
                    }
                    return {
                        source: bitmap,
                        width: bitmap.width,
                        height: bitmap.height,
                        cleanup: () => { try { bitmap.close(); } catch (e) {} }
                    };
                }
            } catch (bitmapModeErr) {
                // Fall through to Blob-based conversion below
            }
        }

        const convertedBlob = await heicTo({ blob, type: 'image/png' }).catch(() => heicTo({ blob, type: 'image/jpeg', quality: 0.92 }));
        return decodeBlobNatively(convertedBlob, maxW, maxH, false);
    }

    async function decodeTiffBlob(blob, onStatus) {
        if (onStatus) onStatus('Decoding TIFF photo...');
        const UTIF = await ensureUtifDecoder();
        const buf = await blob.arrayBuffer();
        const ifds = UTIF.decode(buf);
        if (!Array.isArray(ifds) || ifds.length === 0) {
            throw new Error('Unable to read TIFF image');
        }

        const candidates = [...ifds].sort((a, b) => (Number(b.width || 0) * Number(b.height || 0)) - (Number(a.width || 0) * Number(a.height || 0)));
        let decodedIfd = null;
        let rgba = null;
        for (const ifd of candidates) {
            try {
                UTIF.decodeImage(buf, ifd);
                if (ifd.width > 0 && ifd.height > 0) {
                    const pixels = UTIF.toRGBA8(ifd);
                    if (pixels && pixels.length === ifd.width * ifd.height * 4) {
                        decodedIfd = ifd;
                        rgba = pixels;
                        break;
                    }
                }
            } catch (e) {}
        }

        if (!decodedIfd || !rgba) {
            throw new Error('Unsupported TIFF / RAW compression');
        }

        const rawW = decodedIfd.width;
        const rawH = decodedIfd.height;
        const rawCanvas = document.createElement('canvas');
        rawCanvas.width = rawW;
        rawCanvas.height = rawH;
        const rawCtx = rawCanvas.getContext('2d');
        const imgData = rawCtx.createImageData(rawW, rawH);
        imgData.data.set(new Uint8ClampedArray(rgba));
        rawCtx.putImageData(imgData, 0, 0);

        const orientation = Number(decodedIfd.t274 && decodedIfd.t274[0]) || 1;
        if (orientation <= 1 || orientation > 8) {
            return {
                source: rawCanvas,
                width: rawW,
                height: rawH,
                cleanup: () => { rawCanvas.width = 1; rawCanvas.height = 1; }
            };
        }

        const swapAxes = orientation >= 5 && orientation <= 8;
        const outCanvas = document.createElement('canvas');
        outCanvas.width = swapAxes ? rawH : rawW;
        outCanvas.height = swapAxes ? rawW : rawH;
        const outCtx = outCanvas.getContext('2d');
        switch (orientation) {
            case 2: outCtx.transform(-1, 0, 0, 1, rawW, 0); break;
            case 3: outCtx.transform(-1, 0, 0, -1, rawW, rawH); break;
            case 4: outCtx.transform(1, 0, 0, -1, 0, rawH); break;
            case 5: outCtx.transform(0, 1, 1, 0, 0, 0); break;
            case 6: outCtx.transform(0, 1, -1, 0, rawH, 0); break;
            case 7: outCtx.transform(0, -1, -1, 0, rawH, rawW); break;
            case 8: outCtx.transform(0, -1, 1, 0, 0, rawW); break;
        }
        outCtx.drawImage(rawCanvas, 0, 0);
        rawCanvas.width = 1;
        rawCanvas.height = 1;

        return {
            source: outCanvas,
            width: outCanvas.width,
            height: outCanvas.height,
            cleanup: () => { outCanvas.width = 1; outCanvas.height = 1; }
        };
    }

    async function decodeImageInput(srcOrFile, maxW, maxH, onStatus) {
        if (typeof srcOrFile === 'string') {
            return loadImageElement(srcOrFile, { maxW, maxH });
        }

        if (!(srcOrFile instanceof Blob)) {
            throw new Error('Invalid image input');
        }

        const info = await inspectImageBlob(srcOrFile);
        if (/^(video|audio)\//i.test(info.mime) || info.mime === 'application/pdf') {
            throw new Error('Please choose a photo/image file (videos and PDFs are not supported)');
        }

        if (info.isTiff) {
            return decodeTiffBlob(srcOrFile, onStatus);
        }

        try {
            return await decodeBlobNatively(srcOrFile, maxW, maxH, info.isSvg);
        } catch (nativeErr) {
            if (info.isHeic || info.isFtyp) {
                try {
                    return await decodeHeicBlob(srcOrFile, maxW, maxH, onStatus);
                } catch (heicErr) {
                    throw new Error(`Could not decode HEIC/HEIF photo (${heicErr?.message || heicErr || 'check internet connection'})`);
                }
            }

            // Final fallback for mislabeled HEIC/HEIF files
            if (info.mime === '' || info.mime === 'application/octet-stream') {
                try {
                    const heicTo = await ensureHeicDecoder();
                    if (typeof heicTo.isHeic === 'function' && await heicTo.isHeic(srcOrFile)) {
                        return await decodeHeicBlob(srcOrFile, maxW, maxH, onStatus);
                    }
                } catch (e) {}
            }

            throw nativeErr;
        }
    }

    function drawResizedToCanvas(source, srcW, srcH, maxW, maxH, preserveAlpha) {
        const ratio = Math.min(maxW / srcW, maxH / srcH, 1);
        const targetW = Math.max(1, Math.round(srcW * ratio));
        const targetH = Math.max(1, Math.round(srcH * ratio));

        let currentSource = source;
        let curW = srcW;
        let curH = srcH;
        const tempCanvases = [];

        // Progressive downscaling avoids jagged text on high-MP phone photos without giant intermediate canvases
        if (curW > targetW * 2.5 || curH > targetH * 2.5) {
            const firstCap = Math.max(targetW * 2, 1440);
            const firstScale = Math.min(0.5, firstCap / Math.max(curW, curH));
            let nextW = Math.max(targetW, Math.round(curW * firstScale));
            let nextH = Math.max(targetH, Math.round(curH * firstScale));

            while (nextW > targetW * 1.4 || nextH > targetH * 1.4) {
                const stepCanvas = document.createElement('canvas');
                stepCanvas.width = nextW;
                stepCanvas.height = nextH;
                const stepCtx = stepCanvas.getContext('2d');
                stepCtx.imageSmoothingEnabled = true;
                stepCtx.imageSmoothingQuality = 'high';
                stepCtx.drawImage(currentSource, 0, 0, nextW, nextH);
                tempCanvases.push(stepCanvas);
                currentSource = stepCanvas;
                curW = nextW;
                curH = nextH;
                if (curW <= targetW * 2 && curH <= targetH * 2) break;
                nextW = Math.max(targetW, Math.round(curW * 0.5));
                nextH = Math.max(targetH, Math.round(curH * 0.5));
            }
        }

        const canvas = document.createElement('canvas');
        canvas.width = targetW;
        canvas.height = targetH;
        const ctx = canvas.getContext('2d');
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        if (!preserveAlpha) {
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(0, 0, targetW, targetH);
        } else {
            ctx.clearRect(0, 0, targetW, targetH);
        }
        ctx.drawImage(currentSource, 0, 0, targetW, targetH);

        for (const tc of tempCanvases) {
            tc.width = 1;
            tc.height = 1;
        }

        return { canvas, width: targetW, height: targetH };
    }

    function canvasHasTransparency(canvas) {
        try {
            const ctx = canvas.getContext('2d', { willReadFrequently: true });
            const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
            for (let i = 3; i < data.length; i += 16) {
                if (data[i] < 250) return true;
            }
        } catch (e) {}
        return false;
    }

    function canvasToTypedBlob(canvas, mime, quality) {
        return new Promise((resolve) => {
            try {
                canvas.toBlob((blob) => {
                    if (blob && blob.type === mime) {
                        resolve(blob);
                    } else {
                        resolve(null);
                    }
                }, mime, quality);
            } catch (e) {
                resolve(null);
            }
        });
    }

    function flattenCanvasToWhite(sourceCanvas) {
        const flat = document.createElement('canvas');
        flat.width = sourceCanvas.width;
        flat.height = sourceCanvas.height;
        const ctx = flat.getContext('2d');
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, flat.width, flat.height);
        ctx.drawImage(sourceCanvas, 0, 0);
        return flat;
    }

    function scaleCanvas(sourceCanvas, scale, opaqueWhite = false) {
        const c = document.createElement('canvas');
        c.width = Math.max(1, Math.round(sourceCanvas.width * scale));
        c.height = Math.max(1, Math.round(sourceCanvas.height * scale));
        const ctx = c.getContext('2d');
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        if (opaqueWhite) {
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(0, 0, c.width, c.height);
        }
        ctx.drawImage(sourceCanvas, 0, 0, c.width, c.height);
        return c;
    }

    async function encodeCanvasWithinLimit(canvas, initialQuality, preserveAlpha, maxBytes = MAX_UPLOAD_IMAGE_BYTES) {
        const hasAlpha = preserveAlpha && canvasHasTransparency(canvas);
        const qualitySteps = [initialQuality, 0.72, 0.60, 0.48, 0.36].filter((q, idx, arr) => q > 0 && arr.indexOf(q) === idx);

        // 1. Try WebP across quality steps
        for (const q of qualitySteps) {
            const webpBlob = await canvasToTypedBlob(canvas, 'image/webp', q);
            if (!webpBlob) break; // Browser cannot encode WebP natively
            if (webpBlob.size <= maxBytes) {
                return { blob: webpBlob, ext: 'webp', width: canvas.width, height: canvas.height };
            }
        }

        // 2. If transparent & WebP unavailable or still too large, try PNG (or scaled WebP/PNG)
        if (hasAlpha) {
            const pngBlob = await canvasToTypedBlob(canvas, 'image/png');
            if (pngBlob && pngBlob.size <= maxBytes) {
                return { blob: pngBlob, ext: 'png', width: canvas.width, height: canvas.height };
            }
        }

        // 3. Fallback to JPEG across quality steps (for browsers without WebP encode, e.g. older Safari)
        let jpegSource = hasAlpha ? flattenCanvasToWhite(canvas) : canvas;
        try {
            for (const q of qualitySteps) {
                const jpgBlob = await canvasToTypedBlob(jpegSource, 'image/jpeg', q);
                if (jpgBlob && jpgBlob.size <= maxBytes) {
                    return { blob: jpgBlob, ext: 'jpg', width: jpegSource.width, height: jpegSource.height };
                }
            }
        } finally {
            if (jpegSource !== canvas) {
                jpegSource.width = 1;
                jpegSource.height = 1;
            }
        }

        // 4. Dimension step-down safety loop to guarantee output fits under Supabase's 1 MB limit
        for (const scale of [0.75, 0.55, 0.40]) {
            const scaled = scaleCanvas(canvas, scale, !hasAlpha);
            try {
                const webpScaled = await canvasToTypedBlob(scaled, 'image/webp', 0.68);
                if (webpScaled && webpScaled.size <= maxBytes) {
                    return { blob: webpScaled, ext: 'webp', width: scaled.width, height: scaled.height };
                }
                const jpgScaled = await canvasToTypedBlob(hasAlpha ? flattenCanvasToWhite(scaled) : scaled, 'image/jpeg', 0.68);
                if (jpgScaled && jpgScaled.size <= maxBytes) {
                    return { blob: jpgScaled, ext: 'jpg', width: scaled.width, height: scaled.height };
                }
            } finally {
                scaled.width = 1;
                scaled.height = 1;
            }
        }

        throw new Error('Image could not be compressed below 1 MB');
    }

    async function processSelectedImage(fileOrBlob, mode = 'add') {
        if (!fileOrBlob) return;

        const isEdit = mode === 'edit';
        const jobKey = isEdit ? 'editImageJobId' : 'addImageJobId';
        const promiseKey = isEdit ? 'editImagePromise' : 'addImagePromise';
        const jobId = ++state[jobKey];

        const cfg = getConfig();
        const metaEl = document.getElementById(isEdit ? 'e-image-meta' : 'f-image-meta');
        const previewEl = document.getElementById(isEdit ? 'e-image-preview' : 'f-image-preview');
        const setStatus = (msg) => {
            if (state[jobKey] === jobId && metaEl) metaEl.textContent = msg;
        };

        setStatus('Reading photo...');

        const task = (async () => {
            try {
                const compressed = await compressImageSource(
                    fileOrBlob,
                    cfg.IMAGE_MAX_WIDTH,
                    cfg.IMAGE_MAX_HEIGHT,
                    cfg.IMAGE_QUALITY,
                    true,
                    { onStatus: setStatus, maxBytes: MAX_UPLOAD_IMAGE_BYTES }
                );
                if (state[jobKey] !== jobId) return;

                const objUrl = URL.createObjectURL(compressed.blob);
                if (isEdit) {
                    if (state.editOrigImageUrl && state.editOrigImageUrl.startsWith('blob:')) {
                        try { URL.revokeObjectURL(state.editOrigImageUrl); } catch (e) {}
                    }
                    state.editCompressedImageBlob = compressed.blob;
                    state.editCompressedImageExt = compressed.ext;
                    state.editOrigBlob = compressed.blob;
                    state.editOrigExt = compressed.ext;
                    state.editOrigImageUrl = objUrl;
                } else {
                    if (state.addOrigPreviewUrl && state.addOrigPreviewUrl.startsWith('blob:')) {
                        try { URL.revokeObjectURL(state.addOrigPreviewUrl); } catch (e) {}
                    }
                    state.compressedImageBlob = compressed.blob;
                    state.compressedImageExt = compressed.ext;
                    state.addOrigBlob = compressed.blob;
                    state.addOrigExt = compressed.ext;
                    state.addOrigPreviewUrl = objUrl;
                }
                const kb = (compressed.blob.size / 1024).toFixed(1);
                if (metaEl) metaEl.textContent = `Ready: ${compressed.width}×${compressed.height}px (${kb} KB ${compressed.ext.toUpperCase()})`;
                if (previewEl) {
                    previewEl.classList.remove('transparent-bg');
                    previewEl.innerHTML = `<img src="${objUrl}" alt="Preview" />`;
                }
                updatePhotoButtons(mode, { hasImage: true, canUndo: false });
            } catch (err) {
                if (state[jobKey] !== jobId) return;
                const msg = err?.message || 'Unsupported image format';
                if (metaEl) metaEl.textContent = `Image error: ${msg}`;
                if (isEdit) state.editCompressedImageBlob = null;
                else state.compressedImageBlob = null;
                updatePhotoButtons(mode, { hasImage: false, canUndo: false });
                showToast(`Photo error: ${msg}`, 'error');
            } finally {
                if (state[promiseKey] === task) {
                    state[promiseKey] = null;
                }
            }
        })();

        state[promiseKey] = task;
        return task;
    }

    window.prepareNativeCamera = function prepareNativeCamera(mode = 'add') {
        const inputEl = document.getElementById(mode === 'edit' ? 'e-camera-capture' : 'f-camera-capture');
        if (inputEl) inputEl.value = '';
    };

    window.handleImageSelected = async function handleImageSelected(inputEl, mode = 'add') {
        const file = inputEl && inputEl.files && inputEl.files[0];
        if (!file) return;
        try {
            await processSelectedImage(file, mode);
        } finally {
            if (inputEl) inputEl.value = '';
        }
    };

    function bindImageDropzone(dropzoneId, mode) {
        const dz = document.getElementById(dropzoneId);
        if (!dz || dz.dataset.dropBound === '1') return;
        dz.dataset.dropBound = '1';

        const prevent = (ev) => {
            ev.preventDefault();
            ev.stopPropagation();
        };
        dz.addEventListener('dragenter', (ev) => {
            prevent(ev);
            dz.classList.add('drag-over');
        });
        dz.addEventListener('dragover', (ev) => {
            prevent(ev);
            dz.classList.add('drag-over');
        });
        dz.addEventListener('dragleave', (ev) => {
            prevent(ev);
            if (!dz.contains(ev.relatedTarget)) dz.classList.remove('drag-over');
        });
        dz.addEventListener('drop', (ev) => {
            prevent(ev);
            dz.classList.remove('drag-over');
            const file = ev.dataTransfer && ev.dataTransfer.files && ev.dataTransfer.files[0];
            if (file) processSelectedImage(file, mode);
        });
    }

    async function compressImageSource(srcOrFile, maxW, maxH, quality, preserveAlpha = true, options = {}) {
        const onStatus = options.onStatus;
        const maxBytes = options.maxBytes || MAX_UPLOAD_IMAGE_BYTES;
        if (onStatus) onStatus('Decoding photo...');

        const decoded = await decodeImageInput(srcOrFile, maxW, maxH, onStatus);
        let canvas = null;
        try {
            if (onStatus) onStatus('Compressing image...');
            const resized = drawResizedToCanvas(decoded.source, decoded.width, decoded.height, maxW, maxH, preserveAlpha);
            canvas = resized.canvas;
            return await encodeCanvasWithinLimit(canvas, quality, preserveAlpha, maxBytes);
        } finally {
            try { decoded.cleanup(); } catch (e) {}
            if (canvas) {
                canvas.width = 1;
                canvas.height = 1;
            }
        }
    }

    function compressImageFile(file, maxW, maxH, quality) {
        return compressImageSource(file, maxW, maxH, quality, true);
    }

    // ================= AI BACKGROUND REMOVAL (BRIA RMBG-1.4 + SMART OFFLINE CUTOUT) =================
    async function removeImageBackgroundAI(imageInput) {
        if (!imageInput) throw new Error('No image data provided.');

        const prepareImageForAI = (srcUrl, maxDim = 1080) => new Promise((resolve, reject) => {
            const img = new Image();
            if (typeof srcUrl === 'string' && /^https?:\/\//i.test(srcUrl)) {
                img.crossOrigin = 'anonymous';
            }
            img.onload = () => {
                try {
                    const origW = img.naturalWidth || img.width;
                    const origH = img.naturalHeight || img.height;
                    const scale = (origW > maxDim || origH > maxDim) ? Math.min(maxDim / origW, maxDim / origH) : 1;
                    const w = Math.max(1, Math.round(origW * scale));
                    const h = Math.max(1, Math.round(origH * scale));
                    const c = document.createElement('canvas');
                    c.width = w;
                    c.height = h;
                    c.getContext('2d').drawImage(img, 0, 0, w, h);
                    resolve(c.toDataURL('image/png'));
                } catch (err) {
                    reject(err);
                }
            };
            img.onerror = () => reject(new Error('Unable to read image for background removal.'));
            img.src = srcUrl;
        });

        const trimTransparentCutout = (cutoutDataUrl, maxDim = 1080) => new Promise((resolve) => {
            const img = new Image();
            img.onload = () => {
                try {
                    const origW = img.naturalWidth || img.width;
                    const origH = img.naturalHeight || img.height;
                    const c = document.createElement('canvas');
                    c.width = origW;
                    c.height = origH;
                    const ctx = c.getContext('2d', { willReadFrequently: true });
                    ctx.drawImage(img, 0, 0, origW, origH);
                    const px = ctx.getImageData(0, 0, origW, origH).data;

                    let minX = origW, minY = origH, maxX = -1, maxY = -1;
                    for (let y = 0; y < origH; y++) {
                        const rowOff = y * origW;
                        for (let x = 0; x < origW; x++) {
                            if (px[(rowOff + x) * 4 + 3] > 14) {
                                if (x < minX) minX = x;
                                if (x > maxX) maxX = x;
                                if (y < minY) minY = y;
                                if (y > maxY) maxY = y;
                            }
                        }
                    }
                    if (maxX <= minX || maxY <= minY) {
                        resolve(cutoutDataUrl);
                        return;
                    }
                    const cropW = maxX - minX + 1;
                    const cropH = maxY - minY + 1;
                    const pad = Math.round(Math.max(cropW, cropH) * 0.04);
                    const outW0 = cropW + pad * 2;
                    const outH0 = cropH + pad * 2;
                    const scale = (outW0 > maxDim || outH0 > maxDim) ? Math.min(maxDim / outW0, maxDim / outH0) : 1;
                    const outC = document.createElement('canvas');
                    outC.width = Math.max(1, Math.round(outW0 * scale));
                    outC.height = Math.max(1, Math.round(outH0 * scale));
                    outC.getContext('2d').drawImage(
                        c, minX, minY, cropW, cropH,
                        Math.round(pad * scale), Math.round(pad * scale),
                        Math.round(cropW * scale), Math.round(cropH * scale)
                    );
                    resolve(outC.toDataURL('image/png'));
                } catch (e) {
                    resolve(cutoutDataUrl);
                }
            };
            img.onerror = () => resolve(cutoutDataUrl);
            img.src = cutoutDataUrl;
        });

        let dataUrl = '';
        if (typeof imageInput === 'string' && imageInput.startsWith('data:image/')) {
            dataUrl = imageInput;
        } else if (imageInput instanceof Blob || imageInput instanceof File) {
            dataUrl = await new Promise((resolve, reject) => {
                const r = new FileReader();
                r.onload = (e) => resolve(e.target.result);
                r.onerror = () => reject(new Error('Failed to read image file.'));
                r.readAsDataURL(imageInput);
            });
        } else if (typeof imageInput === 'string') {
            try {
                const resp = await fetch(imageInput, { mode: 'cors' });
                if (resp.ok) {
                    const b = await resp.blob();
                    dataUrl = await new Promise((resolve, reject) => {
                        const r = new FileReader();
                        r.onload = (e) => resolve(e.target.result);
                        r.onerror = () => reject(new Error('Failed to convert image.'));
                        r.readAsDataURL(b);
                    });
                } else {
                    dataUrl = imageInput;
                }
            } catch (e) {
                dataUrl = imageInput;
            }
        }

        const preparedDataUrl = await prepareImageForAI(dataUrl, 1080).catch(() => dataUrl);
        const timeoutMs = 25000;

        // 1. Try local background-removal proxy if served alongside a backend (/api/remove-bg-ai)
        if (window.location && /^https?:$/i.test(window.location.protocol)) {
            try {
                const ac = new AbortController();
                const t = setTimeout(() => ac.abort(), timeoutMs);
                try {
                    const proxyRes = await fetch('/api/remove-bg-ai', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ image: preparedDataUrl, timeoutMs }),
                        signal: ac.signal
                    });
                    if (proxyRes.ok) {
                        const j = await proxyRes.json().catch(() => null);
                        if (j && j.success && j.image && j.image.startsWith('data:image/')) {
                            return { dataUrl: await trimTransparentCutout(j.image, 1080), engine: 'BRIA RMBG-1.4 AI' };
                        }
                    }
                } finally {
                    clearTimeout(t);
                }
            } catch (e) {}
        }

        // 2. Direct browser BRIA RMBG-1.4 Hugging Face Space (Gradio 5 API)
        if (preparedDataUrl.startsWith('data:image/')) {
            try {
                const HF_BASE = 'https://briaai-bria-rmbg-1-4.hf.space';
                const ac = new AbortController();
                const t = setTimeout(() => ac.abort(), timeoutMs);
                try {
                    const parts = preparedDataUrl.split(',');
                    const mime = parts[0].match(/:(.*?);/)?.[1] || 'image/png';
                    const bin = atob(parts[1]);
                    const bytes = new Uint8Array(bin.length);
                    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
                    const fd = new FormData();
                    fd.append('files', new Blob([bytes], { type: mime }), 'product.png');
                    const upRes = await fetch(`${HF_BASE}/gradio_api/upload`, { method: 'POST', body: fd, signal: ac.signal });
                    if (upRes.ok) {
                        const upJson = await upRes.json();
                        const filePath = Array.isArray(upJson) ? upJson[0] : null;
                        if (filePath) {
                            const callRes = await fetch(`${HF_BASE}/gradio_api/call/run`, {
                                method: 'POST',
                                headers: { 'Content-Type': 'application/json' },
                                body: JSON.stringify({ data: [{ path: filePath, meta: { _type: 'gradio.FileData' } }] }),
                                signal: ac.signal
                            });
                            if (callRes.ok) {
                                const callJson = await callRes.json();
                                if (callJson && callJson.event_id) {
                                    const sseRes = await fetch(`${HF_BASE}/gradio_api/call/run/${encodeURIComponent(callJson.event_id)}`, { signal: ac.signal });
                                    if (sseRes.ok) {
                                        const sseText = await sseRes.text();
                                        let resultUrl = null;
                                        let lastEv = '';
                                        for (const line of sseText.split(/\r?\n/)) {
                                            if (line.startsWith('event:')) lastEv = line.slice(6).trim();
                                            else if (line.startsWith('data:') && lastEv === 'complete') {
                                                const parsed = JSON.parse(line.slice(5).trim());
                                                const first = Array.isArray(parsed) ? parsed[0] : null;
                                                const cand = Array.isArray(first) ? first[0] : first;
                                                resultUrl = cand?.url || (cand?.path ? `${HF_BASE}/gradio_api/file=${cand.path}` : null);
                                                break;
                                            }
                                        }
                                        if (resultUrl) {
                                            const imgRes = await fetch(resultUrl, { signal: ac.signal });
                                            if (imgRes.ok) {
                                                const resBlob = await imgRes.blob();
                                                const cutoutDataUrl = await new Promise((resolve) => {
                                                    const r = new FileReader();
                                                    r.onloadend = () => resolve(r.result);
                                                    r.readAsDataURL(resBlob);
                                                });
                                                return { dataUrl: await trimTransparentCutout(cutoutDataUrl, 1080), engine: 'BRIA RMBG-1.4 AI' };
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                } finally {
                    clearTimeout(t);
                }
            } catch (e) {}
        }

        // 3. Offline Smart Cutout Fallback (Canvas Border BFS Flood-Fill + Edge Feathering)
        const localCutout = await new Promise((resolve, reject) => {
            const img = new Image();
            if (/^https?:\/\//i.test(preparedDataUrl)) img.crossOrigin = 'anonymous';
            img.onload = () => {
                try {
                    const canvas = document.createElement('canvas');
                    const ctx = canvas.getContext('2d', { willReadFrequently: true });
                    const origW = img.naturalWidth || img.width;
                    const origH = img.naturalHeight || img.height;
                    const scale = (origW > 900 || origH > 900) ? Math.min(900 / origW, 900 / origH) : 1;
                    const w = Math.max(1, Math.round(origW * scale));
                    const h = Math.max(1, Math.round(origH * scale));
                    canvas.width = w;
                    canvas.height = h;
                    ctx.drawImage(img, 0, 0, w, h);

                    const imgData = ctx.getImageData(0, 0, w, h);
                    const pixels = imgData.data;
                    const total = w * h;
                    const colorDist = (r1, g1, b1, r2, g2, b2) => {
                        const dr = r1 - r2, dg = g1 - g2, db = b1 - b2;
                        return Math.sqrt((dr * dr * 0.299) + (dg * dg * 0.587) + (db * db * 0.114));
                    };

                    const samples = [];
                    const step = Math.max(1, Math.floor(Math.min(w, h) / 60));
                    const addSample = (pxIdx) => {
                        if (pixels[pxIdx + 3] < 20) return;
                        const r = pixels[pxIdx], g = pixels[pxIdx + 1], b = pixels[pxIdx + 2];
                        for (let i = 0; i < samples.length; i++) {
                            if (colorDist(r, g, b, samples[i].r, samples[i].g, samples[i].b) < 16) {
                                samples[i].r = (samples[i].r * samples[i].n + r) / (samples[i].n + 1);
                                samples[i].g = (samples[i].g * samples[i].n + g) / (samples[i].n + 1);
                                samples[i].b = (samples[i].b * samples[i].n + b) / (samples[i].n + 1);
                                samples[i].n++;
                                return;
                            }
                        }
                        samples.push({ r, g, b, n: 1 });
                    };
                    for (let x = 0; x < w; x += step) {
                        addSample(x * 4);
                        addSample(((h - 1) * w + x) * 4);
                    }
                    for (let y = 0; y < h; y += step) {
                        addSample((y * w) * 4);
                        addSample((y * w + (w - 1)) * 4);
                    }
                    samples.sort((a, b) => b.n - a.n);
                    const bgPalette = samples.slice(0, 3);
                    if (!bgPalette.length) {
                        resolve(canvas.toDataURL('image/png'));
                        return;
                    }

                    const tolerance = 28;
                    const minBgDist = (r, g, b) => {
                        let best = 999;
                        for (let i = 0; i < bgPalette.length; i++) {
                            const d = colorDist(r, g, b, bgPalette[i].r, bgPalette[i].g, bgPalette[i].b);
                            if (d < best) best = d;
                        }
                        return best;
                    };

                    const mask = new Uint8Array(total).fill(255);
                    const visited = new Uint8Array(total);
                    const queue = new Int32Array(total);
                    let head = 0, tail = 0;
                    const trySeed = (idx) => {
                        if (visited[idx]) return;
                        const p = idx * 4;
                        if (pixels[p + 3] < 20 || minBgDist(pixels[p], pixels[p + 1], pixels[p + 2]) <= tolerance) {
                            visited[idx] = 1;
                            queue[tail++] = idx;
                        }
                    };
                    for (let x = 0; x < w; x++) { trySeed(x); trySeed((h - 1) * w + x); }
                    for (let y = 0; y < h; y++) { trySeed(y * w); trySeed(y * w + (w - 1)); }
                    while (head < tail) {
                        const curr = queue[head++];
                        mask[curr] = 0;
                        const cx = curr % w, cy = Math.floor(curr / w);
                        if (cx > 0) trySeed(curr - 1);
                        if (cx < w - 1) trySeed(curr + 1);
                        if (cy > 0) trySeed(curr - w);
                        if (cy < h - 1) trySeed(curr + w);
                    }

                    const featherRadius = 2;
                    const softMask = new Uint8Array(mask);
                    for (let y = featherRadius; y < h - featherRadius; y++) {
                        for (let x = featherRadius; x < w - featherRadius; x++) {
                            const idx = y * w + x;
                            if (mask[idx] === 255) {
                                let bgHits = 0, totalChecks = 0;
                                for (let dy = -featherRadius; dy <= featherRadius; dy++) {
                                    for (let dx = -featherRadius; dx <= featherRadius; dx++) {
                                        if (dx === 0 && dy === 0) continue;
                                        totalChecks++;
                                        if (mask[(y + dy) * w + (x + dx)] === 0) bgHits++;
                                    }
                                }
                                if (bgHits > 0) {
                                    const p = idx * 4;
                                    const dist = minBgDist(pixels[p], pixels[p + 1], pixels[p + 2]);
                                    const colorWeight = Math.min(1, Math.max(0, (dist - tolerance * 0.6) / (tolerance * 0.9)));
                                    const edgeWeight = 1 - (bgHits / totalChecks) * 0.55;
                                    softMask[idx] = Math.round(Math.min(1, Math.max(0.15, colorWeight * 0.65 + edgeWeight * 0.35)) * 255);
                                }
                            }
                        }
                    }
                    for (let i = 0; i < total; i++) {
                        pixels[i * 4 + 3] = Math.min(pixels[i * 4 + 3], softMask[i]);
                    }
                    ctx.putImageData(imgData, 0, 0);
                    resolve(canvas.toDataURL('image/png'));
                } catch (err) {
                    reject(err);
                }
            };
            img.onerror = () => reject(new Error('Unable to read image.'));
            img.src = preparedDataUrl;
        });

        return { dataUrl: await trimTransparentCutout(localCutout, 1080), engine: 'Offline Smart Cutout' };
    }

    window.removePhotoBackground = async function removePhotoBackground(mode = 'add') {
        const isEdit = mode === 'edit';
        const prefix = isEdit ? 'e' : 'f';
        const btn = document.getElementById(`${prefix}-ai-bg-btn`);
        const btnTxt = document.getElementById(`${prefix}-ai-bg-text`);
        const metaEl = document.getElementById(`${prefix}-image-meta`);
        const previewEl = document.getElementById(`${prefix}-image-preview`);

        const sourceInput = isEdit
            ? (state.editCompressedImageBlob || state.editOrigImageUrl || safeImageUrl(state.selectedProduct?.image_url))
            : (state.compressedImageBlob || state.addOrigPreviewUrl);

        if (!sourceInput) {
            showToast('Please choose a product photo first.', 'warn');
            return;
        }

        if (btn) btn.disabled = true;
        if (btnTxt) btnTxt.innerHTML = '<span style="display:inline-block; animation:aiSpin 0.8s linear infinite;">&#10022;</span> Removing...';

        try {
            const result = await removeImageBackgroundAI(sourceInput);
            const cfg = getConfig();
            const compressed = await compressImageSource(result.dataUrl, cfg.IMAGE_MAX_WIDTH, cfg.IMAGE_MAX_HEIGHT, cfg.IMAGE_QUALITY, true);
            const objUrl = URL.createObjectURL(compressed.blob);

            if (isEdit) {
                state.editCompressedImageBlob = compressed.blob;
                state.editCompressedImageExt = compressed.ext;
            } else {
                state.compressedImageBlob = compressed.blob;
                state.compressedImageExt = compressed.ext;
            }

            if (previewEl) {
                previewEl.classList.add('transparent-bg');
                previewEl.innerHTML = `<img src="${objUrl}" alt="Cutout Preview" />`;
            }
            const kb = (compressed.blob.size / 1024).toFixed(1);
            if (metaEl) metaEl.textContent = `BG Removed (${result.engine}): ${compressed.width}×${compressed.height}px (${kb} KB ${compressed.ext.toUpperCase()})`;
            updatePhotoButtons(mode, { hasImage: true, canUndo: true });
            showToast(`Background removed cleanly using ${result.engine}!`);
        } catch (err) {
            showToast(`BG removal failed: ${err.message}`, 'error');
        } finally {
            if (btn) btn.disabled = false;
            if (btnTxt) btnTxt.innerHTML = '&#10022; Remove BG';
        }
    };

    window.restoreOriginalPhoto = function restoreOriginalPhoto(mode = 'add') {
        const isEdit = mode === 'edit';
        const prefix = isEdit ? 'e' : 'f';
        const metaEl = document.getElementById(`${prefix}-image-meta`);
        const previewEl = document.getElementById(`${prefix}-image-preview`);

        if (isEdit) {
            state.editCompressedImageBlob = state.editOrigBlob;
            state.editCompressedImageExt = state.editOrigExt || 'webp';
            const src = state.editOrigImageUrl;
            if (previewEl) {
                previewEl.classList.remove('transparent-bg');
                if (src) previewEl.innerHTML = `<img src="${escapeHtml(src)}" alt="Original Preview" />`;
            }
            if (metaEl) {
                metaEl.textContent = state.editOrigBlob
                    ? `Restored original upload (${(state.editOrigBlob.size / 1024).toFixed(1)} KB)`
                    : 'Restored original product photo';
            }
            updatePhotoButtons('edit', { hasImage: Boolean(src), canUndo: false });
        } else {
            state.compressedImageBlob = state.addOrigBlob;
            state.compressedImageExt = state.addOrigExt || 'webp';
            const src = state.addOrigPreviewUrl;
            if (previewEl) {
                previewEl.classList.remove('transparent-bg');
                if (src) previewEl.innerHTML = `<img src="${src}" alt="Original Preview" />`;
            }
            if (metaEl && state.addOrigBlob) {
                metaEl.textContent = `Restored original (${(state.addOrigBlob.size / 1024).toFixed(1)} KB)`;
            }
            updatePhotoButtons('add', { hasImage: Boolean(src), canUndo: false });
        }
        showToast('Restored original photo.');
    };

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

            if (state.addImagePromise) {
                btn.textContent = 'Processing photo...';
                await state.addImagePromise.catch(() => null);
            }

            let imageUrl = '';
            if (state.compressedImageBlob) {
                btn.textContent = 'Uploading photo...';
                imageUrl = await uploadProductImage(check.barcode, state.compressedImageBlob, state.compressedImageExt);
            }

            btn.textContent = 'Registering...';
            const chosenCategory = resolveTaxonomyValue('category', 'f', 'General');
            const chosenBrand = resolveTaxonomyValue('brand', 'f', '');

            const mrpVal = parseFloat(document.getElementById('f-mrp').value);
            const payload = {
                p_barcode: check.barcode,
                p_name: document.getElementById('f-name').value.trim(),
                p_brand: chosenBrand,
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
            btn.textContent = 'Save Product';
        }
    };

    // ================= CAMERA BARCODE SCANNER =================
    function getActiveScannerTrack() {
        const video = document.querySelector('#camera-reader video');
        const stream = video && video.srcObject;
        if (!stream || typeof stream.getVideoTracks !== 'function') return null;
        return stream.getVideoTracks()[0] || null;
    }

    function updateScannerTorchButton(supported, isOn) {
        const btn = document.getElementById('scanner-torch-btn');
        if (!btn) return;
        btn.style.display = supported ? 'inline-flex' : 'none';
        btn.innerHTML = isOn ? '&#9889; Flash: On' : '&#9889; Flash: Off';
        btn.style.color = isOn ? '#facc15' : '';
        btn.style.borderColor = isOn ? 'rgba(250, 204, 21, 0.5)' : '';
    }

    window.toggleScannerTorch = async function toggleScannerTorch() {
        const next = !state.scannerTorchOn;
        try {
            const track = getActiveScannerTrack();
            if (track && typeof track.applyConstraints === 'function') {
                await track.applyConstraints({ advanced: [{ torch: next }] });
                state.scannerTorchOn = next;
                updateScannerTorchButton(true, next);
                return;
            }
            if (state.scannerInstance && typeof state.scannerInstance.applyVideoConstraints === 'function') {
                await state.scannerInstance.applyVideoConstraints({ advanced: [{ torch: next }] });
                state.scannerTorchOn = next;
                updateScannerTorchButton(true, next);
                return;
            }
            showToast('Flashlight control is not supported by this camera.', 'warn');
        } catch (err) {
            showToast('Unable to toggle flashlight on this device.', 'warn');
        }
    };

    window.openScannerModal = async function openScannerModal(target = 'search') {
        state.scannerTarget = target;
        state.scannerTorchOn = false;
        updateScannerTorchButton(false, false);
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
                {
                    fps: 12,
                    qrbox: (viewfinderWidth, viewfinderHeight) => ({
                        width: Math.min(260, Math.max(160, Math.floor(viewfinderWidth * 0.82))),
                        height: Math.min(130, Math.max(90, Math.floor(viewfinderHeight * 0.5)))
                    })
                },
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
            setTimeout(() => {
                const track = getActiveScannerTrack();
                const caps = track && typeof track.getCapabilities === 'function' ? track.getCapabilities() : null;
                const hasTorch = Boolean(caps && caps.torch);
                updateScannerTorchButton(hasTorch, false);
            }, 350);
        } catch (err) {
            hint.textContent = `Camera unavailable (${err.message || 'permission denied'}). Enter barcode manually.`;
        }
    };

    window.closeScannerModal = async function closeScannerModal() {
        if (state.scannerTorchOn) {
            try {
                const track = getActiveScannerTrack();
                if (track && typeof track.applyConstraints === 'function') {
                    await track.applyConstraints({ advanced: [{ torch: false }] });
                }
            } catch (e) {}
        }
        state.scannerTorchOn = false;
        updateScannerTorchButton(false, false);
        window.closeModal('scanner-modal');
        if (state.scannerInstance) {
            try {
                await state.scannerInstance.stop();
            } catch (e) {}
        }
    };

    // ================= 1-WAY POS SYNC API DOCS =================
    const ONEWAY_SELECT_COLS = 'barcode,name,brand,category,size,unit,description,image_url,mrp,country,verified,updated_at';

    window.copyApiSnippet = async function copyApiSnippet(elementId, label) {
        const el = document.getElementById(elementId);
        if (!el) return;
        const text = el.textContent || '';
        try {
            if (navigator.clipboard && navigator.clipboard.writeText) {
                await navigator.clipboard.writeText(text);
            } else {
                const ta = document.createElement('textarea');
                ta.value = text;
                ta.style.position = 'fixed';
                ta.style.opacity = '0';
                document.body.appendChild(ta);
                ta.select();
                document.execCommand('copy');
                document.body.removeChild(ta);
            }
            showToast(`${label || 'Snippet'} copied to clipboard!`, 'success');
        } catch (err) {
            showToast('Unable to copy automatically. Please select and copy manually.', 'error');
        }
    };

    window.openApiModal = function openApiModal() {
        const cfg = getConfig();
        const url = cfg.isConfigured ? cfg.SUPABASE_URL : 'https://YOUR_PROJECT_ID.supabase.co';
        const key = cfg.isConfigured ? cfg.SUPABASE_ANON_KEY : '<YOUR_PUBLIC_READONLY_API_KEY>';

        const authEl = document.getElementById('api-doc-auth');
        if (authEl) {
            authEl.textContent =
`Base URL: ${url}/rest/v1/sl_products
Method:   GET (1-Way Read-Only)
Headers:
  apikey: ${key}
  Authorization: Bearer ${key}`;
        }

        const getEl = document.getElementById('api-doc-get');
        if (getEl) {
            getEl.textContent =
`GET ${url}/rest/v1/sl_products?barcode=eq.4791034042215&select=${ONEWAY_SELECT_COLS}

Headers:
  apikey: ${key}
  Authorization: Bearer ${key}`;
        }

        const syncEl = document.getElementById('api-doc-sync');
        if (syncEl) {
            syncEl.textContent =
`# Fetch 200 products per page (increase offset by 200 each request; check Content-Range for total)
GET ${url}/rest/v1/sl_products?select=${ONEWAY_SELECT_COLS}&order=updated_at.asc&limit=200&offset=0

Headers:
  apikey: ${key}
  Authorization: Bearer ${key}
  Prefer: count=exact`;
        }

        const deltaEl = document.getElementById('api-doc-delta');
        if (deltaEl) {
            deltaEl.textContent =
`# Fetch ONLY products added/updated after your POS system's last sync time (ISO-8601 UTC)
GET ${url}/rest/v1/sl_products?select=${ONEWAY_SELECT_COLS}&updated_at=gt.2026-12-01T00:00:00Z&order=updated_at.asc&limit=500

# Optional: Filter by category (URL-encoded)
GET ${url}/rest/v1/sl_products?select=${ONEWAY_SELECT_COLS}&category=eq.Biscuits%20%26%20Bakery&limit=200`;
        }

        const exEl = document.getElementById('api-doc-example');
        if (exEl) {
            exEl.textContent =
`// JavaScript / Node.js POS Sync Example (1-Way Read-Only)
const API_URL = '${url}/rest/v1/sl_products';
const API_KEY = '${key}';

async function syncProductsFromSLFacts(lastSyncedIso = '1970-01-01T00:00:00Z') {
  const qs = new URLSearchParams({
    select: '${ONEWAY_SELECT_COLS}',
    updated_at: \`gt.\${lastSyncedIso}\`,
    order: 'updated_at.asc',
    limit: '500'
  });
  const res = await fetch(\`\${API_URL}?\${qs}\`, {
    headers: { apikey: API_KEY, Authorization: \`Bearer \${API_KEY}\` }
  });
  return res.json(); // Array of { barcode, name, brand, category, size, unit, description, image_url, mrp, country, verified, updated_at }
}`;
        }

        window.openModal('api-modal');
    };

    // ================= PREMIUM CUSTOM DROPDOWNS =================
    let activePortalInfo = null;

    function closeActivePremiumSelect() {
        if (!activePortalInfo) return;
        const { wrap, portal } = activePortalInfo;
        wrap.classList.remove('open');
        portal.classList.remove('open');
        activePortalInfo = null;
    }

    function refreshPremiumSelect(sel) {
        if (!sel || !sel._slCustom) return;
        const { labelEl, renderList } = sel._slCustom;
        const selectedOpt = sel.options[sel.selectedIndex] || sel.options[0];
        if (labelEl) {
            labelEl.textContent = selectedOpt ? selectedOpt.textContent : 'Select...';
        }
        if (activePortalInfo && activePortalInfo.select === sel && typeof renderList === 'function') {
            renderList();
        }
    }

    function initPremiumSelect(sel) {
        if (!sel || sel._slCustom) {
            refreshPremiumSelect(sel);
            return;
        }

        const wrap = document.createElement('div');
        wrap.className = 'sl-select-wrap' + (sel.classList.contains('select-control') ? ' compact' : '');
        sel.parentNode.insertBefore(wrap, sel);
        wrap.appendChild(sel);
        sel.classList.add('sl-select-native-hidden');
        sel.style.display = 'none';
        sel.removeAttribute('required');
        sel.tabIndex = -1;

        const trigger = document.createElement('button');
        trigger.type = 'button';
        trigger.className = 'sl-select-trigger';
        trigger.setAttribute('aria-haspopup', 'listbox');

        if (sel.id) {
            const lbl = document.querySelector(`label[for="${CSS.escape(sel.id)}"]`);
            if (lbl) {
                lbl.addEventListener('click', (ev) => {
                    ev.preventDefault();
                    trigger.focus();
                    trigger.click();
                });
            }
        }

        const labelEl = document.createElement('span');
        labelEl.className = 'sl-select-label';
        trigger.appendChild(labelEl);

        trigger.insertAdjacentHTML(
            'beforeend',
            '<svg class="sl-select-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>'
        );
        wrap.appendChild(trigger);

        const portal = document.createElement('div');
        portal.className = 'sl-select-portal';
        portal.setAttribute('role', 'listbox');

        const searchWrap = document.createElement('div');
        searchWrap.className = 'sl-select-search-wrap';
        searchWrap.innerHTML = '<svg class="sl-select-search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>';
        const searchInput = document.createElement('input');
        searchInput.type = 'text';
        searchInput.className = 'sl-select-search';
        searchInput.placeholder = 'Search option...';
        searchWrap.appendChild(searchInput);

        const listEl = document.createElement('div');
        listEl.className = 'sl-select-list';
        portal.appendChild(searchWrap);
        portal.appendChild(listEl);
        document.body.appendChild(portal);

        let focusIdx = -1;

        const renderList = () => {
            const q = searchInput.value.trim().toLowerCase();
            const opts = Array.from(sel.options);
            const alwaysSearchable = sel.dataset && sel.dataset.searchable === '1';
            searchWrap.style.display = (alwaysSearchable || opts.length >= 7) ? 'block' : 'none';

            const filtered = opts.filter(o => !q || o.textContent.toLowerCase().includes(q));
            if (filtered.length === 0) {
                listEl.innerHTML = '<div class="sl-select-empty">No matching option</div>';
                return;
            }

            listEl.innerHTML = '';
            filtered.forEach((opt) => {
                const isSelected = opt.value === sel.value;
                const isAction = opt.value === '__ADD_NEW__';
                const itemBtn = document.createElement('button');
                itemBtn.type = 'button';
                itemBtn.className = 'sl-select-option' + (isSelected ? ' selected' : '') + (isAction ? ' is-action' : '');
                itemBtn.innerHTML = `<span>${escapeHtml(opt.textContent)}</span>` +
                    (isSelected ? '<svg class="sl-select-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><polyline points="20 6 9 17 4 12"/></svg>' : '');

                itemBtn.addEventListener('click', (ev) => {
                    ev.stopPropagation();
                    sel.value = opt.value;
                    refreshPremiumSelect(sel);
                    closeActivePremiumSelect();
                    sel.dispatchEvent(new Event('change', { bubbles: true }));
                });
                listEl.appendChild(itemBtn);
            });
        };

        const positionPortal = () => {
            const rect = trigger.getBoundingClientRect();
            const maxW = Math.max(160, window.innerWidth - 20);
            const menuWidth = Math.min(Math.max(rect.width, 200), maxW);
            const left = Math.min(rect.left, window.innerWidth - menuWidth - 10);
            portal.style.width = `${menuWidth}px`;
            portal.style.left = `${Math.max(10, left)}px`;

            const spaceBelow = window.innerHeight - rect.bottom - 12;
            const spaceAbove = rect.top - 12;
            const estHeight = Math.min(310, (sel.options.length * 36) + 56);
            if (spaceBelow < estHeight && spaceAbove > spaceBelow) {
                portal.style.top = 'auto';
                portal.style.bottom = `${window.innerHeight - rect.top + 6}px`;
            } else {
                portal.style.bottom = 'auto';
                portal.style.top = `${rect.bottom + 6}px`;
            }
        };

        const openMenu = () => {
            if (activePortalInfo && activePortalInfo.select === sel) {
                closeActivePremiumSelect();
                return;
            }
            closeActivePremiumSelect();
            searchInput.value = '';
            focusIdx = -1;
            renderList();
            wrap.classList.add('open');
            portal.classList.add('open');
            positionPortal();
            activePortalInfo = { select: sel, wrap, portal, positionPortal };
            const selEl = listEl.querySelector('.sl-select-option.selected');
            if (selEl) selEl.scrollIntoView({ block: 'nearest' });
            if (sel.dataset?.searchable === '1' || sel.options.length >= 7) {
                setTimeout(() => searchInput.focus(), 20);
            }
        };

        trigger.addEventListener('click', (ev) => {
            ev.stopPropagation();
            openMenu();
        });

        searchInput.addEventListener('input', renderList);
        searchInput.addEventListener('keydown', (ev) => {
            const items = Array.from(listEl.querySelectorAll('.sl-select-option'));
            if (ev.key === 'Escape') {
                ev.stopPropagation();
                closeActivePremiumSelect();
                trigger.focus();
            } else if (ev.key === 'ArrowDown' && items.length) {
                ev.preventDefault();
                focusIdx = (focusIdx + 1) % items.length;
                items.forEach((el, i) => el.classList.toggle('focused', i === focusIdx));
                items[focusIdx].scrollIntoView({ block: 'nearest' });
            } else if (ev.key === 'ArrowUp' && items.length) {
                ev.preventDefault();
                focusIdx = (focusIdx - 1 + items.length) % items.length;
                items.forEach((el, i) => el.classList.toggle('focused', i === focusIdx));
                items[focusIdx].scrollIntoView({ block: 'nearest' });
            } else if (ev.key === 'Enter' && items.length) {
                ev.preventDefault();
                (items[focusIdx >= 0 ? focusIdx : 0] || items[0]).click();
            }
        });

        sel.addEventListener('change', () => refreshPremiumSelect(sel));

        const obs = new MutationObserver(() => refreshPremiumSelect(sel));
        obs.observe(sel, { childList: true });

        sel._slCustom = { wrap, trigger, labelEl, portal, renderList };
        refreshPremiumSelect(sel);
    }

    document.addEventListener('click', (e) => {
        if (!activePortalInfo) return;
        if (!activePortalInfo.wrap.contains(e.target) && !activePortalInfo.portal.contains(e.target)) {
            closeActivePremiumSelect();
        }
    });
    let lastViewportWidth = window.innerWidth;
    window.addEventListener('resize', () => {
        const w = window.innerWidth;
        if (w !== lastViewportWidth) {
            lastViewportWidth = w;
            closeActivePremiumSelect();
        } else if (activePortalInfo && typeof activePortalInfo.positionPortal === 'function') {
            activePortalInfo.positionPortal();
        }
    });
    window.addEventListener('scroll', (e) => {
        if (activePortalInfo && !activePortalInfo.portal.contains(e.target)) {
            closeActivePremiumSelect();
        }
    }, true);

    // ================= BOOTSTRAP =================
    document.addEventListener('DOMContentLoaded', () => {
        try { localStorage.removeItem('SL_FACTS_RUNTIME_CONFIG'); } catch (e) {}
        const savedTheme = localStorage.getItem(LS_THEME_KEY) || 'dark';
        applyTheme(savedTheme);
        document.querySelectorAll('select.form-control, select.select-control').forEach(initPremiumSelect);
        bindImageDropzone('f-image-dropzone', 'add');
        bindImageDropzone('e-image-dropzone', 'edit');

        const pillsBar = document.getElementById('category-pills');
        if (pillsBar) {
            pillsBar.addEventListener('wheel', (ev) => {
                if (pillsBar.scrollWidth > pillsBar.clientWidth && Math.abs(ev.deltaY) > Math.abs(ev.deltaX)) {
                    ev.preventDefault();
                    pillsBar.scrollLeft += ev.deltaY;
                }
            }, { passive: false });
        }

        window.refreshAll();
    });
})();
