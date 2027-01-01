/* ============================================================================
   SL PRODUCT FACTS — Frontend Application Logic
   Zero-dependency ES6+ • Works statically on GitHub Pages / Cloudflare / Local
   ============================================================================ */

(() => {
    'use strict';

    const LS_THEME_KEY = 'SL_FACTS_THEME';
    const LS_CATS_KEY = 'SL_FACTS_CUSTOM_CATEGORIES';
    const LS_BRANDS_KEY = 'SL_FACTS_CUSTOM_BRANDS';
    const LS_USER_SESSION_KEY = 'SL_FACTS_USER_SESSION';
    const LS_ADMIN_SESSION_KEY = 'SL_FACTS_ADMIN_SESSION';
    const LS_SITE_CONFIG_KEY = 'SL_FACTS_SITE_CONFIG_CACHE';
    const LS_BRAND_LOGOS_KEY = 'SL_FACTS_BRAND_LOGOS_CACHE';
    const LS_ADD_DRAFT_KEY = 'SL_FACTS_ADD_PRODUCT_DRAFT';

    const DEFAULT_SITE_CONFIG = {
        allow_product_add: true,
        product_add_audience: 'all', // 'all' | 'logged_in' | 'guest_only' | 'admin_only'
        allow_product_edit: true,
        product_edit_audience: 'all', // 'all' | 'logged_in' | 'guest_only' | 'admin_only'
        allow_inline_category_add: true,
        category_add_audience: 'all', // 'all' | 'logged_in' | 'guest_only' | 'admin_only'
        allow_category_edit: true,
        category_edit_audience: 'admin_only', // 'all' | 'logged_in' | 'guest_only' | 'admin_only'
        allow_inline_brand_add: true,
        brand_add_audience: 'all', // 'all' | 'logged_in' | 'guest_only' | 'admin_only'
        allow_brand_edit: true,
        brand_edit_audience: 'admin_only', // 'all' | 'logged_in' | 'guest_only' | 'admin_only'
        allow_excel_export: true,
        excel_export_audience: 'all', // 'all' | 'logged_in' | 'guest_only' | 'admin_only'
        allow_zoom_png_download: true,
        zoom_png_download_audience: 'all', // 'all' | 'logged_in' | 'guest_only' | 'admin_only'
        require_login_for_report: false,
        site_name: 'SL Product Facts',
        brand_badge: '1-Way API',
        brand_sub: 'SL Retail Barcode Registry',
        hero_pill: 'SL Product Database • 1-Way POS Sync API',
        hero_title: 'One Barcode Registry for Every SL Product',
        hero_subtitle: 'Browse Sri Lankan retail products or connect our 1-Way Read-Only API to sync verified barcodes, names, brands, categories, and photos into any POS system.',
        search_placeholder: 'Search barcode, name, or brand...',
        footer_text: 'SL Product Facts — Open SL Retail Barcode Registry.',
        accent_preset: 'emerald',
        custom_accent_hex: '#10b981',
        default_theme: 'dark',
        show_stats: true,
        show_api_btn: true,
        show_theme_toggle: true,
        show_scanner: true,
        show_ai_bg: true,
        show_report_btn: true,
        show_added_info: true,
        added_info_audience: 'all', // 'all' | 'logged_in' | 'guest_only' | 'admin_only'
        announcement: {
            enabled: false,
            text: '',
            style: 'info',
            cta_label: '',
            cta_url: ''
        },
        popup_ad: {
            enabled: false,
            badge: 'SPECIAL OFFER',
            title: '',
            subtitle: '',
            image_url: '',
            cta_type: 'url',
            cta_label: 'Visit Link',
            cta_url: '',
            cta_product_barcode: '',
            cta_product_name: '',
            delay_ms: 450,
            open_in_new_tab: true
        },
        popup_ads_enabled: true,
        popup_ads: null,
        festival_themes: {
            enabled: false,
            active_themes: [],
            custom_enabled: false,
            custom_direction: 'down',
            custom_spin: true,
            custom_greeting: '',
            custom_images: [],
            thickness: 1.0,
            speed: 1.0,
            density: 55,
            opacity: 85,
            wind: 45,
            show_banner: true,
            over_modals: false,
            mobile_enabled: true
        },
        audio_effects: {
            enabled: true,
            volume: 0.95,
            tracks: {
                page_refresh: { enabled: true, url: 'Sample music tracks/Hello mage raththaran yaluwane Chamara Ranawaka.mp3', label: 'Hello mage raththaran yaluwane Chamara Ranawaka.mp3' },
                add_btn_click: { enabled: true, url: 'Sample music tracks/Tape eka dipan hutto.mp3', label: 'Tape eka dipan hutto.mp3' },
                product_save: { enabled: true, url: 'Sample music tracks/මාව මරාගෙන කාපියව් sinhala meme sound sinhala comedy memes.mp3', label: 'මාව මරාගෙන කාපියව් sinhala meme sound sinhala comedy memes.mp3' },
                product_edit_save: { enabled: true, url: 'Sample music tracks/Kalin kiyanna epai whotto Noise removed.mp3', label: 'Kalin kiyanna epai whotto Noise removed.mp3' },
                popup_ad_open: { enabled: true, url: 'Sample music tracks/කැඩිච්ච ප්ලාස්ටික් පුටු වලට දෙනවා අලුත් බේසම් S.mp3', label: 'කැඩිච්ච ප්ලාස්ටික් පුටු වලට දෙනවා අලුත් බේසම් S.mp3' },
                popup_ad_close: { enabled: true, url: 'Sample music tracks/Boru marisi danna epa.mp3', label: 'Boru marisi danna epa.mp3' },
                product_detail_open: { enabled: true, url: 'Sample music tracks/Ubala tape kara ganin bn.mp3', label: 'Ubala tape kara ganin bn.mp3' },
                scanner_open: { enabled: true, url: 'Sample music tracks/හුතෝ loud sound Sinhalamemesound.mp3', label: 'හුතෝ loud sound Sinhalamemesound.mp3' },
                scanner_detect: { enabled: true, url: 'Sample music tracks/උඹ හෙන කැතයි යකෝ Uba hena kethai yako.mp3', label: 'උඹ හෙන කැතයි යකෝ Uba hena kethai yako.mp3' },
                search_catalog: { enabled: true, url: 'Sample music tracks/Kalin kiyanna epai whotto Noise removed.mp3', label: 'Kalin kiyanna epai whotto Noise removed.mp3' },
                page_navigate: { enabled: true, url: 'Sample music tracks/Ubala tape kara ganin bn.mp3', label: 'Ubala tape kara ganin bn.mp3' },
                taxonomy_save: { enabled: true, url: 'Sample music tracks/Hello mage raththaran yaluwane Chamara Ranawaka.mp3', label: 'Hello mage raththaran yaluwane Chamara Ranawaka.mp3' },
                report_submit: { enabled: true, url: 'Sample music tracks/Boru marisi danna epa.mp3', label: 'Boru marisi danna epa.mp3' },
                auth_signin: { enabled: true, url: 'Sample music tracks/උඹ හෙන කැතයි යකෝ Uba hena kethai yako.mp3', label: 'උඹ හෙන කැතයි යකෝ Uba hena kethai yako.mp3' },
                auth_signout: { enabled: true, url: 'Sample music tracks/Tape eka dipan hutto.mp3', label: 'Tape eka dipan hutto.mp3' },
                theme_toggle: { enabled: true, url: 'Sample music tracks/කැඩිච්ච ප්ලාස්ටික් පුටු වලට දෙනවා අලුත් බේසම් S.mp3', label: 'කැඩිච්ච ප්ලාස්ටික් පුටු වලට දෙනවා අලුත් බේසම් S.mp3' },
                copy_action: { enabled: true, url: 'Sample music tracks/මාව මරාගෙන කාපියව් sinhala meme sound sinhala comedy memes.mp3', label: 'මාව මරාගෙන කාපියව් sinhala meme sound sinhala comedy memes.mp3' },
                action_error: { enabled: true, url: 'Sample music tracks/හුතෝ loud sound Sinhalamemesound.mp3', label: 'හුතෝ loud sound Sinhalamemesound.mp3' }
            }
        },
        custom_sections: [],
        custom_nav_links: [],
        custom_units: ['Pcs', 'Pack', 'Bottle', 'Box', 'g', 'kg', 'ml', 'L']
    };

    const AUDIO_EVENTS_META = [
        { key: 'page_refresh', label: 'Page Load / Website Refresh', desc: 'Plays when the website loads or refreshes' },
        { key: 'add_btn_click', label: 'Add Product Button Click', desc: 'Plays when clicking "+ Add Product" / "+ Add"' },
        { key: 'product_save', label: 'Product Saved (New)', desc: 'Plays after filling product details and saving a new product' },
        { key: 'product_edit_save', label: 'Product Updated (Edit)', desc: 'Plays when saving edits to an existing product' },
        { key: 'popup_ad_open', label: 'Popup Ad Opened', desc: 'Plays when the startup Popup Ad modal opens' },
        { key: 'popup_ad_close', label: 'Popup Ad Closed', desc: 'Plays when closing the Popup Ad modal' },
        { key: 'product_detail_open', label: 'Product Card Opened', desc: 'Plays when clicking a product card to view its details' },
        { key: 'scanner_open', label: 'Camera Scanner Opened', desc: 'Plays when opening the barcode camera scanner' },
        { key: 'scanner_detect', label: 'Barcode Scanned', desc: 'Plays when the camera scanner detects a barcode' },
        { key: 'search_catalog', label: 'Search / Filter / Refresh', desc: 'Plays when searching, switching category pills, or refreshing catalog' },
        { key: 'page_navigate', label: 'Brands / Profile Navigation', desc: 'Plays when opening Brands & Categories, Profile Page, or switching tabs' },
        { key: 'taxonomy_save', label: 'Category / Brand Saved', desc: 'Plays when adding or updating a category or brand' },
        { key: 'report_submit', label: 'Issue Report / Request Sent', desc: 'Plays when submitting a product correction report' },
        { key: 'auth_signin', label: 'Sign In / Account Login', desc: 'Plays when signing in with Google or an account' },
        { key: 'auth_signout', label: 'Sign Out', desc: 'Plays when signing out of an account' },
        { key: 'theme_toggle', label: 'Theme Switch (Dark / Light)', desc: 'Plays when switching between Dark and Light mode' },
        { key: 'copy_action', label: 'Copy Barcode / API Code', desc: 'Plays when copying a barcode or API code snippet' },
        { key: 'action_error', label: 'Warning / Duplicate / Error', desc: 'Plays when a duplicate barcode or validation error occurs' }
    ];

    const SUPER_ADMIN_ONLY_SERVICES = new Set([
        'access_controls',
        'site_customize',
        'manage_admins'
    ]);

    const LEGACY_SERVICE_ALIASES = {
        category_add: 'category_manage',
        category_edit: 'category_manage',
        category_delete: 'category_manage',
        brand_add: 'brand_manage',
        brand_edit: 'brand_manage',
        brand_delete: 'brand_manage',
        tab_overview: 'admin_panel_access',
        tab_security: 'admin_panel_access'
    };

    const ADMIN_SERVICES_META = [
        { key: 'admin_panel_access', group: 'tabs', label: 'Manage Console Access', desc: 'Allow opening Admin Console on Gmail sign-in' },
        { key: 'tab_overview', group: 'tabs', label: 'Tab: Overview', desc: 'Show Overview tab in Admin Console' },
        { key: 'tab_taxonomy', group: 'tabs', label: 'Tab: Categories & Brands', desc: 'Show Categories & Brands tab in Admin Console' },
        { key: 'tab_products', group: 'tabs', label: 'Tab: Products & Reports', desc: 'Show Products & Community Reports tab' },
        { key: 'tab_popup_ad', group: 'tabs', label: 'Tab: Popup Ad', desc: 'Show & configure startup Popup Ads tab' },
        { key: 'tab_festival_themes', group: 'tabs', label: 'Tab: Festival Themes', desc: 'Show & manage Festival Themes tab' },
        { key: 'tab_sound_effects', group: 'tabs', label: 'Tab: Sound & Music', desc: 'Show & manage Sound & Music effects tab' },
        { key: 'product_add', group: 'actions', label: 'Add Products', desc: 'Add products bypassing public locks' },
        { key: 'product_edit', group: 'actions', label: 'Edit Products', desc: 'Modify product metadata & images' },
        { key: 'product_edit_barcode', group: 'actions', label: 'Edit Barcode', desc: 'Unlock & rename product barcodes' },
        { key: 'product_delete', group: 'actions', label: 'Delete Products', desc: 'Permanently remove catalog items' },
        { key: 'product_verify', group: 'actions', label: 'Verify Products', desc: 'Toggle official ✓ Verified status' },
        { key: 'category_add', group: 'actions', label: 'Add Categories', desc: 'Create new categories inline or in directory' },
        { key: 'category_edit', group: 'actions', label: 'Edit Categories', desc: 'Rename categories & short labels' },
        { key: 'category_delete', group: 'actions', label: 'Delete Categories', desc: 'Remove unused categories' },
        { key: 'brand_add', group: 'actions', label: 'Add Brands', desc: 'Register new brands inline or in directory' },
        { key: 'brand_edit', group: 'actions', label: 'Edit Brands & Logos', desc: 'Rename brands & upload/remove logos' },
        { key: 'brand_delete', group: 'actions', label: 'Delete Brands', desc: 'Remove unused brands' },
        { key: 'excel_export', group: 'actions', label: 'Download Rupix Excel', desc: 'Export all products to Rupix Pro Excel template' },
        { key: 'zoom_png_download', group: 'actions', label: 'Download Photo / Barcode PNG', desc: 'Download full-view product photo or barcode as PNG' },
        { key: 'reports_manage', group: 'actions', label: 'Manage Reports', desc: 'Review & resolve issue reports' }
    ];

    const ACCENT_PRESETS = {
        emerald: { name: 'Emerald', primary: '#10b981', bright: '#34d399', secondary: '#06b6d4', tertiary: '#3b82f6' },
        ocean: { name: 'Ocean Blue', primary: '#0ea5e9', bright: '#38bdf8', secondary: '#2563eb', tertiary: '#06b6d4' },
        indigo: { name: 'Royal Indigo', primary: '#6366f1', bright: '#818cf8', secondary: '#8b5cf6', tertiary: '#ec4899' },
        amber: { name: 'Amber Gold', primary: '#f59e0b', bright: '#fbbf24', secondary: '#ea580c', tertiary: '#eab308' },
        rose: { name: 'Rose Crimson', primary: '#f43f5e', bright: '#fb7185', secondary: '#ec4899', tertiary: '#8b5cf6' }
    };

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

    const DEFAULT_BRAND_LOGOS = {
        'anchor': 'brand-logos/anchor.png',
        'astra': 'brand-logos/astra.png',
        'bagrrys': 'brand-logos/bagrrys.png',
        'catch': 'brand-logos/catch.png',
        'cbl': 'brand-logos/cbl.png',
        'clogard': 'brand-logos/clogard.png',
        'coca-cola': 'brand-logos/coca-cola.png',
        'delmage': 'brand-logos/delmage.png',
        'dettol': 'brand-logos/dettol.png',
        'edinborough': 'brand-logos/edinborough.png',
        'elephant house': 'brand-logos/elephant-house.png',
        'heyleys': 'brand-logos/heyleys.webp',
        'highland': 'brand-logos/highland.png',
        'janet': 'brand-logos/janet.png',
        'kotmale': 'brand-logos/kotmale.png',
        'lifebuoy': 'brand-logos/lifebuoy.jpg',
        'maggi': 'brand-logos/maggi.png',
        'maliban': 'brand-logos/maliban.png',
        'marmite': 'brand-logos/marmite.png',
        'md': 'brand-logos/md.png',
        'milo': 'brand-logos/milo.webp',
        'munchee': 'brand-logos/munchee.png',
        'nescafe': 'brand-logos/nescafe.png',
        'nestle': 'brand-logos/nestle.jpg',
        'pepsi': 'brand-logos/pepsi.png',
        'prima': 'brand-logos/prima.svg',
        'pure dale': 'brand-logos/pure-dale.png',
        'renuka': 'brand-logos/renuka.svg',
        'rich life': 'brand-logos/rich-life.svg',
        'ruhunu products': 'brand-logos/ruhunu-products.png',
        'signal': 'brand-logos/signal.png',
        'sprite': 'brand-logos/sprite.png',
        'sunshine': 'brand-logos/sunshine.png',
        'unilever': 'brand-logos/unilever.png',
        'watawala': 'brand-logos/watawala.png',
        'wijaya products': 'brand-logos/wijaya-products.png'
    };

    const state = {
        products: [],
        categories: [...DEFAULT_CATEGORIES],
        brands: [...DEFAULT_BRANDS],
        brandLogos: {},
        brandLogoBlob: null,
        brandLogoExt: 'webp',
        brandLogoPreviewUrl: '',
        brandLogoOrigBlob: null,
        brandLogoOrigExt: 'webp',
        brandLogoOrigUrl: '',
        directoryTab: 'brands',
        brandsPageFilter: 'all',
        offset: 0,
        hasMore: false,
        loading: false,
        category: 'ALL',
        statusFilter: 'all',
        adminProdStatusFilter: 'all',
        search: '',
        sort: 'created_at.desc',
        selectedProduct: null,
        compressedImageBlob: null,
        compressedImageExt: 'webp',
        addOrigBlob: null,
        addRawFile: null,
        addOrigExt: 'webp',
        addOrigPreviewUrl: '',
        addImageJobId: 0,
        addImagePromise: null,
        editCompressedImageBlob: null,
        editCompressedImageExt: 'webp',
        editOrigBlob: null,
        editRawFile: null,
        editOrigExt: 'webp',
        editOrigImageUrl: '',
        editImageJobId: 0,
        editImagePromise: null,
        brandLogoRawFile: null,
        bgRemovalLocks: { add: false, edit: false, tax: false },
        scannerInstance: null,
        scannerTarget: 'search',
        scannerTorchOn: false,
        scannerZoom: 1,
        scannerHwZoomCaps: null,
        barcodeCheckTimer: null,
        barcodeExists: false,
        editBarcodeCheckTimer: null,
        editBarcodeConflict: false,
        userSession: null,
        adminSession: null,
        siteConfig: { ...DEFAULT_SITE_CONFIG },
        categoryShortLabels: {},
        taxonomyCounts: { categories: {}, brands: {} },
        adminPanelTab: 'overview',
        adminTaxSubTab: 'categories',
        adminTaxSearch: '',
        adminProdSubTab: 'products',
        adminReportFilterTab: 'pending',
        adminUsersCache: [],
        websiteUsersCache: [],
        websiteUserSearch: '',
        adminReportsCache: [],
        adminProductsCache: [],
        profileTab: 'uploaded',
        profileSearch: '',
        profileLoading: false,
        profileActivity: { products: [], categories: [], brands: [], requests: [] },
        popupAdShownThisLoad: false,
        refreshAudioPlayedThisLoad: false,
        audioDraft: null,
        pendingAudioFiles: {},
        pendingAudioPreviewUrls: {},
        popupAdTimer: null,
        popupAdPendingBlob: null,
        popupAdPendingExt: 'webp',
        popupAdPreviewUrl: '',
        popupAdQueue: [],
        popupAdQueueIndex: 0,
        popupAdActiveAd: null,
        popupAdIsPreview: false,
        popupAdSuppressNextQueue: false,
        popupAdEditingId: null,
        popupAdCatalogProducts: [],
        popupAdCtaMode: 'url',
        popupAdNextTimer: null,
        festivalDraft: null,
        pendingFestivalCustomFiles: {}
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
        playEventAudio('theme_toggle');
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

    function escapeAttr(str) {
        const jsEscaped = String(str ?? '')
            .replace(/\\/g, '\\\\')
            .replace(/'/g, "\\'")
            .replace(/\r|\n/g, ' ');
        return escapeHtml(jsEscaped);
    }

    function safeImageUrl(url) {
        const s = String(url || '').trim();
        if (!s) return '';
        if (/^https?:\/\//i.test(s)) return s;
        return '';
    }

    function safeBrandLogoUrl(url) {
        const s = String(url || '').trim();
        if (!s) return '';
        if (/^https?:\/\//i.test(s)) return s;
        if (/^brand-logos\/[a-z0-9._-]+\.(png|jpe?g|webp|svg)$/i.test(s)) return s;
        return '';
    }

    function safeAudioUrl(url, allowBlob = false) {
        const s = String(url || '').trim();
        if (!s) return '';
        if (/^https?:\/\//i.test(s)) return s;
        if (allowBlob && /^blob:/i.test(s)) return s;
        if (s.includes('..') || /[<>"':]|^(?:javascript|data|vbscript):/i.test(s)) return '';
        if (/\.(mp3|wav|ogg|webm|m4a|aac)(\?[a-z0-9_=&-]+)?$/i.test(s)) return s;
        return '';
    }

    function toPlayableAudioSrc(safeUrl) {
        const s = String(safeUrl || '').trim();
        if (!s) return '';
        if (/^(?:https?:|blob:)/i.test(s)) return s;
        try { return encodeURI(decodeURI(s)); } catch (e) { return encodeURI(s); }
    }

    // ================= SOUND & MUSIC EFFECTS ENGINE (MP3 SUPPORT) =================
    let activeSiteAudioEl = null;
    let pendingRefreshAudioUnlock = false;
    let audioUnlockBound = false;

    function hasAnyConfiguredAudioTrack(tracksObj) {
        if (!tracksObj || typeof tracksObj !== 'object') return false;
        return Object.values(tracksObj).some((t) => t && safeAudioUrl(t.url || ''));
    }

    function getAudioEffectsConfig() {
        const raw = (state.siteConfig && state.siteConfig.audio_effects) || {};
        const volNum = Number(raw.volume);
        const hasTracks = hasAnyConfiguredAudioTrack(raw.tracks);
        const useDefaults = !raw._customized && !hasTracks;
        return {
            enabled: raw.enabled !== false,
            volume: (useDefaults && (!Number.isFinite(volNum) || volNum === 0.7))
                ? DEFAULT_SITE_CONFIG.audio_effects.volume
                : (Number.isFinite(volNum) ? Math.min(1, Math.max(0, volNum)) : DEFAULT_SITE_CONFIG.audio_effects.volume),
            tracks: hasTracks
                ? raw.tracks
                : (raw._customized ? {} : DEFAULT_SITE_CONFIG.audio_effects.tracks)
        };
    }

    window.stopAllEventAudio = function stopAllEventAudio() {
        pendingRefreshAudioUnlock = false;
        if (activeSiteAudioEl) {
            try {
                activeSiteAudioEl.pause();
                activeSiteAudioEl.currentTime = 0;
            } catch (e) {}
            activeSiteAudioEl = null;
        }
    };

    function bindFirstGestureAudioUnlock() {
        if (audioUnlockBound) return;
        audioUnlockBound = true;
        const onFirstGesture = () => {
            audioUnlockBound = false;
            document.removeEventListener('pointerdown', onFirstGesture, true);
            document.removeEventListener('keydown', onFirstGesture, true);
            if (pendingRefreshAudioUnlock) {
                pendingRefreshAudioUnlock = false;
                playEventAudio('page_refresh', { fromGestureUnlock: true });
            }
        };
        document.addEventListener('pointerdown', onFirstGesture, true);
        document.addEventListener('keydown', onFirstGesture, true);
    }

    function playEventAudio(eventKey, opts = {}) {
        const cfg = getAudioEffectsConfig();
        if (!opts.force && !cfg.enabled) return;

        const trackCfg = (cfg.tracks && cfg.tracks[eventKey]) || {};
        if (!opts.force && trackCfg.enabled === false) return;

        const srcUrl = safeAudioUrl(opts.customUrl || trackCfg.url, Boolean(opts.force));
        if (!srcUrl) return;

        if (eventKey !== 'page_refresh' && !opts.fromGestureUnlock) {
            pendingRefreshAudioUnlock = false;
        }

        try {
            if (activeSiteAudioEl) {
                activeSiteAudioEl.pause();
                activeSiteAudioEl.currentTime = 0;
            }
            const audio = new Audio(toPlayableAudioSrc(srcUrl));
            const vol = opts.volume !== undefined ? Number(opts.volume) : cfg.volume;
            audio.volume = Number.isFinite(vol) ? Math.min(1, Math.max(0, vol)) : DEFAULT_SITE_CONFIG.audio_effects.volume;
            activeSiteAudioEl = audio;
            audio.addEventListener('ended', () => {
                if (activeSiteAudioEl === audio) activeSiteAudioEl = null;
            });
            const p = audio.play();
            if (p && typeof p.catch === 'function') {
                p.catch((err) => {
                    if (activeSiteAudioEl === audio) activeSiteAudioEl = null;
                    if (eventKey === 'page_refresh' && !opts.fromGestureUnlock && err && err.name === 'NotAllowedError') {
                        pendingRefreshAudioUnlock = true;
                        bindFirstGestureAudioUnlock();
                    }
                });
            }
        } catch (e) {}
    }

    function tryPlayPageRefreshAudioOnce() {
        if (state.refreshAudioPlayedThisLoad) return;
        const cfg = getAudioEffectsConfig();
        const t = cfg.tracks?.page_refresh;
        if (cfg.enabled && t && t.enabled !== false && safeAudioUrl(t.url)) {
            state.refreshAudioPlayedThisLoad = true;
            playEventAudio('page_refresh');
        }
    }

    function getBrandLogoUrl(brandName) {
        const key = String(brandName || '').trim().replace(/\s+/g, ' ').toLowerCase();
        if (!key) return '';
        if (Object.prototype.hasOwnProperty.call(state.brandLogos, key)) {
            const dbLogo = safeBrandLogoUrl(state.brandLogos[key]);
            if (dbLogo) return dbLogo;
        }
        const compactKey = key.replace(/[^a-z0-9]/g, '');
        if (compactKey) {
            for (const [k, v] of Object.entries(state.brandLogos || {})) {
                if (k.replace(/[^a-z0-9]/g, '') === compactKey) {
                    const matchedDb = safeBrandLogoUrl(v);
                    if (matchedDb) return matchedDb;
                }
            }
        }
        return '';
    }

    function validateBarcode(raw) {
        const clean = String(raw || '').trim().replace(/\s+/g, ' ');
        if (!/^[A-Za-z0-9 ._/+*$%-]{3,64}$/.test(clean)) {
            return {
                valid: false,
                barcode: clean,
                message: 'Barcode must be 3–64 characters (digits, letters, spaces, or - _ . /).'
            };
        }
        return { valid: true, barcode: clean, isSL: clean.startsWith('479') };
    }

    // ================= TOASTS & MODALS =================
    function showToast(msg, type = 'success') {
        const container = document.getElementById('toast-container');
        if (!container) return;
        while (container.children.length >= 3) {
            container.firstElementChild.remove();
        }
        const kind = type === 'error' ? 'error' : type === 'warn' ? 'warn' : 'success';
        if (kind === 'error' || kind === 'warn') {
            playEventAudio('action_error');
        }
        const iconChar = kind === 'error' ? '✕' : kind === 'warn' ? '!' : '✓';
        const el = document.createElement('div');
        el.className = `toast ${kind === 'success' ? '' : kind}`;
        el.innerHTML = `
            <span class="toast-icon" aria-hidden="true">${iconChar}</span>
            <span class="toast-msg">${escapeHtml(msg)}</span>
            <button type="button" class="toast-close" aria-label="Dismiss">&times;</button>
        `;
        let dismissed = false;
        const dismiss = () => {
            if (dismissed) return;
            dismissed = true;
            el.style.opacity = '0';
            el.style.transform = 'translateY(-10px) scale(0.97)';
            el.style.transition = 'all 0.18s ease';
            setTimeout(() => el.remove(), 200);
        };
        el.addEventListener('click', dismiss);
        container.appendChild(el);
        setTimeout(dismiss, 3400);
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

    const modalCloseTimers = new WeakMap();
    let modalNavSeq = 0;
    const modalNavStack = [];
    let pendingHistoryBackCount = 0;
    let pendingHistoryBackTimer = null;
    let ignorePopstateCount = 0;
    let isHandlingPopstate = false;

    function isTouchMobileDevice() {
        try {
            const coarse = Boolean(window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
            return coarse && window.innerWidth <= 1024;
        } catch (e) {
            return false;
        }
    }

    function isHomeCatalogViewActive() {
        if (document.body.classList.contains('brands-page-active')) return false;
        if (document.body.classList.contains('profile-page-active')) return false;
        if (document.body.classList.contains('admin-page-active')) return false;
        if (document.querySelector('.modal-backdrop.open:not(.closing)')) return false;
        return true;
    }

    function canAutoFocusHomeSearch({ allowTouch = false } = {}) {
        if (!allowTouch && isTouchMobileDevice()) return false;
        if (!isHomeCatalogViewActive()) return false;
        if (activePortalInfo) return false;
        const searchInput = document.getElementById('search-input');
        if (!searchInput || searchInput.disabled || searchInput.offsetParent === null) return false;
        const active = document.activeElement;
        if (active && active !== document.body && active !== document.documentElement && active !== searchInput) {
            const tag = active.tagName;
            if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || active.isContentEditable) return false;
            if (active.closest('.modal-backdrop, .premium-select-portal, .sl-select-dropdown')) return false;
        }
        return true;
    }

    function focusHomeSearchInput(options = {}) {
        if (!canAutoFocusHomeSearch(options)) return false;
        const searchInput = document.getElementById('search-input');
        if (!searchInput) return false;
        try {
            searchInput.focus({ preventScroll: true });
        } catch (e) {
            searchInput.focus();
        }
        return document.activeElement === searchInput;
    }

    function getCurrentRouteHashForState() {
        const h = String(window.location.hash || '');
        if (!h || h.includes('access_token=') || h.includes('error_description=') || h.includes('refresh_token=')) {
            return '';
        }
        return h;
    }

    function flushModalHistoryBackSync() {
        clearTimeout(pendingHistoryBackTimer);
        pendingHistoryBackTimer = null;
        if (pendingHistoryBackCount <= 0) return;
        const steps = pendingHistoryBackCount;
        pendingHistoryBackCount = 0;

        const curState = window.history.state;
        const topRemainingToken = modalNavStack.length ? modalNavStack[modalNavStack.length - 1].token : 0;
        if (curState && curState.slNav === 'modal' && Number(curState.token || 0) > topRemainingToken) {
            ignorePopstateCount += 1;
            try {
                if (steps === 1) {
                    window.history.back();
                } else {
                    window.history.go(-steps);
                }
            } catch (e) {
                ignorePopstateCount = Math.max(0, ignorePopstateCount - 1);
            }
        }
    }

    function scheduleModalHistoryBackSync() {
        pendingHistoryBackCount += 1;
        clearTimeout(pendingHistoryBackTimer);
        pendingHistoryBackTimer = setTimeout(flushModalHistoryBackSync, 0);
    }

    function removeModalFromNavStack(id) {
        for (let i = modalNavStack.length - 1; i >= 0; i--) {
            if (modalNavStack[i].id === id) {
                modalNavStack.splice(i, 1);
                return true;
            }
        }
        return false;
    }

    function getTopmostOpenModal() {
        const openModals = Array.from(document.querySelectorAll('.modal-backdrop.open:not(.closing)'));
        if (!openModals.length) return null;
        const stackIndexMap = new Map();
        modalNavStack.forEach((entry, idx) => stackIndexMap.set(entry.id, idx));
        let best = openModals[0];
        let bestZ = parseInt(window.getComputedStyle(best).zIndex, 10) || 0;
        let bestStack = stackIndexMap.has(best.id) ? stackIndexMap.get(best.id) : -1;
        for (let i = 1; i < openModals.length; i++) {
            const m = openModals[i];
            const z = parseInt(window.getComputedStyle(m).zIndex, 10) || 0;
            const s = stackIndexMap.has(m.id) ? stackIndexMap.get(m.id) : -1;
            if (z > bestZ || (z === bestZ && (s > bestStack || (s === bestStack && i > openModals.indexOf(best))))) {
                best = m;
                bestZ = z;
                bestStack = s;
            }
        }
        return best;
    }

    function closeModalElementCleanly(modalEl) {
        if (!modalEl) return;
        if (modalEl.id === 'scanner-modal') {
            window.closeScannerModal();
        } else if (modalEl.id === 'sl-confirm-modal') {
            window.resolveCustomConfirm(false);
        } else if (modalEl.id === 'popup-ad-modal') {
            window.closePopupAdModal();
        } else if (modalEl.id) {
            window.closeModal(modalEl.id);
        } else {
            modalEl.classList.remove('open');
            syncModalBodyLock();
        }
    }

    window.openModal = function openModal(id) {
        const el = document.getElementById(id);
        if (!el) return;
        const wasOpen = el.classList.contains('open');
        const t = modalCloseTimers.get(el);
        if (t) {
            clearTimeout(t);
            modalCloseTimers.delete(el);
        }
        el.classList.remove('closing');
        el.classList.add('open');
        syncModalBodyLock();

        const searchInput = document.getElementById('search-input');
        if (searchInput && document.activeElement === searchInput) {
            try { searchInput.blur(); } catch (e) {}
        }

        if (!wasOpen && !isHandlingPopstate) {
            const token = ++modalNavSeq;
            modalNavStack.push({ id, token });
            const nextState = {
                slNav: 'modal',
                modalId: id,
                token,
                route: getCurrentRouteHashForState()
            };
            try {
                if (pendingHistoryBackCount > 0) {
                    pendingHistoryBackCount = Math.max(0, pendingHistoryBackCount - 1);
                    if (pendingHistoryBackCount === 0) {
                        clearTimeout(pendingHistoryBackTimer);
                        pendingHistoryBackTimer = null;
                    }
                    window.history.replaceState(nextState, '', window.location.href);
                } else {
                    window.history.pushState(nextState, '', window.location.href);
                }
            } catch (e) {}
        }

        if (id === 'detail-modal' && !wasOpen) {
            playEventAudio('product_detail_open');
        }
    };

    window.closeModal = function closeModal(id) {
        const el = document.getElementById(id);
        if (!el) return;
        const wasOpen = el.classList.contains('open');
        const removedFromStack = removeModalFromNavStack(id);
        if (wasOpen && removedFromStack && !isHandlingPopstate) {
            scheduleModalHistoryBackSync();
        }

        if (el.id === 'popup-ad-modal' && el.classList.contains('open')) {
            if (el.classList.contains('closing')) return;
            playEventAudio('popup_ad_close');
            el.classList.add('closing');
            const t = setTimeout(() => {
                el.classList.remove('open', 'closing');
                modalCloseTimers.delete(el);
                syncModalBodyLock();
                onPopupAdClosedTransitionEnd();
                if (!document.querySelector('.modal-backdrop.open:not(.closing)')) {
                    setTimeout(() => focusHomeSearchInput(), 50);
                }
            }, 250);
            modalCloseTimers.set(el, t);
            return;
        }
        el.classList.remove('open', 'closing');
        syncModalBodyLock();
        if (id === 'add-modal') {
            clearAddProductDraft();
        }
        if (wasOpen && !document.querySelector('.modal-backdrop.open:not(.closing)')) {
            setTimeout(() => focusHomeSearchInput(), 50);
        }
    };

    // Modals close strictly via explicit Close / Cancel / Done buttons (or Escape key / mobile Back), never on outside backdrop click

    document.addEventListener('keydown', (e) => {
        const isEsc = e.key === 'Escape' || e.key === 'Esc' || e.code === 'Escape' || e.keyCode === 27;
        if (!isEsc) return;
        if (activePortalInfo) {
            e.preventDefault();
            e.stopPropagation();
            closeActivePremiumSelect();
            return;
        }
        const top = getTopmostOpenModal();
        if (top) {
            e.preventDefault();
            e.stopPropagation();
            closeModalElementCleanly(top);
        }
    }, true);

    // ================= SUPABASE REST HELPERS =================
    function loadStoredSessions() {
        try {
            const rawU = localStorage.getItem(LS_USER_SESSION_KEY);
            if (rawU) state.userSession = JSON.parse(rawU);
        } catch (e) { state.userSession = null; }
        try {
            const rawA = localStorage.getItem(LS_ADMIN_SESSION_KEY);
            if (rawA) state.adminSession = JSON.parse(rawA);
        } catch (e) { state.adminSession = null; }
        try {
            const rawCfg = localStorage.getItem(LS_SITE_CONFIG_KEY);
            if (rawCfg) {
                const parsed = JSON.parse(rawCfg);
                if (parsed && typeof parsed === 'object') {
                    state.siteConfig = mergeSiteConfig(parsed);
                }
            }
        } catch (e) {}
        try {
            const rawBL = localStorage.getItem(LS_BRAND_LOGOS_KEY);
            if (rawBL) {
                const parsedBL = JSON.parse(rawBL);
                if (parsedBL && typeof parsedBL === 'object') {
                    state.brandLogos = parsedBL;
                }
            }
        } catch (e) {}
    }

    function mergeSiteConfig(raw = {}) {
        const src = raw || {};
        const merged = {
            ...DEFAULT_SITE_CONFIG,
            ...src,
            announcement: {
                ...DEFAULT_SITE_CONFIG.announcement,
                ...(src.announcement || {})
            },
            popup_ad: {
                ...DEFAULT_SITE_CONFIG.popup_ad,
                ...(src.popup_ad || {})
            },
            popup_ads: (() => {
                if (Array.isArray(src.popup_ads)) {
                    return src.popup_ads
                        .map((item, idx) => normalizeSinglePopupAd(item, idx))
                        .sort((a, b) => (a.order - b.order));
                }
                const leg = { ...DEFAULT_SITE_CONFIG.popup_ad, ...(src.popup_ad || {}) };
                const hasLegContent = Boolean(
                    leg.enabled ||
                    String(leg.title || '').trim() ||
                    String(leg.subtitle || '').trim() ||
                    safeImageUrl(leg.image_url) ||
                    String(leg.cta_url || '').trim() ||
                    String(leg.cta_product_barcode || '').trim()
                );
                return hasLegContent ? [normalizeSinglePopupAd({ ...leg, id: leg.id || 'ad_1', order: 1 }, 0)] : null;
            })(),
            festival_themes: (() => {
                const rawFt = (src.festival_themes && typeof src.festival_themes === 'object') ? src.festival_themes : {};
                const clampNum = (v, min, max, fallback) => {
                    const n = Number(v);
                    return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : fallback;
                };
                const rawImgs = Array.isArray(rawFt.custom_images) ? rawFt.custom_images : [];
                const cleanImgs = rawImgs
                    .map((item, idx) => ({
                        id: String(item?.id || `cimg_${idx + 1}`),
                        url: safeImageUrl(item?.url),
                        label: String(item?.label || '').trim()
                    }))
                    .filter((item) => Boolean(item.url));
                const dirRaw = String(rawFt.custom_direction || 'down');
                return {
                    enabled: Boolean(rawFt.enabled),
                    active_themes: Array.isArray(rawFt.active_themes) ? rawFt.active_themes.filter(Boolean) : [],
                    custom_enabled: Boolean(rawFt.custom_enabled),
                    custom_direction: (dirRaw === 'up' || dirRaw === 'mix') ? dirRaw : 'down',
                    custom_spin: rawFt.custom_spin !== false,
                    custom_greeting: String(rawFt.custom_greeting || '').trim(),
                    custom_images: cleanImgs,
                    thickness: clampNum(rawFt.thickness, 0.4, 2.6, 1.0),
                    speed: clampNum(rawFt.speed, 0.25, 3.0, 1.0),
                    density: clampNum(rawFt.density, 10, 100, 55),
                    opacity: clampNum(rawFt.opacity, 15, 100, 85),
                    wind: clampNum(rawFt.wind, 0, 100, 45),
                    show_banner: rawFt.show_banner !== false,
                    over_modals: Boolean(rawFt.over_modals),
                    mobile_enabled: rawFt.mobile_enabled !== false
                };
            })(),
            audio_effects: (() => {
                const rawAudio = (src.audio_effects && typeof src.audio_effects === 'object') ? src.audio_effects : {};
                const hasTracks = hasAnyConfiguredAudioTrack(rawAudio.tracks);
                const isCustom = Boolean(rawAudio._customized);
                const volNum = Number(rawAudio.volume);
                const useDefaultVol = (!isCustom && !hasTracks && (!Number.isFinite(volNum) || volNum === 0.7));
                return {
                    _customized: isCustom,
                    enabled: rawAudio.enabled !== false,
                    volume: useDefaultVol
                        ? DEFAULT_SITE_CONFIG.audio_effects.volume
                        : (Number.isFinite(volNum) ? Math.min(1, Math.max(0, volNum)) : DEFAULT_SITE_CONFIG.audio_effects.volume),
                    tracks: (hasTracks || isCustom)
                        ? { ...(rawAudio.tracks || {}) }
                        : { ...DEFAULT_SITE_CONFIG.audio_effects.tracks }
                };
            })()
        };
        if (!src.category_add_audience) {
            merged.category_add_audience = 'all';
        }
        if (!src.brand_add_audience) {
            merged.brand_add_audience = 'all';
        }
        if (!src.category_edit_audience) {
            merged.category_edit_audience = 'admin_only';
        }
        if (!src.brand_edit_audience) {
            merged.brand_edit_audience = 'admin_only';
        }
        if (!src.added_info_audience) {
            merged.added_info_audience = 'all';
        }
        if (!src.zoom_png_download_audience) {
            merged.zoom_png_download_audience = 'all';
        }
        if (!Array.isArray(merged.custom_sections)) merged.custom_sections = [];
        if (!Array.isArray(merged.custom_nav_links)) merged.custom_nav_links = [];
        if (!Array.isArray(merged.custom_units) || !merged.custom_units.length) {
            merged.custom_units = [...DEFAULT_SITE_CONFIG.custom_units];
        }
        return merged;
    }

    function saveUserSession(sess) {
        state.userSession = sess || null;
        try {
            if (sess) localStorage.setItem(LS_USER_SESSION_KEY, JSON.stringify(sess));
            else localStorage.removeItem(LS_USER_SESSION_KEY);
        } catch (e) {}
    }

    function saveAdminSession(sess) {
        state.adminSession = sess || null;
        try {
            if (sess) localStorage.setItem(LS_ADMIN_SESSION_KEY, JSON.stringify(sess));
            else localStorage.removeItem(LS_ADMIN_SESSION_KEY);
        } catch (e) {}
    }

    async function refreshUserTokenIfNeeded() {
        const sess = state.userSession;
        if (!sess || !sess.refresh_token) return false;
        const nowSec = Math.floor(Date.now() / 1000);
        if (sess.expires_at && sess.expires_at - 60 > nowSec) return true;

        const cfg = getConfig();
        if (!cfg.isConfigured) return false;
        try {
            const resp = await fetch(`${cfg.SUPABASE_URL}/auth/v1/token?grant_type=refresh_token`, {
                method: 'POST',
                headers: {
                    apikey: cfg.SUPABASE_ANON_KEY,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ refresh_token: sess.refresh_token })
            });
            if (!resp.ok) {
                saveUserSession(null);
                return false;
            }
            const json = await resp.json();
            if (json && json.access_token) {
                saveUserSession({
                    access_token: json.access_token,
                    refresh_token: json.refresh_token || sess.refresh_token,
                    expires_at: Math.floor(Date.now() / 1000) + (Number(json.expires_in) || 3600),
                    user: json.user || sess.user
                });
                return true;
            }
        } catch (e) {}
        return false;
    }

    async function supaFetch(path, options = {}) {
        const cfg = getConfig();
        if (!cfg.isConfigured) {
            throw new Error('Supabase is not configured yet.');
        }

        let authBearer = cfg.SUPABASE_ANON_KEY;
        if (!options.useAnon && state.userSession && state.userSession.access_token) {
            const valid = await refreshUserTokenIfNeeded();
            if (valid && state.userSession?.access_token) {
                authBearer = state.userSession.access_token;
            }
        }

        const headers = {
            apikey: cfg.SUPABASE_ANON_KEY,
            Authorization: `Bearer ${authBearer}`,
            ...(options.headers || {})
        };

        const resp = await fetch(`${cfg.SUPABASE_URL}${path}`, {
            cache: options.cache || 'no-store',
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

    let catalogLoadSeq = 0;
    let pendingCatalogReset = false;

    function getLiveFilterQuery(raw, minLen = 2) {
        const clean = String(raw || '').trim();
        return clean.length >= minLen ? clean : '';
    }

    function dedupeProductsByBarcode(list = []) {
        const map = new Map();
        (Array.isArray(list) ? list : []).forEach((item) => {
            if (!item || !item.barcode) return;
            const key = String(item.barcode).trim();
            if (!key || map.has(key)) return;
            map.set(key, item);
        });
        return Array.from(map.values());
    }

    function resolveCatalogOrderParam(sortVal) {
        const s = String(sortVal || 'created_at.desc').trim();
        if (s === 'verified.desc') return 'verified.desc,created_at.desc,barcode.asc';
        if (s === 'name.asc') return 'name.asc,barcode.asc';
        return 'created_at.desc,barcode.asc';
    }

    window.reloadProducts = async function reloadProducts(reset = true) {
        const cfg = getConfig();
        if (!cfg.isConfigured) {
            renderUnconfiguredState();
            return;
        }

        if (state.loading) {
            if (reset) pendingCatalogReset = true;
            return;
        }
        state.loading = true;
        const mySeq = ++catalogLoadSeq;

        if (reset) {
            state.offset = 0;
            state.products = [];
            renderSkeletons(8);
        }

        const sortVal = document.getElementById('sort-select')?.value || 'created_at.desc';
        state.sort = sortVal;
        const statusVal = document.getElementById('status-filter-select')?.value || state.statusFilter || 'all';
        state.statusFilter = statusVal;

        const params = new URLSearchParams();
        params.set('select', '*');
        params.set('order', resolveCatalogOrderParam(state.sort));
        params.set('limit', String(cfg.PAGE_SIZE));
        params.set('offset', String(state.offset));

        if (state.category === 'SL479') {
            params.set('barcode', 'like.479*');
        } else if (state.category !== 'ALL') {
            params.set('category', `eq.${state.category}`);
        }

        if (statusVal === 'verified') {
            params.set('verified', 'eq.true');
        } else if (statusVal === 'unverified') {
            params.set('verified', 'eq.false');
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
            if (mySeq !== catalogLoadSeq || pendingCatalogReset) return;
            const rows = Array.isArray(data) ? data : [];
            rows.forEach((row) => trackRealtimeProductTimestamp(row));
            state.products = dedupeProductsByBarcode(reset ? rows : [...state.products, ...rows]);
            state.offset += rows.length;
            state.hasMore = rows.length === cfg.PAGE_SIZE;
            renderProducts();
        } catch (err) {
            if (mySeq !== catalogLoadSeq || pendingCatalogReset) return;
            console.error('Catalog load error:', err);
            showToast(`Failed to load products: ${err.message}`, 'error');
            renderErrorState(err.message);
        } finally {
            state.loading = false;
            if (pendingCatalogReset) {
                pendingCatalogReset = false;
                window.reloadProducts(true);
            }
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

    function refreshVisibleCatalogViews() {
        if (Array.isArray(state.products) && state.products.length > 0) {
            renderProducts();
        }
        if (document.body.classList.contains('brands-page-active')) {
            renderBrandsPageGrid();
        }
        if (isAdminPanelPageOpen() && state.adminPanelTab === 'taxonomy') {
            renderAdminTaxonomyRows();
        }
        if (document.getElementById('taxonomy-detail-modal')?.classList.contains('open') && state.taxDetailState) {
            renderTaxonomyDetailModalContent();
        }
        if (document.getElementById('detail-modal')?.classList.contains('open') && state.selectedProduct) {
            renderProductDetailModal(state.selectedProduct);
        }
        if (isProfilePageOpen()) {
            renderProfilePage();
        }
    }

    const SS_TAXONOMY_CACHE_KEY = 'sl_taxonomy_cache_v1';
    const TAXONOMY_CACHE_TTL_MS = 5 * 60 * 1000;

    async function loadCategoriesFromDB(forceRefresh = true) {
        mergeCategories();
        mergeBrands();
        const cfg = getConfig();
        if (!cfg.isConfigured) return;

        if (!forceRefresh) {
            try {
                const raw = sessionStorage.getItem(SS_TAXONOMY_CACHE_KEY);
                if (raw) {
                    const cached = JSON.parse(raw);
                    if (cached && cached.ts && (Date.now() - cached.ts < TAXONOMY_CACHE_TTL_MS)) {
                        if (cached.shortMap && typeof cached.shortMap === 'object') state.categoryShortLabels = cached.shortMap;
                        if (cached.brandLogoMap && typeof cached.brandLogoMap === 'object') {
                            state.brandLogos = cached.brandLogoMap;
                            try { localStorage.setItem(LS_BRAND_LOGOS_KEY, JSON.stringify(cached.brandLogoMap)); } catch (e) {}
                        }
                        if (cached.taxonomyCounts) state.taxonomyCounts = cached.taxonomyCounts;
                        if (Array.isArray(cached.categories) && cached.categories.length > 0) {
                            state.categories = cached.categories;
                            populateCategorySelect(document.getElementById('f-category')?.value || state.categories[0] || 'General', 'f-category');
                            populateCategorySelect(document.getElementById('e-category')?.value || state.categories[0] || 'General', 'e-category');
                            renderCategoryPills();
                        }
                        if (Array.isArray(cached.brands) && cached.brands.length > 0) {
                            state.brands = cached.brands;
                            populateBrandSelect(document.getElementById('f-brand')?.value || '', 'f-brand');
                            populateBrandSelect(document.getElementById('e-brand')?.value || '', 'e-brand');
                        }
                        refreshVisibleCatalogViews();
                        return;
                    }
                }
            } catch (e) {}
        }

        const managedCats = [];
        const managedBrands = [];
        const shortMap = {};
        const brandLogoMap = {};
        const catCounts = {};
        const brandCounts = {};

        try {
            const brandFetch = supaFetch('/rest/v1/sl_brands?select=name,logo_url&order=name.asc&limit=500', { method: 'GET', useAnon: true })
                .catch(() => supaFetch('/rest/v1/sl_brands?select=name&order=name.asc&limit=500', { method: 'GET', useAnon: true }))
                .then((bRes) => {
                    if (Array.isArray(bRes?.data)) {
                        const freshLogos = {};
                        bRes.data.forEach((b) => {
                            const cleanName = String(b?.name || '').trim().replace(/\s+/g, ' ');
                            if (!cleanName) return;
                            const safeL = safeBrandLogoUrl(b.logo_url);
                            const k = cleanName.toLowerCase();
                            if (!Object.prototype.hasOwnProperty.call(freshLogos, k) || (!freshLogos[k] && safeL)) {
                                freshLogos[k] = safeL;
                            }
                        });
                        state.brandLogos = freshLogos;
                        try { localStorage.setItem(LS_BRAND_LOGOS_KEY, JSON.stringify(freshLogos)); } catch (e) {}
                        refreshVisibleCatalogViews();
                    }
                    return bRes;
                });

            const [catRes, brandRes, prodRes] = await Promise.allSettled([
                supaFetch('/rest/v1/sl_categories?select=name,short_label,sort_order&order=sort_order.asc,name.asc&limit=500', { method: 'GET', useAnon: true }),
                brandFetch,
                supaFetch('/rest/v1/sl_products?select=category,brand&limit=5000', { method: 'GET', useAnon: true })
            ]);

            if (catRes.status === 'fulfilled' && Array.isArray(catRes.value?.data)) {
                catRes.value.data.forEach((c) => {
                    if (c && c.name) {
                        managedCats.push(c.name);
                        if (c.short_label) shortMap[c.name] = c.short_label;
                    }
                });
            }
            if (brandRes.status === 'fulfilled' && Array.isArray(brandRes.value?.data)) {
                brandRes.value.data.forEach((b) => {
                    if (b && b.name) {
                        const cleanName = String(b.name).trim().replace(/\s+/g, ' ');
                        if (!cleanName) return;
                        managedBrands.push(cleanName);
                        const k = cleanName.toLowerCase();
                        const safeL = safeBrandLogoUrl(b.logo_url);
                        if (!Object.prototype.hasOwnProperty.call(brandLogoMap, k) || (!brandLogoMap[k] && safeL)) {
                            brandLogoMap[k] = safeL;
                        }
                    }
                });
            }
            if (prodRes.status === 'fulfilled' && Array.isArray(prodRes.value?.data)) {
                prodRes.value.data.forEach((r) => {
                    if (!r) return;
                    const c = String(r.category || '').trim();
                    const b = String(r.brand || '').trim();
                    if (c) {
                        managedCats.push(c);
                        const ck = c.toLowerCase();
                        catCounts[ck] = (catCounts[ck] || 0) + 1;
                    }
                    if (b) {
                        managedBrands.push(b);
                        const bk = b.toLowerCase();
                        brandCounts[bk] = (brandCounts[bk] || 0) + 1;
                    }
                });
            }

            state.categoryShortLabels = shortMap;
            if (brandRes.status === 'fulfilled' && Array.isArray(brandRes.value?.data)) {
                state.brandLogos = brandLogoMap;
                try { localStorage.setItem(LS_BRAND_LOGOS_KEY, JSON.stringify(brandLogoMap)); } catch (e) {}
            }
            state.taxonomyCounts = { categories: catCounts, brands: brandCounts };

            if (catRes.status === 'fulfilled' && Array.isArray(catRes.value?.data) && catRes.value.data.length > 0) {
                // Use managed categories table + any product categories + any live realtime inserts during fetch
                const seen = new Set();
                const merged = [];
                [...managedCats, ...(rtLiveCategories || [])].forEach((item) => {
                    const clean = String(item || '').trim().replace(/\s+/g, ' ');
                    if (!clean) return;
                    const key = clean.toLowerCase();
                    if (!seen.has(key)) { seen.add(key); merged.push(clean); }
                });
                state.categories = merged;
                populateCategorySelect(document.getElementById('f-category')?.value || state.categories[0] || 'General', 'f-category');
                populateCategorySelect(document.getElementById('e-category')?.value || state.categories[0] || 'General', 'e-category');
                renderCategoryPills();
            } else {
                mergeCategories([...managedCats, ...(rtLiveCategories || [])]);
            }

            if (brandRes.status === 'fulfilled' && Array.isArray(brandRes.value?.data) && brandRes.value.data.length > 0) {
                const seenB = new Set();
                const mergedB = [];
                [...managedBrands, ...(rtLiveBrands || [])].forEach((item) => {
                    const clean = String(item || '').trim().replace(/\s+/g, ' ');
                    if (!clean) return;
                    const key = clean.toLowerCase();
                    if (!seenB.has(key)) { seenB.add(key); mergedB.push(clean); }
                });
                mergedB.sort((a, b) => a.localeCompare(b));
                state.brands = mergedB;
                populateBrandSelect(document.getElementById('f-brand')?.value || '', 'f-brand');
                populateBrandSelect(document.getElementById('e-brand')?.value || '', 'e-brand');
            } else {
                mergeBrands([...managedBrands, ...(rtLiveBrands || [])]);
            }
            refreshVisibleCatalogViews();
            try {
                sessionStorage.setItem(SS_TAXONOMY_CACHE_KEY, JSON.stringify({
                    ts: Date.now(),
                    categories: state.categories,
                    brands: state.brands,
                    shortMap,
                    brandLogoMap,
                    taxonomyCounts: state.taxonomyCounts
                }));
            } catch (e) {}
        } catch (e) {}
    }

    function populateTaxonomySelect({ list, selectedVal, defaultVal, selectId, emptyLabel, addLabel, allowAddNew = true }) {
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
        const addNewOpt = allowAddNew ? `<option value="__ADD_NEW__">${escapeHtml(addLabel)}</option>` : '';
        if (rawTarget === '__ADD_NEW__' && allowAddNew) {
            matchedValue = '__ADD_NEW__';
        }
        sel.innerHTML = emptyOpt + optionsHtml + addNewOpt;
        sel.value = matchedValue;
        refreshPremiumSelect(sel);
    }

    function populateCategorySelect(selectedVal = 'Grocery', selectId = 'f-category') {
        const canAdd = canUserAddCategory().allowed;
        populateTaxonomySelect({
            list: state.categories,
            selectedVal,
            defaultVal: state.categories[0] || 'General',
            selectId,
            emptyLabel: '',
            addLabel: '+ New Category...',
            allowAddNew: canAdd
        });
    }

    function populateBrandSelect(selectedVal = '', selectId = 'f-brand') {
        const canAdd = canUserAddBrand().allowed;
        populateTaxonomySelect({
            list: state.brands,
            selectedVal,
            defaultVal: '',
            selectId,
            emptyLabel: '— No Brand —',
            addLabel: '+ New Brand...',
            allowAddNew: canAdd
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
        return state.categoryShortLabels[clean] || SHORT_CATEGORY_LABELS[clean] || clean;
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
        if (show) {
            const perm = isBrand ? canUserAddBrand() : canUserAddCategory();
            if (!perm.allowed) {
                if (perm.reason === 'login_required') {
                    showToast(perm.message, 'warn');
                    window.openAuthModal('login');
                } else {
                    showToast(perm.message, 'warn');
                }
                const sel = document.getElementById(`${prefix}-${kind}`);
                if (sel && sel.value === '__ADD_NEW__') {
                    sel.value = isBrand ? '' : 'Grocery';
                    refreshPremiumSelect(sel);
                }
                return;
            }
        }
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

    function saveNewTaxonomyFromInput(kind, rawValue, selectId) {
        const isBrand = kind === 'brand';
        const perm = isBrand ? canUserAddBrand() : canUserAddCategory();
        if (!perm.allowed) {
            if (perm.reason === 'login_required') {
                showToast(perm.message, 'warn');
                window.openAuthModal('login');
            } else {
                showToast(perm.message, 'warn');
            }
            return null;
        }
        const maxLen = isBrand ? 100 : 60;
        const raw = String(rawValue || '').trim().replace(/\s+/g, ' ').slice(0, maxLen).trim();
        if (raw.length < 2) {
            showToast(`${isBrand ? 'Brand' : 'Category'} name must be at least 2 characters.`, 'warn');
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
            if (isBrand) mergeBrands([...(state.brands || []), finalVal]);
            else mergeCategories([...(state.categories || []), finalVal]);
            markLocalRealtimeWrite(isBrand ? 'sl_brands' : 'sl_categories', finalVal);

            const useAdminTaxRpc = Boolean(
                state.adminSession?.token &&
                hasAdminService(isBrand ? 'brand_add' : 'category_add')
            );
            const rpcName = useAdminTaxRpc
                ? (isBrand ? 'admin_create_brand' : 'admin_create_category')
                : (isBrand ? 'public_create_brand' : 'public_create_category');
            const body = useAdminTaxRpc
                ? (isBrand
                    ? { p_token: state.adminSession.token, p_name: finalVal, p_logo_url: '' }
                    : { p_token: state.adminSession.token, p_name: finalVal, p_short_label: finalVal })
                : (isBrand
                    ? { p_name: finalVal, p_logo_url: '', p_user_token: state.userSession?.user_token || null }
                    : { p_name: finalVal, p_short_label: finalVal, p_user_token: state.userSession?.user_token || null });

            supaFetch(`/rest/v1/rpc/${rpcName}`, {
                method: 'POST',
                useAnon: useAdminTaxRpc,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(body)
            }).then(({ data: rpcRes }) => {
                if (rpcRes && rpcRes.ok === false && rpcRes.message) {
                    showToast(rpcRes.message, 'warn');
                } else {
                    loadCategoriesFromDB();
                    try { localStorage.setItem('SL_FACTS_TAXONOMY_SYNC_PING', String(Date.now())); } catch (e) {}
                }
            }).catch(() => {});
        }
        if (isBrand) populateBrandSelect(finalVal, selectId);
        else populateCategorySelect(finalVal, selectId);
        const selEl = document.getElementById(selectId);
        if (selEl) {
            selEl.dispatchEvent(new Event('change', { bubbles: true }));
        }
        if (!existing) playEventAudio('taxonomy_save');
        showToast(existing ? `Selected existing ${kind} "${finalVal}"` : `Added new ${kind} "${finalVal}"`);
        return finalVal;
    }

    function confirmNewTaxonomy(kind, prefix = 'f') {
        const input = document.getElementById(`${prefix}-new-${kind}-input`);
        const finalVal = saveNewTaxonomyFromInput(kind, input ? input.value : '', `${prefix}-${kind}`);
        if (!finalVal) {
            const isBrand = kind === 'brand';
            const perm = isBrand ? canUserAddBrand() : canUserAddCategory();
            if (!perm.allowed) {
                toggleNewTaxonomyInput(kind, false, prefix);
            } else if (input) {
                input.focus();
            }
            return null;
        }
        toggleNewTaxonomyInput(kind, false, prefix);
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

    window.refreshAll = function refreshAll(playSound = false) {
        loadSiteConfigFromDB();
        loadStats();
        loadCategoriesFromDB(playSound === true);
        window.reloadProducts(true);
        if (isProfilePageOpen() && !state.profileLoading) {
            window.refreshProfilePageData();
        }
        if (playSound === true) {
            playEventAudio('search_catalog');
        }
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

    function buildProductCardHtml(p, clickAttr) {
        const img = safeImageUrl(p.image_url);
        const isSL = String(p.barcode || '').startsWith('479');
        const verifiedBadge = p.verified
            ? `<span class="badge badge-verified">✓ Verified</span>`
            : (String(p.source || '').toLowerCase().includes('pos') ? `<span class="badge badge-source">POS Sync</span>` : '');
        const bLogo = getBrandLogoUrl(p.brand);
        return `
            <article class="product-card" onclick="${clickAttr}" tabindex="0" onkeydown="if(event.key==='Enter'){${clickAttr}}">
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
                        <span class="product-brand">
                            ${bLogo ? `<img src="${escapeHtml(bLogo)}" alt="" class="brand-logo-inline" onerror="this.style.display='none'" />` : ''}
                            <span style="overflow:hidden; text-overflow:ellipsis;">${escapeHtml(p.brand || 'No Brand')}</span>
                        </span>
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
    }

    function renderProducts() {
        const grid = document.getElementById('products-grid');
        const loadMoreWrap = document.getElementById('load-more-wrap');
        loadMoreWrap.style.display = state.hasMore ? 'block' : 'none';

        if (!state.products.length) {
            const q = state.search.trim();
            const isBarcodeQuery = /^[0-9]{6,14}$/.test(q) || (/^[A-Za-z0-9._/-]{3,32}$/.test(q) && /\d/.test(q));
            const statusLabel = state.statusFilter === 'unverified'
                ? 'unverified'
                : (state.statusFilter === 'verified' ? 'verified' : '');
            const emptyHeading = q
                ? `No product found for "${escapeHtml(q)}"`
                : (statusLabel ? `No ${statusLabel} products found` : 'No products in this catalog yet');
            grid.innerHTML = `
                <div class="empty-state">
                    <svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" stroke-width="1.8"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
                    <h3>${emptyHeading}</h3>
                    <p>${isBarcodeQuery
                        ? 'This barcode is not in SL Product Facts yet. Add it once so it is available across the public product database and 1-Way POS Sync API!'
                        : (statusLabel ? `No ${statusLabel} products match the current category filter.` : 'Be the first to contribute retail products with barcodes and photos.')}</p>
                    ${statusLabel && !isBarcodeQuery
                        ? `<button type="button" class="btn btn-ghost" onclick="resetCatalogStatusFilter()">Show All Products</button>`
                        : `<button type="button" class="btn btn-primary" onclick="openAddModal('${isBarcodeQuery ? escapeHtml(q) : ''}')">
                               ${isBarcodeQuery ? `+ Add ${escapeHtml(q)}` : '+ Add Product'}
                           </button>`}
                </div>
            `;
            return;
        }

        grid.innerHTML = state.products.map((p, idx) => buildProductCardHtml(p, `openProductDetail(${idx})`)).join('');
    }

    // ================= SEARCH & FILTERING =================
    let searchLookupSeq = 0;
    let searchAutoLookupTimer = null;
    let searchAutoNotFoundTimer = null;
    let lastAutoOpenedBarcode = '';
    let lastNotFoundPromptedBarcode = '';

    function isSearchBarcodeCandidate(raw) {
        const clean = String(raw || '').trim();
        return /^(?=.*\d)[A-Za-z0-9._/*+$-]{3,64}$/.test(clean);
    }

    function isFullNumericBarcodeCandidate(raw) {
        const clean = String(raw || '').trim();
        return /^\d{8,64}$/.test(clean);
    }

    function clearHomeSearchInputAfterProductOpen() {
        clearTimeout(searchAutoLookupTimer);
        clearTimeout(searchAutoNotFoundTimer);
        searchLookupSeq += 1;
        lastAutoOpenedBarcode = '';
        lastNotFoundPromptedBarcode = '';
        const input = document.getElementById('search-input');
        if (input) input.value = '';
        const clearBtn = document.getElementById('clear-search-btn');
        if (clearBtn) clearBtn.style.display = 'none';
        if (state.search) {
            state.search = '';
            window.reloadProducts(true);
        }
    }

    async function lookupAndOpenByBarcode(rawCode, { promptIfNotFound = false, syncCatalog = true, clearSearchOnOpen = true } = {}) {
        const clean = String(rawCode || '').trim();
        if (!clean || !isSearchBarcodeCandidate(clean)) return false;
        const check = validateBarcode(clean);
        if (!check.valid) return false;
        const cfg = getConfig();
        if (!cfg.isConfigured) return false;

        const seq = ++searchLookupSeq;
        let found = (Array.isArray(state.products) ? state.products : []).find(
            (p) => p && String(p.barcode || '').trim() === check.barcode
        ) || null;

        if (!found) {
            try {
                const { data } = await supaFetch(
                    `/rest/v1/sl_products?barcode=eq.${encodeURIComponent(check.barcode)}&select=*&limit=1`,
                    { method: 'GET' }
                );
                if (Array.isArray(data) && data.length > 0) {
                    found = data[0];
                }
            } catch (err) {
                return false;
            }
        }

        const currentSearch = String(document.getElementById('search-input')?.value || '').trim();
        if (seq !== searchLookupSeq && currentSearch !== check.barcode) {
            return false;
        }
        if (currentSearch && currentSearch !== check.barcode) {
            return false;
        }

        if (found) {
            clearTimeout(searchAutoNotFoundTimer);
            const detailModal = document.getElementById('detail-modal');
            const alreadyShowingSame = detailModal?.classList.contains('open')
                && String(state.selectedProduct?.barcode || '').trim() === String(found.barcode || '').trim();
            if (!alreadyShowingSame && (promptIfNotFound || lastAutoOpenedBarcode !== check.barcode)) {
                lastAutoOpenedBarcode = check.barcode;
                renderProductDetailModal(found);
                window.openModal('detail-modal');
            }
            if (clearSearchOnOpen) {
                clearHomeSearchInputAfterProductOpen();
            } else if (syncCatalog && state.search !== check.barcode) {
                state.search = check.barcode;
                const clearBtn = document.getElementById('clear-search-btn');
                if (clearBtn) clearBtn.style.display = 'inline-flex';
                window.reloadProducts(true);
            }
            return true;
        }

        if (promptIfNotFound && lastNotFoundPromptedBarcode !== check.barcode) {
            const anyAddOrConfirmOpen = document.getElementById('add-modal')?.classList.contains('open')
                || document.getElementById('sl-confirm-modal')?.classList.contains('open');
            if (anyAddOrConfirmOpen) return false;
            lastNotFoundPromptedBarcode = check.barcode;
            if (syncCatalog && state.search !== check.barcode) {
                state.search = check.barcode;
                const clearBtn = document.getElementById('clear-search-btn');
                if (clearBtn) clearBtn.style.display = 'inline-flex';
                window.reloadProducts(true);
            }
            const wantAdd = await showCustomConfirm({
                title: 'Not Found in Database',
                message: `Barcode "${check.barcode}" was not found in the SL Product Facts database. Would you like to add a new product for this barcode?`,
                confirmText: '+ Add Product',
                danger: false
            });
            if (wantAdd) {
                window.openAddModal(check.barcode);
            }
        }
        return false;
    }

    function initHomeSearchHardwareScanner() {
        const inputEl = document.getElementById('search-input');
        if (!inputEl || inputEl._slHardwareScannerBound) return;
        inputEl._slHardwareScannerBound = true;

        const minBurstLen = 4;
        const maxCharGapMs = 65;
        const maxAvgDeltaMs = 60;
        const settleNoEnterMs = 95;

        let lastKeyTime = 0;
        let firstChar = '';
        let preScanValue = '';
        let preScanSelStart = 0;
        let preScanSelEnd = 0;
        let strippedFirstChar = false;
        let bufferedRest = '';
        let timings = [];
        let isCapturingBurst = false;
        let flushTimer = null;

        function resetState() {
            clearTimeout(flushTimer);
            flushTimer = null;
            firstChar = '';
            preScanValue = '';
            preScanSelStart = 0;
            preScanSelEnd = 0;
            strippedFirstChar = false;
            bufferedRest = '';
            timings = [];
            isCapturingBurst = false;
            delete inputEl.dataset.slScanning;
        }

        function flushAsHumanTyping() {
            clearTimeout(flushTimer);
            flushTimer = null;
            delete inputEl.dataset.slScanning;
            const toInsert = (strippedFirstChar ? firstChar : '') + bufferedRest;
            const wasStripped = strippedFirstChar;
            const savedPre = preScanValue;
            const savedStart = preScanSelStart;
            const savedEnd = preScanSelEnd;

            firstChar = '';
            preScanValue = '';
            strippedFirstChar = false;
            bufferedRest = '';
            timings = [];
            isCapturingBurst = false;

            if (toInsert.length > 0) {
                if (wasStripped) {
                    inputEl.value = savedPre.slice(0, savedStart) + toInsert + savedPre.slice(savedEnd);
                    const newPos = savedStart + toInsert.length;
                    try { inputEl.setSelectionRange(newPos, newPos); } catch (err) {}
                } else {
                    const cur = inputEl.value;
                    const pos = typeof inputEl.selectionStart === 'number' ? inputEl.selectionStart : cur.length;
                    const end = typeof inputEl.selectionEnd === 'number' ? inputEl.selectionEnd : cur.length;
                    inputEl.value = cur.slice(0, pos) + toInsert + cur.slice(end);
                    const newPos = pos + toInsert.length;
                    try { inputEl.setSelectionRange(newPos, newPos); } catch (err) {}
                }
                inputEl.dispatchEvent(new Event('input', { bubbles: true }));
            }
        }

        function completeBarcodeScan(fullCode) {
            const cleanCode = String(fullCode || '').trim();
            resetState();
            if (!cleanCode) return;
            clearTimeout(searchAutoLookupTimer);
            clearTimeout(searchAutoNotFoundTimer);
            lastAutoOpenedBarcode = '';
            lastNotFoundPromptedBarcode = '';
            inputEl.value = cleanCode;
            const clearBtn = document.getElementById('clear-search-btn');
            if (clearBtn) clearBtn.style.display = 'inline-flex';
            lookupAndOpenByBarcode(cleanCode, { promptIfNotFound: true, syncCatalog: true, clearSearchOnOpen: true });
            playEventAudio('search_catalog');
        }

        inputEl.addEventListener('keydown', (e) => {
            if (e.isComposing || e.keyCode === 229 || e.ctrlKey || e.altKey || e.metaKey) {
                if (bufferedRest.length > 0 || strippedFirstChar) flushAsHumanTyping();
                else resetState();
                return;
            }

            const now = performance.now();
            const delta = lastKeyTime > 0 ? (now - lastKeyTime) : 9999;

            if (e.key === 'Enter' || e.key === 'Tab') {
                const fullBurst = firstChar + bufferedRest;
                const avgDelta = timings.length > 0 ? (timings.reduce((a, b) => a + b, 0) / timings.length) : 9999;
                const isConfirmedBurst = isCapturingBurst && fullBurst.length >= minBurstLen && delta <= 95 && avgDelta <= maxAvgDeltaMs;

                if (isConfirmedBurst) {
                    e.preventDefault();
                    e.stopPropagation();
                    if (typeof e.stopImmediatePropagation === 'function') e.stopImmediatePropagation();
                    completeBarcodeScan(fullBurst);
                    return;
                }

                if (bufferedRest.length > 0 || strippedFirstChar) {
                    flushAsHumanTyping();
                } else {
                    resetState();
                }
                return;
            }

            if (e.key === 'Shift' || e.key === 'CapsLock' || e.repeat) {
                return;
            }

            if (!e.key || e.key.length !== 1) {
                if (bufferedRest.length > 0 || strippedFirstChar) flushAsHumanTyping();
                else resetState();
                return;
            }

            lastKeyTime = now;

            if (!firstChar || delta > maxCharGapMs) {
                if (bufferedRest.length > 0 || strippedFirstChar) {
                    flushAsHumanTyping();
                }
                clearTimeout(flushTimer);
                preScanValue = inputEl.value;
                preScanSelStart = typeof inputEl.selectionStart === 'number' ? inputEl.selectionStart : preScanValue.length;
                preScanSelEnd = typeof inputEl.selectionEnd === 'number' ? inputEl.selectionEnd : preScanValue.length;
                firstChar = e.key;
                strippedFirstChar = false;
                bufferedRest = '';
                timings = [];
                isCapturingBurst = false;
                delete inputEl.dataset.slScanning;
                return;
            }

            e.preventDefault();
            e.stopPropagation();
            if (typeof e.stopImmediatePropagation === 'function') e.stopImmediatePropagation();

            bufferedRest += e.key;
            timings.push(delta);
            isCapturingBurst = true;
            inputEl.dataset.slScanning = '1';

            if (bufferedRest.length === 2 && !strippedFirstChar) {
                strippedFirstChar = true;
                inputEl.value = preScanValue;
                try { inputEl.setSelectionRange(preScanSelStart, preScanSelEnd); } catch (err) {}
            }

            clearTimeout(flushTimer);
            flushTimer = setTimeout(() => {
                const fullBurst = firstChar + bufferedRest;
                const avgDelta = timings.length > 0 ? (timings.reduce((a, b) => a + b, 0) / timings.length) : 9999;
                if (fullBurst.length >= 6 && avgDelta <= maxAvgDeltaMs) {
                    completeBarcodeScan(fullBurst);
                } else {
                    flushAsHumanTyping();
                }
            }, settleNoEnterMs);
        }, true);

        inputEl.addEventListener('blur', () => {
            if (bufferedRest.length > 0 || strippedFirstChar) flushAsHumanTyping();
            else resetState();
        });
    }

    function initHomeSearchPersistentFocus() {
        const searchInput = document.getElementById('search-input');
        if (!searchInput || searchInput._slPersistentFocusBound) return;
        searchInput._slPersistentFocusBound = true;

        searchInput.addEventListener('blur', () => {
            setTimeout(() => {
                focusHomeSearchInput();
            }, 150);
        });

        document.addEventListener('click', (e) => {
            if (isTouchMobileDevice()) return;
            if (!isHomeCatalogViewActive() || activePortalInfo) return;
            const selText = window.getSelection ? String(window.getSelection().toString() || '').trim() : '';
            if (selText) return;

            const target = e.target;
            if (!target || typeof target.closest !== 'function') return;

            const isInteractive = target.closest(
                'button, input, textarea, select, a, label, [onclick], [role="button"], .product-card, .premium-select-wrap, .premium-select-portal, .sl-select-wrap, .sl-select-dropdown'
            );
            if (!isInteractive) {
                focusHomeSearchInput();
            } else if (target.closest('#category-pills .pill, #clear-search-btn, .toolbar button, #theme-toggle-btn')) {
                setTimeout(() => focusHomeSearchInput(), 120);
            }
        });

        window.addEventListener('focus', () => {
            setTimeout(() => focusHomeSearchInput(), 60);
        });

        setTimeout(() => focusHomeSearchInput(), 80);
    }

    window.handleSearchInput = function handleSearchInput(val) {
        const inputEl = document.getElementById('search-input');
        if (inputEl && inputEl.dataset.slScanning === '1') return;

        const clean = String(val || '').trim();
        const clearBtn = document.getElementById('clear-search-btn');
        if (clearBtn) clearBtn.style.display = clean ? 'inline-flex' : 'none';

        lastAutoOpenedBarcode = '';
        lastNotFoundPromptedBarcode = '';
        clearTimeout(searchAutoLookupTimer);
        clearTimeout(searchAutoNotFoundTimer);

        const liveQ = getLiveFilterQuery(clean, 2);
        if (!liveQ) {
            searchLookupSeq += 1;
            if (state.search) {
                state.search = '';
                window.reloadProducts(true);
            }
            return;
        }

        searchAutoLookupTimer = setTimeout(() => {
            const curRaw = String(document.getElementById('search-input')?.value || '').trim();
            const latestClean = getLiveFilterQuery(curRaw, 2);
            if (!latestClean) {
                if (state.search) {
                    state.search = '';
                    window.reloadProducts(true);
                }
                return;
            }
            if (isHomeCatalogViewActive() && isFullNumericBarcodeCandidate(curRaw) && hasValidGs1CheckDigit(curRaw)) {
                lookupAndOpenByBarcode(curRaw, { promptIfNotFound: false, syncCatalog: false, clearSearchOnOpen: true })
                    .then((opened) => {
                        if (!opened && state.search !== latestClean) {
                            state.search = latestClean;
                            window.reloadProducts(true);
                        }
                    });
                return;
            }
            if (state.search !== latestClean) {
                state.search = latestClean;
                window.reloadProducts(true);
            }
        }, 280);
    };

    window.handleSearchSubmit = function handleSearchSubmit(e) {
        if (e) e.preventDefault();
        clearTimeout(searchAutoLookupTimer);
        clearTimeout(searchAutoNotFoundTimer);
        lastAutoOpenedBarcode = '';
        lastNotFoundPromptedBarcode = '';
        const input = document.getElementById('search-input');
        const query = (input ? input.value : '').trim();
        const clearBtn = document.getElementById('clear-search-btn');
        if (clearBtn) clearBtn.style.display = query ? 'inline-flex' : 'none';

        if (isSearchBarcodeCandidate(query)) {
            lookupAndOpenByBarcode(query, { promptIfNotFound: true, syncCatalog: true, clearSearchOnOpen: true });
        } else {
            state.search = query;
            window.reloadProducts(true);
        }
        playEventAudio('search_catalog');
    };

    window.clearSearch = function clearSearch() {
        clearTimeout(searchAutoLookupTimer);
        clearTimeout(searchAutoNotFoundTimer);
        searchLookupSeq += 1;
        lastAutoOpenedBarcode = '';
        lastNotFoundPromptedBarcode = '';
        const input = document.getElementById('search-input');
        if (input) input.value = '';
        state.search = '';
        document.getElementById('clear-search-btn').style.display = 'none';
        window.reloadProducts(true);
        playEventAudio('search_catalog');
        setTimeout(() => focusHomeSearchInput(), 40);
    };

    window.selectCategory = function selectCategory(cat, btnEl) {
        state.category = cat;
        document.querySelectorAll('#category-pills .pill').forEach((el) => el.classList.remove('active'));
        if (btnEl) btnEl.classList.add('active');
        window.reloadProducts(true);
        playEventAudio('search_catalog');
    };

    window.onCatalogStatusFilterChange = function onCatalogStatusFilterChange(val) {
        state.statusFilter = val || 'all';
        window.reloadProducts(true);
        playEventAudio('search_catalog');
    };

    window.resetCatalogStatusFilter = function resetCatalogStatusFilter() {
        state.statusFilter = 'all';
        const sel = document.getElementById('status-filter-select');
        if (sel) {
            sel.value = 'all';
            refreshPremiumSelect(sel);
        }
        window.reloadProducts(true);
    };

    // ================= BARCODE SVG GENERATOR (REAL EAN-13 / EAN-8 / UPC-A / CODE 128) =================
    const EAN_L_CODES = ['0001101', '0011001', '0010011', '0111101', '0100011', '0110001', '0101111', '0111011', '0110111', '0001011'];
    const EAN_G_CODES = ['0100111', '0110011', '0011011', '0100001', '0011101', '0111001', '0000101', '0010001', '0001001', '0010111'];
    const EAN_R_CODES = ['1110010', '1100110', '1101100', '1000010', '1011100', '1001110', '1010000', '1000100', '1001000', '1110100'];
    const EAN13_PARITY = ['LLLLLL', 'LLGLGG', 'LLGGLG', 'LLGGGL', 'LGLLGG', 'LGGLLG', 'LGGGLL', 'LGLGLG', 'LGLGGL', 'LGGLGL'];

    // ISO/IEC 15417 Code 128 module widths (values 0..105 + STOP 106)
    const CODE128_PATTERNS = [
        '212222', '222122', '222221', '121223', '121322', '131222', '122213', '122312', '132212', '221213',
        '221312', '231212', '112232', '122132', '122231', '113222', '123122', '123221', '223211', '221132',
        '221231', '213212', '223112', '312131', '311222', '321122', '321221', '312212', '322112', '322211',
        '212123', '212321', '232121', '111323', '131123', '131321', '112313', '132113', '132311', '211313',
        '231113', '231311', '112133', '112331', '132131', '113123', '113321', '133121', '313121', '211331',
        '231131', '213113', '213311', '213131', '311123', '311321', '331121', '312113', '312311', '332111',
        '314111', '221411', '431111', '111224', '111422', '121124', '121421', '141122', '141221', '112214',
        '112412', '122114', '122411', '142112', '142211', '241211', '221114', '413111', '241112', '134111',
        '111242', '121142', '121241', '114212', '124112', '124211', '411212', '421112', '421211', '212141',
        '214121', '412121', '111143', '111341', '131141', '114113', '114311', '411113', '411311', '113141',
        '114131', '311141', '411131', '211412', '211214', '211232', '2331112'
    ];

    function hasValidGs1CheckDigit(digits) {
        if (!/^\d+$/.test(digits) || digits.length < 2) return false;
        let sum = 0;
        for (let i = digits.length - 2, pos = 0; i >= 0; i--, pos++) {
            const d = digits.charCodeAt(i) - 48;
            sum += (pos % 2 === 0) ? d * 3 : d;
        }
        const expected = (10 - (sum % 10)) % 10;
        return expected === (digits.charCodeAt(digits.length - 1) - 48);
    }

    function encodeEanBits(digits) {
        const len = digits.length;
        if (len === 13 && hasValidGs1CheckDigit(digits)) {
            const parity = EAN13_PARITY[digits.charCodeAt(0) - 48];
            let bits = '101';
            const guardFlags = [1, 0, 1];
            for (let i = 1; i <= 6; i++) {
                const d = digits.charCodeAt(i) - 48;
                const enc = parity[i - 1] === 'L' ? EAN_L_CODES[d] : EAN_G_CODES[d];
                bits += enc;
                for (let k = 0; k < 7; k++) guardFlags.push(0);
            }
            bits += '01010';
            guardFlags.push(0, 1, 0, 1, 0);
            for (let i = 7; i <= 12; i++) {
                const d = digits.charCodeAt(i) - 48;
                bits += EAN_R_CODES[d];
                for (let k = 0; k < 7; k++) guardFlags.push(0);
            }
            bits += '101';
            guardFlags.push(1, 0, 1);
            return { format: 'EAN-13', bits, guardFlags };
        }
        if (len === 8 && hasValidGs1CheckDigit(digits)) {
            let bits = '101';
            const guardFlags = [1, 0, 1];
            for (let i = 0; i < 4; i++) {
                const d = digits.charCodeAt(i) - 48;
                bits += EAN_L_CODES[d];
                for (let k = 0; k < 7; k++) guardFlags.push(0);
            }
            bits += '01010';
            guardFlags.push(0, 1, 0, 1, 0);
            for (let i = 4; i < 8; i++) {
                const d = digits.charCodeAt(i) - 48;
                bits += EAN_R_CODES[d];
                for (let k = 0; k < 7; k++) guardFlags.push(0);
            }
            bits += '101';
            guardFlags.push(1, 0, 1);
            return { format: 'EAN-8', bits, guardFlags };
        }
        if (len === 12 && hasValidGs1CheckDigit(digits)) {
            let bits = '101';
            const guardFlags = [1, 0, 1];
            for (let i = 0; i < 6; i++) {
                const d = digits.charCodeAt(i) - 48;
                bits += EAN_L_CODES[d];
                const isOuter = i === 0 ? 1 : 0;
                for (let k = 0; k < 7; k++) guardFlags.push(isOuter);
            }
            bits += '01010';
            guardFlags.push(0, 1, 0, 1, 0);
            for (let i = 6; i < 12; i++) {
                const d = digits.charCodeAt(i) - 48;
                bits += EAN_R_CODES[d];
                const isOuter = i === 11 ? 1 : 0;
                for (let k = 0; k < 7; k++) guardFlags.push(isOuter);
            }
            bits += '101';
            guardFlags.push(1, 0, 1);
            return { format: 'UPC-A', bits, guardFlags };
        }
        return null;
    }

    function encodeCode128Bits(text) {
        const clean = String(text || '00000000').replace(/[^\x20-\x7e]/g, '') || '00000000';
        const values = [];
        let mode = /^\d{2}/.test(clean) ? 'C' : 'B';
        values.push(mode === 'C' ? 105 : 104);

        let i = 0;
        while (i < clean.length) {
            if (mode === 'C') {
                if (i + 1 < clean.length && /^\d{2}$/.test(clean.slice(i, i + 2))) {
                    values.push(Number(clean.slice(i, i + 2)));
                    i += 2;
                } else {
                    values.push(100); // Switch to Code Set B
                    mode = 'B';
                }
            } else {
                const rem = clean.slice(i);
                const digitRun = rem.match(/^\d+/);
                if (digitRun && digitRun[0].length >= 4) {
                    values.push(99); // Switch to Code Set C
                    mode = 'C';
                } else {
                    const chCode = clean.charCodeAt(i) - 32;
                    values.push(Math.max(0, Math.min(94, chCode)));
                    i += 1;
                }
            }
        }

        let checksum = values[0];
        for (let idx = 1; idx < values.length; idx++) {
            checksum += values[idx] * idx;
        }
        values.push(checksum % 103);
        values.push(106); // Stop pattern

        let bits = '';
        for (const v of values) {
            const pat = CODE128_PATTERNS[v];
            for (let k = 0; k < pat.length; k++) {
                const width = Number(pat[k]);
                bits += (k % 2 === 0 ? '1' : '0').repeat(width);
            }
        }
        return { format: 'CODE 128', bits, guardFlags: null };
    }

    function getBarcodeEncoding(code) {
        const str = String(code || '').trim() || '00000000';
        return encodeEanBits(str) || encodeCode128Bits(str);
    }

    function generateBarcodeSvg(code, { height = 40, guardExtra = 6.5, quietLeft = 11, quietRight = 11 } = {}) {
        const str = String(code || '').trim() || '00000000';
        const encoded = getBarcodeEncoding(str);
        const { bits, guardFlags, format } = encoded;
        const totalModules = bits.length + quietLeft + quietRight;
        const guardHeight = height + guardExtra;
        const totalHeight = height + 11.2;
        const textY = height + 8.8;
        const els = [`<rect x="0" y="0" width="${totalModules}" height="${totalHeight}" fill="#ffffff"/>`];

        let i = 0;
        while (i < bits.length) {
            if (bits[i] !== '1') {
                i++;
                continue;
            }
            const isGuard = guardFlags ? guardFlags[i] === 1 : false;
            let j = i + 1;
            while (j < bits.length && bits[j] === '1' && ((guardFlags ? guardFlags[j] === 1 : false) === isGuard)) {
                j++;
            }
            const w = j - i;
            const barH = isGuard ? guardHeight : height;
            els.push(`<rect x="${quietLeft + i}" y="0" width="${w}" height="${barH}" fill="#000000" shape-rendering="crispEdges"/>`);
            i = j;
        }

        const textStyle = 'font-family="JetBrains Mono, Consolas, monospace" font-weight="700" fill="#000000"';
        if (format === 'EAN-13' && str.length === 13) {
            els.push(`<text x="${quietLeft - 2.5}" y="${textY}" font-size="9.5" text-anchor="end" ${textStyle}>${escapeHtml(str[0])}</text>`);
            els.push(`<text x="${quietLeft + 24}" y="${textY}" font-size="10.2" text-anchor="middle" letter-spacing="0.4" ${textStyle}>${escapeHtml(str.slice(1, 7))}</text>`);
            els.push(`<text x="${quietLeft + 71}" y="${textY}" font-size="10.2" text-anchor="middle" letter-spacing="0.4" ${textStyle}>${escapeHtml(str.slice(7, 13))}</text>`);
        } else if (format === 'EAN-8' && str.length === 8) {
            els.push(`<text x="${quietLeft + 17}" y="${textY}" font-size="9.5" text-anchor="middle" letter-spacing="0.3" ${textStyle}>${escapeHtml(str.slice(0, 4))}</text>`);
            els.push(`<text x="${quietLeft + 50}" y="${textY}" font-size="9.5" text-anchor="middle" letter-spacing="0.3" ${textStyle}>${escapeHtml(str.slice(4, 8))}</text>`);
        } else if (format === 'UPC-A' && str.length === 12) {
            els.push(`<text x="${quietLeft - 2.5}" y="${textY}" font-size="8.2" text-anchor="end" ${textStyle}>${escapeHtml(str[0])}</text>`);
            els.push(`<text x="${quietLeft + 27.5}" y="${textY}" font-size="9.8" text-anchor="middle" letter-spacing="0.3" ${textStyle}>${escapeHtml(str.slice(1, 6))}</text>`);
            els.push(`<text x="${quietLeft + 67.5}" y="${textY}" font-size="9.8" text-anchor="middle" letter-spacing="0.3" ${textStyle}>${escapeHtml(str.slice(6, 11))}</text>`);
            els.push(`<text x="${quietLeft + bits.length + 2.5}" y="${textY}" font-size="8.2" text-anchor="start" ${textStyle}>${escapeHtml(str[11])}</text>`);
        } else {
            els.push(`<text x="${totalModules / 2}" y="${textY}" font-size="10" text-anchor="middle" letter-spacing="1.1" ${textStyle}>${escapeHtml(str)}</text>`);
        }

        return {
            format,
            svg: `<svg viewBox="0 0 ${totalModules} ${totalHeight}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="${format} barcode ${escapeHtml(str)}">${els.join('')}</svg>`
        };
    }

    // ================= PRODUCT DETAIL, EDIT & REPORT =================
    function getFirstNameFromText(raw) {
        const clean = String(raw || '').trim().replace(/\s+/g, ' ');
        if (!clean) return '';
        return clean.split(' ')[0];
    }

    function getCurrentContributorFirstName() {
        if (state.userSession?.user) {
            const u = state.userSession.user;
            const meta = u.user_metadata || {};
            const first = getFirstNameFromText(meta.given_name)
                || getFirstNameFromText(meta.first_name)
                || getFirstNameFromText(meta.full_name || meta.name)
                || getFirstNameFromText(u.username)
                || (u.email ? String(u.email).split('@')[0].trim() : '');
            return first || 'User';
        }
        if (state.adminSession?.admin) {
            return null;
        }
        return 'Guest';
    }

    function resolveProductAddedBy(p) {
        const raw = String(p?.added_by || '').trim();
        if (raw) return raw;
        return String(p?.source || '').toLowerCase() === 'admin' ? 'Admin' : 'Guest';
    }

    const LS_PRODUCT_UPDATE_HISTORY_KEY = 'sl_product_update_history_v1';

    function getCurrentEditorDisplayName() {
        if (state.adminSession?.admin) {
            const adm = state.adminSession.admin;
            return String(adm.display_name || adm.full_name || adm.username || 'Admin').trim() || 'Admin';
        }
        if (state.userSession?.user) {
            const u = state.userSession.user;
            const meta = u.user_metadata || {};
            const name = meta.full_name || meta.name || u.full_name || u.username || (u.email ? String(u.email).split('@')[0] : '');
            return String(name || 'User').trim() || 'User';
        }
        return 'Guest';
    }

    function buildProductUpdateChangesList(oldProd, nextVals) {
        if (!oldProd || !nextVals) return [];
        const changes = [];
        const str = (v) => String(v ?? '').trim();
        if (str(nextVals.barcode) && str(nextVals.barcode) !== str(oldProd.barcode)) {
            changes.push(`Barcode: ${str(oldProd.barcode)} → ${str(nextVals.barcode)}`);
        }
        if (str(nextVals.name) !== str(oldProd.name)) {
            changes.push(`Name: ${str(oldProd.name) || '—'} → ${str(nextVals.name)}`);
        }
        if (str(nextVals.brand) !== str(oldProd.brand)) {
            changes.push(`Brand: ${str(oldProd.brand) || 'None'} → ${str(nextVals.brand) || 'None'}`);
        }
        if (str(nextVals.category || 'General') !== str(oldProd.category || 'General')) {
            changes.push(`Category: ${str(oldProd.category || 'General')} → ${str(nextVals.category || 'General')}`);
        }
        if (str(nextVals.size) !== str(oldProd.size)) {
            changes.push(`Size: ${str(oldProd.size) || '—'} → ${str(nextVals.size) || '—'}`);
        }
        if (str(nextVals.unit || 'Pcs') !== str(oldProd.unit || 'Pcs')) {
            changes.push(`Unit: ${str(oldProd.unit || 'Pcs')} → ${str(nextVals.unit || 'Pcs')}`);
        }
        const oldMrp = (oldProd.mrp !== null && oldProd.mrp !== undefined && Number(oldProd.mrp) > 0) ? Number(oldProd.mrp) : null;
        const newMrp = (nextVals.mrp !== null && nextVals.mrp !== undefined && Number(nextVals.mrp) > 0) ? Number(nextVals.mrp) : null;
        if (oldMrp !== newMrp) {
            changes.push(`MRP: ${oldMrp !== null ? 'Rs. ' + oldMrp : '—'} → ${newMrp !== null ? 'Rs. ' + newMrp : '—'}`);
        }
        if (str(nextVals.country || 'Sri Lanka') !== str(oldProd.country || 'Sri Lanka')) {
            changes.push(`Origin: ${str(oldProd.country || 'Sri Lanka')} → ${str(nextVals.country || 'Sri Lanka')}`);
        }
        if (str(nextVals.description) !== str(oldProd.description)) {
            changes.push('Description updated');
        }
        if (nextVals.imageUrl && str(nextVals.imageUrl) !== str(oldProd.image_url)) {
            changes.push('Product photo updated');
        }
        if (typeof nextVals.verified === 'boolean' && nextVals.verified !== Boolean(oldProd.verified)) {
            changes.push(`Status: ${nextVals.verified ? 'Verified' : 'Unverified'}`);
        }
        return changes;
    }

    function readLocalUpdateHistoryMap() {
        try {
            const raw = JSON.parse(localStorage.getItem(LS_PRODUCT_UPDATE_HISTORY_KEY) || '{}');
            return (raw && typeof raw === 'object' && !Array.isArray(raw)) ? raw : {};
        } catch (e) {
            return {};
        }
    }

    function normalizeUpdateHistoryArray(arr) {
        if (!Array.isArray(arr)) return [];
        const out = [];
        const seen = new Set();
        arr.forEach((item) => {
            if (!item || typeof item !== 'object') return;
            const by = String(item.by || item.updated_by || 'User').trim() || 'User';
            const at = String(item.at || item.updated_at || '').trim();
            const changes = Array.isArray(item.changes)
                ? item.changes.map((c) => String(c || '').trim()).filter(Boolean)
                : [];
            const summary = String(item.summary || changes.join(' • ') || 'Product updated').trim();
            if (!summary) return;
            const tsBucket = at ? Math.round((Date.parse(at) || 0) / 10000) : 0;
            const dedupKey = `${tsBucket}::${by.toLowerCase()}::${summary.toLowerCase()}`;
            if (seen.has(dedupKey)) return;
            seen.add(dedupKey);
            out.push({ by, at, summary, changes: changes.length ? changes : [summary] });
        });
        out.sort((a, b) => (Date.parse(b.at || '') || 0) - (Date.parse(a.at || '') || 0));
        return out.slice(0, 25);
    }

    function getMergedProductUpdateHistory(p) {
        if (!p) return [];
        const bc = String(p.barcode || '').trim();
        const dbList = Array.isArray(p.update_history) ? p.update_history : [];
        const localMap = readLocalUpdateHistoryMap();
        const localList = (bc && Array.isArray(localMap[bc])) ? localMap[bc] : [];
        return normalizeUpdateHistoryArray([...dbList, ...localList]);
    }

    function recordProductUpdateHistoryLocally(productObj, oldBarcode, pendingEntry) {
        if (!productObj || !pendingEntry || !Array.isArray(pendingEntry.changes) || !pendingEntry.changes.length) return;
        const dbHistory = normalizeUpdateHistoryArray(productObj.update_history || []);
        const newTs = Date.parse(pendingEntry.at) || Date.now();
        const hasInDb = dbHistory.some((h) => {
            const hTs = Date.parse(h.at || '') || 0;
            return Math.abs(hTs - newTs) < 60000 && h.summary.toLowerCase() === pendingEntry.summary.toLowerCase();
        });
        if (!hasInDb) {
            const newBc = String(productObj.barcode || '').trim();
            const map = readLocalUpdateHistoryMap();
            const prevLocal = [
                ...(oldBarcode && oldBarcode !== newBc && Array.isArray(map[oldBarcode]) ? map[oldBarcode] : []),
                ...(Array.isArray(map[newBc]) ? map[newBc] : [])
            ];
            if (oldBarcode && oldBarcode !== newBc) delete map[oldBarcode];
            const mergedLocal = normalizeUpdateHistoryArray([pendingEntry, ...prevLocal]);
            map[newBc] = mergedLocal;
            const keys = Object.keys(map);
            if (keys.length > 80) delete map[keys[0]];
            try { localStorage.setItem(LS_PRODUCT_UPDATE_HISTORY_KEY, JSON.stringify(map)); } catch (e) {}
            productObj.update_history = normalizeUpdateHistoryArray([pendingEntry, ...dbHistory, ...prevLocal]);
        } else {
            productObj.update_history = dbHistory;
        }
    }

    function buildProductUpdateHistoryHtml(p) {
        const list = getMergedProductUpdateHistory(p);
        if (!list.length) return '';
        const rowsHtml = list.map((entry, idx) => {
            const isLatest = idx === 0;
            const byName = escapeHtml(entry.by || 'User');
            const dateStr = escapeHtml(formatAddedDateTime(entry.at));
            const chipsHtml = (entry.changes && entry.changes.length ? entry.changes : [entry.summary])
                .map((ch) => `<span class="detail-update-chip">${escapeHtml(ch)}</span>`)
                .join('');
            return `
                <div class="detail-update-row ${isLatest ? 'is-latest' : ''}">
                    <div class="detail-update-row-top">
                        <div class="detail-update-editor">
                            <span class="detail-update-dot ${byName.toLowerCase() === 'guest' ? 'is-guest' : 'is-user'}" aria-hidden="true"></span>
                            <strong>${byName}</strong>
                            ${isLatest && list.length > 1 ? '<span class="detail-update-latest-tag">Latest</span>' : ''}
                        </div>
                        <span class="detail-update-date">${dateStr}</span>
                    </div>
                    <div class="detail-update-changes">${chipsHtml}</div>
                </div>
            `;
        }).join('');

        return `
            <div class="detail-update-history" id="detail-update-history">
                <div class="detail-update-head">
                    <div class="detail-update-title">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg>
                        <span>Update History</span>
                        <span class="detail-update-count">${list.length}</span>
                    </div>
                    <span class="detail-update-order-hint">Latest on top</span>
                </div>
                <div class="detail-update-list">
                    ${rowsHtml}
                </div>
            </div>
        `;
    }

    function formatAddedDateTime(isoStr) {
        if (!isoStr) return '—';
        const d = new Date(isoStr);
        if (Number.isNaN(d.getTime())) return '—';
        try {
            return d.toLocaleString(undefined, {
                year: 'numeric',
                month: 'short',
                day: '2-digit',
                hour: 'numeric',
                minute: '2-digit',
                hour12: true
            });
        } catch (e) {
            return d.toISOString().slice(0, 16).replace('T', ' ');
        }
    }

    function canUserViewAddedInfo() {
        const cfg = state.siteConfig || DEFAULT_SITE_CONFIG;
        if (cfg.show_added_info === false) return false;
        const aud = cfg.added_info_audience || 'all';
        const isAdmin = Boolean(state.adminSession?.admin);
        const isLoggedIn = Boolean(state.userSession || isAdmin);
        if (aud === 'admin_only') return isAdmin;
        if (aud === 'logged_in') return isLoggedIn;
        if (aud === 'guest_only') return !isLoggedIn;
        return true;
    }

    function renderProductDetailModal(p) {
        if (!p) return;
        state.selectedProduct = p;

        document.getElementById('d-title').textContent = p.name;
        const img = safeImageUrl(p.image_url);
        const mrpDisplay = p.mrp ? `Rs. ${Number(p.mrp).toFixed(2)}` : '—';
        const bcRendered = generateBarcodeSvg(p.barcode);

        const editPerm = canUserEditProduct();
        const editBtn = document.getElementById('d-edit-btn');
            if (editBtn) {
                const showEdit = editPerm.allowed || editPerm.reason === 'login_required';
                editBtn.style.display = showEdit ? 'inline-flex' : 'none';
                editBtn.title = editPerm.reason === 'login_required' ? 'Sign in to edit' : 'Edit Product';
            }
        const verifyBtn = document.getElementById('d-verify-btn');
        const verifyLbl = document.getElementById('d-verify-label');
        if (verifyBtn) {
            verifyBtn.style.display = hasAdminService('product_verify') ? 'inline-flex' : 'none';
            if (verifyLbl) verifyLbl.textContent = p.verified ? 'Unverify' : 'Verify';
        }
        const delBtn = document.getElementById('d-delete-btn');
        if (delBtn) {
            delBtn.style.display = hasAdminService('product_delete') ? 'inline-flex' : 'none';
        }
        const repBtn = document.getElementById('d-report-btn');
        if (repBtn) {
            repBtn.style.display = state.siteConfig.show_report_btn !== false ? 'inline-flex' : 'none';
        }

        const showAddedInfo = canUserViewAddedInfo();
        const addedByLabel = resolveProductAddedBy(p);
        const addedAtLabel = formatAddedDateTime(p.created_at);
        const isGuestContributor = addedByLabel.toLowerCase() === 'guest';

        document.getElementById('detail-body').innerHTML = `
            <div class="detail-layout">
                <div class="detail-img-box">
                    ${img
                        ? `<img src="${escapeHtml(img)}" alt="${escapeHtml(p.name)}" onclick="openDetailPhotoZoom()" title="Tap photo to zoom & preview" />`
                        : `<div class="product-placeholder">
                               <svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>
                               <span>No Photo</span>
                           </div>`
                    }
                    <div class="barcode-visual" onclick="openDetailBarcodeZoom()" title="Tap to enlarge barcode (${escapeHtml(bcRendered.format)}) for scanning">
                        ${bcRendered.svg}
                    </div>
                </div>
                <div>
                    <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:10px;">
                        ${String(p.barcode).startsWith('479') ? '<span class="badge badge-sl">🇱🇰 SL GS1 (479)</span>' : ''}
                        ${p.verified ? '<span class="badge badge-verified">✓ Verified</span>' : '<span class="badge badge-source">Community</span>'}
                        <span class="badge badge-source">${escapeHtml(p.source || 'web')}</span>
                    </div>
                    <div class="detail-title-row">
                        <h3 class="detail-product-title">${escapeHtml(p.name)}</h3>
                        <button type="button" class="btn-copy-inline" id="detail-copy-name-btn" onclick="copyDetailName(this)" aria-label="Copy product name">
                            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                            </svg>
                        </button>
                    </div>
                    <p style="margin:0; color:var(--text-secondary); font-size:0.88rem;">
                        ${escapeHtml(p.description || 'Registered in SL Product Facts for POS auto-fill.')}
                    </p>
                    <div class="spec-list">
                        <div class="spec-item">
                            <small>Brand</small>
                            ${(() => {
                                const bLogo = getBrandLogoUrl(p.brand);
                                if (!bLogo) return `<strong>${escapeHtml(p.brand || '—')}</strong>`;
                                return `
                                    <div class="detail-brand-row">
                                        <img src="${escapeHtml(bLogo)}" alt="${escapeHtml(p.brand)}" class="detail-brand-logo" onclick="openDetailBrandLogoZoom()" title="Tap logo to zoom" onerror="this.style.display='none'" />
                                        <strong>${escapeHtml(p.brand || '—')}</strong>
                                    </div>
                                `;
                            })()}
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
                    ${showAddedInfo ? `
                        <div class="detail-added-meta">
                            <div class="spec-item spec-item-added">
                                <small>Added By</small>
                                <div class="added-by-val">
                                    <span class="added-by-dot ${isGuestContributor ? 'is-guest' : 'is-user'}" aria-hidden="true"></span>
                                    <strong>${escapeHtml(addedByLabel)}</strong>
                                </div>
                            </div>
                            <div class="spec-item spec-item-added">
                                <small>Added Date &amp; Time</small>
                                <strong class="added-date-val">${escapeHtml(addedAtLabel)}</strong>
                            </div>
                        </div>
                    ` : ''}
                </div>
            </div>
            ${buildProductUpdateHistoryHtml(p)}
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

        const perm = canUserEditProduct();
        if (!perm.allowed) {
            if (perm.reason === 'login_required') {
                showToast('Please sign in with Google to edit products.', 'warn');
                window.openAuthModal('login');
            } else {
                showToast(perm.message, 'warn');
            }
            return;
        }

        state.editCompressedImageBlob = null;
        state.editCompressedImageExt = 'webp';
        state.editOrigBlob = null;
        state.editRawFile = null;
        state.editOrigExt = 'webp';
        if (state.editOrigImageUrl && state.editOrigImageUrl.startsWith('blob:')) {
            try { URL.revokeObjectURL(state.editOrigImageUrl); } catch (e) {}
        }
        state.editOrigImageUrl = safeImageUrl(p.image_url);
        state.editImageJobId += 1;
        state.editImagePromise = null;
        state.editBarcodeConflict = false;
        const fileInp = document.getElementById('e-image-file');
        if (fileInp) fileInp.value = '';
        const urlInp = document.getElementById('e-image-url');
        if (urlInp) urlInp.value = '';
        const urlClr = document.getElementById('e-image-url-clear');
        if (urlClr) urlClr.style.display = 'none';

        const canEditBarcode = hasAdminService('product_edit_barcode');
        const bcInput = document.getElementById('e-barcode');
        const bcLbl = document.getElementById('e-barcode-label');
        const bcBadge = document.getElementById('e-barcode-badge');
        const bcStatus = document.getElementById('e-barcode-status');
        const bcRow = document.getElementById('e-barcode-row');
        state.editBarcodeConflict = false;
        clearTimeout(state.editBarcodeCheckTimer);
        setEditFormDuplicateLocked(false);
        if (bcInput) {
            bcInput.value = p.barcode || '';
            bcInput.readOnly = !canEditBarcode;
            bcInput.disabled = !canEditBarcode;
            bcInput.style.opacity = canEditBarcode ? '1' : '0.78';
            bcInput.style.cursor = canEditBarcode ? 'text' : 'not-allowed';
        }
        if (bcRow) bcRow.classList.toggle('is-editable', canEditBarcode);
        ['e-barcode-scan-btn', 'e-generate-sl-btn', 'e-barcode-check-btn'].forEach((btnId) => {
            const btnEl = document.getElementById(btnId);
            if (btnEl) btnEl.style.display = canEditBarcode ? 'inline-flex' : 'none';
        });
        if (bcLbl) bcLbl.textContent = canEditBarcode ? 'Barcode (Admin Editable) *' : 'Barcode (Locked)';
        if (bcBadge) {
            bcBadge.textContent = canEditBarcode ? 'Admin Unlocked' : '🔒 Locked';
            bcBadge.className = canEditBarcode ? 'badge badge-verified' : 'badge badge-source';
        }
        if (bcStatus) {
            const gs1Fix = canEditBarcode ? getGs1FormatCorrection(p.barcode) : null;
            if (gs1Fix) {
                setAvailableBarcodeStatus(bcStatus, `Current barcode (${p.barcode || ''}).`, p.barcode || '', 'edit');
            } else {
                bcStatus.className = 'barcode-status-box';
                bcStatus.textContent = '';
            }
        }

        const verGroup = document.getElementById('e-verified-group');
        const verCheck = document.getElementById('e-verified');
        if (verGroup && verCheck) {
            verGroup.style.display = hasAdminService('product_verify') ? 'block' : 'none';
            verCheck.checked = Boolean(p.verified);
        }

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
        if (state.bgRemovalLocks?.edit) {
            showToast('Please wait until background removal finishes before saving.', 'warn');
            return;
        }
        const p = state.selectedProduct;
        if (!p || !p.barcode) return;

        const perm = canUserEditProduct();
        if (!perm.allowed) {
            showToast(perm.message, 'warn');
            return;
        }

        const oldBarcode = String(p.barcode).trim();
        const canEditBarcode = hasAdminService('product_edit_barcode');
        let targetBarcode = oldBarcode;
        if (canEditBarcode) {
            const bcCheck = validateBarcode(document.getElementById('e-barcode')?.value || '');
            if (!bcCheck.valid) {
                showToast(bcCheck.message, 'error');
                return;
            }
            if (state.editBarcodeConflict) {
                showToast('Another product already uses that barcode.', 'warn');
                return;
            }
            targetBarcode = bcCheck.barcode;
        }

        const btn = document.getElementById('e-submit-btn');
        btn.disabled = true;
        btn.textContent = 'Saving...';

        try {
            if (state.editImagePromise) {
                btn.textContent = 'Processing photo...';
                await state.editImagePromise.catch(() => null);
            }
            let newImageUrl = null;
            const rawEditUrl = (document.getElementById('e-image-url')?.value || '').trim();
            if (state.editCompressedImageBlob) {
                btn.textContent = 'Uploading photo...';
                newImageUrl = await uploadProductImage(targetBarcode, state.editCompressedImageBlob, state.editCompressedImageExt);
            } else if (rawEditUrl) {
                const validatedEditUrl = safeImageUrl(rawEditUrl);
                if (!validatedEditUrl) {
                    showToast('Please enter a valid http:// or https:// image link.', 'error');
                    return;
                }
                if (validatedEditUrl.length > 600) {
                    showToast('Image link is too long (max 600 characters).', 'error');
                    return;
                }
                newImageUrl = validatedEditUrl;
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
            const verVal = (hasAdminService('product_edit') && state.adminSession?.token && hasAdminService('product_verify'))
                ? Boolean(document.getElementById('e-verified')?.checked)
                : null;
            const editorName = getCurrentEditorDisplayName();
            const pendingChanges = buildProductUpdateChangesList(p, {
                barcode: targetBarcode,
                name: cleanName,
                brand: cleanBrand,
                category: chosenCategory,
                size: cleanSize,
                unit: cleanUnit,
                description: cleanDesc,
                imageUrl: newImageUrl,
                mrp: cleanMrp,
                country: cleanCountry,
                verified: verVal === null ? Boolean(p.verified) : verVal
            });
            const pendingHistoryEntry = pendingChanges.length ? {
                by: editorName,
                at: new Date().toISOString(),
                changes: pendingChanges,
                summary: pendingChanges.join(' • ')
            } : null;

            let updatedProduct = null;

            if (hasAdminService('product_edit') && state.adminSession?.token) {
                const { data: admRes } = await supaFetch('/rest/v1/rpc/admin_update_product', {
                    method: 'POST',
                    useAnon: true,
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        p_token: state.adminSession.token,
                        p_old_barcode: oldBarcode,
                        p_new_barcode: targetBarcode,
                        p_name: cleanName,
                        p_brand: cleanBrand,
                        p_category: chosenCategory,
                        p_size: cleanSize,
                        p_unit: cleanUnit,
                        p_description: cleanDesc,
                        p_image_url: newImageUrl,
                        p_mrp: cleanMrp,
                        p_country: cleanCountry,
                        p_verified: verVal
                    })
                });
                if (admRes && admRes.ok && admRes.product) {
                    updatedProduct = admRes.product;
                } else {
                    throw new Error((admRes && admRes.message) || 'Admin update rejected');
                }
            } else {
                const rpcPayload = {
                    p_barcode: oldBarcode,
                    p_name: cleanName,
                    p_brand: cleanBrand,
                    p_category: chosenCategory,
                    p_size: cleanSize,
                    p_unit: cleanUnit,
                    p_description: cleanDesc,
                    p_image_url: newImageUrl,
                    p_mrp: cleanMrp,
                    p_country: cleanCountry,
                    p_user_token: state.userSession?.user_token || null,
                    p_updated_by: editorName
                };
                try {
                    const { data: rpcRes } = await supaFetch('/rest/v1/rpc/update_sl_product', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(rpcPayload)
                    });
                    if (rpcRes && rpcRes.ok && rpcRes.product) {
                        updatedProduct = rpcRes.product;
                    } else {
                        throw new Error((rpcRes && rpcRes.message) || 'Update rejected');
                    }
                } catch (rpcErr) {
                    const errTxt = String(rpcErr.message || '');
                    if (rpcErr.status === 404 || errTxt.includes('PGRST202') || errTxt.includes('update_sl_product')) {
                        let legacyOk = false;
                        try {
                            const { p_updated_by: _omitEditor, ...legacyRpcPayload } = rpcPayload;
                            const { data: legacyRes } = await supaFetch('/rest/v1/rpc/update_sl_product', {
                                method: 'POST',
                                headers: { 'Content-Type': 'application/json' },
                                body: JSON.stringify(legacyRpcPayload)
                            });
                            if (legacyRes && legacyRes.ok && legacyRes.product) {
                                updatedProduct = legacyRes.product;
                                legacyOk = true;
                            }
                        } catch (legacyErr) {}

                        if (!legacyOk) {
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
                            const { data: patchRows } = await supaFetch(`/rest/v1/sl_products?barcode=eq.${encodeURIComponent(oldBarcode)}`, {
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
                                throw new Error('Edit permission not enabled in Supabase yet. Run sl-product-facts/supabase-admin-auth.sql in Supabase SQL Editor.');
                            }
                        }
                    } else {
                        throw rpcErr;
                    }
                }
            }

            if (pendingHistoryEntry) {
                recordProductUpdateHistoryLocally(updatedProduct, oldBarcode, pendingHistoryEntry);
            }
            markLocalRealtimeWrite('sl_products', updatedProduct.barcode || targetBarcode);
            if (updatedProduct.category) markLocalRealtimeWrite('sl_categories', updatedProduct.category);
            if (updatedProduct.brand) markLocalRealtimeWrite('sl_brands', updatedProduct.brand);

            const idx = state.products.findIndex(item => String(item.barcode) === oldBarcode);
            if (idx !== -1) {
                state.products[idx] = updatedProduct;
            }
            renderProductDetailModal(updatedProduct);
            renderProducts();
            loadStats();
            loadCategoriesFromDB();
            if (isAdminPanelPageOpen() && state.adminPanelTab === 'products') {
                await loadAdminProductsList(document.getElementById('admin-prod-search')?.value || '');
                renderAdminProductsRows();
            }
            if (document.getElementById('taxonomy-detail-modal')?.classList.contains('open') && state.taxDetailState) {
                window.openTaxonomyDetailModal(state.taxDetailState.kind, state.taxDetailState.name);
            }
            window.closeModal('edit-modal');
            playEventAudio('product_edit_save');
            showToast(`Updated "${updatedProduct.name}"!`);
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
            playEventAudio('copy_action');
            showToast(`Copied barcode ${state.selectedProduct.barcode}`);
        } catch (e) {
            showToast(`Barcode: ${state.selectedProduct.barcode}`);
        }
    };

    window.copyDetailName = async function copyDetailName(btnEl) {
        const name = String(state.selectedProduct?.name || '').trim();
        if (!name) return;
        let copied = false;
        try {
            if (navigator.clipboard && navigator.clipboard.writeText) {
                await navigator.clipboard.writeText(name);
                copied = true;
            }
        } catch (e) {
            copied = false;
        }
        if (!copied) {
            try {
                const ta = document.createElement('textarea');
                ta.value = name;
                ta.setAttribute('readonly', '');
                ta.style.position = 'fixed';
                ta.style.opacity = '0';
                document.body.appendChild(ta);
                ta.select();
                copied = document.execCommand('copy');
                document.body.removeChild(ta);
            } catch (e) {
                copied = false;
            }
        }
        playEventAudio('copy_action');
        const targetBtn = btnEl || document.getElementById('detail-copy-name-btn');
        if (targetBtn) {
            const copyIconSvg = `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>`;
            const checkIconSvg = `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>`;
            targetBtn.innerHTML = checkIconSvg;
            targetBtn.classList.add('is-copied');
            clearTimeout(targetBtn._copyTimer);
            targetBtn._copyTimer = setTimeout(() => {
                targetBtn.innerHTML = copyIconSvg;
                targetBtn.classList.remove('is-copied');
            }, 1600);
        }
        showToast(copied ? `Copied "${name}"` : `Name: ${name}`);
    };

    window.openReportFromDetail = function openReportFromDetail() {
        if (!state.selectedProduct) return;
        if (state.siteConfig.require_login_for_report && !state.userSession && !state.adminSession) {
            showToast('Please sign in with Google to submit a report.', 'warn');
            window.openAuthModal('user');
            return;
        }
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
            const reporter = state.userSession?.user?.email
                || state.userSession?.user?.username
                || state.adminSession?.admin?.email
                || state.adminSession?.admin?.username
                || 'web_user';
            await supaFetch('/rest/v1/sl_product_reports', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    barcode: document.getElementById('r-barcode').value,
                    reason: document.getElementById('r-reason').value,
                    suggested_name: document.getElementById('r-suggested').value.trim(),
                    notes: document.getElementById('r-notes').value.trim(),
                    reported_by: reporter
                })
            });
            window.closeModal('report-modal');
            playEventAudio('report_submit');
            showToast('Thank you! Your correction report has been logged.');
            if (isProfilePageOpen()) {
                window.refreshProfilePageData();
            }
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

        const perm = canUserAddProduct();
        if (!perm.allowed) {
            if (perm.reason === 'login_required') {
                showToast('Please sign in with Google to add products.', 'warn');
                window.openAuthModal('login');
            } else {
                showToast(perm.message, 'warn');
            }
            return;
        }

        const form = document.getElementById('add-product-form');
        if (form) form.reset();
        playEventAudio('add_btn_click');
        document.getElementById('f-country').value = 'Sri Lanka';
        populateBrandSelect('', 'f-brand');
        populateCategorySelect('Grocery', 'f-category');
        refreshPremiumSelect(document.getElementById('f-unit'));
        window.toggleNewBrandInput(false, 'f');
        window.toggleNewCategoryInput(false, 'f');
        state.compressedImageBlob = null;
        state.addOrigBlob = null;
        state.addRawFile = null;
        state.addDraftPhotoDataUrl = '';
        if (state.addOrigPreviewUrl && state.addOrigPreviewUrl.startsWith('blob:')) {
            try { URL.revokeObjectURL(state.addOrigPreviewUrl); } catch (e) {}
        }
        state.addOrigPreviewUrl = '';
        state.addImageJobId += 1;
        state.addImagePromise = null;
        state.barcodeExists = false;
        setAddFormDuplicateLocked(false);
        const fPreview = document.getElementById('f-image-preview');
        if (fPreview) {
            fPreview.classList.remove('transparent-bg');
            fPreview.innerHTML = `
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" style="color:var(--text-muted)"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
            `;
        }
        document.getElementById('f-image-meta').textContent = 'All photo formats (JPG, PNG, HEIC, WebP...) • Auto-compressed';
        const fUrlInp = document.getElementById('f-image-url');
        if (fUrlInp) fUrlInp.value = '';
        const fUrlClr = document.getElementById('f-image-url-clear');
        if (fUrlClr) fUrlClr.style.display = 'none';
        updatePhotoButtons('add', { hasImage: false, canUndo: false });

        const statusBox = document.getElementById('f-barcode-status');
        statusBox.className = 'barcode-status-box';
        statusBox.textContent = '';

        if (prefillBarcode) {
            document.getElementById('f-barcode').value = prefillBarcode;
            window.checkBarcodeAvailability(prefillBarcode);
        }

        window.openModal('add-modal');
        saveAddProductDraft(false);
        loadCategoriesFromDB();
        setTimeout(() => {
            const target = (prefillBarcode && !state.barcodeExists) ? document.getElementById('f-name') : document.getElementById('f-barcode');
            if (target && !target.disabled) target.focus();
        }, 120);
    };

    function setProductFormDuplicateLocked({ formId, submitBtnId, barcodeId, modalId }, locked) {
        const isLocked = Boolean(locked);
        const form = document.getElementById(formId);
        const submitBtn = document.getElementById(submitBtnId);
        if (form) {
            form.classList.toggle('is-dup-locked', isLocked);
            const detailGroups = form.querySelectorAll('.form-grid > .form-group:not(:first-child)');
            detailGroups.forEach((grp) => {
                grp.querySelectorAll('input, select, textarea, button').forEach((el) => {
                    el.disabled = isLocked;
                });
            });
            if (isLocked && document.activeElement && form.contains(document.activeElement)) {
                const barcodeEl = document.getElementById(barcodeId);
                if (document.activeElement !== barcodeEl && !document.activeElement.closest('.form-group:first-child') && document.activeElement.id !== modalId) {
                    try { document.activeElement.blur(); } catch (e) {}
                }
            }
        }
        if (submitBtn) {
            submitBtn.disabled = isLocked;
        }
    }

    function setAddFormDuplicateLocked(locked) {
        setProductFormDuplicateLocked({
            formId: 'add-product-form',
            submitBtnId: 'f-submit-btn',
            barcodeId: 'f-barcode',
            modalId: 'add-modal'
        }, locked);
    }

    function setEditFormDuplicateLocked(locked) {
        setProductFormDuplicateLocked({
            formId: 'edit-product-form',
            submitBtnId: 'e-submit-btn',
            barcodeId: 'e-barcode',
            modalId: 'edit-modal'
        }, locked);
    }

    let barcodeCheckSeq = 0;

    window.debouncedBarcodeCheck = function debouncedBarcodeCheck(val) {
        clearTimeout(state.barcodeCheckTimer);
        state.barcodeExists = false;
        setAddFormDuplicateLocked(false);
        const cleanImmediate = String(val || '').trim();
        if (cleanImmediate.length < 3) {
            barcodeCheckSeq += 1;
            const box = document.getElementById('f-barcode-status');
            if (box) {
                box.className = 'barcode-status-box';
                box.textContent = '';
            }
            return;
        }
        state.barcodeCheckTimer = setTimeout(() => {
            const clean = String(val || '').trim();
            if (clean.length >= 3) {
                window.checkBarcodeAvailability(clean);
            }
        }, 280);
    };

    function getGs1FormatCorrection(code) {
        const clean = String(code || '').trim();
        if (!/^\d+$/.test(clean)) return null;
        if (clean.length !== 13 && clean.length !== 12 && clean.length !== 8) return null;
        if (hasValidGs1CheckDigit(clean)) return null;
        const expectedDigit = computeGs1CheckDigit(clean.slice(0, -1));
        const formatName = clean.length === 13 ? 'EAN-13' : (clean.length === 12 ? 'UPC-A' : 'EAN-8');
        return {
            formatName,
            fixedBarcode: clean.slice(0, -1) + String(expectedDigit)
        };
    }

    function setAvailableBarcodeStatus(box, okText, barcode, mode = 'add') {
        if (!box) return;
        const gs1Fix = getGs1FormatCorrection(barcode);
        if (!gs1Fix) {
            box.className = 'barcode-status-box ok';
            box.textContent = okText;
            return;
        }
        box.className = 'barcode-status-box warn';
        box.innerHTML =
            `<div class="barcode-gs1-warn-row">` +
                `<span>${escapeHtml(okText)} Invalid ${escapeHtml(gs1Fix.formatName)} check digit — renders as Code 128 instead of ${escapeHtml(gs1Fix.formatName)}.</span>` +
                `<button type="button" class="btn btn-primary btn-compact" onclick="applyGs1FixedBarcode('${escapeHtml(gs1Fix.fixedBarcode)}', '${mode}')">Fix to ${escapeHtml(gs1Fix.fixedBarcode)}</button>` +
            `</div>`;
    }

    window.applyGs1FixedBarcode = async function applyGs1FixedBarcode(fixedCode, mode = 'add') {
        const clean = String(fixedCode || '').trim();
        if (!clean) return;
        if (mode === 'edit') {
            if (!hasAdminService('product_edit_barcode')) return;
            const inp = document.getElementById('e-barcode');
            if (inp) inp.value = clean;
            await window.checkEditBarcodeAvailability(clean, { showUnchangedStatus: true });
        } else {
            const inp = document.getElementById('f-barcode');
            if (inp) inp.value = clean;
            await window.checkBarcodeAvailability(clean);
            saveAddProductDraft(false);
        }
    };

    window.checkBarcodeAvailability = async function checkBarcodeAvailability(rawCode) {
        const box = document.getElementById('f-barcode-status');
        const check = validateBarcode(rawCode);
        const seq = ++barcodeCheckSeq;

        if (!check.valid) {
            box.className = 'barcode-status-box err';
            box.textContent = check.message;
            state.barcodeExists = false;
            setAddFormDuplicateLocked(false);
            return false;
        }

        try {
            const { data } = await supaFetch(`/rest/v1/sl_products?barcode=eq.${encodeURIComponent(check.barcode)}&select=barcode,name,brand,size&limit=1`);
            const curVal = validateBarcode(document.getElementById('f-barcode')?.value || '').barcode;
            if (seq !== barcodeCheckSeq && curVal !== check.barcode) {
                return false;
            }
            if (Array.isArray(data) && data.length > 0) {
                const existing = data[0];
                state.barcodeExists = true;
                setAddFormDuplicateLocked(true);
                box.className = 'barcode-status-box warn';
                box.textContent = `Already exists: "${existing.name}" (${existing.brand || 'No brand'}). Duplicates blocked.`;
                return false;
            }
            state.barcodeExists = false;
            setAddFormDuplicateLocked(false);
            setAvailableBarcodeStatus(
                box,
                `Available! ${check.barcode}${check.isSL ? ' (SL 479)' : ''} — Ready to add.`,
                check.barcode,
                'add'
            );
            return true;
        } catch (err) {
            box.className = 'barcode-status-box err';
            box.textContent = `Could not check barcode: ${err.message}`;
            return false;
        }
    };

    function computeGs1CheckDigit(digitsWithoutCheck) {
        const str = String(digitsWithoutCheck || '').trim();
        let sum = 0;
        for (let i = str.length - 1, pos = 0; i >= 0; i--, pos++) {
            const d = str.charCodeAt(i) - 48;
            sum += (pos % 2 === 0) ? d * 3 : d;
        }
        return (10 - (sum % 10)) % 10;
    }

    function buildRandomSL479Ean13() {
        let rand9 = '';
        if (window.crypto && typeof window.crypto.getRandomValues === 'function') {
            const buf = new Uint32Array(1);
            window.crypto.getRandomValues(buf);
            // 100000000..999999999 ensures non-zero company/item block after 479
            const n = 100000000 + (buf[0] % 900000000);
            rand9 = String(n);
        } else {
            const n = 100000000 + Math.floor(Math.random() * 900000000);
            rand9 = String(n);
        }
        const base12 = `479${rand9}`;
        const checkDigit = computeGs1CheckDigit(base12);
        return `${base12}${checkDigit}`;
    }

    window.generateSL479Barcode = async function generateSL479Barcode(target = 'add') {
        const isEdit = target === 'edit';
        if (isEdit && !hasAdminService('product_edit_barcode')) {
            showToast('Barcode editing permission required.', 'warn');
            return;
        }
        const btn = document.getElementById(isEdit ? 'e-generate-sl-btn' : 'f-generate-sl-btn');
        const input = document.getElementById(isEdit ? 'e-barcode' : 'f-barcode');
        const box = document.getElementById(isEdit ? 'e-barcode-status' : 'f-barcode-status');
        if (!input) return;

        const origHtml = btn ? btn.innerHTML : '';
        if (btn) {
            btn.disabled = true;
            btn.textContent = 'Generating...';
        }
        if (box) {
            box.className = 'barcode-status-box';
            box.textContent = 'Generating unique SL (479) EAN-13 barcode...';
        }

        try {
            const cfg = getConfig();
            let chosen = '';
            for (let attempt = 0; attempt < 8; attempt++) {
                const candidate = buildRandomSL479Ean13();
                const inLocal = (Array.isArray(state.products) ? state.products : []).some(
                    (p) => p && String(p.barcode || '').trim() === candidate
                );
                if (inLocal) continue;

                if (cfg.isConfigured) {
                    const { data } = await supaFetch(
                        `/rest/v1/sl_products?barcode=eq.${encodeURIComponent(candidate)}&select=barcode&limit=1`
                    );
                    if (Array.isArray(data) && data.length > 0) continue;
                }
                chosen = candidate;
                break;
            }

            if (!chosen) {
                throw new Error('Could not find a unique barcode right now. Please try again.');
            }

            if (isEdit) {
                clearTimeout(state.editBarcodeCheckTimer);
                input.value = chosen;
                await window.checkEditBarcodeAvailability(chosen, { showUnchangedStatus: true });
            } else {
                clearTimeout(state.barcodeCheckTimer);
                input.value = chosen;
                await window.checkBarcodeAvailability(chosen);
                saveAddProductDraft(false);
                const nameInp = document.getElementById('f-name');
                if (nameInp && !nameInp.disabled && !String(nameInp.value || '').trim()) {
                    nameInp.focus();
                }
            }
            playEventAudio('copy_action');
            showToast(`Generated SL 479 barcode: ${chosen}`);
        } catch (err) {
            if (box) {
                box.className = 'barcode-status-box err';
                box.textContent = `Barcode generation failed: ${err.message}`;
            }
            showToast(`Barcode generation failed: ${err.message}`, 'error');
        } finally {
            if (btn) {
                btn.disabled = false;
                btn.innerHTML = origHtml;
            }
        }
    };

    function updatePhotoButtons(mode, { hasImage, canUndo }) {
        const prefix = mode === 'edit' ? 'e' : 'f';
        const aiBtn = document.getElementById(`${prefix}-ai-bg-btn`);
        const undoBtn = document.getElementById(`${prefix}-undo-bg-btn`);
        const previewEl = document.getElementById(`${prefix}-image-preview`);
        const showAi = state.siteConfig.show_ai_bg !== false;
        if (aiBtn) aiBtn.style.display = (hasImage && showAi) ? 'inline-flex' : 'none';
        if (undoBtn) undoBtn.style.display = canUndo ? 'inline-flex' : 'none';
        if (previewEl) {
            const hasRenderedImg = Boolean(hasImage && previewEl.querySelector('img'));
            previewEl.classList.toggle('has-photo', hasRenderedImg);
        }
    }

    let activeZoomContext = null;

    function sanitizeDownloadStem(raw, fallback = 'sl-product-facts') {
        const clean = String(raw || '')
            .trim()
            .replace(/[^a-z0-9]+/gi, '-')
            .replace(/^-+|-+$/g, '')
            .slice(0, 70);
        return clean || fallback;
    }

    function buildZoomPngFilename(ctx) {
        if (!ctx) return 'sl-product-facts.png';
        if (ctx.kind === 'barcode') {
            const titleStem = sanitizeDownloadStem(ctx.title, '');
            const codeStem = sanitizeDownloadStem(ctx.barcode, 'barcode');
            if (titleStem && titleStem.toLowerCase() !== codeStem.toLowerCase()) {
                return `${titleStem}-${codeStem}.png`;
            }
            return `barcode-${codeStem}.png`;
        }
        const fallback = ctx.kind === 'brand_logo' ? 'brand-logo' : 'product-photo';
        return `${sanitizeDownloadStem(ctx.title, fallback)}.png`;
    }

    function updateZoomDownloadButton() {
        const btn = document.getElementById('zoom-download-png-btn');
        if (!btn) return;
        const perm = canUserDownloadZoomPng();
        const hasTarget = Boolean(
            activeZoomContext &&
            (activeZoomContext.kind === 'barcode' ? activeZoomContext.svgMarkup : activeZoomContext.src)
        );
        const showBtn = hasTarget && (perm.allowed || perm.reason === 'login_required');
        btn.style.display = showBtn ? 'inline-flex' : 'none';
        btn.title = perm.reason === 'login_required'
            ? 'Sign in to download PNG'
            : (activeZoomContext?.kind === 'barcode' ? 'Download Barcode as PNG' : 'Download Image as PNG');
    }

    function triggerBlobDownload(blob, filename) {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1500);
    }

    function canvasToPngBlob(canvas) {
        return new Promise((resolve, reject) => {
            canvas.toBlob((blob) => {
                if (blob) resolve(blob);
                else reject(new Error('Failed to encode PNG image'));
            }, 'image/png');
        });
    }

    async function renderBarcodeSvgToPngBlob(svgMarkup) {
        const vbMatch = String(svgMarkup || '').match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/i);
        const vbW = vbMatch ? Math.max(1, Number(vbMatch[1])) : 120;
        const vbH = vbMatch ? Math.max(1, Number(vbMatch[2])) : 55;
        const drawW = Math.max(960, Math.round(vbW * 10));
        const drawH = Math.max(1, Math.round(vbH * (drawW / vbW)));
        const padX = Math.round(drawW * 0.04);
        const padY = Math.round(drawW * 0.03);

        const exportSvg = String(svgMarkup).replace(
            '<svg ',
            `<svg xmlns="http://www.w3.org/2000/svg" width="${drawW}" height="${drawH}" `
        );
        const svgBlob = new Blob([exportSvg], { type: 'image/svg+xml;charset=utf-8' });
        const svgUrl = URL.createObjectURL(svgBlob);
        try {
            const { source } = await loadImageElement(svgUrl, { isSvg: true, maxW: drawW, maxH: drawH });
            const canvas = document.createElement('canvas');
            canvas.width = drawW + padX * 2;
            canvas.height = drawH + padY * 2;
            const ctx = canvas.getContext('2d');
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.imageSmoothingEnabled = false;
            ctx.drawImage(source, padX, padY, drawW, drawH);
            return await canvasToPngBlob(canvas);
        } finally {
            URL.revokeObjectURL(svgUrl);
        }
    }

    async function renderImageSrcToPngBlob(src) {
        const isHttp = /^https?:\/\//i.test(src);
        try {
            const res = await fetch(src, isHttp ? { mode: 'cors', cache: 'no-store' } : {});
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            const fetchedBlob = await res.blob();
            if (fetchedBlob.type === 'image/png') {
                return fetchedBlob;
            }
            const isSvgBlob = /svg/i.test(fetchedBlob.type || '') || /\.svg(\?|$)/i.test(src);
            const objUrl = URL.createObjectURL(fetchedBlob);
            try {
                const { source, width, height } = await loadImageElement(objUrl, { isSvg: isSvgBlob, maxW: 1600, maxH: 1600 });
                const w = Math.max(1, width || 800);
                const h = Math.max(1, height || 800);
                const canvas = document.createElement('canvas');
                canvas.width = w;
                canvas.height = h;
                const ctx = canvas.getContext('2d');
                ctx.clearRect(0, 0, w, h);
                ctx.drawImage(source, 0, 0, w, h);
                return await canvasToPngBlob(canvas);
            } finally {
                URL.revokeObjectURL(objUrl);
            }
        } catch (fetchErr) {
            if (!isHttp) throw fetchErr;
            const cbSrc = src + (src.includes('?') ? '&' : '?') + '_slpng=' + Date.now();
            const isSvgUrl = /\.svg(\?|$)/i.test(src);
            const { source, width, height } = await loadImageElement(cbSrc, { isSvg: isSvgUrl, maxW: 1600, maxH: 1600 });
            const w = Math.max(1, width || 800);
            const h = Math.max(1, height || 800);
            const canvas = document.createElement('canvas');
            canvas.width = w;
            canvas.height = h;
            const ctx = canvas.getContext('2d');
            ctx.clearRect(0, 0, w, h);
            ctx.drawImage(source, 0, 0, w, h);
            return await canvasToPngBlob(canvas);
        }
    }

    window.downloadZoomContentAsPng = async function downloadZoomContentAsPng() {
        const perm = canUserDownloadZoomPng();
        if (!perm.allowed) {
            if (perm.reason === 'login_required') {
                showToast(perm.message, 'warn');
                window.openAuthModal('login');
            } else {
                showToast(perm.message, 'warn');
            }
            return;
        }
        if (!activeZoomContext) return;

        const btn = document.getElementById('zoom-download-png-btn');
        const labelEl = btn ? btn.querySelector('span') : null;
        const origLabel = labelEl ? labelEl.textContent : 'Download PNG';
        if (btn) btn.disabled = true;
        if (labelEl) labelEl.textContent = 'Preparing PNG...';

        try {
            const filename = buildZoomPngFilename(activeZoomContext);
            let pngBlob = null;
            if (activeZoomContext.kind === 'barcode' && activeZoomContext.svgMarkup) {
                pngBlob = await renderBarcodeSvgToPngBlob(activeZoomContext.svgMarkup);
            } else if (activeZoomContext.src) {
                try {
                    pngBlob = await renderImageSrcToPngBlob(activeZoomContext.src);
                } catch (corsErr) {
                    showToast('This external image host blocks direct PNG conversion. Opening image instead.', 'warn');
                    window.open(activeZoomContext.src, '_blank', 'noopener');
                    return;
                }
            }
            if (!pngBlob) {
                throw new Error('Nothing available to download');
            }
            triggerBlobDownload(pngBlob, filename);
            playEventAudio('copy_action');
            showToast(`Downloaded ${filename}`);
        } catch (err) {
            showToast(`PNG download failed: ${err.message}`, 'error');
        } finally {
            if (btn) btn.disabled = false;
            if (labelEl) labelEl.textContent = origLabel;
        }
    };

    const openImageZoom = window.openImageZoom = function openImageZoom({ src, title = 'Photo Preview', subtitle = '', isTransparent = false, badge = 'Full Preview', isBrandLogo = false }) {
        if (!src) return;
        const stage = document.getElementById('zoom-stage');
        const titleEl = document.getElementById('zoom-modal-title');
        const subEl = document.getElementById('zoom-modal-sub');
        const badgeEl = document.getElementById('zoom-modal-badge');
        if (!stage) return;

        const hasAlphaBackdrop = Boolean(isTransparent) && !/\.(jpe?g)(\?|$)/i.test(src);
        if (titleEl) titleEl.textContent = title;
        if (subEl) subEl.textContent = subtitle;
        if (badgeEl) {
            badgeEl.textContent = badge;
            badgeEl.className = hasAlphaBackdrop ? 'badge badge-sl' : 'badge badge-source';
        }
        stage.classList.toggle('transparent-bg', hasAlphaBackdrop);
        stage.classList.toggle('zoom-brand-stage', Boolean(isBrandLogo));
        stage.innerHTML = `<img src="${escapeHtml(src)}" alt="${escapeHtml(title)}" />`;
        activeZoomContext = {
            kind: isBrandLogo ? 'brand_logo' : 'photo',
            src,
            title,
            isTransparent: hasAlphaBackdrop,
            isBrandLogo: Boolean(isBrandLogo)
        };
        updateZoomDownloadButton();
        window.openModal('image-zoom-modal');
    };

    window.handleDropzonePreviewClick = function handleDropzonePreviewClick(event, mode = 'add') {
        const lockKey = mode === 'edit' ? 'edit' : 'add';
        if (state.bgRemovalLocks?.[lockKey]) {
            if (event) { event.preventDefault(); event.stopPropagation(); }
            return;
        }
        const isEdit = mode === 'edit';
        const prefix = isEdit ? 'e' : 'f';
        const previewEl = document.getElementById(`${prefix}-image-preview`);
        const imgEl = previewEl ? previewEl.querySelector('img') : null;
        if (!imgEl || !imgEl.getAttribute('src')) {
            if (event) event.preventDefault();
            document.getElementById(`${prefix}-image-file`)?.click();
            return;
        }
        if (event) {
            event.preventDefault();
            event.stopPropagation();
        }
        const nameInput = document.getElementById(`${prefix}-name`);
        const metaEl = document.getElementById(`${prefix}-image-meta`);
        const isTransparent = previewEl.classList.contains('transparent-bg');
        const productTitle = String(nameInput?.value || '').trim();
        openImageZoom({
            src: imgEl.getAttribute('src'),
            title: productTitle || (isTransparent ? 'BG Removed Photo' : 'Product Photo Preview'),
            subtitle: metaEl ? metaEl.textContent : '',
            isTransparent,
            badge: isTransparent ? '✦ BG Removed Cutout' : 'Full Photo Preview'
        });
    };

    window.openDetailPhotoZoom = function openDetailPhotoZoom() {
        const p = state.selectedProduct;
        const img = safeImageUrl(p?.image_url);
        if (!p || !img) return;
        const subParts = [p.brand, p.category, p.barcode].filter(Boolean);
        openImageZoom({
            src: img,
            title: p.name || 'Product Photo',
            subtitle: subParts.join(' • '),
            isTransparent: /\.png(\?|$)/i.test(img),
            badge: 'Product Photo'
        });
    };

    window.openDetailBrandLogoZoom = function openDetailBrandLogoZoom() {
        const p = state.selectedProduct;
        const bLogo = getBrandLogoUrl(p?.brand);
        if (!p || !bLogo) return;
        openImageZoom({
            src: bLogo,
            title: p.brand || 'Brand Logo',
            subtitle: 'Official Brand Logo',
            isTransparent: true,
            badge: 'Brand Logo',
            isBrandLogo: true
        });
    };

    window.openDetailBarcodeZoom = function openDetailBarcodeZoom() {
        const p = state.selectedProduct;
        if (!p || !p.barcode) return;
        const stage = document.getElementById('zoom-stage');
        const titleEl = document.getElementById('zoom-modal-title');
        const subEl = document.getElementById('zoom-modal-sub');
        const badgeEl = document.getElementById('zoom-modal-badge');
        if (!stage) return;

        const rendered = generateBarcodeSvg(p.barcode, { height: 38, guardExtra: 6.5, quietLeft: 12, quietRight: 12 });
        if (titleEl) titleEl.textContent = p.name || 'Scan Barcode';
        if (subEl) subEl.textContent = `Hold scanner or camera 15–25cm away from screen`;
        if (badgeEl) {
            badgeEl.textContent = `${rendered.format} • Scannable`;
            badgeEl.className = 'badge badge-verified';
        }
        stage.classList.remove('transparent-bg', 'zoom-brand-stage');
        stage.innerHTML = `
            <div class="zoom-barcode-sheet">
                ${rendered.svg}
            </div>
        `;
        activeZoomContext = {
            kind: 'barcode',
            barcode: p.barcode,
            format: rendered.format,
            title: p.name || p.barcode,
            svgMarkup: rendered.svg
        };
        updateZoomDownloadButton();
        window.openModal('image-zoom-modal');
    };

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
            const decodeCap = Math.min(Math.max((maxW || 720) * 2, (maxH || 720) * 2, 1080), 1440);
            try {
                // Direct stream downsampling avoids decoding 48MP-108MP mobile photos into full RAM (prevents OOM tab crashes)
                try {
                    bitmap = await createImageBitmap(blob, {
                        resizeWidth: decodeCap,
                        resizeQuality: 'medium',
                        imageOrientation: 'from-image'
                    });
                } catch (optErr1) {
                    try {
                        bitmap = await createImageBitmap(blob, {
                            resizeWidth: decodeCap,
                            resizeQuality: 'medium'
                        });
                    } catch (optErr2) {
                        try {
                            bitmap = await createImageBitmap(blob, { imageOrientation: 'from-image' });
                        } catch (optErr3) {
                            bitmap = await createImageBitmap(blob);
                        }
                    }
                }

                const origW = bitmap.width;
                const origH = bitmap.height;
                if (!origW || !origH) {
                    bitmap.close();
                    throw new Error('Empty image dimensions');
                }

                // If tall portrait still exceeds 2x target, downscale once more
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
                        // Fall through with bitmap for canvas downscaling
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
        const qualitySteps = [initialQuality, 0.88, 0.82, 0.72, 0.60, 0.48, 0.36].filter((q, idx, arr) => q > 0 && arr.indexOf(q) === idx);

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

    function blobToDataUrl(blob) {
        return new Promise((resolve) => {
            try {
                const reader = new FileReader();
                reader.onload = () => resolve(typeof reader.result === 'string' ? reader.result : '');
                reader.onerror = () => resolve('');
                reader.readAsDataURL(blob);
            } catch (e) {
                resolve('');
            }
        });
    }

    function dataUrlToBlob(dataUrl) {
        try {
            const parts = String(dataUrl || '').split(',');
            if (parts.length !== 2) return null;
            const mimeMatch = parts[0].match(/data:([^;]+);base64/i);
            const mime = mimeMatch ? mimeMatch[1] : 'image/webp';
            const bin = atob(parts[1]);
            const len = bin.length;
            const bytes = new Uint8Array(len);
            for (let i = 0; i < len; i++) bytes[i] = bin.charCodeAt(i);
            return new Blob([bytes], { type: mime });
        } catch (e) {
            return null;
        }
    }

    function clearAddProductDraft() {
        try { localStorage.removeItem(LS_ADD_DRAFT_KEY); } catch (e) {}
    }

    function saveAddProductDraft(includePhoto = false) {
        const modal = document.getElementById('add-modal');
        if (!modal || !modal.classList.contains('open')) return;
        const draft = {
            ts: Date.now(),
            isOpen: true,
            barcode: document.getElementById('f-barcode')?.value || '',
            name: document.getElementById('f-name')?.value || '',
            brand: document.getElementById('f-brand')?.value || '',
            newBrand: document.getElementById('f-new-brand-input')?.value || '',
            category: document.getElementById('f-category')?.value || 'Grocery',
            newCategory: document.getElementById('f-new-category-input')?.value || '',
            size: document.getElementById('f-size')?.value || '',
            unit: document.getElementById('f-unit')?.value || 'Pcs',
            mrp: document.getElementById('f-mrp')?.value || '',
            country: document.getElementById('f-country')?.value || 'Sri Lanka',
            desc: document.getElementById('f-desc')?.value || '',
            imageUrl: document.getElementById('f-image-url')?.value || '',
            photoExt: state.compressedImageExt || 'webp',
            photoMeta: document.getElementById('f-image-meta')?.textContent || '',
            photoDataUrl: ''
        };
        if (includePhoto && state.addDraftPhotoDataUrl) {
            draft.photoDataUrl = state.addDraftPhotoDataUrl;
        } else {
            try {
                const prev = JSON.parse(localStorage.getItem(LS_ADD_DRAFT_KEY) || 'null');
                if (prev && prev.photoDataUrl && state.compressedImageBlob) {
                    draft.photoDataUrl = prev.photoDataUrl;
                }
            } catch (e) {}
        }
        try {
            localStorage.setItem(LS_ADD_DRAFT_KEY, JSON.stringify(draft));
        } catch (quotaErr) {
            draft.photoDataUrl = '';
            try { localStorage.setItem(LS_ADD_DRAFT_KEY, JSON.stringify(draft)); } catch (e) {}
        }
    }

    function restoreAddProductDraftIfAny() {
        let draft = null;
        try {
            draft = JSON.parse(localStorage.getItem(LS_ADD_DRAFT_KEY) || 'null');
        } catch (e) { draft = null; }
        if (!draft || !draft.isOpen) return false;
        if (Date.now() - Number(draft.ts || 0) > 30 * 60 * 1000) {
            clearAddProductDraft();
            return false;
        }
        const hasContent = Boolean(
            String(draft.barcode || '').trim() ||
            String(draft.name || '').trim() ||
            String(draft.size || '').trim() ||
            String(draft.mrp || '').trim() ||
            String(draft.desc || '').trim() ||
            String(draft.newBrand || '').trim() ||
            String(draft.newCategory || '').trim() ||
            String(draft.imageUrl || '').trim() ||
            draft.photoDataUrl
        );
        if (!hasContent) return false;
        if (!canUserAddProduct().allowed) return false;

        const setVal = (id, val) => { const el = document.getElementById(id); if (el && val !== undefined) el.value = val; };
        setVal('f-barcode', draft.barcode || '');
        setVal('f-name', draft.name || '');
        setVal('f-size', draft.size || '');
        setVal('f-mrp', draft.mrp || '');
        setVal('f-country', draft.country || 'Sri Lanka');
        setVal('f-desc', draft.desc || '');

        if (draft.brand && draft.brand !== '__ADD_NEW__' && !state.brands.some((b) => b.toLowerCase() === String(draft.brand).toLowerCase())) {
            state.brands.push(draft.brand);
        }
        if (draft.category && draft.category !== '__ADD_NEW__' && !state.categories.some((c) => c.toLowerCase() === String(draft.category).toLowerCase())) {
            state.categories.push(draft.category);
        }
        populateBrandSelect(draft.brand || '', 'f-brand');
        populateCategorySelect(draft.category || 'Grocery', 'f-category');
        const unitSel = document.getElementById('f-unit');
        if (unitSel && draft.unit) {
            unitSel.value = draft.unit;
            refreshPremiumSelect(unitSel);
        }
        if (draft.newBrand) {
            window.toggleNewBrandInput(true, 'f');
            setVal('f-new-brand-input', draft.newBrand);
        }
        if (draft.newCategory) {
            window.toggleNewCategoryInput(true, 'f');
            setVal('f-new-category-input', draft.newCategory);
        }

        if (draft.photoDataUrl) {
            const restoredBlob = dataUrlToBlob(draft.photoDataUrl);
            if (restoredBlob) {
                const objUrl = URL.createObjectURL(restoredBlob);
                state.compressedImageBlob = restoredBlob;
                state.compressedImageExt = draft.photoExt || 'webp';
                state.addOrigBlob = restoredBlob;
                state.addOrigExt = draft.photoExt || 'webp';
                state.addOrigPreviewUrl = objUrl;
                state.addDraftPhotoDataUrl = draft.photoDataUrl;
                const fPreview = document.getElementById('f-image-preview');
                if (fPreview) {
                    fPreview.classList.remove('transparent-bg');
                    fPreview.innerHTML = `<img src="${objUrl}" alt="Preview" />`;
                }
                const metaEl = document.getElementById('f-image-meta');
                if (metaEl && draft.photoMeta) metaEl.textContent = draft.photoMeta;
                updatePhotoButtons('add', { hasImage: true, canUndo: false });
            }
        } else if (draft.imageUrl) {
            setVal('f-image-url', draft.imageUrl);
            window.syncProductImageUrlInput('add', draft.imageUrl);
        }

        window.openModal('add-modal');
        if (draft.barcode) {
            window.checkBarcodeAvailability(draft.barcode);
        }
        showToast('Restored your unsaved product draft!', 'success');
        return true;
    }

    function bindProductDraftPersistence() {
        const addForm = document.getElementById('add-product-form');
        if (addForm && !addForm.dataset.draftBound) {
            addForm.dataset.draftBound = '1';
            const handler = () => saveAddProductDraft(false);
            addForm.addEventListener('input', handler);
            addForm.addEventListener('change', handler);
        }
        document.addEventListener('visibilitychange', () => {
            if (document.visibilityState === 'hidden') {
                saveAddProductDraft(true);
            }
        });
        window.addEventListener('pagehide', () => {
            saveAddProductDraft(true);
        });
    }

    async function processSelectedImage(fileOrBlob, mode = 'add') {
        if (!fileOrBlob) return;
        const lockKey = mode === 'edit' ? 'edit' : 'add';
        if (state.bgRemovalLocks?.[lockKey]) {
            showToast('Please wait until background removal finishes.', 'warn');
            return;
        }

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
        // Yield a frame so mobile UI paints status text before decoding starts
        await new Promise((r) => setTimeout(r, 25));
        if (state[jobKey] !== jobId) return;

        const task = (async () => {
            try {
                if (isEdit) state.editRawFile = fileOrBlob;
                else state.addRawFile = fileOrBlob;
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
                const urlInputEl = document.getElementById(isEdit ? 'e-image-url' : 'f-image-url');
                if (urlInputEl) urlInputEl.value = '';
                const urlClearEl = document.getElementById(isEdit ? 'e-image-url-clear' : 'f-image-url-clear');
                if (urlClearEl) urlClearEl.style.display = 'none';
                updatePhotoButtons(mode, { hasImage: true, canUndo: false });
                if (!isEdit) {
                    blobToDataUrl(compressed.blob).then((dUrl) => {
                        if (state[jobKey] === jobId && dUrl) {
                            state.addDraftPhotoDataUrl = dUrl;
                            saveAddProductDraft(true);
                        }
                    });
                }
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

    window.syncProductImageUrlInput = function syncProductImageUrlInput(mode = 'add', rawVal) {
        const lockKey = mode === 'edit' ? 'edit' : 'add';
        if (state.bgRemovalLocks?.[lockKey]) {
            showToast('Please wait until background removal finishes.', 'warn');
            return;
        }
        const isEdit = mode === 'edit';
        const prefix = isEdit ? 'e' : 'f';
        const urlInput = document.getElementById(`${prefix}-image-url`);
        const clearBtn = document.getElementById(`${prefix}-image-url-clear`);
        const metaEl = document.getElementById(`${prefix}-image-meta`);
        const previewEl = document.getElementById(`${prefix}-image-preview`);
        const raw = String(rawVal !== undefined ? rawVal : (urlInput?.value || '')).trim();
        const placeholderSvg = `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" style="color:var(--text-muted)"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>`;

        if (clearBtn) {
            clearBtn.style.display = raw ? 'inline-flex' : 'none';
        }

        if (!raw) {
            if (isEdit) {
                if (!state.editCompressedImageBlob) {
                    const existingImg = safeImageUrl(state.selectedProduct?.image_url);
                    state.editOrigImageUrl = existingImg;
                    if (previewEl) {
                        previewEl.classList.remove('transparent-bg');
                        previewEl.innerHTML = existingImg
                            ? `<img src="${escapeHtml(existingImg)}" alt="${escapeHtml(state.selectedProduct?.name || 'Preview')}" />`
                            : placeholderSvg;
                    }
                    if (metaEl) {
                        metaEl.textContent = existingImg
                            ? 'Keeps current photo if unchanged'
                            : 'No photo • Tap to upload';
                    }
                    updatePhotoButtons('edit', { hasImage: Boolean(existingImg), canUndo: false });
                }
            } else {
                if (!state.compressedImageBlob) {
                    if (state.addOrigPreviewUrl && state.addOrigPreviewUrl.startsWith('blob:')) {
                        try { URL.revokeObjectURL(state.addOrigPreviewUrl); } catch (e) {}
                    }
                    state.addOrigPreviewUrl = '';
                    if (previewEl) {
                        previewEl.classList.remove('transparent-bg');
                        previewEl.innerHTML = placeholderSvg;
                    }
                    if (metaEl) {
                        metaEl.textContent = 'All photo formats (JPG, PNG, HEIC, WebP...) • Auto-compressed';
                    }
                    updatePhotoButtons('add', { hasImage: false, canUndo: false });
                }
                saveAddProductDraft(false);
            }
            return;
        }

        if (isEdit) {
            state.editImageJobId += 1;
            state.editImagePromise = null;
            state.editCompressedImageBlob = null;
            state.editOrigBlob = null;
            state.editRawFile = null;
        } else {
            state.addImageJobId += 1;
            state.addImagePromise = null;
            state.compressedImageBlob = null;
            state.addOrigBlob = null;
            state.addRawFile = null;
            state.addDraftPhotoDataUrl = '';
        }

        const validUrl = safeImageUrl(raw);
        if (!validUrl) {
            if (previewEl) {
                previewEl.classList.remove('transparent-bg');
                previewEl.innerHTML = placeholderSvg;
            }
            if (metaEl) metaEl.textContent = 'Enter a valid http:// or https:// image link';
            updatePhotoButtons(mode, { hasImage: false, canUndo: false });
            if (!isEdit) saveAddProductDraft(false);
            return;
        }

        if (validUrl.length > 600) {
            if (metaEl) metaEl.textContent = 'Image link is too long (max 600 characters)';
            updatePhotoButtons(mode, { hasImage: false, canUndo: false });
            if (!isEdit) saveAddProductDraft(false);
            return;
        }

        if (isEdit) state.editOrigImageUrl = validUrl;
        else state.addOrigPreviewUrl = validUrl;

        if (previewEl) {
            previewEl.classList.remove('transparent-bg');
            previewEl.innerHTML = '';
            const img = document.createElement('img');
            img.src = validUrl;
            img.alt = 'Preview';
            img.onload = () => {
                const curr = String(document.getElementById(`${prefix}-image-url`)?.value || '').trim();
                if (curr === raw) {
                    if (metaEl) metaEl.textContent = 'Image link ready';
                    updatePhotoButtons(mode, { hasImage: true, canUndo: false });
                }
            };
            img.onerror = () => {
                const curr = String(document.getElementById(`${prefix}-image-url`)?.value || '').trim();
                if (curr === raw) {
                    if (metaEl) metaEl.textContent = 'Could not load preview from link (check URL)';
                    updatePhotoButtons(mode, { hasImage: false, canUndo: false });
                }
            };
            previewEl.appendChild(img);
        }
        if (metaEl) metaEl.textContent = 'Loading image link...';
        updatePhotoButtons(mode, { hasImage: false, canUndo: false });
        if (!isEdit) saveAddProductDraft(false);
    };

    window.clearProductImageUrl = function clearProductImageUrl(mode = 'add') {
        const lockKey = mode === 'edit' ? 'edit' : 'add';
        if (state.bgRemovalLocks?.[lockKey]) {
            showToast('Please wait until background removal finishes.', 'warn');
            return;
        }
        const prefix = mode === 'edit' ? 'e' : 'f';
        const urlInput = document.getElementById(`${prefix}-image-url`);
        if (urlInput) urlInput.value = '';
        window.syncProductImageUrlInput(mode, '');
    };

    window.prepareNativeCamera = function prepareNativeCamera(mode = 'add') {
        const lockKey = mode === 'edit' ? 'edit' : 'add';
        if (state.bgRemovalLocks?.[lockKey]) return;
        if (mode === 'add') saveAddProductDraft(true);
        const inputEl = document.getElementById(mode === 'edit' ? 'e-camera-capture' : 'f-camera-capture');
        if (inputEl) inputEl.value = '';
    };

    window.handleImageSelected = async function handleImageSelected(inputEl, mode = 'add') {
        const lockKey = mode === 'edit' ? 'edit' : 'add';
        if (state.bgRemovalLocks?.[lockKey]) {
            if (inputEl) inputEl.value = '';
            showToast('Please wait until background removal finishes.', 'warn');
            return;
        }
        const file = inputEl && inputEl.files && inputEl.files[0];
        if (!file) return;
        try {
            await processSelectedImage(file, mode);
        } finally {
            if (inputEl) inputEl.value = '';
        }
    };

    function setBgRemovalModalLock(mode = 'add', locked = false) {
        const key = (mode === 'edit' || mode === 'tax') ? mode : 'add';
        if (!state.bgRemovalLocks) state.bgRemovalLocks = { add: false, edit: false, tax: false };
        state.bgRemovalLocks[key] = Boolean(locked);

        if (key === 'tax') {
            const groupEl = document.getElementById('tax-brand-logo-group');
            const fileEl = document.getElementById('tax-brand-logo-file');
            const urlEl = document.getElementById('tax-brand-logo-url');
            const undoBtn = document.getElementById('tax-undo-bg-btn');
            const clearBtn = document.getElementById('tax-brand-logo-clear');
            const submitBtn = document.getElementById('tax-submit-btn');

            if (groupEl) groupEl.classList.toggle('is-bg-locked', Boolean(locked));
            [fileEl, urlEl, undoBtn, clearBtn].forEach((el) => {
                if (el) el.disabled = Boolean(locked);
            });
            if (submitBtn) {
                if (locked) {
                    if (!submitBtn.dataset.bgOrigText) submitBtn.dataset.bgOrigText = submitBtn.textContent || 'Save';
                    submitBtn.disabled = true;
                    submitBtn.textContent = 'Removing BG...';
                } else {
                    submitBtn.disabled = false;
                    if (submitBtn.dataset.bgOrigText) {
                        submitBtn.textContent = submitBtn.dataset.bgOrigText;
                        delete submitBtn.dataset.bgOrigText;
                    }
                }
            }
            return;
        }

        const isEdit = key === 'edit';
        const prefix = isEdit ? 'e' : 'f';
        const dzEl = document.getElementById(`${prefix}-image-dropzone`);
        const fileEl = document.getElementById(`${prefix}-image-file`);
        const camEl = document.getElementById(`${prefix}-camera-capture`);
        const urlEl = document.getElementById(`${prefix}-image-url`);
        const urlClrEl = document.getElementById(`${prefix}-image-url-clear`);
        const undoBtn = document.getElementById(`${prefix}-undo-bg-btn`);
        const submitBtn = document.getElementById(`${prefix}-submit-btn`);

        if (dzEl) dzEl.classList.toggle('is-bg-locked', Boolean(locked));
        [fileEl, camEl, urlEl, urlClrEl, undoBtn].forEach((el) => {
            if (el) el.disabled = Boolean(locked);
        });
        if (submitBtn) {
            if (locked) {
                if (!submitBtn.dataset.bgOrigText) {
                    submitBtn.dataset.bgOrigText = submitBtn.textContent || (isEdit ? 'Save Changes' : 'Save Product');
                }
                submitBtn.disabled = true;
                submitBtn.textContent = 'Removing BG...';
            } else {
                if (submitBtn.dataset.bgOrigText) {
                    submitBtn.textContent = submitBtn.dataset.bgOrigText;
                    delete submitBtn.dataset.bgOrigText;
                }
                submitBtn.disabled = !isEdit ? Boolean(state.barcodeExists) : false;
            }
        }
    }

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
            if (state.bgRemovalLocks?.[mode === 'edit' ? 'edit' : 'add']) return;
            dz.classList.add('drag-over');
        });
        dz.addEventListener('dragover', (ev) => {
            prevent(ev);
            if (state.bgRemovalLocks?.[mode === 'edit' ? 'edit' : 'add']) return;
            dz.classList.add('drag-over');
        });
        dz.addEventListener('dragleave', (ev) => {
            prevent(ev);
            if (!dz.contains(ev.relatedTarget)) dz.classList.remove('drag-over');
        });
        dz.addEventListener('drop', (ev) => {
            prevent(ev);
            dz.classList.remove('drag-over');
            if (state.bgRemovalLocks?.[mode === 'edit' ? 'edit' : 'add']) {
                showToast('Please wait until background removal finishes.', 'warn');
                return;
            }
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

    // ================= AI BACKGROUND REMOVAL (BRIA RMBG-1.4 + IN-BROWSER IS-NET + SMART CUTOUT V2) =================
    async function removeImageBackgroundAI(imageInput, options = {}) {
        if (!imageInput) throw new Error('No image data provided.');
        const isLogo = Boolean(options && options.isLogo);
        const onProgress = typeof options?.onProgress === 'function' ? options.onProgress : null;
        const notifyProgress = (label) => {
            if (onProgress && label) {
                try { onProgress(label); } catch (e) {}
            }
        };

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
            try {
                const decodedRaw = await decodeImageInput(imageInput, 1280, 1280);
                let rawCanvas = null;
                try {
                    const resizedRaw = drawResizedToCanvas(decodedRaw.source, decodedRaw.width, decodedRaw.height, 1280, 1280, true);
                    rawCanvas = resizedRaw.canvas;
                    dataUrl = rawCanvas.toDataURL('image/png');
                } finally {
                    try { decodedRaw.cleanup(); } catch (e) {}
                    if (rawCanvas) { rawCanvas.width = 1; rawCanvas.height = 1; }
                }
            } catch (rawErr) {
                dataUrl = await new Promise((resolve, reject) => {
                    const r = new FileReader();
                    r.onload = (e) => resolve(e.target.result);
                    r.onerror = () => reject(new Error('Failed to read image file.'));
                    r.readAsDataURL(imageInput);
                });
            }
        } else if (typeof imageInput === 'string') {
            const readBlobAsDataUrl = (blob) => new Promise((resolve, reject) => {
                const r = new FileReader();
                r.onload = (e) => resolve(e.target.result);
                r.onerror = () => reject(new Error('Failed to convert image.'));
                r.readAsDataURL(blob);
            });
            const fetchUrlToDataUrl = async (targetUrl) => {
                const resp = await fetch(targetUrl, { mode: 'cors' });
                if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
                const b = await resp.blob();
                if (!b || !b.size) throw new Error('Empty image');
                return await readBlobAsDataUrl(b);
            };
            try {
                dataUrl = await fetchUrlToDataUrl(imageInput);
            } catch (e1) {
                if (/^https?:\/\//i.test(imageInput)) {
                    const relays = [
                        `https://wsrv.nl/?url=${encodeURIComponent(imageInput)}&output=png&n=-1`,
                        `https://images.weserv.nl/?url=${encodeURIComponent(imageInput)}&output=png&n=-1`
                    ];
                    let relayed = '';
                    for (const relayUrl of relays) {
                        try {
                            relayed = await fetchUrlToDataUrl(relayUrl);
                            if (relayed && relayed.startsWith('data:image/')) break;
                        } catch (e2) {}
                    }
                    dataUrl = relayed || imageInput;
                } else {
                    dataUrl = imageInput;
                }
            }
        }

        const preparedDataUrl = await prepareImageForAI(dataUrl, 1024).catch(() => dataUrl);

        // Verify a returned cutout actually removed backdrop rather than returning an uncut opaque square
        const hasMeaningfulCutout = (cutoutDataUrl) => new Promise((resolve) => {
            if (!cutoutDataUrl || !String(cutoutDataUrl).startsWith('data:image/')) {
                resolve(false);
                return;
            }
            const img = new Image();
            img.onload = () => {
                try {
                    const w = Math.min(256, Math.max(1, img.naturalWidth || img.width));
                    const h = Math.min(256, Math.max(1, img.naturalHeight || img.height));
                    const c = document.createElement('canvas');
                    c.width = w;
                    c.height = h;
                    const ctx = c.getContext('2d', { willReadFrequently: true });
                    ctx.drawImage(img, 0, 0, w, h);
                    const px = ctx.getImageData(0, 0, w, h).data;
                    const total = w * h;
                    let transparentCount = 0;
                    for (let i = 3; i < px.length; i += 4) {
                        if (px[i] < 220) transparentCount++;
                    }
                    const corners = [
                        px[3],
                        px[((w - 1) * 4) + 3],
                        px[((h - 1) * w * 4) + 3],
                        px[(((h - 1) * w + (w - 1)) * 4) + 3]
                    ];
                    const anyCornerClear = corners.some((a) => a < 220);
                    resolve(transparentCount >= Math.max(1, total * 0.005) || (anyCornerClear && transparentCount >= 4));
                } catch (e) {
                    resolve(true);
                }
            };
            img.onerror = () => resolve(false);
            img.src = cutoutDataUrl;
        });

        // 1. Try local background-removal proxy ONLY if running on localhost/desktop Node server
        const isLocalHost = window.location && /^(localhost|127\.0\.0\.1)$/i.test(window.location.hostname || '');
        if (isLocalHost) {
            try {
                notifyProgress('Local AI...');
                const ac = new AbortController();
                const t = setTimeout(() => ac.abort(), 18000);
                try {
                    const proxyRes = await fetch('/api/remove-bg-ai', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ image: preparedDataUrl, timeoutMs: 18000 }),
                        signal: ac.signal
                    });
                    if (proxyRes.ok) {
                        const j = await proxyRes.json().catch(() => null);
                        if (j && j.success && j.image && j.image.startsWith('data:image/') && await hasMeaningfulCutout(j.image)) {
                            return { dataUrl: await trimTransparentCutout(j.image, 1080), engine: 'BRIA RMBG-1.4 AI' };
                        }
                    }
                } finally {
                    clearTimeout(t);
                }
            } catch (e) {}
        }

        // 2. Direct browser AI Hugging Face Spaces (multi-engine failover with proper PNG/slider extraction)
        const tryGradioSpace = async (hfBase, endpoint, label, spaceTimeoutMs = 12000) => {
            const ac = new AbortController();
            const t = setTimeout(() => ac.abort(), spaceTimeoutMs);
            try {
                const parts = preparedDataUrl.split(',');
                const mime = parts[0].match(/:(.*?);/)?.[1] || 'image/png';
                const bin = atob(parts[1]);
                const bytes = new Uint8Array(bin.length);
                for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
                const fd = new FormData();
                fd.append('files', new Blob([bytes], { type: mime }), 'product.png');
                const upRes = await fetch(`${hfBase}/gradio_api/upload`, { method: 'POST', body: fd, signal: ac.signal });
                if (!upRes.ok) return null;
                const upJson = await upRes.json();
                const filePath = Array.isArray(upJson) ? upJson[0] : null;
                if (!filePath) return null;

                const callRes = await fetch(`${hfBase}/gradio_api/call${endpoint}`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ data: [{ path: filePath, orig_name: 'product.png', meta: { _type: 'gradio.FileData' } }] }),
                    signal: ac.signal
                });
                if (!callRes.ok) return null;
                const callJson = await callRes.json();
                if (!callJson || !callJson.event_id) return null;

                const sseRes = await fetch(`${hfBase}/gradio_api/call${endpoint}/${encodeURIComponent(callJson.event_id)}`, { signal: ac.signal });
                if (!sseRes.ok) return null;
                const sseText = await sseRes.text();
                let resultUrl = null;
                let lastEv = '';
                for (const line of sseText.split(/\r?\n/)) {
                    if (line.startsWith('event:')) lastEv = line.slice(6).trim();
                    else if (line.startsWith('data:') && lastEv === 'complete') {
                        const parsed = JSON.parse(line.slice(5).trim());
                        const fileItem = Array.isArray(parsed) && parsed[1] && (parsed[1].url || parsed[1].path) ? parsed[1] : null;
                        const first = Array.isArray(parsed) ? parsed[0] : null;
                        let cand = fileItem;
                        if (!cand && Array.isArray(first)) {
                            cand = first.find((item) => item && /\.png(\?|$)/i.test(item.url || item.path || '')) || first[0];
                        } else if (!cand) {
                            cand = first;
                        }
                        resultUrl = cand?.url || (cand?.path ? `${hfBase}/gradio_api/file=${cand.path}` : null);
                        break;
                    }
                }
                if (!resultUrl) return null;

                const imgRes = await fetch(resultUrl, { signal: ac.signal });
                if (!imgRes.ok) return null;
                const resBlob = await imgRes.blob();
                const cutoutDataUrl = await new Promise((resolve) => {
                    const r = new FileReader();
                    r.onloadend = () => resolve(r.result);
                    r.readAsDataURL(resBlob);
                });
                if (!(await hasMeaningfulCutout(cutoutDataUrl))) return null;
                return { dataUrl: await trimTransparentCutout(cutoutDataUrl, 1080), engine: label };
            } finally {
                clearTimeout(t);
            }
        };

        // 2b. Isolated Blob Web Worker Neural AI (@imgly/background-removal isnet_quint8) — NEVER blocks or freezes main UI thread
        const tryBrowserNeuralAI = async () => {
            if (!preparedDataUrl.startsWith('data:image/') || typeof Worker === 'undefined') return null;
            const fastInputDataUrl = await prepareImageForAI(preparedDataUrl, 640).catch(() => preparedDataUrl);
            const parts = fastInputDataUrl.split(',');
            if (parts.length !== 2) return null;
            const mime = parts[0].match(/:(.*?);/)?.[1] || 'image/png';
            const bin = atob(parts[1]);
            const bytes = new Uint8Array(bin.length);
            for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);

            const workerSrc = `
                let bgModPromise = null;
                async function getBgMod() {
                    if (bgModPromise) return bgModPromise;
                    const cdns = [
                        'https://cdn.jsdelivr.net/npm/@imgly/background-removal@1.7.0/+esm',
                        'https://unpkg.com/@imgly/background-removal@1.7.0/dist/index.mjs'
                    ];
                    let lastErr = null;
                    for (const u of cdns) {
                        try {
                            const m = await import(u);
                            if (m && typeof m.removeBackground === 'function') {
                                bgModPromise = Promise.resolve(m);
                                return m;
                            }
                        } catch (e) { lastErr = e; }
                    }
                    throw lastErr || new Error('AI worker module unavailable');
                }
                self.onmessage = async (ev) => {
                    try {
                        const { buffer, mimeType } = ev.data || {};
                        self.postMessage({ type: 'stage', label: 'Loading AI...' });
                        const mod = await getBgMod();
                        const srcBlob = new Blob([buffer], { type: mimeType || 'image/png' });
                        let lastPct = -1;
                        const outBlob = await mod.removeBackground(srcBlob, {
                            model: 'isnet_quint8',
                            proxyToWorker: false,
                            output: { format: 'image/png', quality: 0.96, type: 'foreground' },
                            progress: (_key, current, total) => {
                                if (total > 0) {
                                    const pct = Math.min(98, Math.max(1, Math.round((current / total) * 100)));
                                    if (pct !== lastPct && (pct >= 98 || pct - lastPct >= 10)) {
                                        lastPct = pct;
                                        self.postMessage({ type: 'stage', label: pct >= 95 ? 'Finishing Cutout...' : ('AI ' + pct + '%...') });
                                    }
                                }
                            }
                        });
                        if (!outBlob || !outBlob.size) throw new Error('Empty cutout');
                        const outBuf = await outBlob.arrayBuffer();
                        self.postMessage({ type: 'done', buffer: outBuf, mimeType: outBlob.type || 'image/png' }, [outBuf]);
                    } catch (err) {
                        self.postMessage({ type: 'error', message: (err && err.message) || 'Worker AI failed' });
                    }
                };
            `;

            const workerBlobUrl = URL.createObjectURL(new Blob([workerSrc], { type: 'text/javascript' }));
            let worker = null;
            let timerId = null;
            try {
                notifyProgress('Loading AI...');
                const outBlob = await new Promise((resolve, reject) => {
                    worker = new Worker(workerBlobUrl, { type: 'module' });
                    timerId = setTimeout(() => {
                        try { if (worker) worker.terminate(); } catch (e) {}
                        reject(new Error('Offline AI worker timeout'));
                    }, 26000);
                    worker.onmessage = (e) => {
                        const d = e.data || {};
                        if (d.type === 'stage') {
                            notifyProgress(d.label || 'AI Segmenting...');
                        } else if (d.type === 'done' && d.buffer) {
                            clearTimeout(timerId);
                            resolve(new Blob([d.buffer], { type: d.mimeType || 'image/png' }));
                        } else if (d.type === 'error') {
                            clearTimeout(timerId);
                            reject(new Error(d.message || 'Worker AI error'));
                        }
                    };
                    worker.onerror = (err) => {
                        clearTimeout(timerId);
                        reject(new Error((err && err.message) || 'Worker init failed'));
                    };
                    worker.postMessage({ buffer: bytes.buffer, mimeType: mime }, [bytes.buffer]);
                });

                const cutoutDataUrl = await new Promise((resolve, reject) => {
                    const r = new FileReader();
                    r.onloadend = () => resolve(r.result);
                    r.onerror = () => reject(new Error('Failed to read AI cutout'));
                    r.readAsDataURL(outBlob);
                });
                if (!(await hasMeaningfulCutout(cutoutDataUrl))) return null;
                return { dataUrl: await trimTransparentCutout(cutoutDataUrl, 1080), engine: 'IS-Net Worker AI' };
            } finally {
                if (timerId) clearTimeout(timerId);
                try { if (worker) worker.terminate(); } catch (e) {}
                try { URL.revokeObjectURL(workerBlobUrl); } catch (e) {}
            }
        };

        if (preparedDataUrl.startsWith('data:image/')) {
            // 2a. Primary fast cloud AI: BRIA RMBG-1.4 (no ZeroGPU quota wall, ~4-7s, zero browser freeze)
            try {
                notifyProgress('BRIA AI...');
                const primaryAi = await tryGradioSpace('https://briaai-bria-rmbg-1-4.hf.space', '/run', 'BRIA RMBG-1.4 AI', 16000);
                if (primaryAi && primaryAi.dataUrl) return primaryAi;
            } catch (e) {}

            // 2b. Fast secondary cloud space (skip quickly if ZeroGPU quota exhausted)
            try {
                notifyProgress('RMBG AI...');
                const secondaryAi = await tryGradioSpace('https://not-lain-background-removal.hf.space', '/image', 'RMBG-1.4 AI', 8000);
                if (secondaryAi && secondaryAi.dataUrl) return secondaryAi;
            } catch (e) {}

            // 2c. Non-freezing Isolated Web Worker Neural AI (isnet_quint8 inside Blob Worker)
            try {
                const neuralAi = await tryBrowserNeuralAI();
                if (neuralAi && neuralAi.dataUrl) return neuralAi;
            } catch (e) {}
        }

        // 3. Offline Smart Cutout v2 Fallback (Multi-Ring Sampling + Shadow-Aware Backdrop + Frame/Hole Removal + Anti-Halo)
        notifyProgress('Smart Cutout...');
        const smartCutoutRgba = (pixels, w, h, opts = {}) => {
            const total = w * h;
            if (!total) return;
            const logoMode = Boolean(opts.isLogo);
            const colorDist = (r1, g1, b1, r2, g2, b2) => {
                const dr = r1 - r2, dg = g1 - g2, db = b1 - b2;
                return Math.sqrt((dr * dr * 0.299) + (dg * dg * 0.587) + (db * db * 0.114));
            };
            const lumaOf = (r, g, b) => (r * 0.299 + g * 0.587 + b * 0.114);
            const chromaOf = (r, g, b) => (Math.max(r, g, b) - Math.min(r, g, b));

            // 1. Sample multiple perimeter rings + corner patches so thin borders/frames don't hide the true backdrop
            const samples = [];
            const step = Math.max(1, Math.floor(Math.min(w, h) / 64));
            const addSample = (pxIdx) => {
                if (pixels[pxIdx + 3] < 20) return;
                const r = pixels[pxIdx], g = pixels[pxIdx + 1], b = pixels[pxIdx + 2];
                for (let i = 0; i < samples.length; i++) {
                    if (colorDist(r, g, b, samples[i].r, samples[i].g, samples[i].b) < 14) {
                        samples[i].r = (samples[i].r * samples[i].n + r) / (samples[i].n + 1);
                        samples[i].g = (samples[i].g * samples[i].n + g) / (samples[i].n + 1);
                        samples[i].b = (samples[i].b * samples[i].n + b) / (samples[i].n + 1);
                        samples[i].n++;
                        return;
                    }
                }
                samples.push({ r, g, b, n: 1 });
            };
            const ringInsets = [0, Math.max(1, Math.round(Math.min(w, h) * 0.02)), Math.max(2, Math.round(Math.min(w, h) * 0.045))];
            for (const ins of ringInsets) {
                const x0 = Math.min(w - 1, ins), x1 = Math.max(x0, w - 1 - ins);
                const y0 = Math.min(h - 1, ins), y1 = Math.max(y0, h - 1 - ins);
                for (let x = x0; x <= x1; x += step) {
                    addSample((y0 * w + x) * 4);
                    addSample((y1 * w + x) * 4);
                }
                for (let y = y0; y <= y1; y += step) {
                    addSample((y * w + x0) * 4);
                    addSample((y * w + x1) * 4);
                }
            }
            const cSizeX = Math.max(2, Math.round(w * 0.06));
            const cSizeY = Math.max(2, Math.round(h * 0.06));
            const cStep = Math.max(1, Math.floor(Math.min(cSizeX, cSizeY) / 6));
            for (let y = 0; y < cSizeY; y += cStep) {
                for (let x = 0; x < cSizeX; x += cStep) {
                    addSample((y * w + x) * 4);
                    addSample((y * w + (w - 1 - x)) * 4);
                    addSample(((h - 1 - y) * w + x) * 4);
                    addSample(((h - 1 - y) * w + (w - 1 - x)) * 4);
                }
            }
            samples.sort((a, b) => b.n - a.n);
            const totalSamples = samples.reduce((acc, s) => acc + s.n, 0);
            const bgPalette = samples.filter((s, idx) => idx === 0 || s.n >= totalSamples * 0.04).slice(0, 4);
            if (!bgPalette.length) return;

            for (let i = 0; i < bgPalette.length; i++) {
                bgPalette[i].l = lumaOf(bgPalette[i].r, bgPalette[i].g, bgPalette[i].b);
                bgPalette[i].c = chromaOf(bgPalette[i].r, bgPalette[i].g, bgPalette[i].b);
            }
            const primaryBg = bgPalette[0];
            const tolerance = logoMode ? 32 : 27;

            // Shadow-tolerant & chroma-aware background distance
            const minBgDist = (r, g, b) => {
                let best = 999;
                const pxL = lumaOf(r, g, b);
                const pxC = chromaOf(r, g, b);
                for (let i = 0; i < bgPalette.length; i++) {
                    const bg = bgPalette[i];
                    let d = colorDist(r, g, b, bg.r, bg.g, bg.b);
                    // On neutral studio backdrops (white/off-white/light gray), absorb natural studio vignette/shadows without eating dark or colored objects
                    if (bg.c <= 24 && pxC <= 26) {
                        const cDiff = Math.max(Math.abs((r - g) - (bg.r - bg.g)), Math.abs((g - b) - (bg.g - bg.b)));
                        if (cDiff <= 18) {
                            if (bg.l >= 195 && pxL >= Math.max(145, bg.l - 82)) {
                                d = Math.min(d, (bg.l - pxL) * 0.31 + cDiff * 0.65);
                            } else if (bg.l < 195 && Math.abs(pxL - bg.l) <= 42) {
                                d = Math.min(d, Math.abs(pxL - bg.l) * 0.52 + cDiff * 0.65);
                            }
                        }
                    }
                    if (d < best) best = d;
                }
                return best;
            };

            // 2. Soft Leak-Guard (non-dilated!) ONLY for non-logo product photos so white highlights don't bleed into white backdrops,
            //    while thin borders/shadow edges do NOT form an impenetrable rectangular wall.
            const leakGuard = new Uint8Array(total);
            if (!logoMode) {
                for (let y = 1; y < h - 1; y++) {
                    for (let x = 1; x < w - 1; x++) {
                        const idx = y * w + x;
                        const p = idx * 4;
                        if (pixels[p + 3] < 20) continue;
                        const dSelf = minBgDist(pixels[p], pixels[p + 1], pixels[p + 2]);
                        if (dSelf > tolerance * 0.92) {
                            leakGuard[idx] = 1;
                        }
                    }
                }
            }

            const mask = new Uint8Array(total).fill(255);
            const visited = new Uint8Array(total);
            const queue = new Int32Array(total);
            let head = 0, tail = 0;

            const trySeed = (idx, strictTol = tolerance) => {
                if (visited[idx]) return;
                const p = idx * 4;
                if (pixels[p + 3] < 20 || minBgDist(pixels[p], pixels[p + 1], pixels[p + 2]) <= strictTol) {
                    visited[idx] = 1;
                    queue[tail++] = idx;
                }
            };

            // Seed from outer perimeter + 4 extreme corners (safely bypasses 1-3px frame margins/artifacts)
            for (let x = 0; x < w; x++) { trySeed(x); trySeed((h - 1) * w + x); }
            for (let y = 0; y < h; y++) { trySeed(y * w); trySeed(y * w + (w - 1)); }
            const cornerInsetX = Math.max(2, Math.round(w * 0.035));
            const cornerInsetY = Math.max(2, Math.round(h * 0.035));
            for (let y = 0; y < cornerInsetY; y++) {
                for (let x = 0; x < cornerInsetX; x++) {
                    trySeed(y * w + x, tolerance * 0.72);
                    trySeed(y * w + (w - 1 - x), tolerance * 0.72);
                    trySeed((h - 1 - y) * w + x, tolerance * 0.72);
                    trySeed((h - 1 - y) * w + (w - 1 - x), tolerance * 0.72);
                }
            }

            while (head < tail) {
                const curr = queue[head++];
                mask[curr] = 0;
                const cx = curr % w, cy = (curr / w) | 0;
                if (cx > 0 && !leakGuard[curr - 1]) trySeed(curr - 1);
                if (cx < w - 1 && !leakGuard[curr + 1]) trySeed(curr + 1);
                if (cy > 0 && !leakGuard[curr - w]) trySeed(curr - w);
                if (cy < h - 1 && !leakGuard[curr + w]) trySeed(curr + w);
            }

            // 3. Enclosed Pocket & Rectangular Frame ("kotuwa") Removal:
            //    Find uniform backdrop-matching pockets trapped inside rectangular card borders, bottle handles, or logo letter holes (O, A, R, e).
            const pocketVisited = new Uint8Array(total);
            const pocketTol = logoMode ? tolerance * 0.92 : Math.min(20, tolerance * 0.72);
            const marginZoneX = Math.max(4, Math.round(w * 0.16));
            const marginZoneY = Math.max(4, Math.round(h * 0.16));

            for (let i = 0; i < total; i++) {
                if (mask[i] !== 255 || pocketVisited[i]) continue;
                const p0 = i * 4;
                if (pixels[p0 + 3] >= 20 && minBgDist(pixels[p0], pixels[p0 + 1], pixels[p0 + 2]) > pocketTol) continue;

                let qH = 0, qT = 0;
                let minX = w, maxX = -1, minY = h, maxY = -1;
                let sumDistCornerBg = 0;
                pocketVisited[i] = 1;
                queue[qT++] = i;

                while (qH < qT) {
                    const cur = queue[qH++];
                    const cx = cur % w, cy = (cur / w) | 0;
                    if (cx < minX) minX = cx;
                    if (cx > maxX) maxX = cx;
                    if (cy < minY) minY = cy;
                    if (cy > maxY) maxY = cy;
                    const cp = cur * 4;
                    sumDistCornerBg += colorDist(pixels[cp], pixels[cp + 1], pixels[cp + 2], primaryBg.r, primaryBg.g, primaryBg.b);

                    if (cx > 0) {
                        const n = cur - 1;
                        if (mask[n] === 255 && !pocketVisited[n]) {
                            const np = n * 4;
                            if (pixels[np + 3] < 20 || minBgDist(pixels[np], pixels[np + 1], pixels[np + 2]) <= pocketTol) {
                                pocketVisited[n] = 1; queue[qT++] = n;
                            }
                        }
                    }
                    if (cx < w - 1) {
                        const n = cur + 1;
                        if (mask[n] === 255 && !pocketVisited[n]) {
                            const np = n * 4;
                            if (pixels[np + 3] < 20 || minBgDist(pixels[np], pixels[np + 1], pixels[np + 2]) <= pocketTol) {
                                pocketVisited[n] = 1; queue[qT++] = n;
                            }
                        }
                    }
                    if (cy > 0) {
                        const n = cur - w;
                        if (mask[n] === 255 && !pocketVisited[n]) {
                            const np = n * 4;
                            if (pixels[np + 3] < 20 || minBgDist(pixels[np], pixels[np + 1], pixels[np + 2]) <= pocketTol) {
                                pocketVisited[n] = 1; queue[qT++] = n;
                            }
                        }
                    }
                    if (cy < h - 1) {
                        const n = cur + w;
                        if (mask[n] === 255 && !pocketVisited[n]) {
                            const np = n * 4;
                            if (pixels[np + 3] < 20 || minBgDist(pixels[np], pixels[np + 1], pixels[np + 2]) <= pocketTol) {
                                pocketVisited[n] = 1; queue[qT++] = n;
                            }
                        }
                    }
                }

                const avgPrimaryDist = sumDistCornerBg / Math.max(1, qT);
                const touchesFrameZone = (minX <= marginZoneX || maxX >= w - 1 - marginZoneX || minY <= marginZoneY || maxY >= h - 1 - marginZoneY);
                const bboxW = maxX - minX + 1;
                const bboxH = maxY - minY + 1;
                const spansWide = (bboxW >= w * 0.48 || bboxH >= h * 0.48);

                // Remove enclosed pocket when:
                // - In logo mode: any uniform backdrop pocket >= 9px (handles 'O', 'A', 'R', 'e' cutouts cleanly)
                // - In product mode: uniform backdrop pocket trapped inside a rectangular border (touches outer frame zone OR wraps wide around product OR is a tight-matching enclosed gap >= 0.35% area matching primaryBg closely)
                const isEnclosedBg = logoMode
                    ? (qT >= 9 && avgPrimaryDist <= 28)
                    : (
                        (qT >= Math.max(64, total * 0.015) && (touchesFrameZone || spansWide) && avgPrimaryDist <= 24) ||
                        (qT >= Math.max(120, total * 0.008) && avgPrimaryDist <= 10 && touchesFrameZone)
                    );

                if (isEnclosedBg) {
                    for (let k = 0; k < qT; k++) mask[queue[k]] = 0;
                }
            }

            // 4. Peel 1-2px residual outer fringe halo where pixels match background next to cleared pixels
            for (let pass = 0; pass < 2; pass++) {
                const peel = [];
                for (let y = 1; y < h - 1; y++) {
                    for (let x = 1; x < w - 1; x++) {
                        const idx = y * w + x;
                        if (mask[idx] !== 255) continue;
                        if (mask[idx - 1] !== 0 && mask[idx + 1] !== 0 && mask[idx - w] !== 0 && mask[idx + w] !== 0) continue;
                        const p = idx * 4;
                        if (minBgDist(pixels[p], pixels[p + 1], pixels[p + 2]) <= tolerance * 0.88) {
                            peel.push(idx);
                        }
                    }
                }
                for (let k = 0; k < peel.length; k++) mask[peel[k]] = 0;
            }

            // 5. Connected-component pruning: remove stray noise islands AND disconnected thin outer frame borders ("kotuwa" frame lines)
            const compLabel = new Int32Array(total);
            const compStats = [null];
            let nextComp = 1;
            const cxMin = w * 0.24, cxMax = w * 0.76, cyMin = h * 0.24, cyMax = h * 0.76;
            const fEdgeX = Math.max(3, Math.round(w * 0.06));
            const fEdgeY = Math.max(3, Math.round(h * 0.06));

            for (let i = 0; i < total; i++) {
                if (mask[i] !== 255 || compLabel[i] !== 0) continue;
                const lbl = nextComp++;
                let qH = 0, qT = 0, count = 0, inCenter = false;
                let minX = w, maxX = -1, minY = h, maxY = -1;
                compLabel[i] = lbl;
                queue[qT++] = i;
                while (qH < qT) {
                    const cur = queue[qH++];
                    count++;
                    const cx = cur % w, cy = (cur / w) | 0;
                    if (cx < minX) minX = cx;
                    if (cx > maxX) maxX = cx;
                    if (cy < minY) minY = cy;
                    if (cy > maxY) maxY = cy;
                    if (!inCenter && cx >= cxMin && cx <= cxMax && cy >= cyMin && cy <= cyMax) inCenter = true;
                    if (cx > 0 && mask[cur - 1] === 255 && !compLabel[cur - 1]) { compLabel[cur - 1] = lbl; queue[qT++] = cur - 1; }
                    if (cx < w - 1 && mask[cur + 1] === 255 && !compLabel[cur + 1]) { compLabel[cur + 1] = lbl; queue[qT++] = cur + 1; }
                    if (cy > 0 && mask[cur - w] === 255 && !compLabel[cur - w]) { compLabel[cur - w] = lbl; queue[qT++] = cur - w; }
                    if (cy < h - 1 && mask[cur + w] === 255 && !compLabel[cur + w]) { compLabel[cur + w] = lbl; queue[qT++] = cur + w; }
                }
                const boxArea = Math.max(1, (maxX - minX + 1) * (maxY - minY + 1));
                const fillRatio = count / boxArea;
                const looksLikeHollowFrame = (!inCenter && (maxX - minX + 1) >= w * 0.5 && (maxY - minY + 1) >= h * 0.5 && fillRatio < 0.14);
                const nearOuterRimOnly = (maxX <= fEdgeX || minX >= w - 1 - fEdgeX || maxY <= fEdgeY || minY >= h - 1 - fEdgeY);
                compStats.push({ count, inCenter, looksLikeHollowFrame, nearOuterRimOnly });
            }

            let maxCompSize = 0;
            for (let c = 1; c < compStats.length; c++) {
                if (!compStats[c].looksLikeHollowFrame && compStats[c].count > maxCompSize) {
                    maxCompSize = compStats[c].count;
                }
            }
            for (let i = 0; i < total; i++) {
                const lbl = compLabel[i];
                if (lbl > 0) {
                    const st = compStats[lbl];
                    if (st.looksLikeHollowFrame || (st.nearOuterRimOnly && st.count < maxCompSize * 0.12)) {
                        mask[i] = 0;
                    } else if (!logoMode && (st.count < maxCompSize * 0.035 || (!st.inCenter && st.count < maxCompSize * 0.22))) {
                        mask[i] = 0;
                    } else if (logoMode && st.count < Math.max(4, total * 0.00015)) {
                        mask[i] = 0;
                    }
                }
            }

            // 6. Edge Feathering + Anti-Halo Color Decontamination
            const featherRadius = logoMode ? 1 : 2;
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
                            const colorWeight = Math.min(1, Math.max(0, (dist - tolerance * 0.5) / (tolerance * 0.95)));
                            const edgeWeight = 1 - (bgHits / totalChecks) * 0.48;
                            const alphaNorm = Math.min(1, Math.max(0.18, colorWeight * 0.62 + edgeWeight * 0.38));
                            softMask[idx] = Math.round(alphaNorm * 255);
                            if (alphaNorm < 0.92 && dist < tolerance * 1.4) {
                                const spill = Math.min(0.45, (1 - alphaNorm) * 0.55);
                                pixels[p] = Math.max(0, Math.min(255, Math.round((pixels[p] - primaryBg.r * spill) / Math.max(0.5, 1 - spill))));
                                pixels[p + 1] = Math.max(0, Math.min(255, Math.round((pixels[p + 1] - primaryBg.g * spill) / Math.max(0.5, 1 - spill))));
                                pixels[p + 2] = Math.max(0, Math.min(255, Math.round((pixels[p + 2] - primaryBg.b * spill) / Math.max(0.5, 1 - spill))));
                            }
                        }
                    }
                }
            }
            for (let i = 0; i < total; i++) {
                pixels[i * 4 + 3] = Math.min(pixels[i * 4 + 3], softMask[i]);
            }
        };
        if (typeof window !== 'undefined') window._slpSmartCutoutRgba = smartCutoutRgba;

        const localCutout = await new Promise((resolve, reject) => {
            const img = new Image();
            if (/^https?:\/\//i.test(preparedDataUrl)) img.crossOrigin = 'anonymous';
            img.onload = () => {
                try {
                    const canvas = document.createElement('canvas');
                    const ctx = canvas.getContext('2d', { willReadFrequently: true });
                    const origW = img.naturalWidth || img.width;
                    const origH = img.naturalHeight || img.height;
                    const scale = (origW > 1080 || origH > 1080) ? Math.min(1080 / origW, 1080 / origH) : 1;
                    const w = Math.max(1, Math.round(origW * scale));
                    const h = Math.max(1, Math.round(origH * scale));
                    canvas.width = w;
                    canvas.height = h;
                    ctx.drawImage(img, 0, 0, w, h);

                    const imgData = ctx.getImageData(0, 0, w, h);
                    smartCutoutRgba(imgData.data, w, h, { isLogo });
                    ctx.putImageData(imgData, 0, 0);
                    resolve(canvas.toDataURL('image/png'));
                } catch (err) {
                    const msg = String(err?.message || '').toLowerCase();
                    if (err?.name === 'SecurityError' || msg.includes('tainted')) {
                        reject(new Error('Image link blocks cross-origin editing (CORS). Save and upload the photo to remove background.'));
                    } else {
                        reject(err);
                    }
                }
            };
            img.onerror = () => reject(new Error('Could not read image from link (blocked by host or CORS). Save & upload the photo to remove background.'));
            img.src = preparedDataUrl;
        });

        return { dataUrl: await trimTransparentCutout(localCutout, 1080), engine: 'Smart Cutout v2' };
    }

    function setAiBgVisualState(previewEl, btnEl, isActive, flashDone = false) {
        const dropzoneEl = previewEl ? previewEl.closest('.dropzone') : null;
        if (btnEl) btnEl.classList.toggle('is-removing', Boolean(isActive));
        if (dropzoneEl) dropzoneEl.classList.toggle('is-ai-removing', Boolean(isActive));
        if (!previewEl) return;

        previewEl.querySelectorAll('.ai-bg-scan-overlay').forEach((el) => el.remove());
        previewEl.classList.toggle('is-ai-removing', Boolean(isActive));

        if (isActive) {
            previewEl.classList.remove('is-ai-done');
            const ov = document.createElement('div');
            ov.className = 'ai-bg-scan-overlay';
            ov.setAttribute('aria-hidden', 'true');
            ov.innerHTML = '<div class="ai-bg-scan-curtain"></div>';
            previewEl.appendChild(ov);
        } else if (flashDone) {
            previewEl.classList.remove('is-ai-done');
            void previewEl.offsetWidth;
            previewEl.classList.add('is-ai-done');
            setTimeout(() => previewEl.classList.remove('is-ai-done'), 800);
        }
    }

    window.removePhotoBackground = async function removePhotoBackground(mode = 'add') {
        const lockKey = mode === 'edit' ? 'edit' : 'add';
        if (state.bgRemovalLocks?.[lockKey]) return;
        const isEdit = mode === 'edit';
        const prefix = isEdit ? 'e' : 'f';
        const btn = document.getElementById(`${prefix}-ai-bg-btn`);
        const btnTxt = document.getElementById(`${prefix}-ai-bg-text`);
        const metaEl = document.getElementById(`${prefix}-image-meta`);
        const previewEl = document.getElementById(`${prefix}-image-preview`);

        // Always segment from the clean uncropped original photo so re-running fixes any prior bad box cutout
        const sourceInput = isEdit
            ? (state.editRawFile || state.editOrigBlob || state.editOrigImageUrl || state.editCompressedImageBlob || safeImageUrl(state.selectedProduct?.image_url))
            : (state.addRawFile || state.addOrigBlob || state.addOrigPreviewUrl || state.compressedImageBlob);

        if (!sourceInput) {
            showToast('Please choose a product photo first.', 'warn');
            return;
        }

        if (btn) btn.disabled = true;
        const setBtnProgress = (lbl) => {
            if (btnTxt) btnTxt.innerHTML = `<span style="display:inline-block; animation:aiSpin 1.6s linear infinite;">&#10022;</span> ${escapeHtml(lbl || 'Removing...')}`;
        };
        setBtnProgress('Removing...');
        setBgRemovalModalLock(lockKey, true);
        setAiBgVisualState(previewEl, btn, true, false);
        let didRemove = false;

        try {
            const [result] = await Promise.all([
                removeImageBackgroundAI(sourceInput, { isLogo: false, onProgress: setBtnProgress }),
                new Promise((r) => setTimeout(r, 950))
            ]);
            const cfg = getConfig();
            const cutoutMaxDim = Math.max(1080, Number(cfg.IMAGE_MAX_WIDTH) || 720);
            const cutoutQuality = Math.max(0.92, Number(cfg.IMAGE_QUALITY) || 0.82);
            const compressed = await compressImageSource(result.dataUrl, cutoutMaxDim, cutoutMaxDim, cutoutQuality, true, { maxBytes: 175 * 1024 });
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
            didRemove = true;
            showToast(`Background removed cleanly using ${result.engine}!`);
        } catch (err) {
            showToast(`BG removal failed: ${err.message}`, 'error');
        } finally {
            setBgRemovalModalLock(lockKey, false);
            setAiBgVisualState(previewEl, btn, false, didRemove);
            if (btn) btn.disabled = false;
            if (btnTxt) btnTxt.innerHTML = '&#10022; Remove BG';
        }
    };

    window.restoreOriginalPhoto = function restoreOriginalPhoto(mode = 'add') {
        const lockKey = mode === 'edit' ? 'edit' : 'add';
        if (state.bgRemovalLocks?.[lockKey]) return;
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
                if (state.editOrigBlob) {
                    metaEl.textContent = `Restored original upload (${(state.editOrigBlob.size / 1024).toFixed(1)} KB)`;
                } else {
                    const hasEditLink = Boolean((document.getElementById('e-image-url')?.value || '').trim());
                    metaEl.textContent = hasEditLink ? 'Image link ready' : 'Restored original product photo';
                }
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
            if (metaEl) {
                if (state.addOrigBlob) {
                    metaEl.textContent = `Restored original (${(state.addOrigBlob.size / 1024).toFixed(1)} KB)`;
                } else if (src) {
                    metaEl.textContent = 'Image link ready';
                }
            }
            updatePhotoButtons('add', { hasImage: Boolean(src), canUndo: false });
        }
        showToast('Restored original photo.');
    };

    async function uploadProductImage(barcode, blob, ext) {
        const cfg = getConfig();
        const objectPath = `${barcode}_${Date.now()}.${ext}`;
        const uploadUrl = `${cfg.SUPABASE_URL}/storage/v1/object/${cfg.STORAGE_BUCKET}/${objectPath}`;
        const mime = ext === 'png' ? 'image/png' : ext === 'webp' ? 'image/webp' : ext === 'svg' ? 'image/svg+xml' : ext === 'gif' ? 'image/gif' : 'image/jpeg';

        const resp = await fetch(uploadUrl, {
            method: 'POST',
            headers: {
                apikey: cfg.SUPABASE_ANON_KEY,
                Authorization: `Bearer ${cfg.SUPABASE_ANON_KEY}`,
                'Content-Type': mime,
                'cache-control': '31536000',
                'x-upsert': 'false'
            },
            body: blob
        });

        if (!resp.ok) {
            const txt = await resp.text();
            if (/InvalidMimeType|invalid_mime_type|"415"/i.test(txt)) {
                throw new Error(`Supabase bucket rejected "${mime}". Run the latest supabase-admin-auth.sql in Supabase SQL Editor to enable GIF / SVG uploads.`);
            }
            if (resp.status === 413 || /Payload too large|EntityTooLarge|exceeded the maximum allowed size/i.test(txt)) {
                throw new Error('Image exceeds the Supabase bucket size limit (update product-images bucket to 5 MB via supabase-admin-auth.sql).');
            }
            throw new Error(`Image upload failed (${resp.status}): ${txt}`);
        }

        return `${cfg.SUPABASE_URL}/storage/v1/object/public/${cfg.STORAGE_BUCKET}/${objectPath}`;
    }

    window.submitNewProduct = async function submitNewProduct(e) {
        e.preventDefault();
        if (state.bgRemovalLocks?.add) {
            showToast('Please wait until background removal finishes before saving.', 'warn');
            return;
        }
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
                state.barcodeExists = true;
                setAddFormDuplicateLocked(true);
                showToast(`Duplicate blocked: "${preCheck[0].name}" already exists.`, 'warn');
                await window.checkBarcodeAvailability(check.barcode);
                return;
            }

            if (state.addImagePromise) {
                btn.textContent = 'Processing photo...';
                await state.addImagePromise.catch(() => null);
            }

            let imageUrl = '';
            const rawAddUrl = (document.getElementById('f-image-url')?.value || '').trim();
            if (state.compressedImageBlob) {
                btn.textContent = 'Uploading photo...';
                imageUrl = await uploadProductImage(check.barcode, state.compressedImageBlob, state.compressedImageExt);
            } else if (rawAddUrl) {
                const validatedAddUrl = safeImageUrl(rawAddUrl);
                if (!validatedAddUrl) {
                    showToast('Please enter a valid http:// or https:// product image link.', 'error');
                    return;
                }
                if (validatedAddUrl.length > 600) {
                    showToast('Product image link must be 600 characters or less.', 'error');
                    return;
                }
                imageUrl = validatedAddUrl;
            }

            btn.textContent = 'Registering...';
            const chosenCategory = resolveTaxonomyValue('category', 'f', 'General');
            const chosenBrand = resolveTaxonomyValue('brand', 'f', '');

            const mrpVal = parseFloat(document.getElementById('f-mrp').value);
            const contributorName = getCurrentContributorFirstName();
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
                p_source: 'web',
                p_user_token: state.userSession?.user_token || null,
                p_added_by: contributorName
            };

            let res = null;
            if (hasAdminService('product_add') && state.adminSession?.token && !canUserAddProductPublicOnly()) {
                const adminBody = {
                    p_token: state.adminSession.token,
                    p_barcode: payload.p_barcode,
                    p_name: payload.p_name,
                    p_brand: payload.p_brand,
                    p_category: payload.p_category,
                    p_size: payload.p_size,
                    p_unit: payload.p_unit,
                    p_description: payload.p_description,
                    p_image_url: payload.p_image_url,
                    p_mrp: payload.p_mrp,
                    p_country: payload.p_country,
                    p_verified: true,
                    p_added_by: contributorName
                };
                try {
                    const { data: admRes } = await supaFetch('/rest/v1/rpc/admin_contribute_product', {
                        method: 'POST',
                        useAnon: true,
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(adminBody)
                    });
                    res = admRes;
                } catch (rpcErr) {
                    if (rpcErr.status === 404 || String(rpcErr.message || '').includes('PGRST202')) {
                        const { p_added_by: _omit, ...legacyAdminBody } = adminBody;
                        const { data: admRes } = await supaFetch('/rest/v1/rpc/admin_contribute_product', {
                            method: 'POST',
                            useAnon: true,
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify(legacyAdminBody)
                        });
                        res = admRes;
                    } else {
                        throw rpcErr;
                    }
                }
            } else {
                try {
                    const { data: pubRes } = await supaFetch('/rest/v1/rpc/contribute_sl_product', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(payload)
                    });
                    res = pubRes;
                } catch (rpcErr) {
                    if (rpcErr.status === 404 || String(rpcErr.message || '').includes('PGRST202')) {
                        const { p_added_by: _omit, ...legacyPayload } = payload;
                        const { data: pubRes } = await supaFetch('/rest/v1/rpc/contribute_sl_product', {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify(legacyPayload)
                        });
                        res = pubRes;
                    } else {
                        throw rpcErr;
                    }
                }
            }

            if (res && res.duplicate) {
                state.barcodeExists = true;
                setAddFormDuplicateLocked(true);
                showToast(`Duplicate skipped: "${res.product?.name || check.barcode}" already registered.`, 'warn');
                await window.checkBarcodeAvailability(check.barcode);
            } else if (res && res.ok) {
                markLocalRealtimeWrite('sl_products', check.barcode);
                if (chosenCategory) markLocalRealtimeWrite('sl_categories', chosenCategory);
                if (chosenBrand) markLocalRealtimeWrite('sl_brands', chosenBrand);
                state.addDraftPhotoDataUrl = '';
                clearAddProductDraft();
                playEventAudio('product_save');
                showToast(`Added "${payload.p_name}" to SL Product Facts!`);
                window.closeModal('add-modal');
                window.refreshAll();
                if (isProfilePageOpen()) {
                    window.refreshProfilePageData();
                }
            } else {
                throw new Error((res && res.message) || 'Insert failed');
            }
        } catch (err) {
            showToast(`Save failed: ${err.message}`, 'error');
        } finally {
            btn.disabled = Boolean(state.barcodeExists);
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

    function updateScannerZoomUI(z) {
        const pct = ((z - 1) / 3) * 100;
        const slider = document.getElementById('scanner-zoom-slider');
        if (slider) {
            slider.value = String(z);
            slider.style.setProperty('--zoom-pct', `${pct.toFixed(1)}%`);
        }
        const readout = document.getElementById('scanner-zoom-readout');
        if (readout) readout.textContent = `${z.toFixed(1)}x`;

        document.querySelectorAll('.scanner-zoom-pill').forEach((pill) => {
            const pz = Number(pill.dataset.zoom);
            pill.classList.toggle('active', Math.abs(z - pz) < 0.25);
        });
    }

    window.setScannerZoom = async function setScannerZoom(rawVal) {
        const parsed = parseFloat(rawVal);
        const z = Math.round(Math.min(4, Math.max(1, Number.isFinite(parsed) ? parsed : 1)) * 10) / 10;
        state.scannerZoom = z;
        updateScannerZoomUI(z);

        const track = getActiveScannerTrack();
        const caps = state.scannerHwZoomCaps;
        let residualDigitalScale = z;

        if (track && caps && typeof track.applyConstraints === 'function') {
            const hwMin = Number(caps.min) || 1;
            const hwMax = Number(caps.max) || 1;
            const hwTarget = Math.min(hwMax, Math.max(hwMin, z));
            try {
                await track.applyConstraints({ advanced: [{ zoom: hwTarget }] });
                residualDigitalScale = z > hwTarget ? (z / hwTarget) : 1;
            } catch (e) {
                residualDigitalScale = z;
            }
        }

        const video = document.querySelector('#camera-reader video');
        if (video) {
            video.style.transform = residualDigitalScale > 1.02
                ? `scale(${residualDigitalScale.toFixed(2)})`
                : 'none';
        }
    };

    window.stepScannerZoom = function stepScannerZoom(delta) {
        const cur = Number(state.scannerZoom) || 1;
        window.setScannerZoom(cur + delta);
    };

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
        state.scannerZoom = 1;
        state.scannerHwZoomCaps = null;
        updateScannerTorchButton(false, false);
        updateScannerZoomUI(1);
        window.openModal('scanner-modal');
        playEventAudio('scanner_open');

        const hint = document.getElementById('scanner-hint');
        if (typeof window.Html5Qrcode === 'undefined') {
            hint.textContent = 'Camera scanner library could not load (check internet) — type the barcode manually instead.';
            return;
        }
        if (!window.isSecureContext && location.hostname !== 'localhost' && location.hostname !== '127.0.0.1') {
            hint.textContent = 'Camera requires HTTPS or localhost. Open via https:// or http://localhost:5500.';
            return;
        }

        hint.textContent = 'Starting camera... Point at any barcode. Slide zoom bar (1x–4x) for small barcodes.';
        try {
            if (state.scannerInstance) {
                try {
                    if (state.scannerInstance.isScanning) {
                        await state.scannerInstance.stop();
                    }
                    state.scannerInstance.clear();
                } catch (e) {}
            }
            state.scannerInstance = new window.Html5Qrcode('camera-reader');

            const scanConfig = {
                fps: 15,
                aspectRatio: 1.333334,
                qrbox: (viewfinderWidth, viewfinderHeight) => ({
                    width: Math.min(320, Math.max(180, Math.floor(viewfinderWidth * 0.84))),
                    height: Math.min(130, Math.max(84, Math.floor(viewfinderHeight * 0.56)))
                })
            };
            const onScanSuccess = (decodedText) => {
                const clean = String(decodedText || '').trim();
                if (!clean) return;
                playEventAudio('scanner_detect');
                window.closeScannerModal();
                if (state.scannerTarget === 'form') {
                    const input = document.getElementById('f-barcode');
                    if (input) {
                        input.value = clean;
                        window.checkBarcodeAvailability(clean);
                    }
                    showToast(`Scanned barcode: ${clean}`);
                } else if (state.scannerTarget === 'edit') {
                    if (!hasAdminService('product_edit_barcode')) {
                        showToast('Barcode editing permission required.', 'warn');
                        return;
                    }
                    const input = document.getElementById('e-barcode');
                    if (input) {
                        input.value = clean;
                        window.checkEditBarcodeAvailability(clean, { showUnchangedStatus: true });
                    }
                    showToast(`Scanned barcode: ${clean}`);
                } else if (state.scannerTarget === 'popup_ad_product') {
                    if (typeof window.selectPopupAdProductByBarcode === 'function') {
                        window.selectPopupAdProductByBarcode(clean);
                    }
                } else {
                    const sInput = document.getElementById('search-input');
                    if (sInput) {
                        clearTimeout(searchAutoLookupTimer);
                        clearTimeout(searchAutoNotFoundTimer);
                        lastAutoOpenedBarcode = '';
                        lastNotFoundPromptedBarcode = '';
                        sInput.value = clean;
                        const clearBtn = document.getElementById('clear-search-btn');
                        if (clearBtn) clearBtn.style.display = 'inline-flex';
                        lookupAndOpenByBarcode(clean, { promptIfNotFound: true, syncCatalog: true, clearSearchOnOpen: true });
                    }
                    showToast(`Scanned barcode: ${clean}`);
                }
            };

            try {
                await state.scannerInstance.start(
                    { facingMode: 'environment' },
                    scanConfig,
                    onScanSuccess,
                    () => {}
                );
            } catch (envErr) {
                const cams = await window.Html5Qrcode.getCameras();
                if (!Array.isArray(cams) || !cams.length) throw envErr;
                const preferred = cams.find((c) => /back|rear|environment/i.test(c.label || '')) || cams[0];
                await state.scannerInstance.start(
                    preferred.id,
                    scanConfig,
                    onScanSuccess,
                    () => {}
                );
            }

            setTimeout(async () => {
                const track = getActiveScannerTrack();
                const caps = track && typeof track.getCapabilities === 'function' ? track.getCapabilities() : null;
                const hasTorch = Boolean(caps && caps.torch);
                updateScannerTorchButton(hasTorch, false);
                state.scannerHwZoomCaps = (caps && caps.zoom && Number(caps.zoom.max) > Number(caps.zoom.min || 1))
                    ? caps.zoom
                    : null;
                if (track && typeof track.applyConstraints === 'function') {
                    if (caps && Array.isArray(caps.focusMode) && caps.focusMode.includes('continuous')) {
                        try { await track.applyConstraints({ advanced: [{ focusMode: 'continuous' }] }); } catch (e) {}
                    }
                }
                window.setScannerZoom(1);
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
        state.scannerZoom = 1;
        state.scannerHwZoomCaps = null;
        updateScannerTorchButton(false, false);
        updateScannerZoomUI(1);
        const video = document.querySelector('#camera-reader video');
        if (video) video.style.transform = 'none';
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
            playEventAudio('copy_action');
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
        setTimeout(() => focusHomeSearchInput(), 40);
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

        const quickAddKind = (sel.dataset && (sel.dataset.quickAdd === 'brand' || sel.dataset.quickAdd === 'category'))
            ? sel.dataset.quickAdd
            : '';

        const searchWrap = document.createElement('div');
        searchWrap.className = 'sl-select-search-wrap';
        searchWrap.innerHTML = '<svg class="sl-select-search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>';
        const searchInput = document.createElement('input');
        searchInput.type = 'text';
        searchInput.className = 'sl-select-search';
        searchInput.placeholder = quickAddKind === 'brand'
            ? 'Search or type new brand...'
            : (quickAddKind === 'category' ? 'Search or type new category...' : 'Search option...');
        if (quickAddKind) {
            searchInput.maxLength = quickAddKind === 'brand' ? 100 : 60;
        }
        searchWrap.appendChild(searchInput);

        let quickAddWrap = null;
        let quickAddBtn = null;
        if (quickAddKind) {
            quickAddWrap = document.createElement('div');
            quickAddWrap.className = 'sl-select-quick-add';
            quickAddWrap.style.display = 'none';
            quickAddBtn = document.createElement('button');
            quickAddBtn.type = 'button';
            quickAddBtn.className = 'sl-select-quick-add-btn';
            quickAddBtn.addEventListener('click', (ev) => {
                ev.stopPropagation();
                const typedVal = searchInput.value;
                const perm = quickAddKind === 'brand' ? canUserAddBrand() : canUserAddCategory();
                if (!perm.allowed) {
                    closeActivePremiumSelect();
                    saveNewTaxonomyFromInput(quickAddKind, typedVal, sel.id);
                    return;
                }
                const savedVal = saveNewTaxonomyFromInput(quickAddKind, typedVal, sel.id);
                if (savedVal) {
                    const prefixMatch = String(sel.id || '').match(/^([a-z]+)-(brand|category)$/i);
                    if (prefixMatch) {
                        toggleNewTaxonomyInput(quickAddKind, false, prefixMatch[1]);
                    }
                    closeActivePremiumSelect();
                    trigger.focus();
                }
            });
            quickAddWrap.appendChild(quickAddBtn);
        }

        const listEl = document.createElement('div');
        listEl.className = 'sl-select-list';
        portal.appendChild(searchWrap);
        if (quickAddWrap) portal.appendChild(quickAddWrap);
        portal.appendChild(listEl);
        document.body.appendChild(portal);

        let focusIdx = -1;

        const updateQuickAddButton = (opts) => {
            if (!quickAddKind || !quickAddWrap || !quickAddBtn) return false;
            const maxLen = quickAddKind === 'brand' ? 100 : 60;
            const rawTyped = String(searchInput.value || '').trim().replace(/\s+/g, ' ').slice(0, maxLen).trim();
            const perm = quickAddKind === 'brand' ? canUserAddBrand() : canUserAddCategory();
            const canTrigger = perm.allowed || perm.reason === 'login_required';
            if (!canTrigger || rawTyped.length < 2 || rawTyped === '__ADD_NEW__') {
                quickAddWrap.style.display = 'none';
                return false;
            }
            const dbList = quickAddKind === 'brand' ? state.brands : state.categories;
            const typedLower = rawTyped.toLowerCase();
            const existsInDb = Array.isArray(dbList) && dbList.some(
                (item) => String(item || '').trim().replace(/\s+/g, ' ').toLowerCase() === typedLower
            );
            const existsInOpts = opts.some(
                (o) => o.value && o.value !== '__ADD_NEW__' && String(o.value).trim().replace(/\s+/g, ' ').toLowerCase() === typedLower
            );
            if (existsInDb || existsInOpts) {
                quickAddWrap.style.display = 'none';
                return false;
            }
            const kindLabel = quickAddKind === 'brand' ? 'New Brand' : 'New Category';
            quickAddBtn.innerHTML =
                `<span class="sl-select-quick-add-main">` +
                    `<span class="sl-select-quick-add-plus">+</span>` +
                    `<span class="sl-select-quick-add-label">Add &ldquo;<strong>${escapeHtml(rawTyped)}</strong>&rdquo;</span>` +
                `</span>` +
                `<span class="sl-select-quick-add-badge">${escapeHtml(kindLabel)}</span>`;
            quickAddWrap.style.display = 'block';
            return true;
        };

        const renderList = () => {
            const q = getLiveFilterQuery(searchInput.value, quickAddKind ? 1 : 2).toLowerCase();
            const opts = Array.from(sel.options);
            const alwaysSearchable = sel.dataset && sel.dataset.searchable === '1';
            searchWrap.style.display = (alwaysSearchable || opts.length >= 7) ? 'block' : 'none';

            const showQuickAdd = updateQuickAddButton(opts);
            const filtered = opts.filter(o => !q || o.textContent.toLowerCase().includes(q));
            focusIdx = -1;
            if (filtered.length === 0) {
                listEl.innerHTML = showQuickAdd
                    ? '<div class="sl-select-empty sl-select-empty-hint">Not in database yet &mdash; click above or press Enter to add</div>'
                    : '<div class="sl-select-empty">No matching option</div>';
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
            } else if (ev.key === 'Enter') {
                if (quickAddWrap && quickAddWrap.style.display !== 'none' && items.length === 0 && quickAddBtn) {
                    ev.preventDefault();
                    quickAddBtn.click();
                } else if (items.length) {
                    ev.preventDefault();
                    (items[focusIdx >= 0 ? focusIdx : 0] || items[0]).click();
                }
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

    // ================= PERMISSIONS, AUTH (GOOGLE + ADMIN) & CUSTOMIZER =================
    function adminUserHasServiceKey(adminObj, serviceKey) {
        if (!adminObj) return false;
        if (adminObj.is_super_admin) return true;
        if (SUPER_ADMIN_ONLY_SERVICES.has(serviceKey)) return false;
        const sv = adminObj.services || {};
        if (Object.prototype.hasOwnProperty.call(sv, serviceKey)) {
            return Boolean(sv[serviceKey] === true);
        }
        if (serviceKey === 'tab_taxonomy') {
            return ['category_add', 'category_edit', 'category_delete', 'brand_add', 'brand_edit', 'brand_delete']
                .some((k) => adminUserHasServiceKey(adminObj, k));
        }
        if (serviceKey === 'tab_products') {
            return ['product_edit', 'product_delete', 'product_verify', 'reports_manage']
                .some((k) => adminUserHasServiceKey(adminObj, k));
        }
        const legacyKey = LEGACY_SERVICE_ALIASES[serviceKey];
        if (legacyKey && Object.prototype.hasOwnProperty.call(sv, legacyKey)) {
            return Boolean(sv[legacyKey] === true);
        }
        return false;
    }

    function hasAdminService(serviceKey) {
        const adm = state.adminSession && state.adminSession.admin;
        return adminUserHasServiceKey(adm, serviceKey);
    }

    function hasAnyWorkspaceService() {
        const adm = state.adminSession && state.adminSession.admin;
        if (!adm) return false;
        if (adm.is_super_admin) return true;
        return getVisibleAdminTabs().length > 0;
    }

    function evaluateAccessRule({ adminPermKey, enabled, audience, actionLabel, actionVerb }) {
        if (hasAdminService(adminPermKey)) return { allowed: true, mode: 'admin' };
        if (enabled === false) {
            return { allowed: false, reason: 'disabled', message: `${actionLabel} is currently disabled by administrator.` };
        }
        const aud = audience || 'all';
        if (aud === 'admin_only') {
            return { allowed: false, reason: 'admin_only', message: `${actionLabel} is currently restricted to Admin users only.` };
        }
        if (aud === 'logged_in' && !state.userSession) {
            return { allowed: false, reason: 'login_required', message: `Please sign in to ${actionVerb}.` };
        }
        if (aud === 'guest_only' && state.userSession) {
            return { allowed: false, reason: 'guest_only', message: `${actionLabel} is currently enabled for unlogged guest users only.` };
        }
        return { allowed: true, mode: 'public' };
    }

    function canUserAddProductPublicOnly() {
        const cfg = state.siteConfig || DEFAULT_SITE_CONFIG;
        if (cfg.allow_product_add === false) return false;
        const aud = cfg.product_add_audience || 'all';
        if (aud === 'admin_only') return false;
        if (aud === 'logged_in' && !state.userSession) return false;
        if (aud === 'guest_only' && state.userSession) return false;
        return true;
    }

    function canUserAddProduct() {
        const cfg = state.siteConfig || DEFAULT_SITE_CONFIG;
        return evaluateAccessRule({
            adminPermKey: 'product_add',
            enabled: cfg.allow_product_add !== false,
            audience: cfg.product_add_audience || 'all',
            actionLabel: 'Adding new products',
            actionVerb: 'add products'
        });
    }

    function canUserEditProduct() {
        const cfg = state.siteConfig || DEFAULT_SITE_CONFIG;
        return evaluateAccessRule({
            adminPermKey: 'product_edit',
            enabled: cfg.allow_product_edit !== false,
            audience: cfg.product_edit_audience || 'all',
            actionLabel: 'Product editing',
            actionVerb: 'edit products'
        });
    }

    function canUserAddCategory() {
        const cfg = state.siteConfig || DEFAULT_SITE_CONFIG;
        return evaluateAccessRule({
            adminPermKey: 'category_add',
            enabled: cfg.allow_inline_category_add !== false,
            audience: cfg.category_add_audience || 'all',
            actionLabel: 'Adding new categories',
            actionVerb: 'add categories'
        });
    }

    function canUserEditCategory() {
        const cfg = state.siteConfig || DEFAULT_SITE_CONFIG;
        return evaluateAccessRule({
            adminPermKey: 'category_edit',
            enabled: cfg.allow_category_edit !== false,
            audience: cfg.category_edit_audience || 'admin_only',
            actionLabel: 'Category editing',
            actionVerb: 'edit categories'
        });
    }

    function canUserAddBrand() {
        const cfg = state.siteConfig || DEFAULT_SITE_CONFIG;
        return evaluateAccessRule({
            adminPermKey: 'brand_add',
            enabled: cfg.allow_inline_brand_add !== false,
            audience: cfg.brand_add_audience || 'all',
            actionLabel: 'Adding new brands',
            actionVerb: 'add brands'
        });
    }

    function canUserEditBrand() {
        const cfg = state.siteConfig || DEFAULT_SITE_CONFIG;
        return evaluateAccessRule({
            adminPermKey: 'brand_edit',
            enabled: cfg.allow_brand_edit !== false,
            audience: cfg.brand_edit_audience || 'admin_only',
            actionLabel: 'Brand editing',
            actionVerb: 'edit brands & logos'
        });
    }

    function canUserExportExcel() {
        const cfg = state.siteConfig || DEFAULT_SITE_CONFIG;
        return evaluateAccessRule({
            adminPermKey: 'excel_export',
            enabled: cfg.allow_excel_export !== false,
            audience: cfg.excel_export_audience || 'all',
            actionLabel: 'Rupix Pro Excel download',
            actionVerb: 'download the Rupix Pro product Excel file'
        });
    }

    function canUserDownloadZoomPng() {
        const cfg = state.siteConfig || DEFAULT_SITE_CONFIG;
        return evaluateAccessRule({
            adminPermKey: 'zoom_png_download',
            enabled: cfg.allow_zoom_png_download !== false,
            audience: cfg.zoom_png_download_audience || 'all',
            actionLabel: 'Barcode & Photo PNG download',
            actionVerb: 'download PNG images'
        });
    }

    let xlsxScriptLoadPromise = null;
    function ensureXlsxStyleLibrary() {
        if (typeof window.XLSX !== 'undefined') return Promise.resolve(window.XLSX);
        if (xlsxScriptLoadPromise) return xlsxScriptLoadPromise;
        xlsxScriptLoadPromise = new Promise((resolve) => {
            const s = document.createElement('script');
            s.src = 'https://cdn.jsdelivr.net/npm/xlsx-js-style@1.2.0/dist/xlsx.bundle.js';
            s.async = true;
            s.onload = () => resolve(typeof window.XLSX !== 'undefined' ? window.XLSX : null);
            s.onerror = () => resolve(null);
            document.head.appendChild(s);
        });
        return xlsxScriptLoadPromise;
    }

    async function fetchAllProductsForExcelExport() {
        const cfg = getConfig();
        if (!cfg.isConfigured) {
            throw new Error('Registry configuration is currently unavailable.');
        }
        const batchSize = 1000;
        let offset = 0;
        const collected = [];
        const selectCols = 'barcode,name,category,brand,unit,mrp,created_at';
        while (true) {
            const { data } = await supaFetch(
                `/rest/v1/sl_products?select=${selectCols}&order=created_at.asc,barcode.asc&limit=${batchSize}&offset=${offset}`,
                { method: 'GET', useAnon: true }
            );
            const rows = Array.isArray(data) ? data : [];
            collected.push(...rows);
            if (rows.length < batchSize) break;
            offset += batchSize;
            if (offset >= 100000) break;
        }
        return dedupeProductsByBarcode(collected);
    }

    let excelExportInFlight = false;
    window.downloadRupixExcelTemplate = async function downloadRupixExcelTemplate() {
        if (excelExportInFlight) return;
        const perm = canUserExportExcel();
        if (!perm.allowed) {
            if (perm.reason === 'login_required') {
                showToast('Please sign in to download the Rupix Pro Excel product file.', 'warn');
                window.openAuthModal('login');
            } else {
                showToast(perm.message, 'warn');
            }
            return;
        }

        const btnIds = ['catalog-export-excel-btn', 'admin-export-excel-btn'];
        const prevBtnState = btnIds.map((id) => {
            const el = document.getElementById(id);
            return el ? { el, html: el.innerHTML, disabled: el.disabled } : null;
        }).filter(Boolean);

        excelExportInFlight = true;
        prevBtnState.forEach(({ el }) => {
            el.disabled = true;
            el.innerHTML = '<span>Exporting...</span>';
        });

        try {
            const allProducts = await fetchAllProductsForExcelExport();
            if (!allProducts.length) {
                showToast('No products found in the database to export.', 'warn');
                return;
            }

            const headers = [
                'Barcode / SKU',
                'Product Name',
                'Category',
                'Brand',
                'Type',
                'Unit',
                'Stock Quantity',
                'Purchase Cost (Rs.)',
                'Sale Price (Rs.)',
                'Market Price (Rs.)',
                'Low Stock Limit',
                'Expiry Date (YYYY-MM-DD)',
                'Batch No',
                'Supplier',
                'Shelf Location'
            ];

            const productRows = allProducts.map((p) => {
                const bc = String(p.barcode || '').trim();
                const name = String(p.name || '').trim();
                const category = String(p.category || 'General').trim() || 'General';
                const brand = String(p.brand || '').trim();
                const unit = String(p.unit || 'Pcs').trim() || 'Pcs';
                const mrpNum = (p.mrp !== null && p.mrp !== undefined && Number(p.mrp) > 0) ? Number(p.mrp) : 0;
                return [
                    bc,
                    name,
                    category,
                    brand,
                    'Product',
                    unit,
                    0,
                    '',
                    mrpNum > 0 ? mrpNum : 0,
                    mrpNum > 0 ? mrpNum : '',
                    '',
                    '',
                    '',
                    '',
                    ''
                ];
            });

            const sheetRows = [headers, ...productRows];
            const dateTag = new Date().toISOString().slice(0, 10);
            const xlsxFilename = `RUPIX_PRO_SL_Products_${dateTag}.xlsx`;

            const XLSXLib = await ensureXlsxStyleLibrary();
            if (XLSXLib && XLSXLib.utils && typeof XLSXLib.writeFile === 'function') {
                const ws = XLSXLib.utils.aoa_to_sheet(sheetRows);

                const headerColStyles = [
                    { col: 0, color: 'D9E1F2' }, // Barcode / SKU
                    { col: 1, color: 'E2EFDA' }, // Product Name
                    { col: 2, color: 'EDEDF8' }, // Category
                    { col: 3, color: 'FCE4D6' }, // Brand
                    { col: 4, color: 'F2F2F2' }, // Type
                    { col: 5, color: 'DDEBF7' }, // Unit
                    { col: 6, color: 'FFF2CC' }, // Stock Quantity
                    { col: 7, color: 'FCE4D6' }, // Purchase Cost (Rs.)
                    { col: 8, color: 'C6EFCE' }, // Sale Price (Rs.)
                    { col: 9, color: 'FFF2CC' }, // Market Price (Rs.)
                    { col: 10, color: 'F8CBAD' }, // Low Stock Limit
                    { col: 11, color: 'FCE4D6' }, // Expiry Date (YYYY-MM-DD)
                    { col: 12, color: 'E7E6E6' }, // Batch No
                    { col: 13, color: 'E2EFDA' }, // Supplier
                    { col: 14, color: 'EDEDF8' }  // Shelf Location
                ];

                headerColStyles.forEach((cfgCol) => {
                    const cellRef = XLSXLib.utils.encode_cell({ r: 0, c: cfgCol.col });
                    if (ws[cellRef]) {
                        ws[cellRef].s = {
                            fill: { fgColor: { rgb: cfgCol.color } },
                            font: { bold: true, name: 'Calibri', sz: 11, color: { rgb: '1E293B' } },
                            alignment: { horizontal: 'center', vertical: 'center', wrapText: true },
                            border: {
                                top: { style: 'thin', color: { rgb: 'CBD5E1' } },
                                bottom: { style: 'medium', color: { rgb: '64748B' } },
                                left: { style: 'thin', color: { rgb: 'CBD5E1' } },
                                right: { style: 'thin', color: { rgb: 'CBD5E1' } }
                            }
                        };
                    }
                });

                // Force Barcode / SKU column cells (Col A, rows 1..N) to plain text so Excel never converts EAN-13 to scientific notation
                for (let r = 1; r <= productRows.length; r++) {
                    const ref = XLSXLib.utils.encode_cell({ r, c: 0 });
                    if (ws[ref]) {
                        ws[ref].t = 's';
                        ws[ref].v = String(ws[ref].v ?? '');
                        ws[ref].z = '@';
                    }
                }

                ws['!cols'] = [
                    { wch: 18 }, // Barcode / SKU
                    { wch: 36 }, // Product Name
                    { wch: 20 }, // Category
                    { wch: 18 }, // Brand
                    { wch: 12 }, // Type
                    { wch: 10 }, // Unit
                    { wch: 15 }, // Stock Quantity
                    { wch: 18 }, // Purchase Cost (Rs.)
                    { wch: 16 }, // Sale Price (Rs.)
                    { wch: 18 }, // Market Price (Rs.)
                    { wch: 16 }, // Low Stock Limit
                    { wch: 22 }, // Expiry Date (YYYY-MM-DD)
                    { wch: 14 }, // Batch No
                    { wch: 22 }, // Supplier
                    { wch: 16 }  // Shelf Location
                ];

                const wb = XLSXLib.utils.book_new();
                XLSXLib.utils.book_append_sheet(wb, ws, 'Inventory Registry');

                const guideRows = [
                    ['RUPIX PRO - BULK PRODUCT UPLOAD INSTRUCTIONS & GUIDE', ''],
                    ['', ''],
                    ['Column Name', 'Instructions, Rules & Tips'],
                    ['Barcode / SKU', "Type the product's barcode if it has one (e.g. 479... on package). If left EMPTY, Rupix Pro automatically creates a unique barcode/SKU."],
                    ['Product Name', 'REQUIRED. The display name of the product or service.'],
                    ['Category', 'Category name (e.g. Grocery, Meat & Poultry, Beverages). New categories are auto-registered in the system.'],
                    ['Brand', 'Brand name (e.g. Keells, Munchee, Maliban, Anchor). New brands are auto-registered in the Brand Registry.'],
                    ['Type', "Enter 'Product' for physical stock goods, or 'Service' for service items."],
                    ['Unit', 'Measurement unit (e.g. Pcs, Kg, g, L, ml, Packet, Bottle, Box). Default is Pcs.'],
                    ['Stock Quantity', 'Current quantity in stock. For services, enter 0.'],
                    ['Purchase Cost (Rs.)', 'Cost price you bought the product for. Used for Profit & Loss, valuation, and margin calculations.'],
                    ['Sale Price (Rs.)', 'REQUIRED. The selling price charged to customer at POS / Checkout.'],
                    ['Market Price (Rs.)', 'Optional MRP / Tag price. If higher than sale price, POS shows discount.'],
                    ['Low Stock Limit', 'Optional alert threshold. When stock falls to or below this, alerts trigger (default: 5).'],
                    ['Expiry Date (YYYY-MM-DD)', 'Optional expiry date in YYYY-MM-DD format (e.g. 2027-12-31). For non-perishable goods, leave blank.'],
                    ['Batch No', 'Optional lot / batch tracking number for inventory tracking.'],
                    ['Supplier', 'Optional vendor, distributor or supplier company name. Auto-registered into Clients & Suppliers registry.'],
                    ['Shelf Location', 'Optional aisle / shelf / rack identifier for store staff.']
                ];
                const guideWs = XLSXLib.utils.aoa_to_sheet(guideRows);
                guideWs['!cols'] = [{ wch: 24 }, { wch: 80 }];
                if (guideWs['A1']) {
                    guideWs['A1'].s = { font: { bold: true, sz: 13, color: { rgb: '4F46E5' } } };
                }
                if (guideWs['A3'] && guideWs['B3']) {
                    const headerStyle = {
                        fill: { fgColor: { rgb: '4F46E5' } },
                        font: { bold: true, color: { rgb: 'FFFFFF' } },
                        alignment: { horizontal: 'left' }
                    };
                    guideWs['A3'].s = headerStyle;
                    guideWs['B3'].s = headerStyle;
                }
                XLSXLib.utils.book_append_sheet(wb, guideWs, 'Instructions & Guide');

                XLSXLib.writeFile(wb, xlsxFilename);
                playEventAudio('copy_action');
                showToast(`Downloaded ${allProducts.length} products in Rupix Pro Excel template!`);
            } else {
                const csvContent = sheetRows
                    .map((row) => row.map((v) => `"${String(v ?? '').replace(/"/g, '""')}"`).join(','))
                    .join('\r\n');
                const blob = new Blob(['\uFEFF' + csvContent], { type: 'text/csv;charset=utf-8;' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = `RUPIX_PRO_SL_Products_${dateTag}.csv`;
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                setTimeout(() => { try { URL.revokeObjectURL(url); } catch (e) {} }, 1000);
                playEventAudio('copy_action');
                showToast(`Downloaded ${allProducts.length} products (CSV fallback)!`, 'warn');
            }
        } catch (err) {
            showToast(`Excel export failed: ${err.message}`, 'error');
        } finally {
            excelExportInFlight = false;
            prevBtnState.forEach(({ el, html, disabled }) => {
                el.disabled = disabled;
                el.innerHTML = html;
            });
        }
    };

    let pendingConfirmResolver = null;
    function showCustomConfirm({ title = 'Confirm Action', message = 'Are you sure?', confirmText = 'Confirm', danger = true } = {}) {
        if (pendingConfirmResolver) {
            const prevFn = pendingConfirmResolver;
            pendingConfirmResolver = null;
            prevFn(false);
        }
        const modal = document.getElementById('sl-confirm-modal');
        const tEl = document.getElementById('sl-confirm-title');
        const mEl = document.getElementById('sl-confirm-msg');
        const okBtn = document.getElementById('sl-confirm-ok-btn');
        if (!modal) return Promise.resolve(false);
        if (tEl) tEl.textContent = title;
        if (mEl) mEl.textContent = message;
        if (okBtn) {
            okBtn.textContent = confirmText;
            okBtn.className = danger ? 'btn btn-danger' : 'btn btn-primary';
        }
        window.openModal('sl-confirm-modal');
        return new Promise((resolve) => { pendingConfirmResolver = resolve; });
    }

    window.resolveCustomConfirm = function resolveCustomConfirm(val) {
        window.closeModal('sl-confirm-modal');
        if (pendingConfirmResolver) {
            const fn = pendingConfirmResolver;
            pendingConfirmResolver = null;
            fn(Boolean(val));
        }
    };

    window.togglePasswordVisibility = function togglePasswordVisibility(inputId, btnEl) {
        const inp = document.getElementById(inputId);
        if (!inp) return;
        const isPass = inp.type === 'password';
        inp.type = isPass ? 'text' : 'password';
        if (btnEl) {
            btnEl.style.color = isPass ? 'var(--accent-emerald)' : '';
        }
    };

    let editBarcodeCheckSeq = 0;

    window.checkEditBarcodeAvailability = async function checkEditBarcodeAvailability(rawCode, { showUnchangedStatus = false } = {}) {
        if (!hasAdminService('product_edit_barcode')) return false;
        const box = document.getElementById('e-barcode-status');
        if (!box) return false;
        const origBc = String(state.selectedProduct?.barcode || '').trim();
        const check = validateBarcode(rawCode);
        const seq = ++editBarcodeCheckSeq;

        if (!check.valid) {
            state.editBarcodeConflict = true;
            setEditFormDuplicateLocked(false);
            box.className = 'barcode-status-box err';
            box.textContent = check.message;
            return false;
        }
        if (check.barcode === origBc) {
            state.editBarcodeConflict = false;
            setEditFormDuplicateLocked(false);
            if (showUnchangedStatus) {
                setAvailableBarcodeStatus(
                    box,
                    `Current product barcode (${check.barcode}) — valid.`,
                    check.barcode,
                    'edit'
                );
            } else {
                const gs1Fix = getGs1FormatCorrection(check.barcode);
                if (gs1Fix) {
                    setAvailableBarcodeStatus(
                        box,
                        `Current barcode (${check.barcode}).`,
                        check.barcode,
                        'edit'
                    );
                } else {
                    box.className = 'barcode-status-box';
                    box.textContent = '';
                }
            }
            return true;
        }
        try {
            const { data } = await supaFetch(`/rest/v1/sl_products?barcode=eq.${encodeURIComponent(check.barcode)}&select=barcode,name&limit=1`, { useAnon: true });
            const curVal = validateBarcode(document.getElementById('e-barcode')?.value || '').barcode;
            if (seq !== editBarcodeCheckSeq && curVal !== check.barcode) {
                return false;
            }
            if (Array.isArray(data) && data.length > 0) {
                state.editBarcodeConflict = true;
                setEditFormDuplicateLocked(true);
                box.className = 'barcode-status-box warn';
                box.textContent = `Conflict: Barcode already assigned to "${data[0].name}".`;
                return false;
            }
            state.editBarcodeConflict = false;
            setEditFormDuplicateLocked(false);
            setAvailableBarcodeStatus(
                box,
                `New barcode ${check.barcode}${check.isSL ? ' (SL 479)' : ''} is available.`,
                check.barcode,
                'edit'
            );
            return true;
        } catch (err) {
            state.editBarcodeConflict = false;
            setEditFormDuplicateLocked(false);
            box.className = 'barcode-status-box err';
            box.textContent = `Could not check barcode: ${err.message}`;
            return false;
        }
    };

    window.debouncedEditBarcodeCheck = function debouncedEditBarcodeCheck(val) {
        clearTimeout(state.editBarcodeCheckTimer);
        state.editBarcodeCheckTimer = setTimeout(() => {
            window.checkEditBarcodeAvailability(val, { showUnchangedStatus: false });
        }, 320);
    };

    window.toggleSelectedProductVerify = async function toggleSelectedProductVerify() {
        const p = state.selectedProduct;
        if (!p || !hasAdminService('product_verify')) return;
        const nextState = !Boolean(p.verified);
        try {
            const { data: res } = await supaFetch('/rest/v1/rpc/admin_toggle_product_verified', {
                method: 'POST',
                useAnon: true,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    p_token: state.adminSession.token,
                    p_barcode: p.barcode,
                    p_verified: nextState
                })
            });
            if (res && res.ok && res.product) {
                recordProductUpdateHistoryLocally(res.product, p.barcode, {
                    by: getCurrentEditorDisplayName(),
                    at: new Date().toISOString(),
                    changes: [`Status: ${nextState ? 'Verified' : 'Unverified'}`],
                    summary: `Status: ${nextState ? 'Verified' : 'Unverified'}`
                });
                const idx = state.products.findIndex((x) => String(x.barcode) === String(p.barcode));
                if (idx !== -1) state.products[idx] = res.product;
                const admIdx = (state.adminProductsCache || []).findIndex((x) => String(x.barcode) === String(p.barcode));
                if (admIdx !== -1) {
                    state.adminProductsCache[admIdx] = res.product;
                    if (isAdminPanelPageOpen() && state.adminPanelTab === 'products') renderAdminProductsRows();
                }
                if (document.getElementById('taxonomy-detail-modal')?.classList.contains('open') && state.taxDetailState) {
                    const tIdx = state.taxDetailState.products.findIndex((x) => String(x.barcode) === String(p.barcode));
                    if (tIdx !== -1) {
                        state.taxDetailState.products[tIdx] = res.product;
                        renderTaxonomyDetailModalContent();
                    }
                }
                renderProductDetailModal(res.product);
                renderProducts();
                showToast(nextState ? `Marked "${p.name}" as Verified` : `Removed Verified badge from "${p.name}"`);
            } else {
                throw new Error((res && res.message) || 'Failed to update status');
            }
        } catch (err) {
            showToast(err.message, 'error');
        }
    };

    window.deleteProductFromDetail = async function deleteProductFromDetail() {
        const p = state.selectedProduct;
        if (!p || !hasAdminService('product_delete')) return;
        const confirmed = await showCustomConfirm({
            title: 'Delete Product Permanently?',
            message: `Delete "${p.name}" (Barcode: ${p.barcode}) from SL Product Facts? This cannot be undone.`,
            confirmText: 'Delete Product',
            danger: true
        });
        if (!confirmed) return;

        try {
            const { data: res } = await supaFetch('/rest/v1/rpc/admin_delete_product', {
                method: 'POST',
                useAnon: true,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    p_token: state.adminSession.token,
                    p_barcode: p.barcode
                })
            });
            if (res && res.ok) {
                state.products = state.products.filter((x) => String(x.barcode) !== String(p.barcode));
                state.adminProductsCache = (state.adminProductsCache || []).filter((x) => String(x.barcode) !== String(p.barcode));
                if (state.profileActivity && Array.isArray(state.profileActivity.products)) {
                    state.profileActivity.products = state.profileActivity.products.filter((x) => String(x.barcode) !== String(p.barcode));
                    if (isProfilePageOpen()) renderProfileTabBody();
                }
                if (isAdminPanelPageOpen() && state.adminPanelTab === 'products') renderAdminProductsRows();
                if (document.getElementById('taxonomy-detail-modal')?.classList.contains('open') && state.taxDetailState) {
                    state.taxDetailState.products = state.taxDetailState.products.filter((x) => String(x.barcode) !== String(p.barcode));
                    renderTaxonomyDetailModalContent();
                }
                window.closeModal('detail-modal');
                renderProducts();
                loadStats();
                loadCategoriesFromDB();
                showToast(`Deleted "${p.name}" (${p.barcode})`);
            } else {
                throw new Error((res && res.message) || 'Delete failed');
            }
        } catch (err) {
            showToast(`Delete failed: ${err.message}`, 'error');
        }
    };

    // ================= GOOGLE OAUTH & UNIFIED ACCOUNT AUTH =================
    async function syncGoogleUserAndAdminAccess(userObj) {
        const cfg = getConfig();
        if (!cfg.isConfigured || !state.userSession?.access_token) return null;
        try {
            const meta = userObj?.user_metadata || {};
            const { data: res } = await supaFetch('/rest/v1/rpc/sync_google_user_session', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    p_full_name: meta.full_name || meta.name || null,
                    p_avatar_url: meta.avatar_url || meta.picture || null
                })
            });
            if (res && res.ok) {
                if (res.admin_token && res.admin) {
                    saveAdminSession({
                        token: res.admin_token,
                        session_type: res.session_type || 'account',
                        admin: res.admin
                    });
                } else if (state.adminSession?.session_type !== 'panel') {
                    saveAdminSession(null);
                }
            }
            return res;
        } catch (e) {
            return null;
        }
    }

    async function handleOAuthRedirectCallback() {
        const cfg = getConfig();
        const hashStr = window.location.hash ? window.location.hash.replace(/^#/, '') : '';
        const queryStr = window.location.search ? window.location.search.replace(/^\?/, '') : '';
        const hashParams = new URLSearchParams(hashStr);
        const queryParams = new URLSearchParams(queryStr);

        const oauthError = hashParams.get('error_description') || queryParams.get('error_description') || hashParams.get('error') || queryParams.get('error');
        if (oauthError) {
            showToast(`Google Sign-In failed: ${decodeURIComponent(oauthError)}`, 'error');
            try { window.history.replaceState({}, document.title, window.location.pathname); } catch (e) {}
            return;
        }

        const accessToken = hashParams.get('access_token');
        if (accessToken && cfg.isConfigured) {
            const refreshToken = hashParams.get('refresh_token') || '';
            const expiresIn = Number(hashParams.get('expires_in')) || 3600;
            try { window.history.replaceState({}, document.title, window.location.pathname + window.location.search); } catch (e) {}
            try {
                const uResp = await fetch(`${cfg.SUPABASE_URL}/auth/v1/user`, {
                    headers: {
                        apikey: cfg.SUPABASE_ANON_KEY,
                        Authorization: `Bearer ${accessToken}`
                    }
                });
                if (uResp.ok) {
                    const userObj = await uResp.json();
                    saveUserSession({
                        access_token: accessToken,
                        refresh_token: refreshToken,
                        expires_at: Math.floor(Date.now() / 1000) + expiresIn,
                        provider: 'google',
                        user: userObj
                    });
                    await syncGoogleUserAndAdminAccess(userObj);
                    const name = userObj?.user_metadata?.full_name || userObj?.email || 'User';
                    playEventAudio('auth_signin');
                    showToast(state.adminSession?.admin
                        ? `Signed in as ${name} — Admin access unlocked!`
                        : `Signed in as ${name}`);
                }
            } catch (e) {
                showToast('Could not verify Google account session.', 'error');
            }
        }
    }

    window.signInWithGoogleAccount = function signInWithGoogleAccount() {
        const cfg = getConfig();
        if (!cfg.isConfigured) {
            showToast('Supabase is not configured.', 'error');
            return;
        }
        if (window.location.protocol === 'file:') {
            showToast('Google Sign-In requires HTTP/HTTPS hosting (GitHub Pages, Cloudflare, or localhost).', 'warn');
            return;
        }
        const redirectTo = `${window.location.origin}${window.location.pathname}`;
        const url = `${cfg.SUPABASE_URL}/auth/v1/authorize?provider=google&redirect_to=${encodeURIComponent(redirectTo)}&prompt=select_account`;
        window.location.href = url;
    };

    window.signOutAllAccounts = async function signOutAllAccounts(closePanel = false) {
        const cfg = getConfig();
        const oauthToken = state.userSession?.access_token;
        const webToken = state.userSession?.user_token;
        const admToken = state.adminSession?.token;

        saveUserSession(null);
        saveAdminSession(null);

        if (oauthToken && cfg.isConfigured) {
            try {
                await fetch(`${cfg.SUPABASE_URL}/auth/v1/logout`, {
                    method: 'POST',
                    headers: { apikey: cfg.SUPABASE_ANON_KEY, Authorization: `Bearer ${oauthToken}` }
                });
            } catch (e) {}
        }
        if (webToken && cfg.isConfigured) {
            try {
                await supaFetch('/rest/v1/rpc/website_user_logout', {
                    method: 'POST',
                    useAnon: true,
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ p_user_token: webToken })
                });
            } catch (e) {}
        }
        if (admToken && cfg.isConfigured) {
            try {
                await supaFetch('/rest/v1/rpc/admin_logout', {
                    method: 'POST',
                    useAnon: true,
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ p_token: admToken })
                });
            } catch (e) {}
        }

        if (closePanel || isAdminPanelPageOpen()) window.closeAdminPanelPage();
        if (isProfilePageOpen()) window.closeProfilePage();
        renderAuthNavbarButton();
        renderAuthModalView();
        updateAccessControlledUI();
        if (state.selectedProduct && document.getElementById('detail-modal')?.classList.contains('open')) {
            renderProductDetailModal(state.selectedProduct);
        }
        playEventAudio('auth_signout');
        showToast('Signed out successfully.');
    };

    window.signOutGoogleUser = window.signOutAllAccounts;
    window.adminSignOut = window.signOutAllAccounts;

    window.openAuthModal = function openAuthModal(defaultMode = 'login') {
        if (state.userSession || state.adminSession) {
            window.toggleProfilePage();
            return;
        }
        renderAuthModalView();
        window.switchAuthMode(defaultMode === 'signup' ? 'signup' : 'login');
        ['auth-login-error', 'auth-signup-error'].forEach((id) => {
            const box = document.getElementById(id);
            if (box) { box.style.display = 'none'; box.textContent = ''; }
        });
        window.openModal('auth-modal');
        if (!state.userSession && !state.adminSession) {
            setTimeout(() => document.getElementById('auth-login-identifier')?.focus(), 120);
        }
    };

    window.switchAuthMode = function switchAuthMode(mode = 'login') {
        const isSignup = mode === 'signup';
        const sw = document.querySelector('.auth-mode-switch');
        if (sw) sw.classList.toggle('is-signup', isSignup);
        document.querySelectorAll('.auth-mode-btn').forEach((b) => {
            b.classList.toggle('active', b.dataset.authMode === (isSignup ? 'signup' : 'login'));
        });
        document.getElementById('auth-pane-login')?.classList.toggle('active', !isSignup);
        document.getElementById('auth-pane-signup')?.classList.toggle('active', isSignup);
        const heading = document.getElementById('auth-modal-heading');
        if (heading) {
            heading.textContent = (state.userSession || state.adminSession)
                ? 'My Account'
                : (isSignup ? 'Create Account' : 'Sign In');
        }
    };

    function applyUnifiedAuthPayload(res) {
        if (res.user_token && res.user) {
            saveUserSession({
                user_token: res.user_token,
                provider: res.user.provider || 'email',
                user: {
                    id: res.user.id,
                    email: res.user.email,
                    username: res.user.username,
                    user_metadata: {
                        full_name: res.user.full_name,
                        avatar_url: res.user.avatar_url || ''
                    }
                }
            });
        }
        if (res.admin_token && res.admin) {
            saveAdminSession({
                token: res.admin_token,
                session_type: res.session_type || 'account',
                admin: res.admin
            });
        } else if (res.token && res.admin) {
            saveAdminSession({
                token: res.token,
                session_type: res.session_type || 'account',
                admin: res.admin
            });
        } else {
            saveAdminSession(null);
        }
    }

    window.submitUnifiedLogin = async function submitUnifiedLogin(e) {
        e.preventDefault();
        const identEl = document.getElementById('auth-login-identifier');
        const passEl = document.getElementById('auth-login-password');
        const errEl = document.getElementById('auth-login-error');
        const btn = document.getElementById('auth-login-btn');
        if (errEl) { errEl.style.display = 'none'; errEl.textContent = ''; }
        btn.disabled = true;
        btn.innerHTML = '<span>Signing in...</span>';

        const ident = (identEl?.value || '').trim();
        const pass = passEl?.value || '';

        try {
            let res = null;
            try {
                const { data } = await supaFetch('/rest/v1/rpc/unified_account_login', {
                    method: 'POST',
                    useAnon: true,
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ p_identifier: ident, p_password: pass })
                });
                res = data;
            } catch (primaryErr) {
                if (primaryErr.status === 404 || String(primaryErr.message || '').includes('unified_account_login')) {
                    const { data: legacy } = await supaFetch('/rest/v1/rpc/admin_account_login', {
                        method: 'POST',
                        useAnon: true,
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ p_username: ident, p_password: pass })
                    });
                    res = legacy;
                } else {
                    throw primaryErr;
                }
            }

            if (res && res.ok) {
                applyUnifiedAuthPayload(res);
                if (passEl) passEl.value = '';
                renderAuthNavbarButton();
                renderAuthModalView();
                updateAccessControlledUI();
                if (state.selectedProduct && document.getElementById('detail-modal')?.classList.contains('open')) {
                    renderProductDetailModal(state.selectedProduct);
                }
                window.closeModal('auth-modal');
                const who = res.user?.full_name || res.admin?.display_name || res.admin?.username || res.user?.email || 'User';
                playEventAudio('auth_signin');
                showToast(`Welcome back, ${who}!`);
            } else {
                throw new Error((res && res.message) || 'Invalid username/email or password.');
            }
        } catch (err) {
            const msg = String(err.message || '');
            const hint = (err.status === 404 || msg.includes('admin_account_login'))
                ? 'Database auth schema not updated yet. Run sl-product-facts/supabase-admin-auth.sql in Supabase SQL Editor.'
                : msg;
            if (errEl) {
                errEl.style.display = 'block';
                errEl.textContent = hint;
            }
        } finally {
            btn.disabled = false;
            btn.innerHTML = '<span>Sign In</span>';
        }
    };

    window.submitUnifiedSignup = async function submitUnifiedSignup(e) {
        e.preventDefault();
        const nameEl = document.getElementById('auth-reg-name');
        const userEl = document.getElementById('auth-reg-username');
        const emailEl = document.getElementById('auth-reg-email');
        const passEl = document.getElementById('auth-reg-password');
        const errEl = document.getElementById('auth-signup-error');
        const btn = document.getElementById('auth-signup-btn');
        if (errEl) { errEl.style.display = 'none'; errEl.textContent = ''; }
        btn.disabled = true;
        btn.innerHTML = '<span>Creating Account...</span>';

        try {
            const { data: res } = await supaFetch('/rest/v1/rpc/website_user_signup', {
                method: 'POST',
                useAnon: true,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    p_full_name: (nameEl?.value || '').trim(),
                    p_username: (userEl?.value || '').trim(),
                    p_email: (emailEl?.value || '').trim(),
                    p_password: passEl?.value || ''
                })
            });
            if (res && res.ok) {
                applyUnifiedAuthPayload(res);
                if (passEl) passEl.value = '';
                renderAuthNavbarButton();
                renderAuthModalView();
                updateAccessControlledUI();
                if (state.selectedProduct && document.getElementById('detail-modal')?.classList.contains('open')) {
                    renderProductDetailModal(state.selectedProduct);
                }
                window.closeModal('auth-modal');
                playEventAudio('auth_signin');
                showToast(`Account created! Welcome, ${res.user?.full_name || 'User'}`);
            } else {
                throw new Error((res && res.message) || 'Could not create account.');
            }
        } catch (err) {
            const msg = String(err.message || '');
            const hint = (err.status === 404 || msg.includes('website_user_signup'))
                ? 'Please run the updated sl-product-facts/supabase-admin-auth.sql in Supabase SQL Editor first.'
                : msg;
            if (errEl) {
                errEl.style.display = 'block';
                errEl.textContent = hint;
            }
        } finally {
            btn.disabled = false;
            btn.innerHTML = '<span>Create Account</span>';
        }
    };

    async function verifyAdminSessionOnBoot() {
        const cfg = getConfig();
        if (!cfg.isConfigured) return;

        // 1. Sync Google OAuth user & check if Super Admin granted/changed admin services
        if (state.userSession?.access_token) {
            const valid = await refreshUserTokenIfNeeded();
            if (valid && state.userSession?.user) {
                await syncGoogleUserAndAdminAccess(state.userSession.user);
            }
        } else if (state.userSession?.user_token) {
            // 2. Verify website email/username session & refresh granted admin services
            try {
                const { data: res } = await supaFetch('/rest/v1/rpc/verify_website_user_session', {
                    method: 'POST',
                    useAnon: true,
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ p_user_token: state.userSession.user_token })
                });
                if (res && res.ok && res.user) {
                    applyUnifiedAuthPayload({ ...res, user_token: state.userSession.user_token });
                } else if (res && res.ok === false) {
                    saveUserSession(null);
                    if (state.adminSession?.session_type !== 'panel') saveAdminSession(null);
                }
            } catch (e) {}
        }

        // 3. Verify active admin session (including panel gate session)
        const token = state.adminSession?.token;
        if (token) {
            try {
                const { data: res } = await supaFetch('/rest/v1/rpc/admin_verify_session', {
                    method: 'POST',
                    useAnon: true,
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ p_token: token })
                });
                if (res && res.ok && res.admin) {
                    saveAdminSession({
                        token,
                        session_type: res.session_type || state.adminSession.session_type || 'account',
                        panel_username: res.panel_username || state.adminSession.panel_username || 'adminpanel',
                        admin: res.admin
                    });
                } else {
                    saveAdminSession(null);
                }
            } catch (e) {}
        }

        renderAuthNavbarButton();
        updateAccessControlledUI();
    }

    function renderAuthNavbarButton() {
        const btn = document.getElementById('nav-auth-btn');
        const avatar = document.getElementById('nav-auth-avatar');
        const label = document.getElementById('nav-auth-label');
        if (!btn || !avatar || !label) return;

        btn.classList.remove('signed-in-user', 'signed-in-admin');

        if (state.userSession?.user) {
            const u = state.userSession.user;
            const meta = u.user_metadata || {};
            const pic = safeImageUrl(meta.avatar_url || meta.picture || '');
            const displayName = meta.full_name || meta.name || u.username || (u.email ? u.email.split('@')[0] : 'User');
            btn.classList.add(state.adminSession?.admin ? 'signed-in-admin' : 'signed-in-user');
            avatar.innerHTML = pic
                ? `<img src="${escapeHtml(pic)}" alt="" />`
                : escapeHtml(displayName.charAt(0).toUpperCase());
            label.textContent = displayName.split(' ')[0];
            btn.title = state.adminSession?.admin
                ? `${displayName} (${state.adminSession.admin.role_label || 'Admin'})`
                : `Signed in: ${u.email || displayName}`;
        } else if (state.adminSession?.admin) {
            const adm = state.adminSession.admin;
            const initials = (adm.display_name || adm.username || 'A').trim().charAt(0).toUpperCase();
            btn.classList.add('signed-in-admin');
            avatar.innerHTML = escapeHtml(initials);
            label.textContent = adm.display_name || adm.username;
            btn.title = `${adm.username} (${adm.role_label || 'Admin'})`;
        } else {
            avatar.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>';
            label.textContent = 'Sign In';
            btn.title = 'Sign In';
        }
        updateZoomDownloadButton();
        updateDirectoryActionButtons();
    }

    function renderAuthModalView() {
        const outEl = document.getElementById('auth-signed-out-view');
        const inEl = document.getElementById('auth-signed-in-view');
        const heading = document.getElementById('auth-modal-heading');
        if (!outEl || !inEl) return;

        const hasAdmin = Boolean(state.adminSession?.admin);
        const hasUser = Boolean(state.userSession?.user);

        if (!hasAdmin && !hasUser) {
            outEl.style.display = 'block';
            inEl.style.display = 'none';
            if (heading) heading.textContent = 'Sign In';
            return;
        }

        outEl.style.display = 'none';
        inEl.style.display = 'block';
        if (heading) heading.textContent = 'My Account';

        const u = state.userSession?.user || {};
        const meta = u.user_metadata || {};
        const adm = state.adminSession?.admin || null;
        const pic = safeImageUrl(meta.avatar_url || meta.picture || '');
        const displayName = meta.full_name || meta.name || adm?.display_name || adm?.username || u.username || 'User';
        const subLine = [
            u.email || adm?.email || '',
            (u.username || adm?.username) ? `@${u.username || adm.username}` : ''
        ].filter(Boolean).join(' • ');

        const isGoogle = Boolean(state.userSession?.access_token);
        const enabledTabs = adm ? getVisibleAdminTabs() : [];
        const enabledPills = adm
            ? ADMIN_SERVICES_META.filter((s) => adm.is_super_admin || (adm.services && adm.services[s.key]))
            : [];

        inEl.innerHTML = `
            <div class="auth-profile-card">
                <div class="auth-profile-head">
                    <div class="auth-profile-avatar-lg">
                        ${pic ? `<img src="${escapeHtml(pic)}" alt="" />` : escapeHtml(displayName.charAt(0).toUpperCase())}
                    </div>
                    <div style="min-width:0; flex:1;">
                        <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                            <span style="font-weight:800; font-size:1.02rem;">${escapeHtml(displayName)}</span>
                            ${adm ? `<span class="badge ${adm.is_super_admin ? 'badge-sl' : 'badge-verified'}">${escapeHtml(adm.role_label || 'Admin')}</span>` : ''}
                        </div>
                        <div style="font-size:0.8rem; color:var(--text-secondary); overflow:hidden; text-overflow:ellipsis; margin-top:2px;">${escapeHtml(subLine)}</div>
                    </div>
                </div>

                ${adm && enabledPills.length ? `
                    <div>
                        <div style="font-size:0.74rem; font-weight:700; color:var(--text-muted); text-transform:uppercase; margin-bottom:8px;">Enabled Services</div>
                        <div class="auth-perm-pills">
                            ${enabledPills.map((s) => `<span class="auth-perm-pill">${escapeHtml(s.label)}</span>`).join('')}
                        </div>
                    </div>
                ` : ''}

                ${enabledTabs.length ? `
                    <div>
                        <div style="font-size:0.74rem; font-weight:700; color:var(--text-muted); text-transform:uppercase; margin-bottom:8px;">Quick Tools</div>
                        <div class="auth-quick-tools-grid">
                            ${enabledTabs.map((t) => `<button type="button" class="btn btn-ghost btn-compact" onclick="closeModal('auth-modal'); openAdminPanelModal('${t.key}');">${escapeHtml(t.label)}</button>`).join('')}
                        </div>
                    </div>
                ` : ''}

                <div style="display:flex; gap:8px; flex-wrap:wrap;">
                    ${isGoogle ? `<button type="button" class="btn btn-ghost" style="flex:1;" onclick="signInWithGoogleAccount()">Switch Google Account</button>` : ''}
                    <button type="button" class="btn btn-danger-soft" style="flex:1;" onclick="signOutAllAccounts(false)">Sign Out</button>
                </div>
            </div>
        `;
    }

    // ================= SECRET HIDDEN TRIGGER FOR ADMIN PANEL =================
    let brandTapCount = 0;
    let brandTapTimer = null;
    let brandHoldTimer = null;
    let secretJustTriggered = false;

    window.handleBrandClick = function handleBrandClick(e) {
        e.preventDefault();
        if (secretJustTriggered) {
            secretJustTriggered = false;
            return;
        }
        brandTapCount += 1;
        clearTimeout(brandTapTimer);
        if (brandTapCount >= 5) {
            brandTapCount = 0;
            openSecretAdminGate();
            return;
        }
        brandTapTimer = setTimeout(() => { brandTapCount = 0; }, 2200);
        if (document.body.classList.contains('brands-page-active')) {
            window.closeBrandsPage();
            return;
        }
        if (isProfilePageOpen()) {
            window.closeProfilePage();
            return;
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    // ================= USER PROFILE MAIN PAGE CONTROLLER =================
    function isProfilePageOpen() {
        return document.body.classList.contains('profile-page-active');
    }

    function getProfileIdentityInfo() {
        const u = state.userSession?.user || null;
        const meta = u?.user_metadata || {};
        const adm = state.adminSession?.admin || null;
        const fullName = meta.full_name || meta.name || adm?.display_name || u?.username || (u?.email ? u.email.split('@')[0] : adm?.username || 'User');
        const email = u?.email || adm?.email || (adm?.username ? `@${adm.username}` : '');
        const pic = safeImageUrl(meta.avatar_url || meta.picture || '');
        const firstName = getFirstNameFromText(meta.given_name || meta.first_name || meta.full_name || meta.name || adm?.display_name || u?.username || '');
        const identifiers = [
            u?.email,
            u?.username,
            adm?.email,
            adm?.username
        ].map((v) => String(v || '').trim().toLowerCase()).filter(Boolean);
        let roleLabel = 'Member';
        let roleBadgeClass = 'badge-verified';
        if (adm?.is_super_admin) {
            roleLabel = 'Super Admin';
            roleBadgeClass = 'badge-sl';
        } else if (adm) {
            roleLabel = adm.role_label || 'Admin';
        } else if (state.userSession?.provider === 'google') {
            roleLabel = 'Google Account';
        }
        return {
            fullName,
            firstName,
            email,
            pic,
            identifiers,
            roleLabel,
            roleBadgeClass,
            isSuperAdmin: Boolean(adm?.is_super_admin),
            hasUser: Boolean(u),
            hasAdmin: Boolean(adm)
        };
    }

    function matchesProfileProduct(p, info) {
        if (!p) return false;
        const addedEmail = String(p.added_by_email || '').trim().toLowerCase();
        if (addedEmail) {
            return info.identifiers.includes(addedEmail);
        }
        const addedBy = String(p.added_by || '').trim().toLowerCase();
        if (addedBy && info.firstName && addedBy === info.firstName.toLowerCase()) {
            return true;
        }
        return false;
    }

    // ================= HASH ROUTE & MOBILE NAVIGATION PERSISTENCE =================
    let isRestoringRoute = false;

    function getRouteGroup(hashStr) {
        const clean = String(hashStr || '').replace(/^#\/?/, '').toLowerCase();
        if (!clean || clean === 'home') return 'home';
        if (clean === 'brands' || clean === 'categories') return 'directory';
        if (clean === 'profile' || clean.startsWith('profile/')) return 'profile';
        if (clean === 'admin' || clean.startsWith('admin/')) return 'admin';
        return clean;
    }

    function setRouteHash(targetHash, { replace = false } = {}) {
        if (isRestoringRoute) return;
        const clean = targetHash ? (targetHash.startsWith('#') ? targetHash : `#${targetHash}`) : '';
        const targetUrl = clean || (window.location.pathname + window.location.search);
        const curState = window.history.state;
        const curGroup = getRouteGroup(window.location.hash);
        const nextGroup = getRouteGroup(clean);

        if (clean) {
            const shouldReplace = replace || (curState?.slNav === 'page' && curGroup === nextGroup);
            if (window.location.hash !== clean || !curState || curState.slNav !== 'page') {
                const nextState = {
                    slNav: 'page',
                    route: clean,
                    isEntryPage: shouldReplace ? Boolean(curState?.isEntryPage) : false
                };
                try {
                    if (shouldReplace) {
                        window.history.replaceState(nextState, '', clean);
                    } else {
                        window.history.pushState(nextState, '', clean);
                    }
                } catch (e) {
                    window.location.hash = clean;
                }
            }
        } else if (window.location.hash) {
            const nextState = { slNav: 'base', route: '' };
            try {
                if (replace) {
                    window.history.replaceState(nextState, '', targetUrl);
                } else {
                    window.history.pushState(nextState, '', targetUrl);
                }
            } catch (e) {
                window.location.hash = '';
            }
        }
    }

    function navigateBackToHomeRoute() {
        const curState = window.history.state;
        if (curState && curState.slNav === 'page' && !curState.isEntryPage) {
            ignorePopstateCount += 1;
            try {
                window.history.back();
                return;
            } catch (e) {
                ignorePopstateCount = Math.max(0, ignorePopstateCount - 1);
            }
        }
        try {
            window.history.replaceState({ slNav: 'base', route: '' }, '', window.location.pathname + window.location.search);
        } catch (e) {
            window.location.hash = '';
        }
    }

    function closeAllOpenModalsOnRouteExit() {
        const openModals = document.querySelectorAll('.modal-backdrop.open:not(.closing)');
        if (!openModals.length) return;
        const prevFlag = isHandlingPopstate;
        isHandlingPopstate = true;
        try {
            openModals.forEach((m) => closeModalElementCleanly(m));
            modalNavStack.length = 0;
            pendingHistoryBackCount = 0;
            clearTimeout(pendingHistoryBackTimer);
            pendingHistoryBackTimer = null;
        } finally {
            isHandlingPopstate = prevFlag;
        }
    }

    function handleNavigationPopstate(ev) {
        if (ignorePopstateCount > 0) {
            ignorePopstateCount -= 1;
            return;
        }

        if (activePortalInfo) {
            closeActivePremiumSelect();
        }

        const st = ev && ev.state ? ev.state : null;
        const targetToken = (st && st.slNav === 'modal' && Number(st.token)) ? Number(st.token) : 0;

        isHandlingPopstate = true;
        try {
            while (modalNavStack.length > 0 && modalNavStack[modalNavStack.length - 1].token > targetToken) {
                const popped = modalNavStack.pop();
                const el = document.getElementById(popped.id);
                if (el && el.classList.contains('open')) {
                    closeModalElementCleanly(el);
                }
            }
            if (targetToken === 0) {
                const strayModals = document.querySelectorAll('.modal-backdrop.open:not(.closing)');
                strayModals.forEach((m) => closeModalElementCleanly(m));
            }
        } finally {
            isHandlingPopstate = false;
        }

        restoreRouteFromHash(window.location.hash, false);
        setTimeout(() => focusHomeSearchInput(), 60);
    }

    function initMobileNavigationHistory() {
        const hash = getCurrentRouteHashForState();
        const route = hash.replace(/^#\/?/, '').toLowerCase();
        const isSubPage = Boolean(route && route !== 'home');
        const initialState = isSubPage
            ? { slNav: 'page', route: hash, isEntryPage: true }
            : { slNav: 'base', route: '' };
        try {
            if (!window.history.state || !window.history.state.slNav) {
                window.history.replaceState(initialState, '', window.location.href);
            }
        } catch (e) {}
    }

    async function restoreRouteFromHash(rawHash = window.location.hash, isBoot = false) {
        const h = String(rawHash || '').trim();
        if (h.includes('access_token=') || h.includes('error_description=') || h.includes('refresh_token=')) {
            return;
        }
        const route = h.replace(/^#\/?/, '').toLowerCase();
        isRestoringRoute = true;
        try {
            if (!route || route === 'home') {
                if (isAdminPanelPageOpen()) window.closeAdminPanelPage(true);
                if (document.body.classList.contains('brands-page-active')) window.closeBrandsPage(true);
                if (isProfilePageOpen()) window.closeProfilePage(true);
                return;
            }
            if (route === 'brands' || route === 'categories') {
                state.directoryTab = route;
                await window.openBrandsPage();
                return;
            }
            if (route === 'profile' || route.startsWith('profile/')) {
                const sub = route.split('/')[1] || 'uploaded';
                const validTabs = ['uploaded', 'verified', 'categories', 'brands', 'requests'];
                const targetTab = validTabs.includes(sub) ? sub : 'uploaded';
                if (state.userSession || state.adminSession) {
                    await window.openProfilePage(targetTab);
                } else {
                    if (isBoot) {
                        try { window.history.replaceState({ slNav: 'base', route: '' }, '', window.location.pathname + window.location.search); } catch (e) {}
                    }
                    if (isProfilePageOpen()) window.closeProfilePage(true);
                }
                return;
            }
            if (route === 'admin' || route.startsWith('admin/')) {
                const sub = route.split('/')[1] || '';
                if (state.adminSession?.token) {
                    await window.openAdminPanelModal(sub || null);
                } else {
                    if (isBoot) {
                        try { window.history.replaceState({ slNav: 'base', route: '' }, '', window.location.pathname + window.location.search); } catch (e) {}
                    }
                    if (isAdminPanelPageOpen()) window.closeAdminPanelPage(true);
                }
                return;
            }
        } finally {
            isRestoringRoute = false;
        }
    }

    window.openProfilePage = async function openProfilePage(initialTab = null) {
        if (!state.userSession && !state.adminSession) {
            window.openAuthModal('login');
            return;
        }
        if (isAdminPanelPageOpen()) window.closeAdminPanelPage(true);
        if (document.body.classList.contains('brands-page-active')) window.closeBrandsPage(true);
        if (initialTab) state.profileTab = initialTab;
        const page = document.getElementById('profile-page-view');
        if (page) page.style.display = 'block';
        document.body.classList.add('profile-page-active');
        document.getElementById('nav-auth-btn')?.classList.add('profile-active');
        setRouteHash(`#profile/${state.profileTab || 'uploaded'}`);
        if (!isRestoringRoute) playEventAudio('page_navigate');
        window.scrollTo({ top: 0, behavior: 'instant' });
        renderProfilePage();
        await window.refreshProfilePageData();
    };

    window.closeProfilePage = function closeProfilePage(skipHash = false) {
        const shouldSkipHash = typeof skipHash === 'object' ? Boolean(skipHash?.skipHistory) : Boolean(skipHash);
        if (!shouldSkipHash) closeAllOpenModalsOnRouteExit();
        document.body.classList.remove('profile-page-active');
        const page = document.getElementById('profile-page-view');
        if (page) page.style.display = 'none';
        document.getElementById('nav-auth-btn')?.classList.remove('profile-active');
        if (!shouldSkipHash && window.location.hash.toLowerCase().startsWith('#profile')) {
            navigateBackToHomeRoute();
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
        if (!shouldSkipHash) setTimeout(() => focusHomeSearchInput(), 60);
    };

    window.toggleProfilePage = function toggleProfilePage() {
        if (isProfilePageOpen()) {
            window.closeProfilePage();
        } else {
            window.openProfilePage();
        }
    };

    window.openAdminFromProfile = function openAdminFromProfile() {
        window.closeProfilePage(true);
        window.openAdminPanelModal();
    };

    window.signOutFromProfile = function signOutFromProfile() {
        window.closeProfilePage();
        window.signOutAllAccounts(true);
    };

    window.switchProfileTab = function switchProfileTab(tabKey) {
        state.profileTab = tabKey || 'uploaded';
        setRouteHash(`#profile/${state.profileTab}`, { replace: true });
        playEventAudio('page_navigate');
        renderProfilePage();
    };

    window.onProfileSearchChange = function onProfileSearchChange(val) {
        state.profileSearch = val || '';
        renderProfileTabBody();
    };

    window.openAddTaxonomyFromProfile = function openAddTaxonomyFromProfile() {
        const kind = state.profileTab === 'brands' ? 'brand' : 'category';
        window.openTaxonomyModal(kind, 'add', '');
    };

    window.openProfileProductDetail = function openProfileProductDetail(barcode) {
        const cleanBc = String(barcode || '').trim();
        const p = (state.profileActivity?.products || []).find((row) => String(row?.barcode || '').trim() === cleanBc)
            || (state.products || []).find((row) => String(row?.barcode || '').trim() === cleanBc);
        if (!p) return;
        renderProductDetailModal(p);
        window.openModal('detail-modal');
    };

    window.openProfileRequestProduct = async function openProfileRequestProduct(barcode) {
        const cleanBc = String(barcode || '').trim();
        if (!cleanBc) return;
        let found = (state.profileActivity?.products || []).find((row) => String(row?.barcode || '').trim() === cleanBc)
            || (state.products || []).find((row) => String(row?.barcode || '').trim() === cleanBc)
            || null;
        if (!found) {
            try {
                const { data } = await supaFetch(`/rest/v1/sl_products?barcode=eq.${encodeURIComponent(cleanBc)}&select=*&limit=1`, { method: 'GET', useAnon: true });
                if (Array.isArray(data) && data.length > 0) found = data[0];
            } catch (e) {}
        }
        if (found) {
            renderProductDetailModal(found);
            window.openModal('detail-modal');
        } else {
            showToast('Product not found in catalog.', 'warn');
        }
    };

    window.refreshProfilePageData = async function refreshProfilePageData() {
        if (!state.userSession && !state.adminSession) return;
        const cfg = getConfig();
        if (!cfg.isConfigured) return;

        state.profileLoading = true;
        renderProfilePage();

        const info = getProfileIdentityInfo();
        try {
            let loadedViaRpc = false;
            try {
                const { data: rpcRes } = await supaFetch('/rest/v1/rpc/get_my_profile_activity', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        p_user_token: state.userSession?.user_token || null,
                        p_admin_token: state.adminSession?.token || null
                    })
                });
                if (rpcRes && rpcRes.ok) {
                    state.profileActivity = {
                        products: dedupeProductsByBarcode(Array.isArray(rpcRes.products) ? rpcRes.products : []),
                        categories: Array.isArray(rpcRes.categories) ? rpcRes.categories : [],
                        brands: Array.isArray(rpcRes.brands) ? rpcRes.brands : [],
                        requests: Array.isArray(rpcRes.requests) ? rpcRes.requests : []
                    };
                    loadedViaRpc = true;
                }
            } catch (rpcErr) {
                if (rpcErr.status !== 404 && !String(rpcErr.message || '').includes('PGRST202')) {
                    // Fall back cleanly to REST queries below
                }
            }

            if (!loadedViaRpc) {
                const { data: allProds } = await supaFetch('/rest/v1/sl_products?select=barcode,name,brand,category,size,unit,image_url,verified,created_at,submitted_by_email,submitted_by_name&order=created_at.desc&limit=500', { method: 'GET', useAnon: true });
                const rows = Array.isArray(allProds) ? allProds : [];
                const myProducts = rows.filter((p) => matchesProfileProduct(p, info));

                const catCounts = {};
                const brandCounts = {};
                rows.forEach((p) => {
                    const c = String(p?.category || '').trim();
                    const b = String(p?.brand || '').trim();
                    if (c) catCounts[c.toLowerCase()] = (catCounts[c.toLowerCase()] || 0) + 1;
                    if (b) brandCounts[b.toLowerCase()] = (brandCounts[b.toLowerCase()] || 0) + 1;
                });

                const myCatsMap = new Map();
                const myBrandsMap = new Map();
                myProducts.forEach((p) => {
                    const c = String(p?.category || '').trim();
                    const b = String(p?.brand || '').trim();
                    if (c && !myCatsMap.has(c.toLowerCase())) {
                        myCatsMap.set(c.toLowerCase(), {
                            name: c,
                            short_label: getShortCategoryLabel(c),
                            product_count: catCounts[c.toLowerCase()] || 1
                        });
                    }
                    if (b && !myBrandsMap.has(b.toLowerCase())) {
                        myBrandsMap.set(b.toLowerCase(), {
                            name: b,
                            logo_url: getBrandLogoUrl(b),
                            product_count: brandCounts[b.toLowerCase()] || 1
                        });
                    }
                });

                let myRequests = [];
                if (state.adminSession?.token && hasAdminService('reports_manage')) {
                    try {
                        const { data: repRes } = await supaFetch('/rest/v1/rpc/admin_list_reports', {
                            method: 'POST',
                            useAnon: true,
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({ p_token: state.adminSession.token })
                        });
                        if (repRes && repRes.ok && Array.isArray(repRes.reports)) {
                            myRequests = repRes.reports.filter((r) => info.identifiers.includes(String(r.reported_by || '').trim().toLowerCase()));
                        }
                    } catch (e) {}
                }

                state.profileActivity = {
                    products: myProducts,
                    categories: Array.from(myCatsMap.values()).sort((a, b) => a.name.localeCompare(b.name)),
                    brands: Array.from(myBrandsMap.values()).sort((a, b) => a.name.localeCompare(b.name)),
                    requests: myRequests
                };
            }
        } catch (err) {
            showToast(`Could not load profile activity: ${err.message}`, 'warn');
        } finally {
            state.profileLoading = false;
            renderProfilePage();
        }
    };

    function renderProfilePage() {
        const page = document.getElementById('profile-page-view');
        if (!page || !isProfilePageOpen()) return;

        const info = getProfileIdentityInfo();
        const avatarEl = document.getElementById('profile-page-avatar');
        const nameEl = document.getElementById('profile-page-name');
        const emailEl = document.getElementById('profile-page-email');
        const roleEl = document.getElementById('profile-page-role-badge');
        const addProdBtn = document.getElementById('profile-add-product-btn');
        const adminBtn = document.getElementById('profile-admin-console-btn');
        const switchGoogleBtn = document.getElementById('profile-switch-google-btn');

        if (avatarEl) {
            avatarEl.innerHTML = info.pic
                ? `<img src="${escapeHtml(info.pic)}" alt="${escapeHtml(info.fullName)}" />`
                : escapeHtml((info.fullName || 'U').trim().charAt(0).toUpperCase());
        }
        if (nameEl) nameEl.textContent = info.fullName || 'My Profile';
        if (emailEl) emailEl.textContent = info.email || 'Signed in account';
        if (roleEl) {
            roleEl.style.display = 'inline-flex';
            roleEl.className = `badge ${info.roleBadgeClass}`;
            roleEl.textContent = info.roleLabel;
        }
        if (addProdBtn) addProdBtn.style.display = canUserAddProduct().allowed ? 'inline-flex' : 'none';
        if (adminBtn) adminBtn.style.display = hasAnyWorkspaceService() ? 'inline-flex' : 'none';
        if (switchGoogleBtn) switchGoogleBtn.style.display = info.hasUser ? 'inline-flex' : 'none';

        const act = state.profileActivity || { products: [], categories: [], brands: [], requests: [] };
        const uploadedProds = act.products || [];
        const verifiedProds = uploadedProds.filter((p) => Boolean(p && p.verified));
        const cats = act.categories || [];
        const brands = act.brands || [];
        const reqs = act.requests || [];

        const tabs = [
            { key: 'uploaded', label: 'Uploaded', count: uploadedProds.length },
            { key: 'verified', label: 'Verified', count: verifiedProds.length },
            { key: 'categories', label: 'Categories', count: cats.length },
            { key: 'brands', label: 'Brands', count: brands.length },
            { key: 'requests', label: 'Requests', count: reqs.length }
        ];
        if (!tabs.some((t) => t.key === state.profileTab)) state.profileTab = 'uploaded';

        const kpiEl = document.getElementById('profile-kpi-grid');
        if (kpiEl) {
            kpiEl.innerHTML = tabs.map((t) => `
                <div class="profile-kpi-card ${state.profileTab === t.key ? 'active' : ''}" onclick="switchProfileTab('${t.key}')" role="button" tabindex="0">
                    <small>${escapeHtml(t.label)}</small>
                    <strong>${t.count}</strong>
                </div>
            `).join('');
        }

        const tabsEl = document.getElementById('profile-tabs-bar');
        if (tabsEl) {
            tabsEl.innerHTML = tabs.map((t) => `
                <button type="button" class="profile-tab-btn ${state.profileTab === t.key ? 'active' : ''}" role="tab" aria-selected="${state.profileTab === t.key ? 'true' : 'false'}" onclick="switchProfileTab('${t.key}')">
                    <span>${escapeHtml(t.label)}</span>
                    <span class="profile-tab-count">${t.count}</span>
                </button>
            `).join('');
        }

        const addTaxBtn = document.getElementById('profile-add-tax-btn');
        if (addTaxBtn) {
            if (state.profileTab === 'categories' && canUserAddCategory().allowed) {
                addTaxBtn.style.display = 'inline-flex';
                addTaxBtn.textContent = '+ Add Category';
            } else if (state.profileTab === 'brands' && canUserAddBrand().allowed) {
                addTaxBtn.style.display = 'inline-flex';
                addTaxBtn.textContent = '+ Add Brand';
            } else {
                addTaxBtn.style.display = 'none';
            }
        }

        const searchEl = document.getElementById('profile-search-input');
        if (searchEl && searchEl.value !== (state.profileSearch || '')) {
            searchEl.value = state.profileSearch || '';
        }

        renderProfileTabBody();
    }

    function renderProfileTabBody() {
        const container = document.getElementById('profile-tab-content');
        if (!container) return;

        if (state.profileLoading) {
            container.innerHTML = `
                <div class="products-grid">
                    <div class="skeleton"></div>
                    <div class="skeleton"></div>
                    <div class="skeleton"></div>
                    <div class="skeleton"></div>
                </div>
            `;
            return;
        }

        const act = state.profileActivity || { products: [], categories: [], brands: [], requests: [] };
        const q = getLiveFilterQuery(state.profileSearch, 2).toLowerCase();
        const tab = state.profileTab || 'uploaded';

        if (tab === 'uploaded' || tab === 'verified') {
            const baseList = tab === 'verified'
                ? (act.products || []).filter((p) => Boolean(p && p.verified))
                : (act.products || []);
            const filtered = q
                ? baseList.filter((p) => [p.name, p.brand, p.category, p.barcode].some((v) => String(v || '').toLowerCase().includes(q)))
                : baseList;

            if (!filtered.length) {
                container.innerHTML = `
                    <div class="profile-empty-box">
                        <h3>${q ? 'No matching products found' : (tab === 'verified' ? 'No verified products yet' : 'No uploaded products yet')}</h3>
                        <p>${q ? 'Try a different search keyword.' : (tab === 'verified' ? 'Your uploaded products will appear here once they are verified.' : 'Products you add while signed in will appear here automatically.')}</p>
                        ${!q && canUserAddProduct().allowed ? '<button type="button" class="btn btn-primary btn-compact" onclick="openAddModal()">+ Add Product</button>' : ''}
                    </div>
                `;
                return;
            }
            container.innerHTML = `<div class="products-grid">${filtered.map((p) => buildProductCardHtml(p, `openProfileProductDetail('${escapeAttr(p.barcode)}')`)).join('')}</div>`;
            return;
        }

        if (tab === 'categories') {
            const filtered = q
                ? (act.categories || []).filter((c) => String(c.name || '').toLowerCase().includes(q) || String(c.short_label || '').toLowerCase().includes(q))
                : (act.categories || []);
            if (!filtered.length) {
                container.innerHTML = `
                    <div class="profile-empty-box">
                        <h3>${q ? 'No matching categories' : 'No categories found yet'}</h3>
                        <p>${q ? 'Try a different search keyword.' : 'Categories you create or use in your uploaded products appear here.'}</p>
                    </div>
                `;
                return;
            }
            container.innerHTML = `<div class="brands-page-grid">${filtered.map((c) => `
                <article class="brand-showcase-card" onclick="openTaxonomyDetailModal('category', '${escapeAttr(c.name)}')" tabindex="0">
                    <div class="brand-showcase-logo is-cat">
                        <span class="brand-showcase-monogram">${escapeHtml(c.name.charAt(0).toUpperCase())}</span>
                    </div>
                    <div class="brand-showcase-name">${escapeHtml(c.name)}</div>
                    <div class="brand-showcase-meta">
                        <span class="count-pill ${Number(c.product_count) === 0 ? 'zero' : ''}">${Number(c.product_count || 0)} product${Number(c.product_count) === 1 ? '' : 's'}</span>
                    </div>
                </article>
            `).join('')}</div>`;
            return;
        }

        if (tab === 'brands') {
            const filtered = q
                ? (act.brands || []).filter((b) => String(b.name || '').toLowerCase().includes(q))
                : (act.brands || []);
            if (!filtered.length) {
                container.innerHTML = `
                    <div class="profile-empty-box">
                        <h3>${q ? 'No matching brands' : 'No brands found yet'}</h3>
                        <p>${q ? 'Try a different search keyword.' : 'Brands you create or assign to your uploaded products appear here.'}</p>
                    </div>
                `;
                return;
            }
            container.innerHTML = `<div class="brands-page-grid">${filtered.map((b) => {
                const logoUrl = safeBrandLogoUrl(b.logo_url) || getBrandLogoUrl(b.name);
                return `
                    <article class="brand-showcase-card" onclick="openTaxonomyDetailModal('brand', '${escapeAttr(b.name)}')" tabindex="0">
                        <div class="brand-showcase-logo">
                            ${logoUrl
                                ? `<img src="${escapeHtml(logoUrl)}" alt="${escapeHtml(b.name)}" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" />
                                   <span class="brand-showcase-monogram" style="display:none;">${escapeHtml(b.name.charAt(0).toUpperCase())}</span>`
                                : `<span class="brand-showcase-monogram">${escapeHtml(b.name.charAt(0).toUpperCase())}</span>`}
                        </div>
                        <div class="brand-showcase-name">${escapeHtml(b.name)}</div>
                        <div class="brand-showcase-meta">
                            <span class="count-pill ${Number(b.product_count) === 0 ? 'zero' : ''}">${Number(b.product_count || 0)} product${Number(b.product_count) === 1 ? '' : 's'}</span>
                        </div>
                    </article>
                `;
            }).join('')}</div>`;
            return;
        }

        // Requests tab
        const filteredReqs = q
            ? (act.requests || []).filter((r) => [r.barcode, r.product_name, r.reason, r.suggested_name, r.notes, r.status].some((v) => String(v || '').toLowerCase().includes(q)))
            : (act.requests || []);
        if (!filteredReqs.length) {
            container.innerHTML = `
                <div class="profile-empty-box">
                    <h3>${q ? 'No matching requests' : 'No reports submitted from this account yet'}</h3>
                    <p>${q ? 'Try a different search keyword.' : 'Any product correction reports you submit while signed in appear here with live status (Pending / Resolved / Dismissed).'}</p>
                </div>
            `;
            return;
        }
        const reasonLabels = {
            wrong_name: 'Wrong Product Name',
            wrong_image: 'Wrong Photo',
            wrong_category: 'Wrong Category',
            wrong_brand: 'Wrong Brand',
            spam: 'Spam / Duplicate',
            other: 'Other Request'
        };
        const statusDisplayLabels = {
            pending: 'Pending Review',
            resolved: '✓ Resolved',
            dismissed: 'Dismissed'
        };
        container.innerHTML = `<div class="profile-requests-list">${filteredReqs.map((r) => {
            const st = String(r.status || 'pending').toLowerCase();
            const safeSt = (st === 'resolved' || st === 'dismissed') ? st : 'pending';
            const statusText = statusDisplayLabels[safeSt] || safeSt;
            const reasonTxt = reasonLabels[r.reason] || r.reason || 'Report';
            return `
                <article class="profile-request-card">
                    <div class="profile-request-main">
                        <div class="profile-request-title-row">
                            <span class="profile-request-title">${escapeHtml(r.product_name || r.barcode)}</span>
                            <span class="profile-status-pill ${safeSt}">${escapeHtml(statusText)}</span>
                            <span class="badge badge-source">${escapeHtml(reasonTxt)}</span>
                        </div>
                        <div class="profile-request-meta">
                            <code>${escapeHtml(r.barcode)}</code>
                            <span>&bull; ${escapeHtml(formatAddedDateTime(r.created_at))}</span>
                            ${r.suggested_name ? `<span>&bull; Suggested: <strong>${escapeHtml(r.suggested_name)}</strong></span>` : ''}
                        </div>
                        ${r.notes ? `<p class="profile-request-notes">${escapeHtml(r.notes)}</p>` : ''}
                    </div>
                    <button type="button" class="btn btn-ghost btn-compact" onclick="openProfileRequestProduct('${escapeAttr(r.barcode)}')">View Product</button>
                </article>
            `;
        }).join('')}</div>`;
    }

    // ================= PUBLIC BRANDS DIRECTORY PAGE =================
    window.openBrandsPage = async function openBrandsPage() {
        if (isAdminPanelPageOpen()) window.closeAdminPanelPage(true);
        if (isProfilePageOpen()) window.closeProfilePage(true);
        const page = document.getElementById('brands-page-view');
        if (page) page.style.display = 'block';
        document.body.classList.add('brands-page-active');
        document.getElementById('nav-brands-btn')?.classList.add('active');
        setRouteHash(`#${state.directoryTab === 'categories' ? 'categories' : 'brands'}`);
        if (!isRestoringRoute) playEventAudio('page_navigate');
        window.scrollTo({ top: 0, behavior: 'instant' });
        renderBrandsPageGrid();
        await loadCategoriesFromDB();
        renderBrandsPageGrid();
    };

    window.closeBrandsPage = function closeBrandsPage(skipHash = false) {
        const shouldSkipHash = typeof skipHash === 'object' ? Boolean(skipHash?.skipHistory) : Boolean(skipHash);
        if (!shouldSkipHash) closeAllOpenModalsOnRouteExit();
        document.body.classList.remove('brands-page-active');
        const page = document.getElementById('brands-page-view');
        if (page) page.style.display = 'none';
        document.getElementById('nav-brands-btn')?.classList.remove('active');
        if (!shouldSkipHash && (window.location.hash === '#brands' || window.location.hash === '#categories')) {
            navigateBackToHomeRoute();
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
        if (!shouldSkipHash) setTimeout(() => focusHomeSearchInput(), 60);
    };

    window.toggleBrandsPage = function toggleBrandsPage() {
        if (document.body.classList.contains('brands-page-active')) {
            window.closeBrandsPage();
        } else {
            window.openBrandsPage();
        }
    };

    window.switchDirectoryTab = function switchDirectoryTab(tab) {
        state.directoryTab = tab === 'categories' ? 'categories' : 'brands';
        state.brandsPageFilter = 'all';
        setRouteHash(`#${state.directoryTab}`, { replace: true });
        playEventAudio('page_navigate');
        const sEl = document.getElementById('brands-page-search');
        if (sEl) sEl.value = '';
        renderBrandsPageGrid();
    };

    window.setBrandsPageFilter = function setBrandsPageFilter(filter, btnEl) {
        state.brandsPageFilter = filter || 'all';
        document.querySelectorAll('#brands-filter-pills .pill').forEach((el) => el.classList.remove('active'));
        if (btnEl) btnEl.classList.add('active');
        renderBrandsPageGrid();
    };

    window.onBrandsPageFilterChange = function onBrandsPageFilterChange() {
        renderBrandsPageGrid();
    };

    function updateDirectoryActionButtons() {
        const addBrandBtn = document.getElementById('dir-add-brand-btn');
        const addCatBtn = document.getElementById('dir-add-category-btn');
        const brandPerm = canUserAddBrand();
        const catPerm = canUserAddCategory();
        if (addBrandBtn) {
            addBrandBtn.style.display = brandPerm.allowed ? 'inline-flex' : 'none';
            addBrandBtn.title = brandPerm.allowed ? 'Add Brand' : (brandPerm.message || '');
        }
        if (addCatBtn) {
            addCatBtn.style.display = catPerm.allowed ? 'inline-flex' : 'none';
            addCatBtn.title = catPerm.allowed ? 'Add Category' : (catPerm.message || '');
        }
    }

    function renderBrandsPageGrid() {
        const grid = document.getElementById('brands-page-grid');
        const pill = document.getElementById('brands-page-count-pill');
        if (!grid) return;

        updateZoomDownloadButton();
        updateDirectoryActionButtons();

        const isCats = state.directoryTab === 'categories';
        const brandsTabBtn = document.getElementById('dir-tab-brands');
        const catsTabBtn = document.getElementById('dir-tab-categories');
        const allBrands = state.brands || [];
        const allCats = state.categories || [];
        if (brandsTabBtn) {
            brandsTabBtn.classList.toggle('active', !isCats);
            brandsTabBtn.textContent = `Brands (${allBrands.length})`;
        }
        if (catsTabBtn) {
            catsTabBtn.classList.toggle('active', isCats);
            catsTabBtn.textContent = `Categories (${allCats.length})`;
        }

        const titleEl = document.getElementById('brands-page-title');
        const subEl = document.getElementById('brands-page-sub');
        const searchEl = document.getElementById('brands-page-search');
        const pillsWrap = document.getElementById('brands-filter-pills');

        if (titleEl) titleEl.textContent = isCats ? 'Explore Product Categories' : 'Explore Product Brands';
        if (subEl) {
            subEl.textContent = isCats
                ? 'Tap any category below to view category details and browse every assigned product in SL Product Facts.'
                : 'Tap any brand below to view official brand details and browse every assigned product in SL Product Facts.';
        }
        if (searchEl) {
            searchEl.placeholder = isCats ? 'Search categories by name or pill...' : 'Search brands by name...';
        }

        const filterMode = state.brandsPageFilter || 'all';
        if (pillsWrap) {
            if (isCats) {
                pillsWrap.innerHTML = `
                    <button type="button" class="pill ${filterMode === 'all' ? 'active' : ''}" data-bfilter="all" onclick="setBrandsPageFilter('all', this)">All Categories</button>
                    <button type="button" class="pill ${filterMode === 'in_use' ? 'active' : ''}" data-bfilter="in_use" onclick="setBrandsPageFilter('in_use', this)">With Products</button>
                `;
            } else {
                pillsWrap.innerHTML = `
                    <button type="button" class="pill ${filterMode === 'all' ? 'active' : ''}" data-bfilter="all" onclick="setBrandsPageFilter('all', this)">All Brands</button>
                    <button type="button" class="pill ${filterMode === 'in_use' ? 'active' : ''}" data-bfilter="in_use" onclick="setBrandsPageFilter('in_use', this)">With Products</button>
                    <button type="button" class="pill ${filterMode === 'has_logo' ? 'active' : ''}" data-bfilter="has_logo" onclick="setBrandsPageFilter('has_logo', this)">With Logo</button>
                `;
            }
        }

        const q = getLiveFilterQuery(searchEl?.value, 2).toLowerCase();

        if (isCats) {
            const counts = state.taxonomyCounts?.categories || {};
            const filteredCats = allCats.filter((name) => {
                const shortLbl = state.categoryShortLabels[name] || '';
                if (q && !name.toLowerCase().includes(q) && !shortLbl.toLowerCase().includes(q)) return false;
                const cnt = counts[name.toLowerCase()] || 0;
                if (filterMode === 'in_use' && cnt === 0) return false;
                return true;
            });

            if (pill) pill.textContent = `${allCats.length} Categories Registered`;

            if (!filteredCats.length) {
                grid.innerHTML = `
                    <div class="empty-state" style="grid-column: 1 / -1;">
                        <h3>No Categories Found</h3>
                        <p>${q ? `No categories matched "${escapeHtml(q)}".` : 'No categories match this filter.'}</p>
                    </div>
                `;
                return;
            }

            grid.innerHTML = filteredCats.map((name, animIdx) => {
                const origIdx = allCats.indexOf(name);
                const cnt = counts[name.toLowerCase()] || 0;
                const shortLbl = state.categoryShortLabels[name] || '';
                const initial = escapeHtml(name.charAt(0).toUpperCase());
                return `
                    <article class="brand-showcase-card" style="animation-delay:${Math.min(animIdx, 12) * 20}ms" onclick="openTaxonomyDetailModal('category', ${origIdx})" role="button" tabindex="0" onkeydown="if(event.key==='Enter')openTaxonomyDetailModal('category', ${origIdx})" title="Click to view ${escapeHtml(name)} products">
                        <div class="brand-showcase-logo brand-showcase-logo-empty tax-cat-showcase-icon">${initial}</div>
                        <div class="brand-showcase-name">${escapeHtml(name)}</div>
                        <div class="admin-tax-card-meta">
                            <span class="count-pill ${cnt === 0 ? 'zero' : ''}">${cnt} product${cnt === 1 ? '' : 's'}</span>
                            ${shortLbl && shortLbl !== name ? `<span class="badge badge-source">${escapeHtml(shortLbl)}</span>` : ''}
                        </div>
                    </article>
                `;
            }).join('');
            return;
        }

        const counts = state.taxonomyCounts?.brands || {};
        const filtered = allBrands.filter((name) => {
            if (q && !name.toLowerCase().includes(q)) return false;
            const cnt = counts[name.toLowerCase()] || 0;
            const logoUrl = getBrandLogoUrl(name);
            if (filterMode === 'in_use' && cnt === 0) return false;
            if (filterMode === 'has_logo' && !logoUrl) return false;
            return true;
        });

        if (pill) pill.textContent = `${allBrands.length} Brands Registered`;

        if (!filtered.length) {
            grid.innerHTML = `
                <div class="empty-state" style="grid-column: 1 / -1;">
                    <h3>No Brands Found</h3>
                    <p>${q ? `No brands matched "${escapeHtml(q)}".` : 'No brands match this filter.'}</p>
                </div>
            `;
            return;
        }

        grid.innerHTML = filtered.map((name, animIdx) => {
            const origIdx = allBrands.indexOf(name);
            const cnt = counts[name.toLowerCase()] || 0;
            const logoUrl = getBrandLogoUrl(name);
            return `
                <article class="brand-showcase-card" style="animation-delay:${Math.min(animIdx, 12) * 20}ms" onclick="openTaxonomyDetailModal('brand', ${origIdx})" role="button" tabindex="0" onkeydown="if(event.key==='Enter')openTaxonomyDetailModal('brand', ${origIdx})" title="Click to view ${escapeHtml(name)} products">
                    ${logoUrl
                        ? `<div class="brand-showcase-logo"><img src="${escapeHtml(logoUrl)}" alt="${escapeHtml(name)}" onerror="this.parentElement.innerHTML='${escapeHtml(name.charAt(0).toUpperCase())}'" /></div>`
                        : `<div class="brand-showcase-logo brand-showcase-logo-empty">${escapeHtml(name.charAt(0).toUpperCase())}</div>`
                    }
                    <div class="brand-showcase-name">${escapeHtml(name)}</div>
                    <span class="count-pill ${cnt === 0 ? 'zero' : ''}">${cnt} product${cnt === 1 ? '' : 's'}</span>
                </article>
            `;
        }).join('');
    }

    function bindSecretAdminTrigger() {
        const mark = document.getElementById('secret-admin-trigger');
        if (mark && !mark.dataset.secretBound) {
            mark.dataset.secretBound = '1';
            const startHold = () => {
                clearTimeout(brandHoldTimer);
                mark.classList.add('secret-holding');
                brandHoldTimer = setTimeout(() => {
                    mark.classList.remove('secret-holding');
                    secretJustTriggered = true;
                    brandTapCount = 0;
                    openSecretAdminGate();
                }, 1150);
            };
            const cancelHold = () => {
                clearTimeout(brandHoldTimer);
                mark.classList.remove('secret-holding');
            };
            mark.addEventListener('pointerdown', startHold);
            mark.addEventListener('pointerup', cancelHold);
            mark.addEventListener('pointerleave', cancelHold);
            mark.addEventListener('pointercancel', cancelHold);
        }

        document.addEventListener('keydown', (e) => {
            if ((e.ctrlKey || e.altKey) && e.shiftKey && String(e.key || '').toLowerCase() === 'a') {
                e.preventDefault();
                openSecretAdminGate();
            }
        });

        // Also support secret #admin hash or ?admin=1
        const h = String(window.location.hash || '').toLowerCase();
        const q = new URLSearchParams(window.location.search);
        if (h === '#admin' || q.get('admin') === '1') {
            try { window.history.replaceState({}, document.title, window.location.pathname); } catch (e) {}
            setTimeout(() => openSecretAdminGate(), 250);
        }
    }

    function openSecretAdminGate() {
        const adm = state.adminSession?.admin;
        if (state.adminSession?.token && (adm?.is_super_admin || hasAdminService('admin_panel_access') || getVisibleAdminTabs().length > 0)) {
            openAdminPanelModal();
            return;
        }
        const errEl = document.getElementById('panel-gate-error');
        if (errEl) { errEl.style.display = 'none'; errEl.textContent = ''; }
        const passEl = document.getElementById('panel-gate-pass');
        if (passEl) passEl.value = '';
        window.openModal('panel-gate-modal');
        setTimeout(() => document.getElementById('panel-gate-user')?.focus(), 100);
    }

    window.submitPanelGateLogin = async function submitPanelGateLogin(e) {
        e.preventDefault();
        const userEl = document.getElementById('panel-gate-user');
        const passEl = document.getElementById('panel-gate-pass');
        const errEl = document.getElementById('panel-gate-error');
        const btn = document.getElementById('panel-gate-submit-btn');
        if (errEl) { errEl.style.display = 'none'; errEl.textContent = ''; }
        btn.disabled = true;
        btn.textContent = 'Verifying...';

        try {
            const { data: res } = await supaFetch('/rest/v1/rpc/admin_panel_login', {
                method: 'POST',
                useAnon: true,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    p_username: (userEl?.value || '').trim(),
                    p_password: passEl?.value || ''
                })
            });
            if (res && res.ok && res.token) {
                saveAdminSession({
                    token: res.token,
                    session_type: 'panel',
                    panel_username: res.panel_username || 'adminpanel',
                    admin: res.admin
                });
                if (passEl) passEl.value = '';
                window.closeModal('panel-gate-modal');
                renderAuthNavbarButton();
                updateAccessControlledUI();
                openAdminPanelModal();
                showToast('Admin Control Panel unlocked!');
            } else {
                throw new Error((res && res.message) || 'Access denied');
            }
        } catch (err) {
            const msg = String(err.message || '');
            const hint = (err.status === 404 || msg.includes('admin_panel_login'))
                ? 'Database Admin schema not installed yet. Run sl-product-facts/supabase-admin-auth.sql in Supabase SQL Editor first.'
                : msg;
            if (errEl) {
                errEl.style.display = 'block';
                errEl.textContent = hint;
            }
        } finally {
            btn.disabled = false;
            btn.textContent = 'Unlock Admin Panel';
        }
    };

    // ================= SITE CONFIG & CUSTOMIZER ENGINE =================
    async function loadSiteConfigFromDB() {
        const cfg = getConfig();
        applySiteConfigToDOM(true);
        tryPlayPageRefreshAudioOnce();
        if (!cfg.isConfigured) return;
        try {
            const { data } = await supaFetch('/rest/v1/sl_site_config?id=eq.main&select=config&limit=1', {
                method: 'GET',
                useAnon: true
            });
            if (Array.isArray(data) && data[0] && data[0].config) {
                state.siteConfig = mergeSiteConfig(data[0].config);
                try { localStorage.setItem(LS_SITE_CONFIG_KEY, JSON.stringify(state.siteConfig)); } catch (e) {}
                applySiteConfigToDOM(false);
                tryPlayPageRefreshAudioOnce();
                schedulePopupAdOnLoad();
            }
        } catch (e) {}
    }

    function applyAccentColorTheme(presetKey, customHex) {
        const root = document.documentElement;
        let p = ACCENT_PRESETS[presetKey] || ACCENT_PRESETS.emerald;
        if (presetKey === 'custom' && /^#[0-9a-f]{6}$/i.test(String(customHex || ''))) {
            p = { primary: customHex, bright: customHex, secondary: customHex, tertiary: '#6366f1' };
        }
        root.style.setProperty('--accent-emerald', p.primary);
        root.style.setProperty('--accent-emerald-bright', p.bright);
        root.style.setProperty('--grad-brand', `linear-gradient(135deg, ${p.primary} 0%, ${p.secondary} 55%, ${p.tertiary} 100%)`);
    }

    function renderStylishBrandName(el, rawText, isMobileCompact = false) {
        if (!el) return;
        const clean = String(rawText || 'SL Product Facts').trim().replace(/\s+/g, ' ');
        let words = clean.split(' ').filter(Boolean);
        if (isMobileCompact && words.length >= 3) {
            words = [words[0], words[words.length - 1]];
        }
        if (words.length >= 3) {
            const first = words[0];
            const mid = words.slice(1, -1).join(' ');
            const last = words[words.length - 1];
            el.innerHTML = `<span class="brand-word-sl">${escapeHtml(first)}</span><span class="brand-word-mid">${escapeHtml(mid)}</span><span class="brand-word-facts">${escapeHtml(last)}</span>`;
        } else if (words.length === 2) {
            el.innerHTML = `<span class="brand-word-sl">${escapeHtml(words[0])}</span><span class="brand-word-facts">${escapeHtml(words[1])}</span>`;
        } else {
            el.innerHTML = `<span class="brand-word-facts">${escapeHtml(clean)}</span>`;
        }
    }

    function applySiteConfigToDOM(isBoot = false) {
        const c = state.siteConfig || DEFAULT_SITE_CONFIG;
        if (isBoot && !localStorage.getItem(LS_THEME_KEY)) {
            applyTheme(c.default_theme === 'light' ? 'light' : 'dark');
        }
        applyAccentColorTheme(c.accent_preset || 'emerald', c.custom_accent_hex);

        const setTxt = (id, val) => { const el = document.getElementById(id); if (el && val !== undefined) el.textContent = val; };
        const siteName = c.site_name || 'SL Product Facts';
        renderStylishBrandName(document.getElementById('site-brand-desktop'), siteName, false);
        renderStylishBrandName(document.getElementById('site-brand-mobile'), siteName, true);
        setTxt('site-brand-badge', c.brand_badge || '1-Way API');
        setTxt('site-brand-sub', c.brand_sub || 'SL Retail Barcode Registry');
        setTxt('site-hero-pill', c.hero_pill || DEFAULT_SITE_CONFIG.hero_pill);
        setTxt('site-hero-subtitle', c.hero_subtitle || DEFAULT_SITE_CONFIG.hero_subtitle);

        const titleEl = document.getElementById('site-hero-title');
        if (titleEl) {
            const rawTitle = String(c.hero_title || DEFAULT_SITE_CONFIG.hero_title).trim();
            const words = rawTitle.split(/\s+/);
            if (words.length >= 4) {
                const lead = words.slice(0, -3).join(' ');
                const tail = words.slice(-3).join(' ');
                titleEl.innerHTML = `${escapeHtml(lead)} <span class="gradient-text">${escapeHtml(tail)}</span>`;
            } else {
                titleEl.innerHTML = `<span class="gradient-text">${escapeHtml(rawTitle)}</span>`;
            }
        }

        const searchInp = document.getElementById('search-input');
        if (searchInp) searchInp.placeholder = c.search_placeholder || DEFAULT_SITE_CONFIG.search_placeholder;

        const footerLeft = document.getElementById('site-footer-left');
        if (footerLeft) {
            footerLeft.innerHTML = `<strong style="color: var(--text-primary);">${escapeHtml(c.site_name || 'SL Product Facts')}</strong> &mdash; ${escapeHtml(c.footer_text || '')}`;
        }

        const toggleDisp = (id, show, disp = '') => {
            const el = document.getElementById(id);
            if (el) el.style.display = show ? disp : 'none';
        };
        toggleDisp('stats-grid', c.show_stats !== false);
        toggleDisp('nav-api-btn', c.show_api_btn !== false);
        toggleDisp('theme-toggle-btn', c.show_theme_toggle !== false);
        toggleDisp('search-scan-btn', c.show_scanner !== false);

        // Festival Themes Canvas & Greeting Banner
        syncFestivalThemeEngine(c.festival_themes);

        // Announcement Banner
        const annBar = document.getElementById('site-announcement-bar');
        if (annBar) {
            const ann = c.announcement || {};
            if (ann.enabled && String(ann.text || '').trim()) {
                annBar.className = `announcement-bar ${ann.style || 'info'}`;
                const ctaHtml = (ann.cta_label && ann.cta_url && /^https?:\/\//i.test(ann.cta_url))
                    ? `<a class="announcement-cta" href="${escapeHtml(ann.cta_url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(ann.cta_label)}</a>`
                    : '';
                annBar.innerHTML = `<span>${escapeHtml(ann.text)}</span>${ctaHtml}`;
                annBar.style.display = 'flex';
            } else {
                annBar.style.display = 'none';
            }
        }

        // Custom Nav Links
        const navLinksEl = document.getElementById('custom-nav-links');
        if (navLinksEl) {
            const links = (c.custom_nav_links || []).filter((l) => l && l.label && /^https?:\/\//i.test(String(l.url || '')));
            navLinksEl.innerHTML = links.map((l) =>
                `<a class="custom-nav-link" href="${escapeHtml(l.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(l.label)}</a>`
            ).join('');
        }

        // Custom Sections
        renderPublicCustomSections();

        // Populate POS Unit dropdowns
        populateUnitsSelects();
        updateAccessControlledUI();
        if (state.selectedProduct && document.getElementById('detail-modal')?.classList.contains('open')) {
            renderProductDetailModal(state.selectedProduct);
        }
    }

    function isValidHttpUrl(rawUrl) {
        return /^https?:\/\/.+/i.test(String(rawUrl || '').trim());
    }

    function safePopupAdMediaUrl(url, allowActiveBlob = false) {
        const direct = safeImageUrl(url);
        if (direct) return direct;
        const s = String(url || '').trim();
        if (allowActiveBlob && /^blob:/i.test(s) && s === state.popupAdPreviewUrl) return s;
        return '';
    }

    function normalizeSinglePopupAd(item = {}, idx = 0, allowActiveBlob = false) {
        const rawType = String(item?.cta_type || '').trim();
        const barcode = String(item?.cta_product_barcode || '').trim();
        const cta_type = (rawType === 'product' || (rawType !== 'url' && barcode)) ? 'product' : 'url';
        const parsedOrder = parseInt(item?.order, 10);
        return {
            id: String(item?.id || `ad_${idx + 1}_${Math.random().toString(36).slice(2, 6)}`),
            enabled: item?.enabled !== false,
            order: (Number.isFinite(parsedOrder) && parsedOrder >= 1) ? parsedOrder : (idx + 1),
            badge: String(item?.badge || '').trim(),
            title: String(item?.title || '').trim(),
            subtitle: String(item?.subtitle || '').trim(),
            image_url: safePopupAdMediaUrl(item?.image_url, allowActiveBlob),
            cta_type,
            cta_label: String(item?.cta_label || '').trim() || (cta_type === 'product' ? 'View Product' : 'Visit Link'),
            cta_url: String(item?.cta_url || '').trim(),
            cta_product_barcode: barcode,
            cta_product_name: String(item?.cta_product_name || '').trim(),
            delay_ms: Number.isFinite(Number(item?.delay_ms)) ? Math.min(60000, Math.max(0, parseInt(item.delay_ms, 10))) : 450,
            open_in_new_tab: item?.open_in_new_tab !== false
        };
    }

    function isPopupAdRenderable(ad = {}, allowActiveBlob = false) {
        const cleanImg = safePopupAdMediaUrl(ad.image_url, allowActiveBlob);
        const cleanTitle = String(ad.title || '').trim();
        const cleanSub = String(ad.subtitle || '').trim();
        const hasCta = ad.cta_type === 'product'
            ? Boolean(String(ad.cta_product_barcode || '').trim())
            : isValidHttpUrl(ad.cta_url);
        return Boolean(cleanImg || cleanTitle || cleanSub || hasCta);
    }

    function getSortedPopupAds(cfg = state.siteConfig, { onlyEnabled = false } = {}) {
        const c = cfg || {};
        let list = [];
        if (Array.isArray(c.popup_ads)) {
            list = c.popup_ads.map((item, idx) => normalizeSinglePopupAd(item, idx));
        } else if (c.popup_ad) {
            const leg = normalizeSinglePopupAd({ ...c.popup_ad, id: c.popup_ad.id || 'ad_1', order: 1 }, 0);
            if (isPopupAdRenderable(leg) || leg.enabled) list = [leg];
        }
        const indexed = list.map((ad, idx) => ({ ad, idx }));
        indexed.sort((a, b) => (a.ad.order - b.ad.order) || (a.idx - b.idx));
        const sorted = indexed.map((entry) => entry.ad);
        return onlyEnabled ? sorted.filter((ad) => ad.enabled && isPopupAdRenderable(ad)) : sorted;
    }

    function renderAndOpenPopupAd(adConfig, seqMeta = null, options = {}) {
        const allowBlob = Boolean(options.allowActiveBlob);
        const ad = normalizeSinglePopupAd(adConfig || {}, 0, allowBlob);
        const titleEl = document.getElementById('popup-ad-title');
        const subEl = document.getElementById('popup-ad-subtitle');
        const mediaWrap = document.getElementById('popup-ad-media-wrap');
        const imgEl = document.getElementById('popup-ad-img');
        const badgeOverlay = document.getElementById('popup-ad-badge-overlay');
        const badgeInline = document.getElementById('popup-ad-badge-inline');
        const ctaBtn = document.getElementById('popup-ad-cta-btn');
        const ctaText = document.getElementById('popup-ad-cta-text');
        const ctaIcon = document.getElementById('popup-ad-cta-icon');
        const modalEl = document.getElementById('popup-ad-modal');
        if (!modalEl) return false;

        const cleanImg = safePopupAdMediaUrl(ad.image_url, allowBlob);
        const cleanTitle = ad.title;
        const cleanSub = ad.subtitle;
        const cleanBadge = ad.badge;
        const isProductMode = ad.cta_type === 'product' && Boolean(ad.cta_product_barcode);
        const cleanUrl = (!isProductMode && isValidHttpUrl(ad.cta_url)) ? ad.cta_url : '';
        const hasCta = isProductMode || Boolean(cleanUrl);
        const cleanCtaLabel = ad.cta_label || (isProductMode ? 'View Product' : (cleanUrl ? 'Visit Link' : ''));
        const newTab = ad.open_in_new_tab !== false;

        if (!cleanImg && !cleanTitle && !cleanSub && !hasCta) {
            return false;
        }

        state.popupAdActiveAd = ad;

        if (mediaWrap && imgEl) {
            if (cleanImg) {
                imgEl.src = cleanImg;
                imgEl.style.cursor = hasCta ? 'pointer' : 'default';
                imgEl.onclick = hasCta ? (ev) => {
                    if (isProductMode) {
                        window.handlePopupAdCtaClick(ev);
                    } else {
                        window.open(cleanUrl, newTab ? '_blank' : '_self', newTab ? 'noopener,noreferrer' : '');
                        window.handlePopupAdCtaClick(ev);
                    }
                } : null;
                mediaWrap.style.display = 'flex';
            } else {
                imgEl.src = '';
                imgEl.onclick = null;
                mediaWrap.style.display = 'none';
            }
        }

        if (badgeOverlay && badgeInline) {
            if (cleanBadge && cleanImg) {
                badgeOverlay.textContent = cleanBadge;
                badgeOverlay.style.display = 'inline-block';
                badgeInline.style.display = 'none';
            } else if (cleanBadge) {
                badgeInline.textContent = cleanBadge;
                badgeInline.style.display = 'inline-block';
                badgeOverlay.style.display = 'none';
            } else {
                badgeOverlay.style.display = 'none';
                badgeInline.style.display = 'none';
            }
        }

        if (titleEl) {
            titleEl.textContent = cleanTitle;
            titleEl.style.display = cleanTitle ? 'block' : 'none';
        }
        if (subEl) {
            subEl.textContent = cleanSub;
            subEl.style.display = cleanSub ? 'block' : 'none';
        }

        if (ctaBtn && ctaText) {
            if (isProductMode) {
                ctaBtn.href = '#';
                ctaBtn.removeAttribute('target');
                ctaBtn.removeAttribute('rel');
                ctaText.textContent = cleanCtaLabel;
                if (ctaIcon) {
                    ctaIcon.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>';
                }
                ctaBtn.style.display = 'inline-flex';
            } else if (cleanUrl) {
                ctaBtn.href = cleanUrl;
                ctaBtn.target = newTab ? '_blank' : '_self';
                ctaBtn.rel = newTab ? 'noopener noreferrer' : '';
                ctaText.textContent = cleanCtaLabel;
                if (ctaIcon) {
                    ctaIcon.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>';
                }
                ctaBtn.style.display = 'inline-flex';
            } else {
                ctaBtn.style.display = 'none';
            }
        }

        window.openModal('popup-ad-modal');
        return true;
    }

    function startPopupAdQueue(queue, isPreviewMode = false) {
        if (!Array.isArray(queue) || !queue.length) return false;
        if (state.popupAdNextTimer) {
            clearTimeout(state.popupAdNextTimer);
            state.popupAdNextTimer = null;
        }
        state.popupAdQueue = queue;
        state.popupAdQueueIndex = 0;
        state.popupAdIsPreview = isPreviewMode;
        state.popupAdSuppressNextQueue = false;
        if (renderAndOpenPopupAd(queue[0], { index: 0, total: queue.length })) {
            playEventAudio('popup_ad_open');
            return true;
        }
        return false;
    }

    function onPopupAdClosedTransitionEnd() {
        if (state.popupAdSuppressNextQueue || state.popupAdIsPreview === 'single') {
            state.popupAdSuppressNextQueue = false;
            if (state.popupAdIsPreview === 'single') state.popupAdIsPreview = false;
            return;
        }
        const nextIdx = (state.popupAdQueueIndex || 0) + 1;
        if (Array.isArray(state.popupAdQueue) && nextIdx < state.popupAdQueue.length) {
            const nextAd = state.popupAdQueue[nextIdx];
            state.popupAdQueueIndex = nextIdx;
            if (state.popupAdNextTimer) clearTimeout(state.popupAdNextTimer);
            state.popupAdNextTimer = setTimeout(() => {
                state.popupAdNextTimer = null;
                if (renderAndOpenPopupAd(nextAd, { index: nextIdx, total: state.popupAdQueue.length })) {
                    playEventAudio('popup_ad_open');
                }
            }, 130);
        } else {
            state.popupAdIsPreview = false;
            state.popupAdQueue = [];
            state.popupAdQueueIndex = 0;
        }
    }

    async function openPopupAdLinkedProduct(barcode) {
        const cleanBarcode = String(barcode || '').trim();
        if (!cleanBarcode) return;
        let found = (state.products || []).find((p) => String(p.barcode || '').trim() === cleanBarcode)
            || (state.popupAdCatalogProducts || []).find((p) => String(p.barcode || '').trim() === cleanBarcode)
            || (state.adminProductsCache || []).find((p) => String(p.barcode || '').trim() === cleanBarcode)
            || null;
        if (!found || !Object.prototype.hasOwnProperty.call(found, 'description')) {
            try {
                const { data } = await supaFetch(`/rest/v1/sl_products?barcode=eq.${encodeURIComponent(cleanBarcode)}&select=*&limit=1`, {
                    method: 'GET',
                    useAnon: true
                });
                if (Array.isArray(data) && data[0]) found = data[0];
            } catch (e) {}
        }
        if (!found) {
            showToast(`Linked product (${cleanBarcode}) was not found.`, 'warn');
            return;
        }
        if (isAdminPanelPageOpen()) {
            window.closeAdminPanelPage(true);
            setRouteHash('', { replace: true });
        }
        state.selectedProduct = found;
        renderProductDetailModal(found);
        window.openModal('detail-modal');
    }

    function schedulePopupAdOnLoad() {
        if (state.siteConfig?.popup_ads_enabled === false) return;
        const queue = getSortedPopupAds(state.siteConfig, { onlyEnabled: true });
        if (!queue.length || state.popupAdShownThisLoad) return;
        if (state.popupAdTimer) {
            clearTimeout(state.popupAdTimer);
            state.popupAdTimer = null;
        }
        const firstAd = queue[0];
        const delayMs = Math.min(60000, Math.max(0, Number(firstAd.delay_ms) || 0));
        state.popupAdTimer = setTimeout(() => {
            state.popupAdTimer = null;
            if (state.popupAdShownThisLoad) return;
            if (startPopupAdQueue(queue, false)) {
                state.popupAdShownThisLoad = true;
            }
        }, delayMs);
    }

    window.closePopupAdModal = function closePopupAdModal() {
        window.closeModal('popup-ad-modal');
    };

    window.handlePopupAdCtaClick = function handlePopupAdCtaClick(event) {
        const ad = state.popupAdActiveAd;
        if (ad && ad.cta_type === 'product' && ad.cta_product_barcode) {
            if (event && typeof event.preventDefault === 'function') event.preventDefault();
            state.popupAdSuppressNextQueue = true;
            window.closeModal('popup-ad-modal');
            openPopupAdLinkedProduct(ad.cta_product_barcode);
            return false;
        }
        state.popupAdSuppressNextQueue = true;
        window.closeModal('popup-ad-modal');
        return true;
    };

    function populateUnitsSelects() {
        const units = (state.siteConfig && Array.isArray(state.siteConfig.custom_units) && state.siteConfig.custom_units.length)
            ? state.siteConfig.custom_units
            : DEFAULT_SITE_CONFIG.custom_units;
        ['f-unit', 'e-unit'].forEach((id) => {
            const sel = document.getElementById(id);
            if (!sel) return;
            const prev = sel.value || units[0];
            sel.innerHTML = units.map((u) => `<option value="${escapeHtml(u)}">${escapeHtml(u)}</option>`).join('');
            sel.value = units.includes(prev) ? prev : units[0];
            refreshPremiumSelect(sel);
        });
    }

    function renderPublicCustomSections() {
        const topEl = document.getElementById('custom-sections-top');
        const botEl = document.getElementById('custom-sections-bottom');
        const list = (state.siteConfig.custom_sections || []).filter((s) => s && s.visible !== false && s.title);

        const buildCards = (items) => items.map((s) => {
            const hasBtn = s.btn_label && s.btn_url && /^https?:\/\//i.test(s.btn_url);
            return `
                <article class="custom-section-card">
                    ${s.badge ? `<span class="custom-section-badge">${escapeHtml(s.badge)}</span>` : ''}
                    <h3>${escapeHtml(s.title)}</h3>
                    <p>${escapeHtml(s.body || '')}</p>
                    ${hasBtn ? `<div style="margin-top:auto; padding-top:6px;"><a class="btn btn-ghost btn-compact" href="${escapeHtml(s.btn_url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(s.btn_label)} &rarr;</a></div>` : ''}
                </article>
            `;
        }).join('');

        const topItems = list.filter((s) => s.placement === 'top');
        const botItems = list.filter((s) => s.placement !== 'top');

        if (topEl) {
            topEl.innerHTML = buildCards(topItems);
            topEl.style.display = topItems.length ? 'grid' : 'none';
        }
        if (botEl) {
            botEl.innerHTML = buildCards(botItems);
            botEl.style.display = botItems.length ? 'grid' : 'none';
        }
    }

    function updateAccessControlledUI() {
        const wsBtn = document.getElementById('nav-workspace-btn');
        if (wsBtn) {
            wsBtn.style.display = hasAnyWorkspaceService() ? 'inline-flex' : 'none';
        }
        const addBtn = document.getElementById('nav-add-btn');
        if (addBtn) {
            const perm = canUserAddProduct();
            addBtn.style.display = (perm.allowed || perm.reason === 'login_required') ? 'inline-flex' : 'none';
            addBtn.title = perm.reason === 'login_required' ? 'Sign in to add products' : 'Add Product';
        }
        populateCategorySelect(document.getElementById('f-category')?.value || state.categories[0] || 'General', 'f-category');
        populateCategorySelect(document.getElementById('e-category')?.value || state.categories[0] || 'General', 'e-category');
        populateBrandSelect(document.getElementById('f-brand')?.value || '', 'f-brand');
        populateBrandSelect(document.getElementById('e-brand')?.value || '', 'e-brand');

        const canAddCat = canUserAddCategory().allowed;
        const canAddBrand = canUserAddBrand().allowed;
        document.querySelectorAll('button[onclick*="toggleNewCategoryInput(true"]').forEach((b) => {
            b.style.display = canAddCat ? 'inline-flex' : 'none';
        });
        document.querySelectorAll('button[onclick*="toggleNewBrandInput(true"]').forEach((b) => {
            b.style.display = canAddBrand ? 'inline-flex' : 'none';
        });

        const exportPerm = canUserExportExcel();
        const showExportBtn = exportPerm.allowed || exportPerm.reason === 'login_required';
        ['catalog-export-excel-btn', 'admin-export-excel-btn'].forEach((id) => {
            const btn = document.getElementById(id);
            if (!btn) return;
            btn.style.display = showExportBtn ? 'inline-flex' : 'none';
            btn.title = exportPerm.reason === 'login_required'
                ? 'Sign in to download Rupix Pro Excel template'
                : 'Download all database products in Rupix Pro Excel upload template (.xlsx)';
        });

        updateZoomDownloadButton();
        updateDirectoryActionButtons();
    }

    // ================= FULL MULTI-TAB ADMIN WEB PAGE CONTROLLER =================
    function isAdminPanelPageOpen() {
        return document.body.classList.contains('admin-page-active');
    }

    window.closeAdminPanelPage = function closeAdminPanelPage(skipHash = false) {
        const shouldSkipHash = typeof skipHash === 'object' ? Boolean(skipHash?.skipHistory) : Boolean(skipHash);
        if (!shouldSkipHash) closeAllOpenModalsOnRouteExit();
        document.body.classList.remove('admin-page-active');
        const page = document.getElementById('admin-panel-page');
        if (page) page.style.display = 'none';
        if (state.festivalDraft) {
            Object.values(state.pendingFestivalCustomFiles || {}).forEach((item) => {
                if (item?.previewUrl && item.previewUrl.startsWith('blob:')) {
                    try { URL.revokeObjectURL(item.previewUrl); } catch (e) {}
                }
            });
            state.pendingFestivalCustomFiles = {};
            state.festivalDraft = null;
            syncFestivalThemeEngine(state.siteConfig?.festival_themes);
        }
        if (!shouldSkipHash && window.location.hash.toLowerCase().startsWith('#admin')) {
            navigateBackToHomeRoute();
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
        if (!shouldSkipHash) setTimeout(() => focusHomeSearchInput(), 60);
    };

    window.openAdminPanelModal = async function openAdminPanelModal(initialTab = null) {
        if (!state.adminSession?.token) {
            openSecretAdminGate();
            return;
        }
        if (document.body.classList.contains('brands-page-active')) {
            window.closeBrandsPage(true);
        }
        if (isProfilePageOpen()) {
            window.closeProfilePage(true);
        }
        const adm = state.adminSession.admin || {};
        const ident = document.getElementById('admin-shell-identity');
        if (ident) {
            ident.textContent = `${adm.display_name || adm.username} (@${adm.username}) • ${adm.role_label || 'Admin'}`;
        }

        const tabs = getVisibleAdminTabs();
        if (!tabs.length) {
            showToast('No management services are enabled for this account.', 'warn');
            return;
        }
        if (initialTab && tabs.some((t) => t.key === initialTab)) {
            state.adminPanelTab = initialTab;
        } else if (!tabs.some((t) => t.key === state.adminPanelTab)) {
            state.adminPanelTab = tabs[0].key;
        }

        renderAdminSidebar();
        const page = document.getElementById('admin-panel-page');
        if (page) page.style.display = 'flex';
        document.body.classList.add('admin-page-active');
        setRouteHash(`#admin/${state.adminPanelTab || 'overview'}`);
        window.scrollTo({ top: 0, behavior: 'instant' });
        if (hasAdminService('reports_manage') && state.adminPanelTab !== 'products') {
            loadAdminReportsList().catch(() => {});
        }
        await renderActiveAdminPane();
    };

    function getVisibleAdminTabs() {
        const adm = state.adminSession?.admin || {};
        const isSuper = Boolean(adm.is_super_admin);
        const canTaxTab = hasAdminService('tab_taxonomy') || hasAdminService('category_edit') || hasAdminService('category_delete') || hasAdminService('brand_edit') || hasAdminService('brand_delete');
        const canProdTab = hasAdminService('tab_products') || hasAdminService('reports_manage') || hasAdminService('product_verify') || hasAdminService('product_delete');
        const allTabs = [
            { key: 'overview', label: 'Overview', show: isSuper || hasAdminService('tab_overview') },
            { key: 'access', label: 'Access Rules', show: isSuper },
            { key: 'taxonomy', label: 'Categories & Brands', show: isSuper || canTaxTab },
            { key: 'products', label: 'Products & Reports', show: isSuper || canProdTab },
            { key: 'customizer', label: 'Site Customizer', show: isSuper },
            { key: 'popup_ad', label: 'Popup Ad', show: isSuper || hasAdminService('tab_popup_ad') },
            { key: 'festival_themes', label: 'Festival Themes', show: isSuper || hasAdminService('tab_festival_themes') },
            { key: 'sound_effects', label: 'Sound & Music', show: isSuper || hasAdminService('tab_sound_effects') },
            { key: 'admins', label: 'Admin Users', show: isSuper },
            { key: 'security', label: 'Super Admin Login', show: isSuper }
        ];
        return allTabs.filter((t) => t.show);
    }

    function renderAdminSidebar() {
        const sidebar = document.getElementById('admin-sidebar-tabs');
        if (!sidebar) return;
        const tabs = getVisibleAdminTabs();
        const pendingReports = (state.adminReportsCache || []).filter((r) => r.status === 'pending').length;
        sidebar.innerHTML = tabs.map((t) => {
            const active = state.adminPanelTab === t.key ? 'active' : '';
            const badge = (t.key === 'products' && pendingReports > 0)
                ? `<span class="admin-nav-badge">${pendingReports}</span>`
                : '';
            return `<button type="button" class="admin-nav-btn ${active}" onclick="switchAdminPanelTab('${t.key}')"><span>${escapeHtml(t.label)}</span>${badge}</button>`;
        }).join('');
    }

    window.switchAdminPanelTab = async function switchAdminPanelTab(tabKey) {
        const tabs = getVisibleAdminTabs();
        const allowed = tabs.some((t) => t.key === tabKey);
        state.adminPanelTab = allowed ? tabKey : (tabs[0]?.key || 'overview');
        setRouteHash(`#admin/${state.adminPanelTab}`, { replace: true });
        renderAdminSidebar();
        await renderActiveAdminPane();
    };

    async function renderActiveAdminPane() {
        const pane = document.getElementById('admin-main-pane');
        if (!pane) return;
        const visible = getVisibleAdminTabs();
        if (!visible.some((t) => t.key === state.adminPanelTab)) {
            if (!visible.length) {
                pane.innerHTML = '<div class="admin-card-box" style="text-align:center; color:var(--text-muted);">No Admin Panel tabs are enabled for this account.</div>';
                return;
            }
            state.adminPanelTab = visible[0].key;
            renderAdminSidebar();
        }
        pane.innerHTML = '<div class="admin-pane-enter"><div class="skeleton" style="height:180px;"></div></div>';

        const tab = state.adminPanelTab;
        if (tab === 'overview') return renderAdminOverviewPane(pane);
        if (tab === 'access' && state.adminSession?.admin?.is_super_admin) return renderAdminAccessPane(pane);
        if (tab === 'taxonomy') return renderAdminTaxonomyPane(pane);
        if (tab === 'products') return renderAdminProductsPane(pane);
        if (tab === 'customizer' && state.adminSession?.admin?.is_super_admin) return renderAdminCustomizerPane(pane);
        if (tab === 'popup_ad') return renderAdminPopupAdPane(pane);
        if (tab === 'festival_themes') return renderAdminFestivalThemesPane(pane);
        if (tab === 'sound_effects') return renderAdminSoundEffectsPane(pane);
        if (tab === 'admins' && state.adminSession?.admin?.is_super_admin) return renderAdminUsersPane(pane);
        if (tab === 'security') return renderAdminSecurityPane(pane);
    }

    async function renderAdminOverviewPane(pane) {
        await loadCategoriesFromDB();
        const c = state.siteConfig;
        const audLabel = (aud) => (
            aud === 'admin_only' ? 'Admin Users Only' :
            aud === 'logged_in' ? 'Logged-in Users Only' :
            aud === 'guest_only' ? 'Unlogged Guest Users Only' :
            'All Users (Login + Guests)'
        );
        pane.innerHTML = `
            <div class="admin-pane-enter">
                <div class="admin-section-head">
                    <div>
                        <h3>Control Center Overview</h3>
                        <p>Live status of SL Product Facts, access rules, and taxonomy counts.</p>
                    </div>
                    <button type="button" class="btn btn-ghost btn-compact" onclick="refreshAll(); renderActiveAdminPane();">Refresh Data</button>
                </div>

                <div class="admin-kpi-grid">
                    <div class="admin-kpi-card"><small>Products Loaded</small><strong>${document.getElementById('stat-total')?.textContent || '—'}</strong></div>
                    <div class="admin-kpi-card"><small>Categories</small><strong>${state.categories.length}</strong></div>
                    <div class="admin-kpi-card"><small>Brands</small><strong>${state.brands.length}</strong></div>
                    <div class="admin-kpi-card"><small>Custom Blocks</small><strong>${(c.custom_sections || []).length}</strong></div>
                </div>

                <div class="admin-card-box">
                    <h4>Current Public Permissions</h4>
                    <div class="admin-list-stack">
                        <div class="admin-row-card">
                            <div class="admin-row-main">
                                <div class="admin-row-title">Product Add <span class="badge ${c.allow_product_add !== false ? 'badge-verified' : 'badge-source'}">${c.allow_product_add !== false ? 'ON' : 'OFF'}</span></div>
                                <div class="admin-row-sub">Enabled for: <strong>${escapeHtml(audLabel(c.product_add_audience))}</strong></div>
                            </div>
                            <button type="button" class="btn btn-ghost btn-compact" onclick="switchAdminPanelTab('access')">Configure</button>
                        </div>
                        <div class="admin-row-card">
                            <div class="admin-row-main">
                                <div class="admin-row-title">Product Edit <span class="badge ${c.allow_product_edit !== false ? 'badge-verified' : 'badge-source'}">${c.allow_product_edit !== false ? 'ON' : 'OFF'}</span></div>
                                <div class="admin-row-sub">Enabled for: <strong>${escapeHtml(audLabel(c.product_edit_audience))}</strong></div>
                            </div>
                            <button type="button" class="btn btn-ghost btn-compact" onclick="switchAdminPanelTab('access')">Configure</button>
                        </div>
                        <div class="admin-row-card">
                            <div class="admin-row-main">
                                <div class="admin-row-title">Category Add (+ New &amp; Directory) <span class="badge ${c.allow_inline_category_add !== false ? 'badge-verified' : 'badge-source'}">${c.allow_inline_category_add !== false ? 'ON' : 'OFF'}</span></div>
                                <div class="admin-row-sub">Enabled for: <strong>${escapeHtml(audLabel(c.category_add_audience || 'all'))}</strong></div>
                            </div>
                            <button type="button" class="btn btn-ghost btn-compact" onclick="switchAdminPanelTab('access')">Configure</button>
                        </div>
                        <div class="admin-row-card">
                            <div class="admin-row-main">
                                <div class="admin-row-title">Category Edit <span class="badge ${c.allow_category_edit !== false ? 'badge-verified' : 'badge-source'}">${c.allow_category_edit !== false ? 'ON' : 'OFF'}</span></div>
                                <div class="admin-row-sub">Enabled for: <strong>${escapeHtml(audLabel(c.category_edit_audience || 'admin_only'))}</strong></div>
                            </div>
                            <button type="button" class="btn btn-ghost btn-compact" onclick="switchAdminPanelTab('access')">Configure</button>
                        </div>
                        <div class="admin-row-card">
                            <div class="admin-row-main">
                                <div class="admin-row-title">Brand Add (+ New &amp; Directory) <span class="badge ${c.allow_inline_brand_add !== false ? 'badge-verified' : 'badge-source'}">${c.allow_inline_brand_add !== false ? 'ON' : 'OFF'}</span></div>
                                <div class="admin-row-sub">Enabled for: <strong>${escapeHtml(audLabel(c.brand_add_audience || 'all'))}</strong></div>
                            </div>
                            <button type="button" class="btn btn-ghost btn-compact" onclick="switchAdminPanelTab('access')">Configure</button>
                        </div>
                        <div class="admin-row-card">
                            <div class="admin-row-main">
                                <div class="admin-row-title">Brand Edit &amp; Logos <span class="badge ${c.allow_brand_edit !== false ? 'badge-verified' : 'badge-source'}">${c.allow_brand_edit !== false ? 'ON' : 'OFF'}</span></div>
                                <div class="admin-row-sub">Enabled for: <strong>${escapeHtml(audLabel(c.brand_edit_audience || 'admin_only'))}</strong></div>
                            </div>
                            <button type="button" class="btn btn-ghost btn-compact" onclick="switchAdminPanelTab('access')">Configure</button>
                        </div>
                        <div class="admin-row-card">
                            <div class="admin-row-main">
                                <div class="admin-row-title">Product Added By &amp; Time <span class="badge ${c.show_added_info !== false ? 'badge-verified' : 'badge-source'}">${c.show_added_info !== false ? 'ON' : 'OFF'}</span></div>
                                <div class="admin-row-sub">Visible to: <strong>${escapeHtml(audLabel(c.added_info_audience || 'all'))}</strong></div>
                            </div>
                            <button type="button" class="btn btn-ghost btn-compact" onclick="switchAdminPanelTab('access')">Configure</button>
                        </div>
                        <div class="admin-row-card">
                            <div class="admin-row-main">
                                <div class="admin-row-title">Rupix Pro Excel Download <span class="badge ${c.allow_excel_export !== false ? 'badge-verified' : 'badge-source'}">${c.allow_excel_export !== false ? 'ON' : 'OFF'}</span></div>
                                <div class="admin-row-sub">Enabled for: <strong>${escapeHtml(audLabel(c.excel_export_audience || 'all'))}</strong></div>
                            </div>
                            <button type="button" class="btn btn-ghost btn-compact" onclick="switchAdminPanelTab('access')">Configure</button>
                        </div>
                        <div class="admin-row-card">
                            <div class="admin-row-main">
                                <div class="admin-row-title">Barcode &amp; Photo PNG Download <span class="badge ${c.allow_zoom_png_download !== false ? 'badge-verified' : 'badge-source'}">${c.allow_zoom_png_download !== false ? 'ON' : 'OFF'}</span></div>
                                <div class="admin-row-sub">Enabled for: <strong>${escapeHtml(audLabel(c.zoom_png_download_audience || 'all'))}</strong></div>
                            </div>
                            <button type="button" class="btn btn-ghost btn-compact" onclick="switchAdminPanelTab('access')">Configure</button>
                        </div>
                        ${(state.adminSession?.admin?.is_super_admin || hasAdminService('tab_popup_ad')) ? (() => {
                            const masterOn = c.popup_ads_enabled !== false;
                            const allAds = getSortedPopupAds(c);
                            const activeAds = allAds.filter((item) => item.enabled && isPopupAdRenderable(item));
                            const firstActive = activeAds[0] || allAds[0];
                            const badgeCls = (masterOn && activeAds.length) ? 'badge-verified' : 'badge-source';
                            const badgeTxt = !masterOn ? 'MASTER OFF' : (activeAds.length ? `${activeAds.length} ACTIVE` : 'OFF');
                            return `
                            <div class="admin-row-card">
                                <div class="admin-row-main">
                                    <div class="admin-row-title">Startup Popup Ads Queue <span class="badge ${badgeCls}">${badgeTxt}</span></div>
                                    <div class="admin-row-sub">${allAds.length ? `${allAds.length} ad(s) configured (Order 1→${allAds.length}) • ${activeAds.length} enabled • First: ${escapeHtml(firstActive?.title || (firstActive?.image_url ? 'Image Ad' : 'Configured Ad'))}` : 'No popup ads configured yet'}</div>
                                </div>
                                <button type="button" class="btn btn-ghost btn-compact" onclick="switchAdminPanelTab('popup_ad')">Configure</button>
                            </div>`;
                        })() : ''}
                        ${(state.adminSession?.admin?.is_super_admin || hasAdminService('tab_festival_themes')) ? (() => {
                                const ft = c.festival_themes || {};
                                const builtInCount = (ft.active_themes || []).length;
                                const customOn = Boolean(ft.custom_enabled && (ft.custom_images || []).length);
                                const totalOn = builtInCount + (customOn ? 1 : 0);
                                const subParts = (ft.active_themes || []).map((k) => FESTIVAL_THEMES_META.find((m) => m.key === k)?.name || k);
                                if (customOn) subParts.push(`Custom PNG/Icons (${ft.custom_images.length})`);
                                return `
                                <div class="admin-row-card">
                                    <div class="admin-row-main">
                                        <div class="admin-row-title">Festival Themes &amp; Custom Icons <span class="badge ${ft.enabled && totalOn ? 'badge-verified' : 'badge-source'}">${ft.enabled && totalOn ? `${totalOn} ACTIVE` : 'OFF'}</span></div>
                                        <div class="admin-row-sub">${subParts.length ? `Active: ${escapeHtml(subParts.join(', '))}` : 'Christmas snow, Awurudu sweets, Vesak lanterns &amp; custom PNG uploads'}</div>
                                    </div>
                                    <button type="button" class="btn btn-ghost btn-compact" onclick="switchAdminPanelTab('festival_themes')">Configure</button>
                                </div>`;
                            })() : ''}
                        ${(state.adminSession?.admin?.is_super_admin || hasAdminService('tab_sound_effects')) ? `
                            <div class="admin-row-card">
                                <div class="admin-row-main">
                                    <div class="admin-row-title">Sound &amp; Music Clips <span class="badge ${c.audio_effects?.enabled !== false ? 'badge-verified' : 'badge-source'}">${c.audio_effects?.enabled !== false ? 'ON' : 'OFF'}</span></div>
                                    <div class="admin-row-sub">${AUDIO_EVENTS_META.filter((ev) => safeAudioUrl(c.audio_effects?.tracks?.[ev.key]?.url)).length} / ${AUDIO_EVENTS_META.length} MP3 tracks configured</div>
                                </div>
                                <button type="button" class="btn btn-ghost btn-compact" onclick="switchAdminPanelTab('sound_effects')">Configure</button>
                            </div>
                        ` : ''}
                    </div>
                </div>

                <div class="admin-card-box">
                    <h4>Supabase Google Sign-In Setup Checklist</h4>
                    <p style="margin:0; font-size:0.82rem; color:var(--text-secondary); line-height:1.6;">
                        1. Run <code>sl-product-facts/supabase-admin-auth.sql</code> once in Supabase SQL Editor.<br>
                        2. In Supabase Dashboard &rarr; <strong>Authentication &rarr; Providers &rarr; Google</strong>, enable Google and add your OAuth Client ID/Secret.<br>
                        3. Under <strong>Authentication &rarr; URL Configuration</strong>, add your hosted website URL to <strong>Redirect URLs</strong>.
                    </p>
                </div>
            </div>
        `;
    }

    function renderAdminAccessPane(pane) {
        const c = state.siteConfig;
        pane.innerHTML = `
            <div class="admin-pane-enter">
                <div class="admin-section-head">
                    <div>
                        <h3>Product Add &amp; Edit Access Rules</h3>
                        <p>Control whether visitors can add or edit products, and choose who gets access.</p>
                    </div>
                    <div class="admin-head-actions">
                        <button type="button" class="btn btn-primary btn-compact" id="save-access-btn" onclick="document.getElementById('admin-access-form')?.requestSubmit()">Save Access Rules</button>
                    </div>
                </div>

                <form id="admin-access-form" onsubmit="saveAdminAccessRules(event)" class="admin-list-stack">
                    <div class="admin-card-box">
                        <h4>1. Product Add Controls</h4>
                        <label class="admin-switch-row" for="cfg-allow-add" style="margin-bottom:12px;">
                            <span>
                                <strong>Enable Product Add</strong>
                                <small>Turn OFF to disable public product additions completely (Admins can still add)</small>
                            </span>
                            <span class="sl-switch">
                                <input type="checkbox" id="cfg-allow-add" ${c.allow_product_add !== false ? 'checked' : ''} />
                                <span class="sl-switch-slider"></span>
                            </span>
                        </label>
                        <div class="form-group">
                            <label for="cfg-add-audience">Who can Add Products?</label>
                            <select id="cfg-add-audience" class="form-control">
                                <option value="all" ${c.product_add_audience === 'all' ? 'selected' : ''}>Both (Login Users + New / Unlogged Users)</option>
                                <option value="logged_in" ${c.product_add_audience === 'logged_in' ? 'selected' : ''}>Logged-in Users Only</option>
                                <option value="guest_only" ${c.product_add_audience === 'guest_only' ? 'selected' : ''}>New / Unlogged Users Only (Guests)</option>
                                <option value="admin_only" ${c.product_add_audience === 'admin_only' ? 'selected' : ''}>Admin Users Only</option>
                            </select>
                        </div>
                    </div>

                    <div class="admin-card-box">
                        <h4>2. Product Edit Controls</h4>
                        <label class="admin-switch-row" for="cfg-allow-edit" style="margin-bottom:12px;">
                            <span>
                                <strong>Enable Product Edit</strong>
                                <small>Turn OFF to block all user edits across the catalog (Admins can still edit)</small>
                            </span>
                            <span class="sl-switch">
                                <input type="checkbox" id="cfg-allow-edit" ${c.allow_product_edit !== false ? 'checked' : ''} />
                                <span class="sl-switch-slider"></span>
                            </span>
                        </label>
                        <div class="form-group">
                            <label for="cfg-edit-audience">Who can Edit Products?</label>
                            <select id="cfg-edit-audience" class="form-control">
                                <option value="all" ${c.product_edit_audience === 'all' ? 'selected' : ''}>Both (Login Users + New / Unlogged Users)</option>
                                <option value="logged_in" ${c.product_edit_audience === 'logged_in' ? 'selected' : ''}>Logged-in Users Only</option>
                                <option value="guest_only" ${c.product_edit_audience === 'guest_only' ? 'selected' : ''}>New / Unlogged Users Only (Guests)</option>
                                <option value="admin_only" ${c.product_edit_audience === 'admin_only' ? 'selected' : ''}>Admin Users Only</option>
                            </select>
                        </div>
                    </div>

                    <div class="admin-card-box">
                        <h4>3. Category Add &amp; Edit Controls</h4>
                        <label class="admin-switch-row" for="cfg-inline-cat" style="margin-bottom:12px;">
                            <span>
                                <strong>Enable Category Add</strong>
                                <small>Shows "+ New" in Add/Edit Product and "+ Add Category" in Directory</small>
                            </span>
                            <span class="sl-switch">
                                <input type="checkbox" id="cfg-inline-cat" ${c.allow_inline_category_add !== false ? 'checked' : ''} />
                                <span class="sl-switch-slider"></span>
                            </span>
                        </label>
                        <div class="form-group" style="margin-bottom:14px;">
                            <label for="cfg-cat-add-audience">Who can Add Categories?</label>
                            <select id="cfg-cat-add-audience" class="form-control">
                                <option value="all" ${(c.category_add_audience || 'all') === 'all' ? 'selected' : ''}>Both (Login Users + New / Unlogged Users)</option>
                                <option value="logged_in" ${c.category_add_audience === 'logged_in' ? 'selected' : ''}>Logged-in Users Only</option>
                                <option value="guest_only" ${c.category_add_audience === 'guest_only' ? 'selected' : ''}>New / Unlogged Users Only (Guests)</option>
                                <option value="admin_only" ${c.category_add_audience === 'admin_only' ? 'selected' : ''}>Admin Users Only</option>
                            </select>
                        </div>

                        <label class="admin-switch-row" for="cfg-allow-cat-edit" style="margin-bottom:12px;">
                            <span>
                                <strong>Enable Category Edit</strong>
                                <small>Allow renaming categories and customizing short filter labels</small>
                            </span>
                            <span class="sl-switch">
                                <input type="checkbox" id="cfg-allow-cat-edit" ${c.allow_category_edit !== false ? 'checked' : ''} />
                                <span class="sl-switch-slider"></span>
                            </span>
                        </label>
                        <div class="form-group">
                            <label for="cfg-cat-edit-audience">Who can Edit Categories?</label>
                            <select id="cfg-cat-edit-audience" class="form-control">
                                <option value="all" ${c.category_edit_audience === 'all' ? 'selected' : ''}>Both (Login Users + New / Unlogged Users)</option>
                                <option value="logged_in" ${c.category_edit_audience === 'logged_in' ? 'selected' : ''}>Logged-in Users Only</option>
                                <option value="guest_only" ${c.category_edit_audience === 'guest_only' ? 'selected' : ''}>New / Unlogged Users Only (Guests)</option>
                                <option value="admin_only" ${(c.category_edit_audience || 'admin_only') === 'admin_only' ? 'selected' : ''}>Admin Users Only</option>
                            </select>
                        </div>
                    </div>

                    <div class="admin-card-box">
                        <h4>4. Brand Add, Edit &amp; Logo Controls</h4>
                        <label class="admin-switch-row" for="cfg-inline-brand" style="margin-bottom:12px;">
                            <span>
                                <strong>Enable Brand Add</strong>
                                <small>Shows "+ New" in Add/Edit Product and "+ Add Brand" in Directory</small>
                            </span>
                            <span class="sl-switch">
                                <input type="checkbox" id="cfg-inline-brand" ${c.allow_inline_brand_add !== false ? 'checked' : ''} />
                                <span class="sl-switch-slider"></span>
                            </span>
                        </label>
                        <div class="form-group" style="margin-bottom:14px;">
                            <label for="cfg-brand-add-audience">Who can Add Brands?</label>
                            <select id="cfg-brand-add-audience" class="form-control">
                                <option value="all" ${(c.brand_add_audience || 'all') === 'all' ? 'selected' : ''}>Both (Login Users + New / Unlogged Users)</option>
                                <option value="logged_in" ${c.brand_add_audience === 'logged_in' ? 'selected' : ''}>Logged-in Users Only</option>
                                <option value="guest_only" ${c.brand_add_audience === 'guest_only' ? 'selected' : ''}>New / Unlogged Users Only (Guests)</option>
                                <option value="admin_only" ${c.brand_add_audience === 'admin_only' ? 'selected' : ''}>Admin Users Only</option>
                            </select>
                        </div>

                        <label class="admin-switch-row" for="cfg-allow-brand-edit" style="margin-bottom:12px;">
                            <span>
                                <strong>Enable Brand Edit / Logo</strong>
                                <small>Allow renaming brands and uploading/removing brand logos (Admins with Edit Brands access can always edit)</small>
                            </span>
                            <span class="sl-switch">
                                <input type="checkbox" id="cfg-allow-brand-edit" ${c.allow_brand_edit !== false ? 'checked' : ''} />
                                <span class="sl-switch-slider"></span>
                            </span>
                        </label>
                        <div class="form-group">
                            <label for="cfg-brand-edit-audience">Who can Edit Brands &amp; Logos?</label>
                            <select id="cfg-brand-edit-audience" class="form-control">
                                <option value="all" ${c.brand_edit_audience === 'all' ? 'selected' : ''}>Both (Login Users + New / Unlogged Users)</option>
                                <option value="logged_in" ${c.brand_edit_audience === 'logged_in' ? 'selected' : ''}>Logged-in Users Only</option>
                                <option value="guest_only" ${c.brand_edit_audience === 'guest_only' ? 'selected' : ''}>New / Unlogged Users Only (Guests)</option>
                                <option value="admin_only" ${(c.brand_edit_audience || 'admin_only') === 'admin_only' ? 'selected' : ''}>Admin Users Only</option>
                            </select>
                        </div>
                    </div>

                    <div class="admin-card-box">
                        <h4>5. Issue Reports</h4>
                        <div class="admin-list-stack">
                            <label class="admin-switch-row" for="cfg-login-report">
                                <span>
                                    <strong>Require Google Login for Issue Reports</strong>
                                    <small>Only signed-in users can submit correction reports</small>
                                </span>
                                <span class="sl-switch">
                                    <input type="checkbox" id="cfg-login-report" ${c.require_login_for_report === true ? 'checked' : ''} />
                                    <span class="sl-switch-slider"></span>
                                </span>
                            </label>
                        </div>
                    </div>

                    <div class="admin-card-box">
                        <h4>6. Product Contributor &amp; Date/Time Details</h4>
                        <label class="admin-switch-row" for="cfg-show-added-info" style="margin-bottom:12px;">
                            <span>
                                <strong>Show Added By &amp; Date/Time</strong>
                                <small>Displays who added the product (First Name / Guest) and when inside the product detail modal</small>
                            </span>
                            <span class="sl-switch">
                                <input type="checkbox" id="cfg-show-added-info" ${c.show_added_info !== false ? 'checked' : ''} />
                                <span class="sl-switch-slider"></span>
                            </span>
                        </label>
                        <div class="form-group">
                            <label for="cfg-added-info-audience">Who can see Added By &amp; Date/Time?</label>
                            <select id="cfg-added-info-audience" class="form-control">
                                <option value="all" ${(c.added_info_audience || 'all') === 'all' ? 'selected' : ''}>Both (Login Users + New / Unlogged Users)</option>
                                <option value="logged_in" ${c.added_info_audience === 'logged_in' ? 'selected' : ''}>Logged-in Users Only</option>
                                <option value="guest_only" ${c.added_info_audience === 'guest_only' ? 'selected' : ''}>New / Unlogged Users Only (Guests)</option>
                                <option value="admin_only" ${c.added_info_audience === 'admin_only' ? 'selected' : ''}>Admin Users Only</option>
                            </select>
                        </div>
                    </div>

                    <div class="admin-card-box">
                        <h4>7. Rupix Pro Excel Template Download</h4>
                        <label class="admin-switch-row" for="cfg-allow-excel-export" style="margin-bottom:12px;">
                            <span>
                                <strong>Enable Product Excel Download</strong>
                                <small>Allow downloading all database products auto-filled in the Rupix Pro upload template (.xlsx)</small>
                            </span>
                            <span class="sl-switch">
                                <input type="checkbox" id="cfg-allow-excel-export" ${c.allow_excel_export !== false ? 'checked' : ''} />
                                <span class="sl-switch-slider"></span>
                            </span>
                        </label>
                        <div class="form-group">
                            <label for="cfg-excel-export-audience">Who can Download the Product Excel File?</label>
                            <select id="cfg-excel-export-audience" class="form-control">
                                <option value="all" ${(c.excel_export_audience || 'all') === 'all' ? 'selected' : ''}>Both (Login Users + New / Unlogged Users)</option>
                                <option value="logged_in" ${c.excel_export_audience === 'logged_in' ? 'selected' : ''}>Logged-in Users Only</option>
                                <option value="guest_only" ${c.excel_export_audience === 'guest_only' ? 'selected' : ''}>New / Unlogged Users Only (Guests)</option>
                                <option value="admin_only" ${c.excel_export_audience === 'admin_only' ? 'selected' : ''}>Admin Users Only</option>
                            </select>
                        </div>
                    </div>

                    <div class="admin-card-box">
                        <h4>8. Full-View Barcode &amp; Photo PNG Download</h4>
                        <label class="admin-switch-row" for="cfg-allow-zoom-png-download" style="margin-bottom:12px;">
                            <span>
                                <strong>Enable Barcode &amp; Photo PNG Download</strong>
                                <small>Shows a Download PNG button inside the full-view preview modal for barcodes and product photos</small>
                            </span>
                            <span class="sl-switch">
                                <input type="checkbox" id="cfg-allow-zoom-png-download" ${c.allow_zoom_png_download !== false ? 'checked' : ''} />
                                <span class="sl-switch-slider"></span>
                            </span>
                        </label>
                        <div class="form-group">
                            <label for="cfg-zoom-png-download-audience">Who can Download Barcode &amp; Photo PNGs?</label>
                            <select id="cfg-zoom-png-download-audience" class="form-control">
                                <option value="all" ${(c.zoom_png_download_audience || 'all') === 'all' ? 'selected' : ''}>Both (Login Users + New / Unlogged Users)</option>
                                <option value="logged_in" ${c.zoom_png_download_audience === 'logged_in' ? 'selected' : ''}>Logged-in Users Only</option>
                                <option value="guest_only" ${c.zoom_png_download_audience === 'guest_only' ? 'selected' : ''}>New / Unlogged Users Only (Guests)</option>
                                <option value="admin_only" ${c.zoom_png_download_audience === 'admin_only' ? 'selected' : ''}>Admin Users Only</option>
                            </select>
                        </div>
                    </div>
                </form>
            </div>
        `;
        pane.querySelectorAll('select.form-control').forEach(initPremiumSelect);
    }

    window.saveAdminAccessRules = async function saveAdminAccessRules(e) {
        e.preventDefault();
        const btn = document.getElementById('save-access-btn');
        if (btn) { btn.disabled = true; btn.textContent = 'Saving...'; }
        try {
            const patch = {
                allow_product_add: Boolean(document.getElementById('cfg-allow-add')?.checked),
                product_add_audience: document.getElementById('cfg-add-audience')?.value || 'all',
                allow_product_edit: Boolean(document.getElementById('cfg-allow-edit')?.checked),
                product_edit_audience: document.getElementById('cfg-edit-audience')?.value || 'all',
                allow_inline_category_add: Boolean(document.getElementById('cfg-inline-cat')?.checked),
                category_add_audience: document.getElementById('cfg-cat-add-audience')?.value || 'all',
                allow_category_edit: Boolean(document.getElementById('cfg-allow-cat-edit')?.checked),
                category_edit_audience: document.getElementById('cfg-cat-edit-audience')?.value || 'admin_only',
                allow_inline_brand_add: Boolean(document.getElementById('cfg-inline-brand')?.checked),
                brand_add_audience: document.getElementById('cfg-brand-add-audience')?.value || 'all',
                allow_brand_edit: Boolean(document.getElementById('cfg-allow-brand-edit')?.checked),
                brand_edit_audience: document.getElementById('cfg-brand-edit-audience')?.value || 'admin_only',
                require_login_for_report: Boolean(document.getElementById('cfg-login-report')?.checked),
                show_added_info: Boolean(document.getElementById('cfg-show-added-info')?.checked),
                added_info_audience: document.getElementById('cfg-added-info-audience')?.value || 'all',
                allow_excel_export: Boolean(document.getElementById('cfg-allow-excel-export')?.checked),
                excel_export_audience: document.getElementById('cfg-excel-export-audience')?.value || 'all',
                allow_zoom_png_download: Boolean(document.getElementById('cfg-allow-zoom-png-download')?.checked),
                zoom_png_download_audience: document.getElementById('cfg-zoom-png-download-audience')?.value || 'all'
            };
            await saveSiteConfigPatch(patch);
            updateZoomDownloadButton();
            if (state.selectedProduct && document.getElementById('detail-modal')?.classList.contains('open')) {
                renderProductDetailModal(state.selectedProduct);
            }
            showToast('Access rules saved globally!');
        } catch (err) {
            showToast(`Save failed: ${err.message}`, 'error');
        } finally {
            if (btn) { btn.disabled = false; btn.textContent = 'Save Access Rules'; }
        }
    };

    async function saveSiteConfigPatch(patch) {
        const { data: res } = await supaFetch('/rest/v1/rpc/admin_save_site_config', {
            method: 'POST',
            useAnon: true,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                p_token: state.adminSession.token,
                p_config: patch
            })
        });
        if (!res || !res.ok) {
            throw new Error((res && res.message) || 'Failed to save configuration');
        }
        state.siteConfig = mergeSiteConfig(res.config || { ...state.siteConfig, ...patch });
        try { localStorage.setItem(LS_SITE_CONFIG_KEY, JSON.stringify(state.siteConfig)); } catch (e) {}
        applySiteConfigToDOM(false);
    }

    // ================= CATEGORIES & BRANDS MANAGER (WITH PROTECTED DELETE & SEARCH) =================
    function renderAdminTaxonomyRows() {
        const box = document.getElementById('admin-taxonomy-list');
        if (!box) return;
        const isCats = state.adminTaxSubTab === 'categories';
        const items = isCats ? state.categories : state.brands;
        const countsMap = isCats ? state.taxonomyCounts.categories : state.taxonomyCounts.brands;
        const rawSearch = String(state.adminTaxSearch || '').trim();
        const q = getLiveFilterQuery(rawSearch, 2).toLowerCase();

        const filtered = items
            .map((name, idx) => ({ name, idx }))
            .filter(({ name }) => {
                if (!q) return true;
                const shortLbl = isCats ? (state.categoryShortLabels[name] || '') : '';
                return name.toLowerCase().includes(q) || shortLbl.toLowerCase().includes(q);
            });

        const clearBtn = document.getElementById('admin-tax-search-clear');
        if (clearBtn) clearBtn.style.display = rawSearch ? 'inline-flex' : 'none';

        if (!filtered.length) {
            box.innerHTML = `<div class="admin-card-box" style="grid-column: 1 / -1; text-align:center; color:var(--text-muted); padding:24px;">No ${isCats ? 'categories' : 'brands'} matched "<strong>${escapeHtml(state.adminTaxSearch)}</strong>".</div>`;
            return;
        }

        box.className = 'brands-page-grid admin-tax-catalog-grid';
        box.innerHTML = filtered.map(({ name, idx }, animIdx) => {
            const cnt = countsMap[name.toLowerCase()] || 0;
            const shortLbl = isCats ? (state.categoryShortLabels[name] || '') : '';
            const logoUrl = !isCats ? getBrandLogoUrl(name) : '';
            const kind = isCats ? 'category' : 'brand';
            const initial = escapeHtml(name.charAt(0).toUpperCase());
            const visual = !isCats
                ? (logoUrl
                    ? `<div class="brand-showcase-logo"><img src="${escapeHtml(logoUrl)}" alt="${escapeHtml(name)}" onerror="this.parentElement.innerHTML='${initial}'" /></div>`
                    : `<div class="brand-showcase-logo brand-showcase-logo-empty">${initial}</div>`)
                : `<div class="brand-showcase-logo brand-showcase-logo-empty tax-cat-showcase-icon">${initial}</div>`;

            return `
                <article class="brand-showcase-card admin-tax-catalog-card" style="animation-delay:${Math.min(animIdx, 12) * 20}ms" onclick="openTaxonomyDetailModal('${kind}', ${idx})" role="button" tabindex="0" onkeydown="if(event.key==='Enter')openTaxonomyDetailModal('${kind}', ${idx})" title="Click to view ${kind} details &amp; assigned products">
                    ${visual}
                    <div class="brand-showcase-name">${escapeHtml(name)}</div>
                    <div class="admin-tax-card-meta">
                        <span class="count-pill ${cnt === 0 ? 'zero' : ''}">${cnt} product${cnt === 1 ? '' : 's'}</span>
                        ${shortLbl && shortLbl !== name ? `<span class="badge badge-source">Pill: ${escapeHtml(shortLbl)}</span>` : ''}
                    </div>
                    <div class="admin-tax-card-actions">
                        ${(isCats ? hasAdminService('category_edit') : hasAdminService('brand_edit'))
                            ? `<button type="button" class="btn btn-ghost btn-compact" onclick="event.stopPropagation(); openTaxonomyModal('${kind}', 'edit', ${idx})">${!isCats ? 'Edit / Logo' : 'Edit'}</button>`
                            : ''}
                        ${(isCats ? hasAdminService('category_delete') : hasAdminService('brand_delete'))
                            ? `<button type="button" class="btn ${cnt > 0 ? 'btn-ghost' : 'btn-danger-soft'} btn-compact"
                                ${cnt > 0 ? 'title="Cannot delete: assigned to products"' : ''}
                                onclick="event.stopPropagation(); deleteTaxonomyItem('${kind}', ${idx}, ${cnt})">
                                ${cnt > 0 ? '🔒 In Use' : 'Delete'}
                            </button>`
                            : ''}
                    </div>
                </article>
            `;
        }).join('');
    }

    window.onAdminTaxonomySearch = function onAdminTaxonomySearch(val) {
        state.adminTaxSearch = val || '';
        renderAdminTaxonomyRows();
    };

    window.clearAdminTaxonomySearch = function clearAdminTaxonomySearch() {
        state.adminTaxSearch = '';
        const inp = document.getElementById('admin-tax-search');
        if (inp) {
            inp.value = '';
            inp.focus();
        }
        renderAdminTaxonomyRows();
    };

    async function renderAdminTaxonomyPane(pane) {
        await loadCategoriesFromDB();
        const canCat = hasAdminService('category_add') || hasAdminService('category_edit') || hasAdminService('category_delete');
        const canBrand = hasAdminService('brand_add') || hasAdminService('brand_edit') || hasAdminService('brand_delete');
        if (!canCat && canBrand) state.adminTaxSubTab = 'brands';
        if (canCat && !canBrand) state.adminTaxSubTab = 'categories';

        const isCats = state.adminTaxSubTab === 'categories';
        const canAddCur = isCats ? hasAdminService('category_add') : hasAdminService('brand_add');
        const curSearch = state.adminTaxSearch || '';

        pane.innerHTML = `
            <div class="admin-pane-enter">
                <div class="admin-section-head">
                    <div>
                        <h3>Categories &amp; Brands Manager</h3>
                        <p>Edit/rename or delete. Items with 1 or more assigned products are protected from deletion.</p>
                    </div>
                    ${canAddCur ? `<button type="button" class="btn btn-primary btn-compact" onclick="openTaxonomyModal('${isCats ? 'category' : 'brand'}', 'add', '')">
                        + Add ${isCats ? 'Category' : 'Brand'}
                    </button>` : ''}
                </div>

                <div class="admin-subtabs">
                    ${canCat ? `<button type="button" class="admin-subtab-btn ${isCats ? 'active' : ''}" onclick="switchAdminTaxSubTab('categories')">Categories (${state.categories.length})</button>` : ''}
                    ${canBrand ? `<button type="button" class="admin-subtab-btn ${!isCats ? 'active' : ''}" onclick="switchAdminTaxSubTab('brands')">Brands (${state.brands.length})</button>` : ''}
                </div>

                <div style="display:flex; gap:8px; align-items:center; margin-bottom:14px;">
                    <div class="auth-input-icon-wrap" style="flex:1;">
                        <span class="auth-field-icon" aria-hidden="true">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
                        </span>
                        <input type="text" id="admin-tax-search" class="form-control auth-control" value="${escapeHtml(curSearch)}" placeholder="${isCats ? 'Search categories by name or short pill...' : 'Search brands by name...'}" oninput="onAdminTaxonomySearch(this.value)" />
                    </div>
                    <button type="button" id="admin-tax-search-clear" class="btn btn-ghost btn-compact" style="display:${curSearch ? 'inline-flex' : 'none'};" onclick="clearAdminTaxonomySearch()">Clear</button>
                </div>

                <div id="admin-taxonomy-list" class="brands-page-grid admin-tax-catalog-grid"></div>
            </div>
        `;
        renderAdminTaxonomyRows();
    }

    window.switchAdminTaxSubTab = function switchAdminTaxSubTab(sub) {
        state.adminTaxSubTab = sub;
        state.adminTaxSearch = '';
        renderAdminTaxonomyPane(document.getElementById('admin-main-pane'));
    };

    function resolveTaxonomyNameArg(kind, nameOrIdx) {
        if (typeof nameOrIdx === 'number' && Number.isInteger(nameOrIdx)) {
            const list = kind === 'category' ? state.categories : state.brands;
            return list[nameOrIdx] || '';
        }
        return String(nameOrIdx || '');
    }

    window.openTaxDetailLogoZoom = function openTaxDetailLogoZoom() {
        const td = state.taxDetailState;
        if (!td || td.kind !== 'brand' || !td.name) return;
        const logoUrl = getBrandLogoUrl(td.name);
        if (!logoUrl) return;
        const count = Array.isArray(td.products) ? td.products.length : 0;
        openImageZoom({
            src: logoUrl,
            title: td.name,
            subtitle: `Official Brand Logo • ${count} Assigned Product${count === 1 ? '' : 's'}`,
            isTransparent: true,
            badge: 'Brand Logo',
            isBrandLogo: true
        });
    };

    function renderTaxonomyDetailModalContent() {
        const td = state.taxDetailState;
        if (!td) return;
        const { kind, name, products, loading, query } = td;
        const isBrand = kind === 'brand';
        const logoUrl = isBrand ? getBrandLogoUrl(name) : '';
        const taxPerm = isBrand ? canUserEditBrand() : canUserEditCategory();
        const canEdit = Boolean(taxPerm.allowed || taxPerm.reason === 'login_required');
        const verifiedCount = products.filter((p) => Boolean(p.verified)).length;
        const crossSet = new Set(
            products.map((p) => String(isBrand ? (p.category || '') : (p.brand || '')).trim()).filter(Boolean)
        );

        const titleEl = document.getElementById('tax-detail-title');
        if (titleEl) titleEl.textContent = `${isBrand ? 'Brand' : 'Category'} — ${name}`;

        const heroEl = document.getElementById('tax-detail-hero');
        if (heroEl) {
            const visual = isBrand
                ? (logoUrl
                    ? `<div class="tax-detail-logo-lg" onclick="openTaxDetailLogoZoom()" title="Tap logo to zoom"><img src="${escapeHtml(logoUrl)}" alt="${escapeHtml(name)}" /></div>`
                    : `<div class="tax-detail-logo-lg tax-detail-logo-empty">${escapeHtml(name.charAt(0).toUpperCase())}</div>`)
                : `<div class="tax-detail-logo-lg tax-detail-logo-empty" style="color:var(--accent-emerald-bright);">${escapeHtml(name.charAt(0).toUpperCase())}</div>`;

            heroEl.innerHTML = `
                <div class="tax-detail-hero-main">
                    ${visual}
                    <div style="min-width:0; flex:1;">
                        <div style="font-size:1.12rem; font-weight:800; color:var(--text-primary);">${escapeHtml(name)}</div>
                        <div class="tax-detail-kpis">
                            <span class="count-pill ${products.length === 0 ? 'zero' : ''}">${products.length} Assigned Product${products.length === 1 ? '' : 's'}</span>
                            <span class="badge badge-verified">${verifiedCount} Verified</span>
                            <span class="badge badge-source">${crossSet.size} ${isBrand ? 'Categor' + (crossSet.size === 1 ? 'y' : 'ies') : 'Brand' + (crossSet.size === 1 ? '' : 's')}</span>
                        </div>
                    </div>
                </div>
                ${canEdit ? `<button type="button" class="btn btn-ghost btn-compact" onclick="openTaxonomyModal('${kind}', 'edit', '${escapeHtml(name).replace(/'/g, "\\'")}')" title="${taxPerm?.reason === 'login_required' ? `Sign in to edit ${isBrand ? 'brands & logos' : 'categories'}` : ''}">${isBrand ? 'Edit / Logo' : 'Edit'}</button>` : ''}
            `;
        }

        const listEl = document.getElementById('tax-detail-products-list');
        const footEl = document.getElementById('tax-detail-footer-meta');
        if (!listEl) return;

        if (loading) {
            listEl.innerHTML = '<div class="admin-card-box" style="text-align:center; color:var(--text-secondary);">Loading assigned products...</div>';
            if (footEl) footEl.textContent = 'Loading...';
            return;
        }

        const q = getLiveFilterQuery(query, 2).toLowerCase();
        const filtered = products.filter((p) => {
            if (!q) return true;
            return (
                String(p.name || '').toLowerCase().includes(q) ||
                String(p.barcode || '').toLowerCase().includes(q) ||
                String(p.category || '').toLowerCase().includes(q) ||
                String(p.brand || '').toLowerCase().includes(q)
            );
        });

        if (footEl) {
            footEl.textContent = q
                ? `Showing ${filtered.length} of ${products.length} products`
                : `${products.length} product${products.length === 1 ? '' : 's'} assigned`;
        }

        if (!filtered.length) {
            listEl.innerHTML = `
                <div class="admin-card-box" style="text-align:center; color:var(--text-muted); padding:28px 16px;">
                    ${products.length === 0
                        ? `No products are currently assigned to <strong>${escapeHtml(name)}</strong>.`
                        : `No assigned products matched "<strong>${escapeHtml(query)}</strong>".`
                    }
                </div>
            `;
            return;
        }

        listEl.innerHTML = filtered.map((p) => {
            const origIdx = products.indexOf(p);
            const thumb = safeImageUrl(p.image_url);
            const mrpStr = p.mrp ? ` • Rs. ${Number(p.mrp).toFixed(2)}` : '';
            const sizeStr = p.size ? ` • ${p.size}` : '';
            const rowBrandLogo = (!isBrand && p.brand) ? getBrandLogoUrl(p.brand) : '';
            const brandInlineHtml = (!isBrand && p.brand)
                ? `<span style="display:inline-flex; align-items:center; gap:5px; vertical-align:middle;">${rowBrandLogo ? `<img src="${escapeHtml(rowBrandLogo)}" alt="" class="brand-logo-inline" style="width:15px; height:15px;" onerror="this.style.display='none'" />` : ''}${escapeHtml(p.brand)}</span>`
                : escapeHtml(isBrand ? (p.category || 'General') : 'No Brand');
            return `
                <div class="admin-row-card admin-prod-row-clickable" onclick="openTaxonomyDetailProduct(${origIdx})" role="button" tabindex="0" title="Click to view product details">
                    <div class="admin-prod-row-info">
                        <div class="admin-prod-thumb">
                            ${thumb
                                ? `<img src="${escapeHtml(thumb)}" alt="" loading="lazy" />`
                                : '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>'
                            }
                        </div>
                        <div class="admin-row-main">
                            <div class="admin-row-title">
                                <span>${escapeHtml(p.name)}</span>
                                ${p.verified ? '<span class="badge badge-verified">✓ Verified</span>' : ''}
                            </div>
                            <div class="admin-row-sub">
                                <code>${escapeHtml(p.barcode)}</code> &bull; ${brandInlineHtml}${escapeHtml(sizeStr)}${escapeHtml(mrpStr)}
                            </div>
                        </div>
                    </div>
                    <div class="admin-row-actions">
                        <span class="badge badge-source">View &rarr;</span>
                    </div>
                </div>
            `;
        }).join('');
    }

    window.openTaxonomyDetailModal = async function openTaxonomyDetailModal(kind, nameOrIdx) {
        const name = resolveTaxonomyNameArg(kind, nameOrIdx);
        if (!name) return;

        state.taxDetailState = {
            kind,
            name,
            products: [],
            loading: true,
            query: ''
        };
        const searchEl = document.getElementById('tax-detail-search');
        if (searchEl) {
            searchEl.value = '';
            searchEl.placeholder = `Search products in ${name}...`;
        }
        renderTaxonomyDetailModalContent();
        window.openModal('taxonomy-detail-modal');

        try {
            const col = kind === 'brand' ? 'brand' : 'category';
            const cleanFilter = name.replace(/[(),*]/g, '');
            const params = new URLSearchParams();
            params.set('select', '*');
            params.set(col, `ilike.*${cleanFilter}*`);
            params.set('order', 'name.asc,barcode.asc');
            params.set('limit', '500');
            const { data } = await supaFetch(`/rest/v1/sl_products?${params.toString()}`, { method: 'GET', useAnon: true });
            const targetLower = name.trim().toLowerCase();
            const exact = dedupeProductsByBarcode((Array.isArray(data) ? data : []).filter((row) =>
                String(row && row[col] || '').trim().toLowerCase() === targetLower
            ));
            if (state.taxDetailState && state.taxDetailState.name === name && state.taxDetailState.kind === kind) {
                state.taxDetailState.products = exact;
                state.taxDetailState.loading = false;
                renderTaxonomyDetailModalContent();
            }
        } catch (err) {
            if (state.taxDetailState && state.taxDetailState.name === name) {
                state.taxDetailState.loading = false;
                renderTaxonomyDetailModalContent();
                showToast(`Could not load products: ${err.message}`, 'error');
            }
        }
    };

    window.filterTaxonomyDetailProducts = function filterTaxonomyDetailProducts(val) {
        if (!state.taxDetailState) return;
        state.taxDetailState.query = val || '';
        renderTaxonomyDetailModalContent();
    };

    window.openTaxonomyDetailProduct = function openTaxonomyDetailProduct(idx) {
        const p = state.taxDetailState?.products?.[idx];
        if (!p) return;
        renderProductDetailModal(p);
        window.openModal('detail-modal');
    };

    function updateBrandLogoButtons({ hasImage, canUndo }) {
        const aiBtn = document.getElementById('tax-ai-bg-btn');
        const undoBtn = document.getElementById('tax-undo-bg-btn');
        const clrBtn = document.getElementById('tax-brand-logo-clear');
        const showAi = state.siteConfig.show_ai_bg !== false;
        if (aiBtn) aiBtn.style.display = (hasImage && showAi) ? 'inline-flex' : 'none';
        if (undoBtn) undoBtn.style.display = canUndo ? 'inline-flex' : 'none';
        if (clrBtn) clrBtn.style.display = hasImage ? 'inline-flex' : 'none';
    }

    function setBrandLogoPreviewUI(src, metaText = '', canUndo = false) {
        const prevEl = document.getElementById('tax-brand-logo-preview');
        const metaEl = document.getElementById('tax-brand-logo-meta');
        const cleanSrc = safeBrandLogoUrl(src) || (String(src || '').startsWith('blob:') ? src : '');
        if (prevEl) {
            if (cleanSrc) {
                prevEl.innerHTML = `<img src="${escapeHtml(cleanSrc)}" alt="Brand Logo" />`;
                prevEl.classList.add('has-photo');
            } else {
                prevEl.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" style="color:var(--text-muted)"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>';
                prevEl.classList.remove('has-photo');
            }
        }
        if (metaEl && metaText) metaEl.textContent = metaText;
        updateBrandLogoButtons({ hasImage: Boolean(cleanSrc), canUndo });
    }

    window.handleBrandLogoSelected = async function handleBrandLogoSelected(input) {
        if (state.bgRemovalLocks?.tax) {
            if (input) input.value = '';
            showToast('Please wait until background removal finishes.', 'warn');
            return;
        }
        const file = input && input.files && input.files[0];
        if (!file) return;
        const metaEl = document.getElementById('tax-brand-logo-meta');
        if (metaEl) metaEl.textContent = 'Processing logo...';
        try {
            const isSvg = /\.svg$/i.test(file.name || '') || file.type === 'image/svg+xml';
            let blob, ext, kbLabel;
            if (isSvg) {
                if (file.size > 400 * 1024) throw new Error('SVG logo must be under 400 KB.');
                const text = await file.text();
                if (!/<svg[\s>]/i.test(text)) throw new Error('Invalid SVG file.');
                const svgBlob = new Blob([text], { type: 'image/svg+xml' });
                const tempUrl = URL.createObjectURL(svgBlob);
                try {
                    const comp = await compressImageSource(tempUrl, 360, 360, 0.92, true);
                    blob = comp.blob;
                    ext = comp.ext;
                } finally {
                    URL.revokeObjectURL(tempUrl);
                }
            } else {
                const comp = await compressImageSource(file, 360, 360, 0.9, true);
                blob = comp.blob;
                ext = comp.ext;
            }
            if (state.brandLogoPreviewUrl && state.brandLogoPreviewUrl.startsWith('blob:')) {
                try { URL.revokeObjectURL(state.brandLogoPreviewUrl); } catch (e) {}
            }
            const objUrl = URL.createObjectURL(blob);
            state.brandLogoBlob = blob;
            state.brandLogoExt = ext;
            state.brandLogoPreviewUrl = objUrl;
            state.brandLogoOrigBlob = blob;
            state.brandLogoRawFile = isSvg ? null : file;
            state.brandLogoOrigExt = ext;
            state.brandLogoOrigUrl = objUrl;
            const urlInp = document.getElementById('tax-brand-logo-url');
            if (urlInp) urlInp.value = '';
            kbLabel = `Ready: ${(blob.size / 1024).toFixed(1)} KB ${ext.toUpperCase()}`;
            setBrandLogoPreviewUI(objUrl, kbLabel, false);
        } catch (err) {
            setBrandLogoPreviewUI('', 'PNG, SVG, WebP, JPG • Auto-optimized', false);
            showToast(`Logo error: ${err.message}`, 'error');
        } finally {
            if (input) input.value = '';
        }
    };

    window.removeBrandLogoBackground = async function removeBrandLogoBackground() {
        if (state.bgRemovalLocks?.tax) return;
        const btn = document.getElementById('tax-ai-bg-btn');
        const btnTxt = document.getElementById('tax-ai-bg-text');
        const previewEl = document.getElementById('tax-brand-logo-preview');
        const urlVal = safeBrandLogoUrl(document.getElementById('tax-brand-logo-url')?.value || '');
        // Always segment from the clean original logo so re-running cleans the full logo & interior holes
        const sourceInput = state.brandLogoRawFile || state.brandLogoOrigBlob || state.brandLogoOrigUrl || urlVal || state.brandLogoBlob;

        if (!sourceInput) {
            showToast('Please upload or choose a brand logo first.', 'warn');
            return;
        }
        if (btn) btn.disabled = true;
        const setLogoBtnProgress = (lbl) => {
            if (btnTxt) btnTxt.innerHTML = `<span style="display:inline-block; animation:aiSpin 1.6s linear infinite;">&#10022;</span> ${escapeHtml(lbl || 'Removing...')}`;
        };
        setLogoBtnProgress('Removing...');
        setBgRemovalModalLock('tax', true);
        setAiBgVisualState(previewEl, btn, true, false);
        let didRemove = false;

        try {
            const [result] = await Promise.all([
                removeImageBackgroundAI(sourceInput, { isLogo: true, onProgress: setLogoBtnProgress }),
                new Promise((r) => setTimeout(r, 950))
            ]);
            const comp = await compressImageSource(result.dataUrl, 512, 512, 0.92, true, { maxBytes: 140 * 1024 });
            const objUrl = URL.createObjectURL(comp.blob);
            state.brandLogoBlob = comp.blob;
            state.brandLogoExt = comp.ext;
            state.brandLogoPreviewUrl = objUrl;
            const urlInp = document.getElementById('tax-brand-logo-url');
            if (urlInp) urlInp.value = '';
            const kb = (comp.blob.size / 1024).toFixed(1);
            setBrandLogoPreviewUI(objUrl, `BG Removed (${result.engine}): ${kb} KB ${comp.ext.toUpperCase()}`, true);
            didRemove = true;
            showToast(`Logo background removed using ${result.engine}!`);
        } catch (err) {
            showToast(`BG removal failed: ${err.message}`, 'error');
        } finally {
            setBgRemovalModalLock('tax', false);
            setAiBgVisualState(previewEl, btn, false, didRemove);
            if (btn) btn.disabled = false;
            if (btnTxt) btnTxt.innerHTML = '&#10022; Remove BG';
        }
    };

    window.restoreOriginalBrandLogo = function restoreOriginalBrandLogo() {
        if (state.bgRemovalLocks?.tax) return;
        state.brandLogoBlob = state.brandLogoOrigBlob || null;
        state.brandLogoExt = state.brandLogoOrigExt || 'webp';
        const src = state.brandLogoOrigUrl || '';
        state.brandLogoPreviewUrl = src;
        const urlInp = document.getElementById('tax-brand-logo-url');
        if (urlInp) urlInp.value = (!state.brandLogoOrigBlob && safeBrandLogoUrl(src)) ? safeBrandLogoUrl(src) : '';
        setBrandLogoPreviewUI(src, src ? 'Restored original brand logo' : 'PNG, SVG, WebP, JPG • Auto-optimized', false);
        showToast('Restored original brand logo.');
    };

    window.syncBrandLogoUrlPreview = function syncBrandLogoUrlPreview(val) {
        if (state.bgRemovalLocks?.tax) return;
        state.brandLogoBlob = null;
        state.brandLogoOrigBlob = null;
        state.brandLogoRawFile = null;
        const clean = safeBrandLogoUrl(val);
        state.brandLogoOrigUrl = clean;
        setBrandLogoPreviewUI(clean, clean ? 'Using provided logo URL' : 'PNG, SVG, WebP, JPG • Auto-optimized', false);
    };

    window.clearBrandLogoInput = function clearBrandLogoInput() {
        if (state.bgRemovalLocks?.tax) return;
        state.brandLogoBlob = null;
        state.brandLogoOrigBlob = null;
        state.brandLogoRawFile = null;
        state.brandLogoOrigUrl = '';
        if (state.brandLogoPreviewUrl && state.brandLogoPreviewUrl.startsWith('blob:')) {
            try { URL.revokeObjectURL(state.brandLogoPreviewUrl); } catch (e) {}
        }
        state.brandLogoPreviewUrl = '';
        const urlInp = document.getElementById('tax-brand-logo-url');
        if (urlInp) urlInp.value = '';
        const fileInp = document.getElementById('tax-brand-logo-file');
        if (fileInp) fileInp.value = '';
        setBrandLogoPreviewUI('', 'Logo removed — Save to apply', false);
    };

    window.handleBrandLogoPreviewClick = function handleBrandLogoPreviewClick(event) {
        if (state.bgRemovalLocks?.tax) {
            if (event) { event.preventDefault(); event.stopPropagation(); }
            return;
        }
        const imgEl = document.querySelector('#tax-brand-logo-preview img');
        if (!imgEl || !imgEl.getAttribute('src')) {
            document.getElementById('tax-brand-logo-file')?.click();
            return;
        }
        if (event) { event.preventDefault(); event.stopPropagation(); }
        openImageZoom({
            src: imgEl.getAttribute('src'),
            title: document.getElementById('tax-name')?.value.trim() || 'Brand Logo Preview',
            subtitle: document.getElementById('tax-brand-logo-meta')?.textContent || '',
            isTransparent: true,
            badge: 'Brand Logo',
            isBrandLogo: true
        });
    };

    window.openTaxonomyModal = function openTaxonomyModal(kind, mode, oldNameOrIdx) {
        const perm = mode === 'add'
            ? (kind === 'category' ? canUserAddCategory() : canUserAddBrand())
            : (kind === 'category' ? canUserEditCategory() : canUserEditBrand());
        if (!perm.allowed) {
            if (perm.reason === 'login_required') {
                showToast(perm.message, 'warn');
                window.openAuthModal('login');
            } else {
                showToast(perm.message, 'warn');
            }
            return;
        }
        const oldName = resolveTaxonomyNameArg(kind, oldNameOrIdx);
        document.getElementById('tax-kind').value = kind;
        document.getElementById('tax-mode').value = mode;
        document.getElementById('tax-old-name').value = oldName || '';
        document.getElementById('tax-name').value = oldName || '';
        document.getElementById('tax-short').value = (kind === 'category' && oldName) ? (state.categoryShortLabels[oldName] || '') : '';
        document.getElementById('tax-short-group').style.display = kind === 'category' ? 'flex' : 'none';

        const logoGroup = document.getElementById('tax-brand-logo-group');
        const isBrand = kind === 'brand';
        if (logoGroup) logoGroup.style.display = isBrand ? 'flex' : 'none';
        state.brandLogoBlob = null;
        state.brandLogoOrigBlob = null;
        state.brandLogoRawFile = null;
        if (state.brandLogoPreviewUrl && state.brandLogoPreviewUrl.startsWith('blob:')) {
            try { URL.revokeObjectURL(state.brandLogoPreviewUrl); } catch (e) {}
        }
        state.brandLogoPreviewUrl = '';
        state.brandLogoOrigUrl = '';
        const fileInp = document.getElementById('tax-brand-logo-file');
        if (fileInp) fileInp.value = '';
        if (isBrand) {
            const existingLogo = oldName ? getBrandLogoUrl(oldName) : '';
            state.brandLogoOrigUrl = existingLogo;
            const urlInp = document.getElementById('tax-brand-logo-url');
            if (urlInp) urlInp.value = existingLogo;
            setBrandLogoPreviewUI(existingLogo, existingLogo ? 'Current official brand logo' : 'PNG, SVG, WebP, JPG • Auto-optimized', false);
        }

        document.getElementById('tax-modal-title').textContent = `${mode === 'edit' ? 'Edit' : 'Add'} ${kind === 'category' ? 'Category' : 'Brand'}`;
        document.getElementById('tax-name-label').textContent = `${kind === 'category' ? 'Category' : 'Brand'} Name *`;
        window.openModal('taxonomy-edit-modal');
        setTimeout(() => document.getElementById('tax-name')?.focus(), 80);
    };

    window.submitTaxonomyEditForm = async function submitTaxonomyEditForm(e) {
        e.preventDefault();
        if (state.bgRemovalLocks?.tax) {
            showToast('Please wait until background removal finishes before saving.', 'warn');
            return;
        }
        const kind = document.getElementById('tax-kind').value;
        const mode = document.getElementById('tax-mode').value;
        const oldName = document.getElementById('tax-old-name').value;
        const newName = document.getElementById('tax-name').value.trim();
        const shortLbl = document.getElementById('tax-short').value.trim();
        const btn = document.getElementById('tax-submit-btn');
        btn.disabled = true;
        btn.textContent = 'Saving...';

        try {
            let brandLogoUrl = '';
            if (kind === 'brand') {
                if (state.brandLogoBlob) {
                    const slug = newName.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '') || 'logo';
                    brandLogoUrl = await uploadProductImage(`brand_${slug}`, state.brandLogoBlob, state.brandLogoExt);
                } else {
                    brandLogoUrl = safeBrandLogoUrl(document.getElementById('tax-brand-logo-url')?.value || '');
                }
            }

            let rpcName = '';
            let body = {};
            const requiredAdminKey = kind === 'category'
                ? (mode === 'add' ? 'category_add' : 'category_edit')
                : (mode === 'add' ? 'brand_add' : 'brand_edit');
            const useAdminTaxRpc = Boolean(
                state.adminSession?.token &&
                hasAdminService(requiredAdminKey)
            );

            if (useAdminTaxRpc) {
                body.p_token = state.adminSession.token;
                if (kind === 'category' && mode === 'add') {
                    rpcName = 'admin_create_category';
                    body.p_name = newName;
                    body.p_short_label = shortLbl;
                } else if (kind === 'category' && mode === 'edit') {
                    rpcName = 'admin_rename_category';
                    body.p_old_name = oldName;
                    body.p_new_name = newName;
                    body.p_short_label = shortLbl;
                } else if (kind === 'brand' && mode === 'add') {
                    rpcName = 'admin_create_brand';
                    body.p_name = newName;
                    body.p_logo_url = brandLogoUrl;
                } else {
                    rpcName = 'admin_rename_brand';
                    body.p_old_name = oldName;
                    body.p_new_name = newName;
                    body.p_logo_url = brandLogoUrl;
                }
            } else {
                const pubPerm = mode === 'add'
                    ? (kind === 'category' ? canUserAddCategory() : canUserAddBrand())
                    : (kind === 'category' ? canUserEditCategory() : canUserEditBrand());
                if (!pubPerm.allowed) {
                    throw new Error(pubPerm.message || 'Permission required for this action.');
                }
                body.p_user_token = state.userSession?.user_token || null;
                if (kind === 'category' && mode === 'add') {
                    rpcName = 'public_create_category';
                    body.p_name = newName;
                    body.p_short_label = shortLbl;
                } else if (kind === 'category' && mode === 'edit') {
                    rpcName = 'public_update_category';
                    body.p_old_name = oldName;
                    body.p_new_name = newName;
                    body.p_short_label = shortLbl;
                } else if (kind === 'brand' && mode === 'add') {
                    rpcName = 'public_create_brand';
                    body.p_name = newName;
                    body.p_logo_url = brandLogoUrl;
                } else {
                    rpcName = 'public_update_brand';
                    body.p_old_name = oldName;
                    body.p_new_name = newName;
                    body.p_logo_url = brandLogoUrl;
                }
            }

            const { data: res } = await supaFetch(`/rest/v1/rpc/${rpcName}`, {
                method: 'POST',
                useAnon: useAdminTaxRpc,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(body)
            });

            if (res && res.ok) {
                markLocalRealtimeWrite(kind === 'category' ? 'sl_categories' : 'sl_brands', newName);
                const lsKey = kind === 'category' ? LS_CATS_KEY : LS_BRANDS_KEY;
                const savedLocal = getSavedCustomList(lsKey);
                if (savedLocal.length > 0) {
                    const filteredLocal = mode === 'edit' && oldName
                        ? savedLocal.filter((x) => String(x || '').trim().toLowerCase() !== oldName.trim().toLowerCase())
                        : savedLocal;
                    if (newName && !filteredLocal.some((x) => String(x || '').trim().toLowerCase() === newName.trim().toLowerCase())) {
                        filteredLocal.push(newName);
                    }
                    localStorage.setItem(lsKey, JSON.stringify(filteredLocal));
                }
                if (kind === 'brand') {
                    if (mode === 'edit' && oldName && oldName.toLowerCase() !== newName.toLowerCase()) {
                        delete state.brandLogos[oldName.toLowerCase()];
                    }
                    state.brandLogos[newName.toLowerCase()] = brandLogoUrl || '';
                    try { localStorage.setItem(LS_BRAND_LOGOS_KEY, JSON.stringify(state.brandLogos)); } catch (e) {}
                }
                window.closeModal('taxonomy-edit-modal');
                await loadCategoriesFromDB();
                if (mode === 'add') {
                    if (kind === 'brand') {
                        populateBrandSelect(newName, 'f-brand');
                    } else {
                        populateCategorySelect(newName, 'f-category');
                    }
                }
                try { localStorage.setItem('SL_FACTS_TAXONOMY_SYNC_PING', String(Date.now())); } catch (e) {}
                window.reloadProducts(true);
                if (isAdminPanelPageOpen() && state.adminPanelTab === 'taxonomy') {
                    renderAdminTaxonomyPane(document.getElementById('admin-main-pane'));
                }
                if (document.body.classList.contains('brands-page-active')) {
                    renderBrandsPageGrid();
                }
                if (document.getElementById('taxonomy-detail-modal')?.classList.contains('open') && state.taxDetailState?.kind === kind) {
                    window.openTaxonomyDetailModal(kind, newName);
                }
                playEventAudio('taxonomy_save');
                showToast(`${kind === 'category' ? 'Category' : 'Brand'} saved successfully!`);
            } else {
                throw new Error((res && res.message) || 'Save failed');
            }
        } catch (err) {
            const msg = String(err.message || '');
            if (
                msg.includes('admin_create_brand') ||
                msg.includes('admin_rename_brand') ||
                msg.includes('public_update_brand') ||
                msg.includes('public_create_brand') ||
                msg.includes('public_create_category') ||
                msg.includes('public_update_category')
            ) {
                showToast('Please run the updated sl-product-facts/supabase-admin-auth.sql in Supabase SQL Editor to enable full Category & Brand access rules.', 'warn');
            } else {
                showToast(msg, 'error');
            }
        } finally {
            btn.disabled = false;
            btn.textContent = 'Save';
        }
    };

    window.deleteTaxonomyItem = async function deleteTaxonomyItem(kind, nameOrIdx, knownCount = 0) {
        const delKey = kind === 'category' ? 'category_delete' : 'brand_delete';
        if (!hasAdminService(delKey)) {
            showToast(`Only admins granted "Delete ${kind === 'category' ? 'Categories' : 'Brands'}" access can delete.`, 'warn');
            return;
        }
        const name = resolveTaxonomyNameArg(kind, nameOrIdx);
        if (knownCount > 0) {
            showToast(`Cannot delete "${name}": ${knownCount} product(s) are assigned to this ${kind}.`, 'warn');
            return;
        }
        const ok = await showCustomConfirm({
            title: `Delete ${kind === 'category' ? 'Category' : 'Brand'}?`,
            message: `Delete "${name}" permanently? (Only allowed when 0 products are assigned.)`,
            confirmText: 'Delete',
            danger: true
        });
        if (!ok) return;

        try {
            const rpcName = kind === 'category' ? 'admin_delete_category' : 'admin_delete_brand';
            const { data: res } = await supaFetch(`/rest/v1/rpc/${rpcName}`, {
                method: 'POST',
                useAnon: true,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ p_token: state.adminSession.token, p_name: name })
            });
            if (res && res.ok) {
                // Also remove from localStorage custom list if present
                const lsKey = kind === 'category' ? LS_CATS_KEY : LS_BRANDS_KEY;
                const saved = getSavedCustomList(lsKey).filter((x) => x.toLowerCase() !== name.toLowerCase());
                localStorage.setItem(lsKey, JSON.stringify(saved));
                await loadCategoriesFromDB();
                renderAdminTaxonomyPane(document.getElementById('admin-main-pane'));
                showToast(res.message || `Deleted "${name}"`);
            } else {
                showToast((res && res.message) || `Cannot delete "${name}"`, 'warn');
                await loadCategoriesFromDB();
                renderAdminTaxonomyPane(document.getElementById('admin-main-pane'));
            }
        } catch (err) {
            showToast(err.message, 'error');
        }
    };

    // ================= ADMIN PRODUCTS & REPORTS MANAGER =================
    async function renderAdminProductsPane(pane) {
        const canRep = hasAdminService('reports_manage');
        const canProd = hasAdminService('product_edit') || hasAdminService('product_delete') || hasAdminService('product_verify');
        const canBrowseProd = canProd || hasAdminService('tab_products');
        if (!canBrowseProd && canRep) state.adminProdSubTab = 'reports';
        if (canBrowseProd && !canRep) state.adminProdSubTab = 'products';

        const isProdTab = state.adminProdSubTab === 'products';
        if (isProdTab) {
            adminProdLastQuery = '';
            await Promise.all([
                loadAdminProductsList(''),
                canRep ? loadAdminReportsList() : Promise.resolve()
            ]);
        } else {
            await loadAdminReportsList();
        }

        const allReports = state.adminReportsCache || [];
        const pendingReportsCount = allReports.filter((r) => String(r?.status || '').toLowerCase() === 'pending').length;
        const resolvedReportsCount = allReports.filter((r) => String(r?.status || '').toLowerCase() !== 'pending').length;
        const repFilter = state.adminReportFilterTab === 'resolved' ? 'resolved' : 'pending';

        pane.innerHTML = `
            <div class="admin-pane-enter">
                <div class="admin-section-head">
                    <div>
                        <h3>Products &amp; Community Reports</h3>
                        <p>Search, verify, edit barcodes/details, delete products, or resolve reports.</p>
                    </div>
                    ${canUserExportExcel().allowed ? `
                        <button type="button" id="admin-export-excel-btn" class="btn btn-excel-export btn-compact" onclick="downloadRupixExcelTemplate()">
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                            <span>Download Rupix Excel</span>
                        </button>
                    ` : ''}
                </div>

                <div class="admin-subtabs">
                    ${canBrowseProd ? `<button type="button" class="admin-subtab-btn ${isProdTab ? 'active' : ''}" onclick="switchAdminProdSubTab('products')">Products Catalog</button>` : ''}
                    ${canRep ? `<button type="button" id="admin-prod-reports-subtab" class="admin-subtab-btn ${!isProdTab ? 'active' : ''}" onclick="switchAdminProdSubTab('reports')">Issue Reports (${pendingReportsCount})</button>` : ''}
                </div>

                ${isProdTab ? `
                    <div class="admin-prod-toolbar">
                        <input type="text" id="admin-prod-search" class="form-control" placeholder="Search product name, barcode, or brand..." oninput="onAdminProdSearch(this.value)" />
                        <div class="admin-prod-filter-pills">
                            <button type="button" class="pill ${state.adminProdStatusFilter === 'all' ? 'active' : ''}" onclick="setAdminProdStatusFilter('all')">All</button>
                            <button type="button" class="pill ${state.adminProdStatusFilter === 'verified' ? 'active' : ''}" onclick="setAdminProdStatusFilter('verified')">&#10003; Verified</button>
                            <button type="button" class="pill ${state.adminProdStatusFilter === 'unverified' ? 'active' : ''}" onclick="setAdminProdStatusFilter('unverified')">Unverified</button>
                        </div>
                    </div>
                    <div id="admin-prod-list" class="admin-list-stack"></div>
                ` : `
                    <div class="admin-report-filter-bar" role="tablist" aria-label="Report Status Filter">
                        <button type="button" id="admin-rep-tab-pending" class="admin-report-filter-btn ${repFilter === 'pending' ? 'active' : ''}" onclick="switchAdminReportFilterTab('pending')">
                            <span>Pending</span>
                            <span class="admin-rep-tab-count is-pending" id="admin-rep-pending-cnt">${pendingReportsCount}</span>
                        </button>
                        <button type="button" id="admin-rep-tab-resolved" class="admin-report-filter-btn ${repFilter === 'resolved' ? 'active' : ''}" onclick="switchAdminReportFilterTab('resolved')">
                            <span>Resolved</span>
                            <span class="admin-rep-tab-count is-resolved" id="admin-rep-resolved-cnt">${resolvedReportsCount}</span>
                        </button>
                    </div>
                    <div id="admin-reports-list" class="admin-list-stack"></div>
                `}
            </div>
        `;

        if (isProdTab) renderAdminProductsRows();
        else renderAdminReportsRows();
    }

    window.switchAdminProdSubTab = function switchAdminProdSubTab(sub) {
        state.adminProdSubTab = sub;
        renderAdminProductsPane(document.getElementById('admin-main-pane'));
    };

    window.setAdminProdStatusFilter = async function setAdminProdStatusFilter(status) {
        state.adminProdStatusFilter = status || 'all';
        const q = getLiveFilterQuery(document.getElementById('admin-prod-search')?.value, 2);
        adminProdLastQuery = q;
        document.querySelectorAll('.admin-prod-filter-pills .pill').forEach((btn) => {
            const label = btn.textContent.toLowerCase();
            const isMatch = (state.adminProdStatusFilter === 'all' && label === 'all')
                || (state.adminProdStatusFilter === 'verified' && label.includes('verified') && !label.includes('unverified'))
                || (state.adminProdStatusFilter === 'unverified' && label.includes('unverified'));
            btn.classList.toggle('active', isMatch);
        });
        await loadAdminProductsList(q);
        renderAdminProductsRows();
    };

    let adminProdSearchTimer = null;
    let adminProdLastQuery = '';
    window.onAdminProdSearch = function onAdminProdSearch(val) {
        const liveQ = getLiveFilterQuery(val, 2);
        clearTimeout(adminProdSearchTimer);
        if (!liveQ && adminProdLastQuery === '') return;
        adminProdSearchTimer = setTimeout(async () => {
            const latestQ = getLiveFilterQuery(document.getElementById('admin-prod-search')?.value ?? val, 2);
            if (!latestQ && adminProdLastQuery === '') return;
            adminProdLastQuery = latestQ;
            await loadAdminProductsList(latestQ);
            renderAdminProductsRows();
        }, 280);
    };

    async function loadAdminProductsList(q = '') {
        try {
            const params = new URLSearchParams();
            params.set('select', '*');
            params.set('order', 'created_at.desc,barcode.asc');
            params.set('limit', '50');
            if (state.adminProdStatusFilter === 'verified') {
                params.set('verified', 'eq.true');
            } else if (state.adminProdStatusFilter === 'unverified') {
                params.set('verified', 'eq.false');
            }
            const clean = String(q || '').trim().replace(/[(),]/g, ' ');
            if (clean) {
                params.set('or', `(name.ilike.*${clean}*,brand.ilike.*${clean}*,barcode.ilike.*${clean}*)`);
            }
            const { data } = await supaFetch(`/rest/v1/sl_products?${params.toString()}`, { method: 'GET', useAnon: true });
            state.adminProductsCache = dedupeProductsByBarcode(Array.isArray(data) ? data : []);
        } catch (e) {
            state.adminProductsCache = [];
        }
    }

    function renderAdminProductsRows() {
        const box = document.getElementById('admin-prod-list');
        if (!box) return;
        const rows = state.adminProductsCache || [];
        if (!rows.length) {
            box.innerHTML = '<div class="admin-card-box" style="text-align:center; color:var(--text-muted);">No matching products found.</div>';
            return;
        }
        box.innerHTML = rows.map((p, i) => {
            const thumb = safeImageUrl(p.image_url);
            const mrpStr = p.mrp ? ` • Rs. ${Number(p.mrp).toFixed(2)}` : '';
            return `
                <div class="admin-row-card admin-prod-row-clickable" onclick="openAdminProductDetail(${i})" role="button" tabindex="0" title="Click to view full product details">
                    <div class="admin-prod-row-info">
                        <div class="admin-prod-thumb">
                            ${thumb
                                ? `<img src="${escapeHtml(thumb)}" alt="" loading="lazy" />`
                                : '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>'
                            }
                        </div>
                        <div class="admin-row-main">
                            <div class="admin-row-title">
                                <span>${escapeHtml(p.name)}</span>
                                ${p.verified ? '<span class="badge badge-verified">✓ Verified</span>' : ''}
                            </div>
                            <div class="admin-row-sub">
                                <code>${escapeHtml(p.barcode)}</code> &bull; ${escapeHtml(p.brand || 'No Brand')} &bull; ${escapeHtml(p.category || 'General')}${escapeHtml(mrpStr)}
                            </div>
                        </div>
                    </div>
                    <div class="admin-row-actions">
                        ${hasAdminService('product_verify') ? `<button type="button" class="btn btn-ghost btn-compact" onclick="event.stopPropagation(); adminQuickVerify(${i})">${p.verified ? 'Unverify' : 'Verify'}</button>` : ''}
                        ${hasAdminService('product_edit') ? `<button type="button" class="btn btn-ghost btn-compact" onclick="event.stopPropagation(); adminQuickEdit(${i})">Edit</button>` : ''}
                        ${hasAdminService('product_delete') ? `<button type="button" class="btn btn-danger-soft btn-compact" onclick="event.stopPropagation(); adminQuickDelete(${i})">Delete</button>` : ''}
                    </div>
                </div>
            `;
        }).join('');
    }

    window.openAdminProductDetail = function openAdminProductDetail(idx) {
        const p = (state.adminProductsCache || [])[idx];
        if (!p) return;
        renderProductDetailModal(p);
        window.openModal('detail-modal');
    };

    window.adminQuickEdit = function adminQuickEdit(idx) {
        const p = state.adminProductsCache[idx];
        if (!p) return;
        state.selectedProduct = p;
        window.openEditFromDetail();
    };

    window.adminQuickVerify = async function adminQuickVerify(idx) {
        const p = state.adminProductsCache[idx];
        if (!p) return;
        state.selectedProduct = p;
        await window.toggleSelectedProductVerify();
        await loadAdminProductsList(document.getElementById('admin-prod-search')?.value || '');
        renderAdminProductsRows();
    };

    window.adminQuickDelete = async function adminQuickDelete(idx) {
        const p = state.adminProductsCache[idx];
        if (!p) return;
        state.selectedProduct = p;
        await window.deleteProductFromDetail();
        await loadAdminProductsList(document.getElementById('admin-prod-search')?.value || '');
        renderAdminProductsRows();
    };

    async function loadAdminReportsList() {
        if (!hasAdminService('reports_manage')) return;
        try {
            const { data: res } = await supaFetch('/rest/v1/rpc/admin_list_reports', {
                method: 'POST',
                useAnon: true,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ p_token: state.adminSession.token })
            });
            state.adminReportsCache = (res && res.ok && Array.isArray(res.reports)) ? res.reports : [];
            renderAdminSidebar();
        } catch (e) {
            state.adminReportsCache = [];
        }
    }

    const REPORT_REASON_LABELS = {
        wrong_name: 'Wrong Name',
        wrong_image: 'Wrong / Blurry Photo',
        wrong_brand: 'Wrong Brand',
        wrong_category: 'Wrong Category',
        spam: 'Spam / Fake Entry',
        other: 'Other'
    };

    function formatReportTimestamp(isoStr) {
        if (!isoStr) return 'Unknown time';
        const dt = new Date(isoStr);
        if (Number.isNaN(dt.getTime())) return String(isoStr);
        return dt.toLocaleString('en-GB', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            hour12: true
        });
    }

    function findLinkedProductForReport(barcode) {
        const cleanBc = String(barcode || '').trim();
        if (!cleanBc) return null;
        return (state.adminProductsCache || []).find((p) => String(p?.barcode || '').trim() === cleanBc)
            || (state.products || []).find((p) => String(p?.barcode || '').trim() === cleanBc)
            || null;
    }

    function renderAdminReportDetailModalContent(report, linkedProduct) {
        const badgeEl = document.getElementById('ard-status-badge');
        const subEl = document.getElementById('ard-subtitle');
        const bodyEl = document.getElementById('ard-body');
        const footerEl = document.getElementById('ard-footer');
        if (!report || !bodyEl || !footerEl) return;

        const st = String(report.status || 'pending').toLowerCase();
        const statusCls = st === 'pending' ? 'badge-sl' : (st === 'resolved' ? 'badge-verified' : 'badge-dismissed');
        if (badgeEl) {
            badgeEl.className = `badge ${statusCls}`;
            badgeEl.textContent = st;
        }
        const reasonLabel = REPORT_REASON_LABELS[report.reason] || report.reason || 'Other';
        if (subEl) {
            subEl.textContent = `Submitted ${formatReportTimestamp(report.created_at)} • Barcode ${report.barcode || '-'}`;
        }

        const thumbUrl = safeImageUrl(linkedProduct?.image_url);
        const displayName = linkedProduct?.name || report.product_name || report.barcode || 'Unknown Product';
        const mrpText = (linkedProduct && linkedProduct.mrp !== null && linkedProduct.mrp !== undefined && linkedProduct.mrp !== '')
            ? `Rs. ${Number(linkedProduct.mrp).toFixed(2)}`
            : '';
        const metaParts = [
            linkedProduct?.brand || '',
            linkedProduct?.category || '',
            linkedProduct?.size ? `${linkedProduct.size}${linkedProduct.unit ? ' ' + linkedProduct.unit : ''}` : '',
            mrpText
        ].filter(Boolean);

        bodyEl.innerHTML = `
            <div class="ard-product-banner">
                <div class="ard-product-thumb"${thumbUrl ? ` style="cursor:pointer;" title="Click to zoom photo" onclick="openAdminReportPhotoZoom()"` : ''}>
                    ${thumbUrl
                        ? `<img src="${escapeHtml(thumbUrl)}" alt="${escapeHtml(displayName)}" />`
                        : '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" style="color:var(--text-muted)"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>'
                    }
                </div>
                <div class="ard-product-info">
                    <div class="ard-product-title">
                        <span>${escapeHtml(displayName)}</span>
                        <button type="button" class="btn btn-ghost btn-compact ard-copy-btn" id="ard-copy-name-btn" data-copy="${escapeHtml(displayName)}" onclick="copyAdminReportValue(this, 'product name')" title="Copy product name">Copy</button>
                        ${linkedProduct?.verified ? '<span class="badge badge-verified">✓ Verified</span>' : ''}
                        ${linkedProduct && Number(linkedProduct.report_count) > 0 ? `<span class="badge badge-sl">${Number(linkedProduct.report_count)} total reports</span>` : ''}
                    </div>
                    <div class="ard-product-meta">
                        <code>${escapeHtml(report.barcode || '')}</code>
                        <button type="button" class="btn btn-ghost btn-compact ard-copy-btn" id="ard-copy-barcode-btn" data-copy="${escapeHtml(report.barcode || '')}" onclick="copyAdminReportValue(this, 'barcode')" title="Copy barcode">Copy</button>
                        ${metaParts.length ? `<span>&bull; ${escapeHtml(metaParts.join(' • '))}</span>` : ''}
                    </div>
                </div>
            </div>

            <div class="ard-meta-grid">
                <div class="ard-meta-cell">
                    <div class="ard-meta-label">Issue Reason</div>
                    <div class="ard-meta-value">
                        ${escapeHtml(reasonLabel)}
                        <span style="font-size:0.74rem; color:var(--text-muted); font-weight:500;">(${escapeHtml(report.reason || 'other')})</span>
                    </div>
                </div>
                <div class="ard-meta-cell">
                    <div class="ard-meta-label">Report Status</div>
                    <div class="ard-meta-value" style="text-transform:capitalize;">${escapeHtml(st)}</div>
                </div>
                <div class="ard-meta-cell">
                    <div class="ard-meta-label">Reported By</div>
                    <div class="ard-meta-value">${escapeHtml(report.reported_by || 'anonymous')}</div>
                </div>
                <div class="ard-meta-cell">
                    <div class="ard-meta-label">Submitted Date &amp; Time</div>
                    <div class="ard-meta-value">${escapeHtml(formatReportTimestamp(report.created_at))}</div>
                </div>
                <div class="ard-meta-cell">
                    <div class="ard-meta-label">Product Contributor</div>
                    <div class="ard-meta-value">${escapeHtml(linkedProduct?.contributor_name || (linkedProduct ? 'Admin / Community' : 'Loading...'))}</div>
                </div>
                <div class="ard-meta-cell">
                    <div class="ard-meta-label">Report Reference ID</div>
                    <div class="ard-meta-value"><code style="font-size:0.76rem;">${escapeHtml(report.id || '-')}</code></div>
                </div>
            </div>

            <div class="ard-box ${report.suggested_name ? 'is-suggestion' : ''}">
                <div class="ard-meta-label">Suggested Fix / Correction</div>
                <p class="ard-notes-text" style="${report.suggested_name ? 'font-weight:700;' : 'color:var(--text-muted);'}">
                    ${report.suggested_name ? escapeHtml(report.suggested_name) : 'No suggested fix provided.'}
                </p>
            </div>

            <div class="ard-box">
                <div class="ard-meta-label">Reporter Notes / Details</div>
                <p class="ard-notes-text" style="${report.notes ? '' : 'color:var(--text-muted);'}">
                    ${report.notes ? escapeHtml(report.notes) : 'No additional notes provided.'}
                </p>
            </div>
        `;

        const canEditProd = hasAdminService('product_edit');
        const safeId = escapeHtml(String(report.id || '').replace(/'/g, "\\'"));
        footerEl.innerHTML = `
            <div class="ard-footer-group">
                <button type="button" class="btn btn-ghost btn-compact" onclick="openAdminReportLinkedProduct('view')" ${!linkedProduct ? 'disabled' : ''}>View Product</button>
                ${canEditProd ? `<button type="button" class="btn btn-ghost btn-compact" onclick="openAdminReportLinkedProduct('edit')" ${!linkedProduct ? 'disabled' : ''}>Edit Product</button>` : ''}
            </div>
            <div class="ard-footer-group">
                ${st === 'pending'
                    ? `<button type="button" class="btn btn-primary btn-compact" onclick="resolveAdminReport('${safeId}', 'resolved', true)">Resolve</button>
                       <button type="button" class="btn btn-ghost btn-compact" onclick="resolveAdminReport('${safeId}', 'dismissed', true)">Dismiss</button>`
                    : `<button type="button" class="btn btn-ghost btn-compact" onclick="resolveAdminReport('${safeId}', 'pending', true)">Reopen Pending</button>`}
                <button type="button" class="btn btn-ghost btn-compact" onclick="closeModal('admin-report-detail-modal')">Close</button>
            </div>
        `;
    }

    window.copyAdminReportValue = async function copyAdminReportValue(btnOrVal, label = 'text') {
        const isEl = btnOrVal && typeof btnOrVal === 'object' && btnOrVal.dataset !== undefined;
        const val = isEl ? (btnOrVal.dataset.copy || '') : String(btnOrVal || '');
        if (!val) return;
        try {
            await navigator.clipboard.writeText(val);
            if (isEl) {
                const orig = btnOrVal.dataset.origLabel || btnOrVal.textContent;
                btnOrVal.dataset.origLabel = orig;
                btnOrVal.textContent = 'Copied!';
                clearTimeout(btnOrVal._copyTimer);
                btnOrVal._copyTimer = setTimeout(() => {
                    btnOrVal.textContent = orig;
                }, 1200);
            }
            showToast(`Copied ${label}: ${val}`);
        } catch (e) {
            showToast(val);
        }
    };

    window.copyAdminReportBarcode = function copyAdminReportBarcode(code) {
        return window.copyAdminReportValue(code, 'barcode');
    };

    window.openAdminReportPhotoZoom = function openAdminReportPhotoZoom() {
        const p = state.selectedAdminReportProduct;
        const img = safeImageUrl(p?.image_url);
        if (!img) return;
        openImageZoom({
            src: img,
            title: p?.name || 'Reported Product Photo',
            subtitle: [p?.brand, p?.category, p?.barcode].filter(Boolean).join(' • '),
            badge: 'Product Photo'
        });
    };

    window.openAdminReportLinkedProduct = function openAdminReportLinkedProduct(action = 'view') {
        const p = state.selectedAdminReportProduct;
        if (!p) {
            showToast('Product details are still loading or product no longer exists.', 'warn');
            return;
        }
        if (action === 'edit') {
            state.selectedProduct = p;
            window.openEditFromDetail();
            return;
        }
        renderProductDetailModal(p);
        window.openModal('detail-modal');
    };

    window.openAdminReportDetail = async function openAdminReportDetail(idOrIdx) {
        const all = state.adminReportsCache || [];
        const report = typeof idOrIdx === 'number'
            ? all[idOrIdx]
            : all.find((r) => String(r.id) === String(idOrIdx));
        if (!report) return;
        state.selectedAdminReport = report;
        let linked = findLinkedProductForReport(report.barcode);
        state.selectedAdminReportProduct = linked;
        renderAdminReportDetailModalContent(report, linked);
        window.openModal('admin-report-detail-modal');

        if (!linked && report.barcode) {
            try {
                const { data } = await supaFetch(`/rest/v1/sl_products?barcode=eq.${encodeURIComponent(report.barcode)}&select=*&limit=1`, {
                    method: 'GET',
                    useAnon: true
                });
                const fetched = Array.isArray(data) && data[0] ? data[0] : null;
                if (fetched && state.selectedAdminReport && state.selectedAdminReport.id === report.id) {
                    state.selectedAdminReportProduct = fetched;
                    renderAdminReportDetailModalContent(state.selectedAdminReport, fetched);
                }
            } catch (e) {}
        }
    };

    window.switchAdminReportFilterTab = function switchAdminReportFilterTab(tab) {
        state.adminReportFilterTab = tab === 'resolved' ? 'resolved' : 'pending';
        renderAdminReportsRows();
    };

    function renderAdminReportsRows() {
        const box = document.getElementById('admin-reports-list');
        if (!box) return;
        const allRows = state.adminReportsCache || [];
        const pendingRows = allRows.filter((r) => String(r?.status || '').toLowerCase() === 'pending');
        const resolvedRows = allRows.filter((r) => String(r?.status || '').toLowerCase() !== 'pending');
        const activeFilter = state.adminReportFilterTab === 'resolved' ? 'resolved' : 'pending';

        const subTabBtn = document.getElementById('admin-prod-reports-subtab');
        if (subTabBtn) subTabBtn.textContent = `Issue Reports (${pendingRows.length})`;
        const pCnt = document.getElementById('admin-rep-pending-cnt');
        const rCnt = document.getElementById('admin-rep-resolved-cnt');
        if (pCnt) pCnt.textContent = String(pendingRows.length);
        if (rCnt) rCnt.textContent = String(resolvedRows.length);
        document.getElementById('admin-rep-tab-pending')?.classList.toggle('active', activeFilter === 'pending');
        document.getElementById('admin-rep-tab-resolved')?.classList.toggle('active', activeFilter === 'resolved');

        const rows = activeFilter === 'resolved' ? resolvedRows : pendingRows;
        if (!rows.length) {
            box.innerHTML = `<div class="admin-card-box" style="text-align:center; color:var(--text-muted);">${activeFilter === 'resolved' ? 'No resolved or dismissed reports yet.' : 'No pending product reports.'}</div>`;
            return;
        }
        box.innerHTML = rows.map((r) => {
            const st = String(r.status || 'pending').toLowerCase();
            const badgeCls = st === 'pending' ? 'badge-sl' : (st === 'resolved' ? 'badge-verified' : 'badge-dismissed');
            const reasonLabel = REPORT_REASON_LABELS[r.reason] || r.reason || 'other';
            const whenStr = r.created_at ? formatReportTimestamp(r.created_at) : '';
            const safeId = escapeHtml(String(r.id || '').replace(/'/g, "\\'"));
            return `
            <div class="admin-row-card admin-prod-row-clickable" onclick="openAdminReportDetail('${safeId}')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openAdminReportDetail('${safeId}');}" role="button" tabindex="0" title="Click to view full report details">
                <div class="admin-row-main">
                    <div class="admin-row-title">
                        <span>${escapeHtml(r.product_name || r.barcode)}</span>
                        <span class="badge ${badgeCls}">${escapeHtml(st)}</span>
                    </div>
                    <div class="admin-row-sub">
                        <code>${escapeHtml(r.barcode)}</code> &bull; Reason: <strong>${escapeHtml(reasonLabel)}</strong>
                        ${r.reported_by ? ` &bull; By: <strong>${escapeHtml(r.reported_by)}</strong>` : ''}
                        ${whenStr ? ` &bull; ${escapeHtml(whenStr)}` : ''}
                        ${r.suggested_name ? ` &bull; Suggested: <strong>${escapeHtml(r.suggested_name)}</strong>` : ''}
                        ${r.notes ? `<br>${escapeHtml(r.notes)}` : ''}
                    </div>
                </div>
                <div class="admin-row-actions">
                    ${st === 'pending' ? `<button type="button" class="btn btn-primary btn-compact" onclick="event.stopPropagation(); resolveAdminReport('${safeId}', 'resolved')">Resolve</button>` : ''}
                    ${st === 'pending' ? `<button type="button" class="btn btn-ghost btn-compact" onclick="event.stopPropagation(); resolveAdminReport('${safeId}', 'dismissed')">Dismiss</button>` : ''}
                </div>
            </div>
        `;
        }).join('');
    }

    window.resolveAdminReport = async function resolveAdminReport(id, status, refreshDetailModal = false) {
        try {
            await supaFetch('/rest/v1/rpc/admin_update_report_status', {
                method: 'POST',
                useAnon: true,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ p_token: state.adminSession.token, p_report_id: id, p_status: status })
            });
            const prevReport = (state.adminReportsCache || []).find((r) => String(r.id) === String(id));
            broadcastRealtimeEvent('report_status', {
                id,
                barcode: prevReport?.barcode || state.selectedAdminReport?.barcode || '',
                status
            });
            handleRealtimeReportStatusBroadcast({
                id,
                barcode: prevReport?.barcode || state.selectedAdminReport?.barcode || '',
                status
            }, { silentToast: true });
            await loadAdminReportsList();
            renderAdminReportsRows();
            if (refreshDetailModal) {
                const updated = (state.adminReportsCache || []).find((r) => String(r.id) === String(id));
                if (updated) {
                    state.selectedAdminReport = updated;
                    renderAdminReportDetailModalContent(updated, state.selectedAdminReportProduct || findLinkedProductForReport(updated.barcode));
                } else {
                    window.closeModal('admin-report-detail-modal');
                }
            }
            showToast(`Report marked ${status}.`);
        } catch (err) {
            showToast(err.message, 'error');
        }
    };

    // ================= WEBSITE CUSTOMIZER & DYNAMIC CONTENT STUDIO =================
    function renderAdminCustomizerPane(pane) {
        const c = state.siteConfig;
        const ann = c.announcement || {};
        const sections = c.custom_sections || [];
        const navLinks = c.custom_nav_links || [];
        const units = c.custom_units || DEFAULT_SITE_CONFIG.custom_units;

        pane.innerHTML = `
            <div class="admin-pane-enter">
                <div class="admin-section-head">
                    <div>
                        <h3>Website Customizer &amp; Content Studio</h3>
                        <p>Customize branding, colors, layout visibility, POS units, announcement bars, and add new blocks.</p>
                    </div>
                    <div class="admin-head-actions">
                        <button type="button" class="btn btn-primary btn-compact" id="save-customizer-btn" onclick="document.getElementById('admin-customizer-form')?.requestSubmit()">Save Customizations</button>
                    </div>
                </div>

                <form id="admin-customizer-form" onsubmit="saveSiteCustomizerForm(event)" class="admin-list-stack">
                    <div class="admin-card-box">
                        <h4>Branding, Hero &amp; Footer Copy</h4>
                        <div class="form-grid">
                            <div class="form-group">
                                <label for="cust-site-name">Site Name</label>
                                <input type="text" id="cust-site-name" class="form-control" value="${escapeHtml(c.site_name)}" />
                            </div>
                            <div class="form-group">
                                <label for="cust-badge">Navbar Badge</label>
                                <input type="text" id="cust-badge" class="form-control" value="${escapeHtml(c.brand_badge)}" />
                            </div>
                            <div class="form-group">
                                <label for="cust-brand-sub">Brand Subtitle</label>
                                <input type="text" id="cust-brand-sub" class="form-control" value="${escapeHtml(c.brand_sub)}" />
                            </div>
                            <div class="form-group">
                                <label for="cust-hero-pill">Hero Top Pill</label>
                                <input type="text" id="cust-hero-pill" class="form-control" value="${escapeHtml(c.hero_pill)}" />
                            </div>
                            <div class="form-group full">
                                <label for="cust-hero-title">Hero Headline</label>
                                <input type="text" id="cust-hero-title" class="form-control" value="${escapeHtml(c.hero_title)}" />
                            </div>
                            <div class="form-group full">
                                <label for="cust-hero-sub">Hero Description</label>
                                <textarea id="cust-hero-sub" class="form-control" rows="2">${escapeHtml(c.hero_subtitle)}</textarea>
                            </div>
                            <div class="form-group">
                                <label for="cust-search-ph">Search Input Placeholder</label>
                                <input type="text" id="cust-search-ph" class="form-control" value="${escapeHtml(c.search_placeholder)}" />
                            </div>
                            <div class="form-group">
                                <label for="cust-footer">Footer Text</label>
                                <input type="text" id="cust-footer" class="form-control" value="${escapeHtml(c.footer_text)}" />
                            </div>
                        </div>
                    </div>

                    <div class="admin-card-box">
                        <h4>Theme &amp; Accent Colors</h4>
                        <div class="form-grid" style="margin-bottom:12px;">
                            <div class="form-group">
                                <label for="cust-default-theme">Default Theme (New Visitors)</label>
                                <select id="cust-default-theme" class="form-control">
                                    <option value="dark" ${c.default_theme !== 'light' ? 'selected' : ''}>Dark Mode</option>
                                    <option value="light" ${c.default_theme === 'light' ? 'selected' : ''}>Light Mode</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label for="cust-accent-preset">Accent Color Theme</label>
                                <select id="cust-accent-preset" class="form-control" onchange="document.getElementById('cust-custom-hex-wrap').style.display=this.value==='custom'?'flex':'none'">
                                    <option value="emerald" ${c.accent_preset === 'emerald' ? 'selected' : ''}>Emerald &amp; Cyan</option>
                                    <option value="ocean" ${c.accent_preset === 'ocean' ? 'selected' : ''}>Ocean Blue</option>
                                    <option value="indigo" ${c.accent_preset === 'indigo' ? 'selected' : ''}>Royal Indigo</option>
                                    <option value="amber" ${c.accent_preset === 'amber' ? 'selected' : ''}>Amber Gold</option>
                                    <option value="rose" ${c.accent_preset === 'rose' ? 'selected' : ''}>Rose Crimson</option>
                                    <option value="custom" ${c.accent_preset === 'custom' ? 'selected' : ''}>Custom Color</option>
                                </select>
                            </div>
                            <div class="form-group" id="cust-custom-hex-wrap" style="display:${c.accent_preset === 'custom' ? 'flex' : 'none'};">
                                <label for="cust-accent-hex">Custom Accent Hex</label>
                                <input type="color" id="cust-accent-hex" class="form-control" style="height:42px; padding:4px;" value="${escapeHtml(c.custom_accent_hex || '#10b981')}" />
                            </div>
                        </div>

                        <div class="admin-list-stack">
                            <label class="admin-switch-row" for="cust-show-stats"><span><strong>Show Live Stats Strip</strong><small>Total products, SL 479, photos &amp; categories cards</small></span><span class="sl-switch"><input type="checkbox" id="cust-show-stats" ${c.show_stats !== false ? 'checked' : ''} /><span class="sl-switch-slider"></span></span></label>
                            <label class="admin-switch-row" for="cust-show-api"><span><strong>Show 1-Way API Button</strong><small>Displays API docs button in top navbar</small></span><span class="sl-switch"><input type="checkbox" id="cust-show-api" ${c.show_api_btn !== false ? 'checked' : ''} /><span class="sl-switch-slider"></span></span></label>
                            <label class="admin-switch-row" for="cust-show-theme"><span><strong>Show Theme Switch Button</strong><small>Allows visitors to toggle Light / Dark theme</small></span><span class="sl-switch"><input type="checkbox" id="cust-show-theme" ${c.show_theme_toggle !== false ? 'checked' : ''} /><span class="sl-switch-slider"></span></span></label>
                            <label class="admin-switch-row" for="cust-show-scan"><span><strong>Show Camera Barcode Scanner</strong><small>Displays Scan button in search bar</small></span><span class="sl-switch"><input type="checkbox" id="cust-show-scan" ${c.show_scanner !== false ? 'checked' : ''} /><span class="sl-switch-slider"></span></span></label>
                            <label class="admin-switch-row" for="cust-show-aibg"><span><strong>Show AI Background Remover</strong><small>Displays Remove BG button in photo uploaders</small></span><span class="sl-switch"><input type="checkbox" id="cust-show-aibg" ${c.show_ai_bg !== false ? 'checked' : ''} /><span class="sl-switch-slider"></span></span></label>
                            <label class="admin-switch-row" for="cust-show-rep"><span><strong>Show Report Issue Button</strong><small>Displays Report button inside product detail modal</small></span><span class="sl-switch"><input type="checkbox" id="cust-show-rep" ${c.show_report_btn !== false ? 'checked' : ''} /><span class="sl-switch-slider"></span></span></label>
                        </div>
                    </div>

                    <div class="admin-card-box">
                        <h4>Top Announcement Banner</h4>
                        <label class="admin-switch-row" for="cust-ann-enabled" style="margin-bottom:12px;">
                            <span><strong>Show Top Announcement Bar</strong><small>Pinned promotional or status notice at the top of the website</small></span>
                            <span class="sl-switch"><input type="checkbox" id="cust-ann-enabled" ${ann.enabled ? 'checked' : ''} /><span class="sl-switch-slider"></span></span>
                        </label>
                        <div class="form-grid">
                            <div class="form-group full">
                                <label for="cust-ann-text">Announcement Message</label>
                                <input type="text" id="cust-ann-text" class="form-control" placeholder="e.g. New Rupix POS V4.1.5 sync update available!" value="${escapeHtml(ann.text || '')}" />
                            </div>
                            <div class="form-group">
                                <label for="cust-ann-style">Banner Style</label>
                                <select id="cust-ann-style" class="form-control">
                                    <option value="info" ${ann.style === 'info' ? 'selected' : ''}>Info (Cyan / Blue)</option>
                                    <option value="success" ${ann.style === 'success' ? 'selected' : ''}>Success (Emerald)</option>
                                    <option value="warning" ${ann.style === 'warning' ? 'selected' : ''}>Warning (Amber)</option>
                                    <option value="promo" ${ann.style === 'promo' ? 'selected' : ''}>Promo (Indigo / Purple)</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label for="cust-ann-cta">Button Label (Optional)</label>
                                <input type="text" id="cust-ann-cta" class="form-control" placeholder="e.g. Learn More" value="${escapeHtml(ann.cta_label || '')}" />
                            </div>
                            <div class="form-group full">
                                <label for="cust-ann-url">Button URL (Optional)</label>
                                <input type="url" id="cust-ann-url" class="form-control" placeholder="https://..." value="${escapeHtml(ann.cta_url || '')}" />
                            </div>
                        </div>
                    </div>
                </form>

                <!-- Dynamic Content Builders (Add New Things) -->
                <div class="admin-card-box" style="margin-top:16px;">
                    <div class="admin-section-head" style="margin-bottom:10px;">
                        <div>
                            <h4 style="margin:0;">Custom Website Blocks / Cards (${sections.length})</h4>
                            <p>Add custom notice cards, guides, or promo sections anywhere on the page.</p>
                        </div>
                        <button type="button" class="btn btn-primary btn-compact" onclick="openCustomSectionModal(-1)">+ Add New Block</button>
                    </div>
                    <div class="admin-list-stack">
                        ${sections.length ? sections.map((s, idx) => `
                            <div class="admin-row-card">
                                <div class="admin-row-main">
                                    <div class="admin-row-title">
                                        <span>${escapeHtml(s.title)}</span>
                                        <span class="badge badge-source">${escapeHtml(s.placement === 'top' ? 'Above Catalog' : 'Below Catalog')}</span>
                                    </div>
                                    <div class="admin-row-sub">${escapeHtml((s.body || '').slice(0, 90))}</div>
                                </div>
                                <div class="admin-row-actions">
                                    <button type="button" class="btn btn-ghost btn-compact" onclick="openCustomSectionModal(${idx})">Edit</button>
                                    <button type="button" class="btn btn-danger-soft btn-compact" onclick="deleteCustomSection(${idx})">Delete</button>
                                </div>
                            </div>
                        `).join('') : '<div style="font-size:0.82rem; color:var(--text-muted);">No custom blocks added yet.</div>'}
                    </div>
                </div>

                <div class="admin-card-box">
                    <div class="admin-section-head" style="margin-bottom:10px;">
                        <div>
                            <h4 style="margin:0;">Custom Navbar Links (${navLinks.length})</h4>
                            <p>Add quick external links to the top navigation bar.</p>
                        </div>
                    </div>
                    <div class="admin-list-stack" style="margin-bottom:10px;">
                        ${navLinks.map((l, idx) => `
                            <div class="admin-row-card">
                                <div class="admin-row-main">
                                    <div class="admin-row-title">${escapeHtml(l.label)}</div>
                                    <div class="admin-row-sub">${escapeHtml(l.url)}</div>
                                </div>
                                <button type="button" class="btn btn-danger-soft btn-compact" onclick="deleteCustomNavLink(${idx})">Remove</button>
                            </div>
                        `).join('')}
                    </div>
                    <div style="display:flex; gap:8px; flex-wrap:wrap;">
                        <input type="text" id="new-nav-label" class="form-control" style="flex:1; min-width:130px;" placeholder="Link label (e.g. Download POS)" />
                        <input type="url" id="new-nav-url" class="form-control" style="flex:2; min-width:180px;" placeholder="https://..." />
                        <button type="button" class="btn btn-primary btn-compact" onclick="addCustomNavLink()">Add Link</button>
                    </div>
                </div>

                <div class="admin-card-box">
                    <h4 style="margin-bottom:8px;">Custom POS Units (${units.length})</h4>
                    <p style="font-size:0.8rem; color:var(--text-secondary); margin:0 0 10px;">Units shown in Add &amp; Edit Product dropdowns.</p>
                    <div class="unit-chips-wrap">
                        ${units.map((u, idx) => `
                            <span class="unit-chip-item">${escapeHtml(u)} ${units.length > 1 ? `<button type="button" onclick="removeCustomUnit(${idx})" title="Remove">&times;</button>` : ''}</span>
                        `).join('')}
                    </div>
                    <div style="display:flex; gap:8px; max-width:340px;">
                        <input type="text" id="new-unit-input" class="form-control" placeholder="New unit (e.g. Dozen, Tin)" maxlength="24" />
                        <button type="button" class="btn btn-primary btn-compact" onclick="addCustomUnit()">Add Unit</button>
                    </div>
                </div>
            </div>
        `;
        pane.querySelectorAll('select.form-control').forEach(initPremiumSelect);
    }

    window.saveSiteCustomizerForm = async function saveSiteCustomizerForm(e) {
        e.preventDefault();
        const btn = document.getElementById('save-customizer-btn');
        if (btn) { btn.disabled = true; btn.textContent = 'Saving...'; }
        try {
            const patch = {
                site_name: document.getElementById('cust-site-name')?.value.trim() || 'SL Product Facts',
                brand_badge: document.getElementById('cust-badge')?.value.trim() || '1-Way API',
                brand_sub: document.getElementById('cust-brand-sub')?.value.trim() || '',
                hero_pill: document.getElementById('cust-hero-pill')?.value.trim() || '',
                hero_title: document.getElementById('cust-hero-title')?.value.trim() || DEFAULT_SITE_CONFIG.hero_title,
                hero_subtitle: document.getElementById('cust-hero-sub')?.value.trim() || '',
                search_placeholder: document.getElementById('cust-search-ph')?.value.trim() || DEFAULT_SITE_CONFIG.search_placeholder,
                footer_text: document.getElementById('cust-footer')?.value.trim() || '',
                default_theme: document.getElementById('cust-default-theme')?.value || 'dark',
                accent_preset: document.getElementById('cust-accent-preset')?.value || 'emerald',
                custom_accent_hex: document.getElementById('cust-accent-hex')?.value || '#10b981',
                show_stats: Boolean(document.getElementById('cust-show-stats')?.checked),
                show_api_btn: Boolean(document.getElementById('cust-show-api')?.checked),
                show_theme_toggle: Boolean(document.getElementById('cust-show-theme')?.checked),
                show_scanner: Boolean(document.getElementById('cust-show-scan')?.checked),
                show_ai_bg: Boolean(document.getElementById('cust-show-aibg')?.checked),
                show_report_btn: Boolean(document.getElementById('cust-show-rep')?.checked),
                announcement: {
                    enabled: Boolean(document.getElementById('cust-ann-enabled')?.checked),
                    text: document.getElementById('cust-ann-text')?.value.trim() || '',
                    style: document.getElementById('cust-ann-style')?.value || 'info',
                    cta_label: document.getElementById('cust-ann-cta')?.value.trim() || '',
                    cta_url: document.getElementById('cust-ann-url')?.value.trim() || ''
                }
            };
            await saveSiteConfigPatch(patch);
            showToast('Website customizations saved & published!');
        } catch (err) {
            showToast(`Save failed: ${err.message}`, 'error');
        } finally {
            if (btn) { btn.disabled = false; btn.textContent = 'Save Customizations'; }
        }
    };

    window.openCustomSectionModal = function openCustomSectionModal(idx = -1) {
        const list = state.siteConfig.custom_sections || [];
        const item = idx >= 0 ? list[idx] : null;
        document.getElementById('cs-index').value = String(idx);
        document.getElementById('cs-modal-title').textContent = item ? 'Edit Custom Website Block' : 'Add Custom Website Block';
        document.getElementById('cs-title').value = item?.title || '';
        document.getElementById('cs-badge').value = item?.badge || '';
        const plSel = document.getElementById('cs-placement');
        if (plSel) {
            plSel.value = item?.placement === 'top' ? 'top' : 'bottom';
            refreshPremiumSelect(plSel);
        }
        document.getElementById('cs-body').value = item?.body || '';
        document.getElementById('cs-btn-label').value = item?.btn_label || '';
        document.getElementById('cs-btn-url').value = item?.btn_url || '';
        window.openModal('custom-section-modal');
    };

    window.submitCustomSectionForm = async function submitCustomSectionForm(e) {
        e.preventDefault();
        const idx = parseInt(document.getElementById('cs-index').value, 10);
        const list = [...(state.siteConfig.custom_sections || [])];
        const entry = {
            title: document.getElementById('cs-title').value.trim(),
            badge: document.getElementById('cs-badge').value.trim(),
            placement: document.getElementById('cs-placement').value || 'bottom',
            body: document.getElementById('cs-body').value.trim(),
            btn_label: document.getElementById('cs-btn-label').value.trim(),
            btn_url: document.getElementById('cs-btn-url').value.trim(),
            visible: true
        };
        if (idx >= 0 && idx < list.length) list[idx] = entry;
        else list.push(entry);

        try {
            await saveSiteConfigPatch({ custom_sections: list });
            window.closeModal('custom-section-modal');
            renderAdminCustomizerPane(document.getElementById('admin-main-pane'));
            showToast('Custom block saved!');
        } catch (err) {
            showToast(err.message, 'error');
        }
    };

    window.deleteCustomSection = async function deleteCustomSection(idx) {
        const list = [...(state.siteConfig.custom_sections || [])];
        list.splice(idx, 1);
        try {
            await saveSiteConfigPatch({ custom_sections: list });
            renderAdminCustomizerPane(document.getElementById('admin-main-pane'));
            showToast('Custom block deleted.');
        } catch (err) {
            showToast(err.message, 'error');
        }
    };

    window.addCustomNavLink = async function addCustomNavLink() {
        const lbl = document.getElementById('new-nav-label')?.value.trim();
        const url = document.getElementById('new-nav-url')?.value.trim();
        if (!lbl || !/^https?:\/\//i.test(url || '')) {
            showToast('Enter a valid label and https:// URL.', 'warn');
            return;
        }
        const list = [...(state.siteConfig.custom_nav_links || []), { label: lbl, url }];
        try {
            await saveSiteConfigPatch({ custom_nav_links: list });
            renderAdminCustomizerPane(document.getElementById('admin-main-pane'));
            showToast('Navbar link added!');
        } catch (err) {
            showToast(err.message, 'error');
        }
    };

    window.deleteCustomNavLink = async function deleteCustomNavLink(idx) {
        const list = [...(state.siteConfig.custom_nav_links || [])];
        list.splice(idx, 1);
        try {
            await saveSiteConfigPatch({ custom_nav_links: list });
            renderAdminCustomizerPane(document.getElementById('admin-main-pane'));
            showToast('Navbar link removed.');
        } catch (err) {
            showToast(err.message, 'error');
        }
    };

    window.addCustomUnit = async function addCustomUnit() {
        const val = document.getElementById('new-unit-input')?.value.trim();
        if (!val) return;
        const list = [...(state.siteConfig.custom_units || DEFAULT_SITE_CONFIG.custom_units)];
        if (list.some((u) => u.toLowerCase() === val.toLowerCase())) {
            showToast('Unit already exists.', 'warn');
            return;
        }
        list.push(val);
        try {
            await saveSiteConfigPatch({ custom_units: list });
            renderAdminCustomizerPane(document.getElementById('admin-main-pane'));
            showToast(`Added unit "${val}"`);
        } catch (err) {
            showToast(err.message, 'error');
        }
    };

    window.removeCustomUnit = async function removeCustomUnit(idx) {
        const list = [...(state.siteConfig.custom_units || [])];
        if (list.length <= 1) return;
        list.splice(idx, 1);
        try {
            await saveSiteConfigPatch({ custom_units: list });
            renderAdminCustomizerPane(document.getElementById('admin-main-pane'));
            showToast('Unit removed.');
        } catch (err) {
            showToast(err.message, 'error');
        }
    };

    // ================= SUPER ADMIN POPUP AD STUDIO =================
    async function loadPopupAdCatalogProducts(forceRefresh = false) {
        if (!forceRefresh && Array.isArray(state.popupAdCatalogProducts) && state.popupAdCatalogProducts.length) {
            return state.popupAdCatalogProducts;
        }
        const cfg = getConfig();
        if (!cfg.isConfigured) {
            state.popupAdCatalogProducts = [...(state.products || [])];
            return state.popupAdCatalogProducts;
        }
        try {
            const { data } = await supaFetch('/rest/v1/sl_products?select=barcode,name,brand,category,size,unit,image_url,verified&order=name.asc&limit=500', {
                method: 'GET',
                useAnon: true
            });
            const merged = new Map();
            (Array.isArray(data) ? data : []).forEach((p) => {
                if (p && p.barcode) merged.set(String(p.barcode).trim(), p);
            });
            (state.products || []).forEach((p) => {
                if (p && p.barcode && !merged.has(String(p.barcode).trim())) {
                    merged.set(String(p.barcode).trim(), p);
                }
            });
            state.popupAdCatalogProducts = Array.from(merged.values());
        } catch (e) {
            state.popupAdCatalogProducts = [...(state.products || [])];
        }
        return state.popupAdCatalogProducts;
    }

    function populatePopupAdProductSelect(selectedBarcode = '', filterQuery = '') {
        const sel = document.getElementById('ad-product-select');
        if (!sel) return;
        const cleanSel = String(selectedBarcode || '').trim();
        const q = getLiveFilterQuery(filterQuery, 2).toLowerCase();
        let list = Array.isArray(state.popupAdCatalogProducts) ? state.popupAdCatalogProducts : [];
        if (q) {
            list = list.filter((p) => {
                const hay = `${p.name || ''} ${p.brand || ''} ${p.barcode || ''} ${p.category || ''}`.toLowerCase();
                return hay.includes(q) || String(p.barcode || '').trim() === cleanSel;
            });
        }
        const hasSelected = cleanSel && list.some((p) => String(p.barcode || '').trim() === cleanSel);
        if (cleanSel && !hasSelected) {
            const fromPool = (state.popupAdCatalogProducts || []).find((p) => String(p.barcode || '').trim() === cleanSel);
            if (fromPool) list = [fromPool, ...list];
        }
        const emptyLabel = list.length ? '— Select a product to link —' : (q ? '— No matching product found —' : '— Loading products... —');
        sel.innerHTML = `<option value="">${escapeHtml(emptyLabel)}</option>` + list.map((p) => {
            const brandPart = p.brand ? ` — ${p.brand}` : '';
            const label = `${p.name || 'Unnamed'}${brandPart} (${p.barcode})`;
            return `<option value="${escapeHtml(p.barcode)}">${escapeHtml(label)}</option>`;
        }).join('');
        if (cleanSel && sel.querySelector(`option[value="${CSS.escape(cleanSel)}"]`)) {
            sel.value = cleanSel;
        } else {
            sel.value = '';
        }
        refreshPremiumSelect(sel);
        updatePopupAdLinkedProductCard(sel.value);
    }

    function updatePopupAdLinkedProductCard(barcode) {
        const card = document.getElementById('ad-linked-product-card');
        if (!card) return;
        const clean = String(barcode || '').trim();
        if (!clean) {
            card.style.display = 'none';
            card.innerHTML = '';
            return;
        }
        const p = (state.popupAdCatalogProducts || []).find((x) => String(x.barcode || '').trim() === clean)
            || (state.products || []).find((x) => String(x.barcode || '').trim() === clean)
            || null;
        const imgUrl = safeImageUrl(p?.image_url);
        const title = p?.name || document.getElementById('ad-cta-product-name-hidden')?.value || `Barcode: ${clean}`;
        const subParts = [p?.brand, p?.size, clean].filter(Boolean);
        card.innerHTML = `
            <div class="popup-ad-linked-thumb">
                ${imgUrl
                    ? `<img src="${escapeHtml(imgUrl)}" alt="${escapeHtml(title)}" />`
                    : `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" style="color:var(--text-muted)"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>`
                }
            </div>
            <div class="popup-ad-linked-info">
                <div class="popup-ad-linked-title">${escapeHtml(title)}</div>
                <div class="popup-ad-linked-sub">${escapeHtml(subParts.join(' • '))}</div>
            </div>
            <button type="button" class="btn btn-danger-soft btn-compact" onclick="clearPopupAdLinkedProduct()">Unlink</button>
        `;
        card.style.display = 'flex';
        const hiddenName = document.getElementById('ad-cta-product-name-hidden');
        if (hiddenName && p?.name) hiddenName.value = p.name;
    }

    function renderAdminPopupAdPane(pane) {
        if (!pane) return;
        const ads = getSortedPopupAds(state.siteConfig);
        const masterOn = state.siteConfig?.popup_ads_enabled !== false;
        const enabledCount = ads.filter((item) => item.enabled && isPopupAdRenderable(item)).length;

        pane.innerHTML = `
            <div class="admin-pane-enter admin-list-stack">
                <div class="admin-section-head">
                    <div>
                        <h3>Website Popup Ads Studio</h3>
                        <p>Manage multiple popup ads in custom order (1, 2, 3...). Turn all ads ON or OFF with the main switch, or click Edit / + Add New Popup Ad to configure an ad in a popup window.</p>
                    </div>
                    <div class="popup-ad-studio-head-actions">
                        <button type="button" class="btn btn-ghost btn-compact" onclick="previewPopupAdSequence()" ${enabledCount ? '' : 'disabled'}>Preview Sequence (${enabledCount})</button>
                        <button type="button" class="btn btn-primary btn-compact" onclick="startNewPopupAdForm()">+ Add New Popup Ad</button>
                    </div>
                </div>

                <!-- Main Switch to Turn ALL Popup Ads ON / OFF -->
                <div class="admin-card-box">
                    <label class="admin-switch-row" for="popup-ads-master-switch">
                        <span>
                            <strong>Enable All Website Popup Ads (Main Switch) <span class="badge ${masterOn ? 'badge-verified' : 'badge-source'}" style="margin-left:6px;">${masterOn ? 'ALL ON' : 'ALL OFF'}</span></strong>
                            <small>${masterOn
                                ? (enabledCount ? `${enabledCount} active popup ad(s) will open automatically when visitors visit the site` : 'Main switch is ON, but no individual ads are enabled below')
                                : 'Main switch is OFF — all startup popup ads are paused without losing your individual ad settings'}</small>
                        </span>
                        <span class="sl-switch">
                            <input type="checkbox" id="popup-ads-master-switch" ${masterOn ? 'checked' : ''} onchange="toggleAllPopupAdsMaster(this.checked)" />
                            <span class="sl-switch-slider"></span>
                        </span>
                    </label>
                </div>

                <!-- Ordered Popup Ads Queue (1, 2, 3...) -->
                <div class="admin-card-box">
                    <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap; margin-bottom:12px;">
                        <h4 style="margin:0;">Popup Ads Sequence (${ads.length} Total &bull; ${enabledCount} Enabled${masterOn ? '' : ' &bull; Paused by Main Switch'})</h4>
                        <span style="font-size:0.78rem; color:var(--text-secondary);">Set Order (1, 2, 3...) to control opening sequence</span>
                    </div>
                    ${ads.length ? `
                        <div class="popup-ads-queue-list">
                            ${ads.map((item, idx) => {
                                const isProd = item.cta_type === 'product' && item.cta_product_barcode;
                                const targetDesc = isProd
                                    ? `Product: ${item.cta_product_name || item.cta_product_barcode} (${item.cta_product_barcode})`
                                    : (item.cta_url ? `Link: ${item.cta_url}` : 'Close button only');
                                const itemImg = safeImageUrl(item.image_url);
                                return `
                                    <div class="popup-ad-queue-item">
                                        <div class="popup-ad-order-controls">
                                            <label class="popup-ad-order-label" title="Display Order (1, 2, 3...)">
                                                <span>#</span>
                                                <input type="number" min="1" max="99" class="popup-ad-order-input" value="${item.order}" onchange="changePopupAdOrder('${escapeHtml(item.id)}', this.value)" aria-label="Display order" />
                                            </label>
                                            <div class="popup-ad-move-btns">
                                                <button type="button" class="btn btn-ghost btn-compact" onclick="movePopupAdOrder('${escapeHtml(item.id)}', -1)" ${idx === 0 ? 'disabled' : ''} title="Move Up">&uarr;</button>
                                                <button type="button" class="btn btn-ghost btn-compact" onclick="movePopupAdOrder('${escapeHtml(item.id)}', 1)" ${idx === ads.length - 1 ? 'disabled' : ''} title="Move Down">&darr;</button>
                                            </div>
                                        </div>
                                        <div class="popup-ad-queue-thumb">
                                            ${itemImg
                                                ? `<img src="${escapeHtml(itemImg)}" alt="Ad" />`
                                                : `<span>AD ${idx + 1}</span>`
                                            }
                                        </div>
                                        <div class="popup-ad-queue-main">
                                            <div class="admin-row-title">
                                                <span>${escapeHtml(item.title || (itemImg ? 'Image Poster Ad' : 'Untitled Ad'))}</span>
                                                <span class="badge ${item.enabled ? 'badge-verified' : 'badge-source'}">${item.enabled ? 'ACTIVE' : 'OFF'}</span>
                                            </div>
                                            <div class="admin-row-sub">${escapeHtml(targetDesc)}</div>
                                        </div>
                                        <div class="popup-ad-queue-actions">
                                            <label class="sl-switch" title="Enable / Disable this Ad">
                                                <input type="checkbox" ${item.enabled ? 'checked' : ''} onchange="togglePopupAdItemEnabled('${escapeHtml(item.id)}', this.checked)" />
                                                <span class="sl-switch-slider"></span>
                                            </label>
                                            <button type="button" class="btn btn-ghost btn-compact" onclick="previewSingleStoredPopupAd('${escapeHtml(item.id)}')">Preview</button>
                                            <button type="button" class="btn btn-ghost btn-compact" onclick="editPopupAdItem('${escapeHtml(item.id)}')">Edit</button>
                                            <button type="button" class="btn btn-danger-soft btn-compact" onclick="deletePopupAdItem('${escapeHtml(item.id)}')">Delete</button>
                                        </div>
                                    </div>
                                `;
                            }).join('')}
                        </div>
                    ` : `
                        <div style="text-align:center; padding:22px 12px; color:var(--text-secondary); font-size:0.86rem;">
                            No popup ads added yet. Click <strong>+ Add New Popup Ad</strong> above to create your first popup ad!
                        </div>
                    `}
                </div>
            </div>
        `;
    }

    function openPopupAdEditorModal(targetId = '__NEW__') {
        const ads = getSortedPopupAds(state.siteConfig);
        const editingAd = (targetId && targetId !== '__NEW__')
            ? (ads.find((a) => a.id === targetId) || null)
            : null;
        const isCreatingNew = !editingAd;
        state.popupAdEditingId = isCreatingNew ? '__NEW__' : editingAd.id;

        const ad = editingAd || {
            ...DEFAULT_SITE_CONFIG.popup_ad,
            id: '',
            enabled: true,
            order: ads.length + 1,
            cta_type: 'url',
            cta_label: 'Visit Link',
            cta_url: '',
            cta_product_barcode: '',
            cta_product_name: ''
        };

        state.popupAdCtaMode = ad.cta_type === 'product' ? 'product' : 'url';
        state.popupAdPendingBlob = null;
        if (state.popupAdPreviewUrl && state.popupAdPreviewUrl.startsWith('blob:')) {
            try { URL.revokeObjectURL(state.popupAdPreviewUrl); } catch (e) {}
        }
        state.popupAdPreviewUrl = safeImageUrl(ad.image_url);

        const titleEl = document.getElementById('popup-ad-editor-title');
        if (titleEl) {
            titleEl.textContent = isCreatingNew
                ? `Add New Popup Ad (#${ad.order})`
                : `Edit Popup Ad #${ad.order}`;
        }
        const saveBtn = document.getElementById('save-popup-ad-btn');
        if (saveBtn) {
            saveBtn.textContent = isCreatingNew
                ? 'Save & Add Popup Ad'
                : `Save Changes (Ad #${ad.order})`;
        }

        const bodyEl = document.getElementById('popup-ad-editor-body');
        if (!bodyEl) return;

        bodyEl.innerHTML = `
            <div class="admin-list-stack">
                <div class="admin-card-box" style="margin-bottom:0;">
                    <label class="admin-switch-row" for="ad-enabled">
                        <span>
                            <strong>Enable This Popup Ad</strong>
                            <small>Active ads appear in numerical order (1, 2, 3...) when visitors load or close the previous ad</small>
                        </span>
                        <span class="sl-switch">
                            <input type="checkbox" id="ad-enabled" ${ad.enabled ? 'checked' : ''} />
                            <span class="sl-switch-slider"></span>
                        </span>
                    </label>
                </div>

                <div class="admin-card-box" style="margin-bottom:0;">
                    <h4>Ad Banner / Poster Image (Optional)</h4>
                    <div style="display:flex; flex-direction:column; gap:12px;">
                        <div class="popup-ad-admin-thumb" id="ad-image-preview">
                            ${state.popupAdPreviewUrl
                                ? `<img src="${escapeHtml(state.popupAdPreviewUrl)}" alt="Popup Ad Preview" />`
                                : '<span>No ad image selected (Upload or paste URL below)</span>'
                            }
                        </div>
                        <div class="popup-ad-admin-upload-row">
                            <label for="ad-image-file" class="btn btn-primary btn-compact" style="margin:0; cursor:pointer;">Upload Ad Image</label>
                            <input type="file" id="ad-image-file" accept="image/*,.gif,.webp,.png,.jpg,.jpeg" style="display:none;" onchange="handlePopupAdImageSelected(this)" />
                            <button type="button" id="ad-image-clear-btn" class="btn btn-danger-soft btn-compact" style="display:${state.popupAdPreviewUrl ? 'inline-flex' : 'none'};" onclick="clearPopupAdImage()">Remove Image</button>
                        </div>
                        <div class="form-group" style="margin:0;">
                            <label for="ad-image-url">Or Paste Image URL</label>
                            <input type="url" id="ad-image-url" class="form-control" placeholder="https://..." value="${escapeHtml(ad.image_url || '')}" oninput="syncPopupAdUrlPreview(this.value)" />
                        </div>
                    </div>
                </div>

                <div class="admin-card-box" style="margin-bottom:0;">
                    <h4>Ad Order, Copy &amp; Bottom Button Action</h4>
                    <div class="form-grid">
                        <div class="form-group">
                            <label for="ad-order">Display Order (1, 2, 3...)</label>
                            <input type="number" id="ad-order" class="form-control" min="1" max="99" value="${ad.order || 1}" required />
                        </div>
                        <div class="form-group">
                            <label for="ad-delay">Show Delay (First Ad on Load)</label>
                            <select id="ad-delay" class="form-control">
                                <option value="0" ${Number(ad.delay_ms) === 0 ? 'selected' : ''}>Instant (0s)</option>
                                <option value="450" ${(ad.delay_ms === undefined || Number(ad.delay_ms) === 450) ? 'selected' : ''}>Fast Smooth (0.45s)</option>
                                <option value="1000" ${Number(ad.delay_ms) === 1000 ? 'selected' : ''}>1 Second</option>
                                <option value="2000" ${Number(ad.delay_ms) === 2000 ? 'selected' : ''}>2 Seconds</option>
                                <option value="3000" ${Number(ad.delay_ms) === 3000 ? 'selected' : ''}>3 Seconds</option>
                                <option value="5000" ${Number(ad.delay_ms) === 5000 ? 'selected' : ''}>5 Seconds</option>
                                <option value="8000" ${Number(ad.delay_ms) === 8000 ? 'selected' : ''}>8 Seconds</option>
                                <option value="10000" ${Number(ad.delay_ms) === 10000 ? 'selected' : ''}>10 Seconds</option>
                                <option value="15000" ${Number(ad.delay_ms) === 15000 ? 'selected' : ''}>15 Seconds</option>
                                <option value="20000" ${Number(ad.delay_ms) === 20000 ? 'selected' : ''}>20 Seconds</option>
                                <option value="30000" ${Number(ad.delay_ms) === 30000 ? 'selected' : ''}>30 Seconds</option>
                            </select>
                        </div>
                        <div class="form-group full">
                            <label for="ad-badge">Badge Tag (Optional)</label>
                            <input type="text" id="ad-badge" class="form-control" placeholder="e.g. SPECIAL OFFER, SPONSORED, NEW" maxlength="30" value="${escapeHtml(ad.badge || '')}" />
                        </div>
                        <div class="form-group full">
                            <label for="ad-title">Ad Headline / Title</label>
                            <input type="text" id="ad-title" class="form-control" placeholder="e.g. Check out this Featured Product!" maxlength="120" value="${escapeHtml(ad.title || '')}" />
                        </div>
                        <div class="form-group full">
                            <label for="ad-subtitle">Ad Description / Details</label>
                            <textarea id="ad-subtitle" class="form-control" rows="3" placeholder="Enter promotional message, discount details, or announcement..." maxlength="500">${escapeHtml(ad.subtitle || '')}</textarea>
                        </div>
                        <div class="form-group full">
                            <label>Bottom Button Action Type</label>
                            <div class="popup-ad-cta-mode-tabs">
                                <button type="button" id="ad-cta-mode-url" class="pill ${state.popupAdCtaMode === 'url' ? 'active' : ''}" onclick="setPopupAdCtaMode('url')">Open Web Link (URL)</button>
                                <button type="button" id="ad-cta-mode-product" class="pill ${state.popupAdCtaMode === 'product' ? 'active' : ''}" onclick="setPopupAdCtaMode('product')">Open Product Details Card</button>
                            </div>
                        </div>
                        <div class="form-group">
                            <label for="ad-cta-label">Action Button Text</label>
                            <input type="text" id="ad-cta-label" class="form-control" placeholder="${state.popupAdCtaMode === 'product' ? 'e.g. View Product, See Details' : 'e.g. Visit Website, Shop Now'}" maxlength="40" value="${escapeHtml(ad.cta_label || '')}" />
                        </div>
                        <div class="form-group" id="ad-cta-url-group" style="display:${state.popupAdCtaMode === 'url' ? 'flex' : 'none'};">
                            <label for="ad-cta-url">Action Button Web Link (URL)</label>
                            <input type="url" id="ad-cta-url" class="form-control" placeholder="https://example.com" maxlength="500" value="${escapeHtml(ad.cta_url || '')}" />
                        </div>
                    </div>

                    <div id="ad-cta-url-options" style="display:${state.popupAdCtaMode === 'url' ? 'block' : 'none'}; margin-top:12px;">
                        <label class="admin-switch-row" for="ad-new-tab">
                            <span>
                                <strong>Open Web Link in New Tab</strong>
                                <small>Keeps SL Product Facts open in the background when visitors click the button</small>
                            </span>
                            <span class="sl-switch">
                                <input type="checkbox" id="ad-new-tab" ${ad.open_in_new_tab !== false ? 'checked' : ''} />
                                <span class="sl-switch-slider"></span>
                            </span>
                        </label>
                    </div>

                    <!-- Link Product Picker (Search + Barcode Scan + Custom Premium Dropdown) -->
                    <div id="ad-cta-product-group" class="popup-ad-product-picker" style="display:${state.popupAdCtaMode === 'product' ? 'flex' : 'none'};">
                        <input type="hidden" id="ad-cta-product-name-hidden" value="${escapeHtml(ad.cta_product_name || '')}" />
                        <div class="form-group" style="margin:0;">
                            <label for="ad-product-search">Search or Scan Product Barcode to Link</label>
                            <div class="popup-ad-product-search-row">
                                <input type="text" id="ad-product-search" class="form-control" placeholder="Search by product name, brand, or barcode..." oninput="onPopupAdProductSearchInput(this.value)" />
                                <button type="button" class="btn btn-primary btn-compact" onclick="openScannerModal('popup_ad_product')" title="Scan barcode with camera">
                                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2"/><line x1="7" y1="12" x2="17" y2="12"/></svg>
                                    <span>Scan</span>
                                </button>
                            </div>
                        </div>
                        <div class="form-group" style="margin:0;">
                            <label for="ad-product-select">Select Linked Product (Searchable Dropdown)</label>
                            <select id="ad-product-select" class="form-control" data-searchable="1" onchange="onPopupAdProductSelectChange(this.value)">
                                <option value="">Loading products...</option>
                            </select>
                        </div>
                        <div id="ad-linked-product-card" class="popup-ad-linked-card" style="display:none;"></div>
                    </div>
                </div>
            </div>
        `;

        bodyEl.querySelectorAll('select.form-control').forEach(initPremiumSelect);
        window.openModal('popup-ad-editor-modal');
        loadPopupAdCatalogProducts(false).then(() => {
            populatePopupAdProductSelect(ad.cta_product_barcode || '', '');
        });
    }

    window.setPopupAdCtaMode = function setPopupAdCtaMode(mode) {
        state.popupAdCtaMode = mode === 'product' ? 'product' : 'url';
        const isProd = state.popupAdCtaMode === 'product';
        document.getElementById('ad-cta-mode-url')?.classList.toggle('active', !isProd);
        document.getElementById('ad-cta-mode-product')?.classList.toggle('active', isProd);
        const urlGrp = document.getElementById('ad-cta-url-group');
        const urlOpts = document.getElementById('ad-cta-url-options');
        const prodGrp = document.getElementById('ad-cta-product-group');
        if (urlGrp) urlGrp.style.display = isProd ? 'none' : 'flex';
        if (urlOpts) urlOpts.style.display = isProd ? 'none' : 'block';
        if (prodGrp) prodGrp.style.display = isProd ? 'flex' : 'none';
        const labelInp = document.getElementById('ad-cta-label');
        if (labelInp) {
            const curr = labelInp.value.trim();
            if (!curr || curr === 'Visit Link' || curr === 'View Product') {
                labelInp.value = isProd ? 'View Product' : 'Visit Link';
            }
            labelInp.placeholder = isProd ? 'e.g. View Product, See Details' : 'e.g. Visit Website, Shop Now';
        }
        if (isProd) {
            loadPopupAdCatalogProducts(false).then(() => {
                const currVal = document.getElementById('ad-product-select')?.value || '';
                populatePopupAdProductSelect(currVal, document.getElementById('ad-product-search')?.value || '');
            });
        }
    };

    let popupAdProdSearchTimer = null;
    window.onPopupAdProductSearchInput = function onPopupAdProductSearchInput(val) {
        const clean = String(val || '').trim();
        const currSelected = document.getElementById('ad-product-select')?.value || '';
        populatePopupAdProductSelect(currSelected, clean);

        clearTimeout(popupAdProdSearchTimer);
        if (!clean || clean.length < 2) return;
        popupAdProdSearchTimer = setTimeout(async () => {
            try {
                const safeQ = clean.replace(/[(),]/g, ' ').trim();
                const params = new URLSearchParams();
                params.set('select', 'barcode,name,brand,category,size,unit,image_url,verified');
                params.set('limit', '60');
                params.set('or', `(name.ilike.*${safeQ}*,brand.ilike.*${safeQ}*,barcode.ilike.*${safeQ}*)`);
                const { data } = await supaFetch(`/rest/v1/sl_products?${params.toString()}`, { method: 'GET', useAnon: true });
                if (Array.isArray(data) && data.length) {
                    const byCode = new Map((state.popupAdCatalogProducts || []).map((p) => [String(p.barcode).trim(), p]));
                    data.forEach((p) => { if (p && p.barcode) byCode.set(String(p.barcode).trim(), p); });
                    state.popupAdCatalogProducts = Array.from(byCode.values());
                    const latestInput = String(document.getElementById('ad-product-search')?.value || '').trim();
                    const latestSel = document.getElementById('ad-product-select')?.value || '';
                    const exactMatch = data.find((p) => String(p.barcode || '').trim() === latestInput);
                    populatePopupAdProductSelect(exactMatch ? exactMatch.barcode : latestSel, latestInput);
                }
            } catch (e) {}
        }, 280);
    };

    window.onPopupAdProductSelectChange = function onPopupAdProductSelectChange(barcode) {
        updatePopupAdLinkedProductCard(barcode);
    };

    window.clearPopupAdLinkedProduct = function clearPopupAdLinkedProduct() {
        const sel = document.getElementById('ad-product-select');
        if (sel) {
            sel.value = '';
            refreshPremiumSelect(sel);
        }
        const hiddenName = document.getElementById('ad-cta-product-name-hidden');
        if (hiddenName) hiddenName.value = '';
        updatePopupAdLinkedProductCard('');
    };

    window.selectPopupAdProductByBarcode = async function selectPopupAdProductByBarcode(rawBarcode) {
        const clean = String(rawBarcode || '').trim();
        if (!clean) return;
        window.setPopupAdCtaMode('product');
        await loadPopupAdCatalogProducts(false);
        let found = (state.popupAdCatalogProducts || []).find((p) => String(p.barcode || '').trim() === clean);
        if (!found) {
            try {
                const { data } = await supaFetch(`/rest/v1/sl_products?barcode=eq.${encodeURIComponent(clean)}&select=barcode,name,brand,category,size,unit,image_url,verified&limit=1`, {
                    method: 'GET',
                    useAnon: true
                });
                if (Array.isArray(data) && data[0]) {
                    found = data[0];
                    state.popupAdCatalogProducts = [found, ...(state.popupAdCatalogProducts || [])];
                }
            } catch (e) {}
        }
        const searchInp = document.getElementById('ad-product-search');
        if (searchInp) searchInp.value = '';
        if (!found) {
            showToast(`Barcode "${clean}" not found in products database.`, 'warn');
            return;
        }
        populatePopupAdProductSelect(found.barcode, '');
        showToast(`Linked product: ${found.name} (${found.barcode})`);
    };

    window.startNewPopupAdForm = function startNewPopupAdForm() {
        openPopupAdEditorModal('__NEW__');
    };

    window.editPopupAdItem = function editPopupAdItem(id) {
        openPopupAdEditorModal(id);
    };

    window.toggleAllPopupAdsMaster = async function toggleAllPopupAdsMaster(enabled) {
        if (!canManagePopupAds()) {
            showToast('You do not have permission to configure website popup ads.', 'warn');
            renderAdminPopupAdPane(document.getElementById('admin-main-pane'));
            return;
        }
        try {
            await saveSiteConfigPatch({ popup_ads_enabled: Boolean(enabled) });
            state.popupAdShownThisLoad = true;
            renderAdminPopupAdPane(document.getElementById('admin-main-pane'));
            showToast(enabled ? 'All Popup Ads turned ON!' : 'All Popup Ads turned OFF!');
        } catch (err) {
            renderAdminPopupAdPane(document.getElementById('admin-main-pane'));
            showToast(`Update failed: ${err.message}`, 'error');
        }
    };

    async function persistPopupAdsList(newList) {
        const normalized = newList
            .map((item, idx) => normalizeSinglePopupAd(item, idx))
            .sort((a, b) => (a.order - b.order));
        const activeFirst = normalized.find((item) => item.enabled) || normalized[0] || { ...DEFAULT_SITE_CONFIG.popup_ad, enabled: false };
        await saveSiteConfigPatch({
            popup_ads: normalized,
            popup_ad: activeFirst
        });
        state.popupAdShownThisLoad = true;
    }

    function canManagePopupAds() {
        return Boolean(state.adminSession?.admin?.is_super_admin || hasAdminService('tab_popup_ad'));
    }

    window.togglePopupAdItemEnabled = async function togglePopupAdItemEnabled(id, enabled) {
        if (!canManagePopupAds()) {
            showToast('You do not have permission to configure website popup ads.', 'warn');
            return;
        }
        const ads = getSortedPopupAds(state.siteConfig).map((a) => (a.id === id ? { ...a, enabled: Boolean(enabled) } : a));
        try {
            await persistPopupAdsList(ads);
            renderAdminPopupAdPane(document.getElementById('admin-main-pane'));
            showToast(enabled ? 'Popup Ad enabled in sequence.' : 'Popup Ad turned OFF.');
        } catch (err) {
            showToast(`Update failed: ${err.message}`, 'error');
        }
    };

    window.changePopupAdOrder = async function changePopupAdOrder(id, rawOrder) {
        if (!canManagePopupAds()) return;
        const targetOrder = Math.max(1, parseInt(rawOrder, 10) || 1);
        const ads = getSortedPopupAds(state.siteConfig);
        const idx = ads.findIndex((a) => a.id === id);
        if (idx === -1) return;
        const [moved] = ads.splice(idx, 1);
        const insertAt = Math.min(ads.length, targetOrder - 1);
        ads.splice(insertAt, 0, moved);
        const reordered = ads.map((a, i) => ({ ...a, order: i + 1 }));
        try {
            await persistPopupAdsList(reordered);
            renderAdminPopupAdPane(document.getElementById('admin-main-pane'));
            showToast(`Moved to Order #${insertAt + 1}`);
        } catch (err) {
            showToast(`Reorder failed: ${err.message}`, 'error');
        }
    };

    window.movePopupAdOrder = async function movePopupAdOrder(id, delta) {
        if (!canManagePopupAds()) return;
        const ads = getSortedPopupAds(state.siteConfig);
        const idx = ads.findIndex((a) => a.id === id);
        const nextIdx = idx + Number(delta || 0);
        if (idx === -1 || nextIdx < 0 || nextIdx >= ads.length) return;
        const [moved] = ads.splice(idx, 1);
        ads.splice(nextIdx, 0, moved);
        const reordered = ads.map((a, i) => ({ ...a, order: i + 1 }));
        try {
            await persistPopupAdsList(reordered);
            renderAdminPopupAdPane(document.getElementById('admin-main-pane'));
        } catch (err) {
            showToast(`Reorder failed: ${err.message}`, 'error');
        }
    };

    window.deletePopupAdItem = async function deletePopupAdItem(id) {
        if (!canManagePopupAds()) return;
        const ok = await showCustomConfirm({
            title: 'Delete Popup Ad',
            message: 'Remove this popup ad from the website ad sequence?',
            confirmText: 'Delete',
            danger: true
        });
        if (!ok) return;
        const ads = getSortedPopupAds(state.siteConfig)
            .filter((a) => a.id !== id)
            .map((a, i) => ({ ...a, order: i + 1 }));
        try {
            await persistPopupAdsList(ads);
            if (state.popupAdEditingId === id) {
                state.popupAdEditingId = ads[0]?.id || '__NEW__';
            }
            renderAdminPopupAdPane(document.getElementById('admin-main-pane'));
            showToast('Popup ad deleted.');
        } catch (err) {
            showToast(`Delete failed: ${err.message}`, 'error');
        }
    };

    window.previewSingleStoredPopupAd = function previewSingleStoredPopupAd(id) {
        const ad = getSortedPopupAds(state.siteConfig).find((a) => a.id === id);
        if (!ad) return;
        state.popupAdIsPreview = 'single';
        state.popupAdSuppressNextQueue = true;
        if (!renderAndOpenPopupAd(ad, null)) {
            showToast('This ad has no content yet.', 'warn');
        } else {
            playEventAudio('popup_ad_open');
        }
    };

    window.previewPopupAdSequence = function previewPopupAdSequence() {
        const queue = getSortedPopupAds(state.siteConfig, { onlyEnabled: true });
        if (!queue.length) {
            showToast('No active popup ads to preview.', 'warn');
            return;
        }
        startPopupAdQueue(queue, 'sequence');
    };

    window.handlePopupAdImageSelected = async function handlePopupAdImageSelected(inp) {
        const file = inp?.files?.[0];
        if (!file) return;
        try {
            const extMatch = String(file.name || '').toLowerCase().match(/\.([a-z0-9]+)$/);
            const rawExt = extMatch ? extMatch[1] : '';
            const mime = String(file.type || '').toLowerCase();
            const isGif = rawExt === 'gif' || mime === 'image/gif';
            const isWebp = rawExt === 'webp' || mime === 'image/webp';
            const isAnimWebp = isWebp ? await isAnimatedWebpFile(file) : false;

            let finalBlob = null;
            let finalExt = 'webp';
            if (isGif || isAnimWebp) {
                if (file.size > 5 * 1024 * 1024) {
                    throw new Error('Animated GIF/WebP must be 5 MB or smaller.');
                }
                finalBlob = file;
                finalExt = isGif ? 'gif' : 'webp';
            } else {
                const comp = await compressImageSource(file, 1080, 1080, 0.88, true);
                finalBlob = comp.blob;
                finalExt = comp.ext || 'webp';
            }

            state.popupAdPendingBlob = finalBlob;
            state.popupAdPendingExt = finalExt;
            if (state.popupAdPreviewUrl && state.popupAdPreviewUrl.startsWith('blob:')) {
                try { URL.revokeObjectURL(state.popupAdPreviewUrl); } catch (e) {}
            }
            state.popupAdPreviewUrl = URL.createObjectURL(finalBlob);
            const urlInp = document.getElementById('ad-image-url');
            if (urlInp) urlInp.value = '';
            updatePopupAdPreviewBox(state.popupAdPreviewUrl);
            showToast((isGif || isAnimWebp)
                ? 'Animated GIF ready (animation preserved)! Click Save to publish.'
                : 'Ad image ready! Click Save to upload.');
        } catch (err) {
            if (inp) inp.value = '';
            showToast(`Could not process image: ${err.message}`, 'error');
        }
    };

    window.syncPopupAdUrlPreview = function syncPopupAdUrlPreview(val) {
        state.popupAdPendingBlob = null;
        const clean = safeImageUrl(val);
        state.popupAdPreviewUrl = clean;
        updatePopupAdPreviewBox(clean);
    };

    window.clearPopupAdImage = function clearPopupAdImage() {
        state.popupAdPendingBlob = null;
        if (state.popupAdPreviewUrl && state.popupAdPreviewUrl.startsWith('blob:')) {
            try { URL.revokeObjectURL(state.popupAdPreviewUrl); } catch (e) {}
        }
        state.popupAdPreviewUrl = '';
        const fileInp = document.getElementById('ad-image-file');
        const urlInp = document.getElementById('ad-image-url');
        if (fileInp) fileInp.value = '';
        if (urlInp) urlInp.value = '';
        updatePopupAdPreviewBox('');
    };

    function updatePopupAdPreviewBox(src) {
        const box = document.getElementById('ad-image-preview');
        const clr = document.getElementById('ad-image-clear-btn');
        if (box) {
            box.innerHTML = src
                ? `<img src="${escapeHtml(src)}" alt="Popup Ad Preview" />`
                : '<span>No ad image selected (Upload or paste URL below)</span>';
        }
        if (clr) clr.style.display = src ? 'inline-flex' : 'none';
    }

    function readPopupAdFormDraft() {
        const cta_type = state.popupAdCtaMode === 'product' ? 'product' : 'url';
        const selectedBarcode = document.getElementById('ad-product-select')?.value.trim() || '';
        const foundProd = (state.popupAdCatalogProducts || []).find((p) => String(p.barcode || '').trim() === selectedBarcode);
        const orderNum = Math.max(1, parseInt(document.getElementById('ad-order')?.value || '1', 10) || 1);
        return {
            id: (state.popupAdEditingId && state.popupAdEditingId !== '__NEW__') ? state.popupAdEditingId : `ad_${Date.now()}`,
            enabled: Boolean(document.getElementById('ad-enabled')?.checked),
            order: orderNum,
            badge: document.getElementById('ad-badge')?.value.trim() || '',
            title: document.getElementById('ad-title')?.value.trim() || '',
            subtitle: document.getElementById('ad-subtitle')?.value.trim() || '',
            image_url: state.popupAdPreviewUrl || safeImageUrl(document.getElementById('ad-image-url')?.value || ''),
            cta_type,
            cta_label: document.getElementById('ad-cta-label')?.value.trim() || (cta_type === 'product' ? 'View Product' : 'Visit Link'),
            cta_url: cta_type === 'url' ? (document.getElementById('ad-cta-url')?.value.trim() || '') : '',
            cta_product_barcode: cta_type === 'product' ? selectedBarcode : '',
            cta_product_name: cta_type === 'product' ? (foundProd?.name || document.getElementById('ad-cta-product-name-hidden')?.value || '') : '',
            delay_ms: parseInt(document.getElementById('ad-delay')?.value || '450', 10) || 0,
            open_in_new_tab: Boolean(document.getElementById('ad-new-tab')?.checked)
        };
    }

    window.previewPopupAdFromForm = function previewPopupAdFromForm() {
        const draft = readPopupAdFormDraft();
        state.popupAdIsPreview = 'single';
        state.popupAdSuppressNextQueue = true;
        if (!renderAndOpenPopupAd(draft, null, { allowActiveBlob: true })) {
            showToast('Add an Ad Image, Title, Description, Web Link, or Linked Product first to preview.', 'warn');
        } else {
            playEventAudio('popup_ad_open');
        }
    };

    window.savePopupAdForm = async function savePopupAdForm(e) {
        e.preventDefault();
        if (!canManagePopupAds()) {
            showToast('You do not have permission to configure website popup ads.', 'warn');
            return;
        }
        const btn = document.getElementById('save-popup-ad-btn');
        const prevBtnText = btn ? btn.textContent : 'Save Popup Ad';
        if (btn) { btn.disabled = true; btn.textContent = 'Saving...'; }
        try {
            let finalImageUrl = safeImageUrl(document.getElementById('ad-image-url')?.value || '');
            if (state.popupAdPendingBlob) {
                if (btn) btn.textContent = 'Uploading image...';
                finalImageUrl = await uploadProductImage('popup_ad', state.popupAdPendingBlob, state.popupAdPendingExt);
                state.popupAdPendingBlob = null;
                state.popupAdPreviewUrl = finalImageUrl;
                const urlInp = document.getElementById('ad-image-url');
                if (urlInp) urlInp.value = finalImageUrl;
            }
            const draft = readPopupAdFormDraft();
            draft.image_url = finalImageUrl;
            if (draft.cta_type === 'url' && draft.cta_url && !isValidHttpUrl(draft.cta_url)) {
                throw new Error('Action Button Web Link must start with https:// or http://');
            }
            if (draft.cta_type === 'product' && !draft.cta_product_barcode) {
                throw new Error('Please search, scan, or select a Product to link to the CTA button.');
            }
            if (!isPopupAdRenderable(draft)) {
                throw new Error('Please add at least an image, title, description, or button action.');
            }

            const existingList = getSortedPopupAds(state.siteConfig);
            const existingIdx = existingList.findIndex((a) => a.id === draft.id);
            if (existingIdx !== -1) {
                existingList.splice(existingIdx, 1);
            }
            const insertAt = Math.min(existingList.length, Math.max(0, draft.order - 1));
            existingList.splice(insertAt, 0, draft);
            const finalList = existingList.map((item, i) => ({ ...item, order: i + 1 }));

            await persistPopupAdsList(finalList);
            state.popupAdEditingId = null;
            window.closeModal('popup-ad-editor-modal');
            renderAdminPopupAdPane(document.getElementById('admin-main-pane'));
            showToast(draft.enabled
                ? `Popup Ad #${insertAt + 1} saved & active in sequence!`
                : `Popup Ad #${insertAt + 1} saved (currently OFF).`);
        } catch (err) {
            showToast(`Save failed: ${err.message}`, 'error');
        } finally {
            if (btn) { btn.disabled = false; btn.textContent = prevBtnText; }
        }
    };

    // ================= SUPER ADMIN SOUND & MUSIC CLIPS STUDIO =================
    function buildAudioDraftFromConfig() {
        const cur = getAudioEffectsConfig();
        const tracks = {};
        AUDIO_EVENTS_META.forEach((ev) => {
            const existing = (cur.tracks && cur.tracks[ev.key]) || {};
            tracks[ev.key] = {
                enabled: existing.enabled !== false,
                url: safeAudioUrl(existing.url || ''),
                label: String(existing.label || '').trim()
            };
        });
        return {
            enabled: cur.enabled !== false,
            volume: cur.volume,
            tracks
        };
    }

    function clearPendingAudioFile(eventKey) {
        if (state.pendingAudioFiles) delete state.pendingAudioFiles[eventKey];
        const prevBlobUrl = state.pendingAudioPreviewUrls && state.pendingAudioPreviewUrls[eventKey];
        if (prevBlobUrl && prevBlobUrl.startsWith('blob:')) {
            try { URL.revokeObjectURL(prevBlobUrl); } catch (e) {}
        }
        if (state.pendingAudioPreviewUrls) delete state.pendingAudioPreviewUrls[eventKey];
    }

    async function uploadAudioTrackFile(eventKey, file) {
        const cfg = getConfig();
        const safeKey = String(eventKey || 'clip').replace(/[^a-z0-9_-]/gi, '_').toLowerCase();
        const rawExt = (String(file.name || '').split('.').pop() || 'mp3').toLowerCase().replace(/[^a-z0-9]/g, '');
        const ext = ['mp3', 'wav', 'ogg', 'webm', 'm4a', 'aac'].includes(rawExt) ? rawExt : 'mp3';
        const objectPath = `${safeKey}_${Date.now()}.${ext}`;
        const uploadUrl = `${cfg.SUPABASE_URL}/storage/v1/object/site-audio/${objectPath}`;
        const mime = file.type && file.type.startsWith('audio/') ? file.type : (ext === 'mp3' ? 'audio/mpeg' : `audio/${ext}`);

        const resp = await fetch(uploadUrl, {
            method: 'POST',
            headers: {
                apikey: cfg.SUPABASE_ANON_KEY,
                Authorization: `Bearer ${cfg.SUPABASE_ANON_KEY}`,
                'Content-Type': mime,
                'cache-control': '31536000',
                'x-upsert': 'false'
            },
            body: file
        });
        if (!resp.ok) {
            const txt = await resp.text();
            if (resp.status === 404 || /bucket/i.test(txt)) {
                throw new Error('Supabase "site-audio" storage bucket not found. Run updated sl-product-facts/supabase-admin-auth.sql in Supabase SQL Editor first.');
            }
            throw new Error(`Audio upload failed (${resp.status}): ${txt}`);
        }
        return `${cfg.SUPABASE_URL}/storage/v1/object/public/site-audio/${objectPath}`;
    }

    function canManageSoundEffects() {
        return Boolean(state.adminSession?.admin?.is_super_admin || hasAdminService('tab_sound_effects'));
    }

    function canManageFestivalThemes() {
        return Boolean(state.adminSession?.admin?.is_super_admin || hasAdminService('tab_festival_themes'));
    }

    function renderAdminSoundEffectsPane(pane) {
        if (!canManageSoundEffects()) {
            pane.innerHTML = '<div class="admin-card-box">You do not have permission to manage sound &amp; music tracks.</div>';
            return;
        }
        if (!state.audioDraft) {
            state.audioDraft = buildAudioDraftFromConfig();
        }
        const draft = state.audioDraft;
        const volPct = Math.round((Number(draft.volume) || 0) * 100);
        const configuredCount = AUDIO_EVENTS_META.filter((ev) => {
            const t = draft.tracks[ev.key] || {};
            return Boolean(safeAudioUrl(t.url, true) || state.pendingAudioPreviewUrls[ev.key]);
        }).length;

        pane.innerHTML = `
            <div class="admin-pane-enter">
                <div class="admin-section-head">
                    <div>
                        <h3>Sound &amp; Music Clips Studio (MP3)</h3>
                        <p>Configure individual MP3 audio clips for every website action. Turn all tracks ON/OFF together or manage each track separately.</p>
                    </div>
                    <div class="audio-head-actions">
                        <button type="button" class="btn btn-ghost btn-compact" onclick="stopAllEventAudio()">Stop Audio</button>
                        <button type="button" class="btn btn-ghost btn-compact" onclick="resetAudioDraftFromSaved()">Discard Changes</button>
                        <button type="button" class="btn btn-primary btn-compact" id="save-audio-effects-btn" onclick="saveAudioEffectsForm()">Save Sound Settings</button>
                    </div>
                </div>

                <form onsubmit="saveAudioEffectsForm(event)" class="admin-list-stack">
                    <div class="admin-card-box">
                        <div class="audio-master-head">
                            <h4>Master Audio Controls (${configuredCount} / ${AUDIO_EVENTS_META.length} Tracks Set)</h4>
                            <div class="audio-bulk-btns">
                                <button type="button" class="btn btn-ghost btn-compact" onclick="toggleAllAudioTracksInDraft(true)">All Tracks ON</button>
                                <button type="button" class="btn btn-ghost btn-compact" onclick="toggleAllAudioTracksInDraft(false)">All Tracks OFF</button>
                                <button type="button" class="btn btn-ghost btn-compact" onclick="loadSampleAudioTracksToDraft()">Load Sample Tracks</button>
                            </div>
                        </div>

                        <label class="admin-switch-row" for="audio-master-enabled" style="margin-bottom:12px;">
                            <span>
                                <strong>Enable Website Sound &amp; Music Clips</strong>
                                <small>Master switch to turn ALL sound &amp; music tracks ON or OFF at once across the entire website</small>
                            </span>
                            <span class="sl-switch">
                                <input type="checkbox" id="audio-master-enabled" ${draft.enabled !== false ? 'checked' : ''} onchange="onMasterAudioToggle(this.checked)" />
                                <span class="sl-switch-slider"></span>
                            </span>
                        </label>

                        <div class="audio-volume-row">
                            <label for="audio-master-volume"><strong>Master Volume:</strong> <span id="audio-master-vol-label">${volPct}%</span></label>
                            <input type="range" id="audio-master-volume" class="audio-vol-slider" min="0" max="100" step="5" value="${volPct}" oninput="onMasterAudioVolumeChange(this.value)" />
                        </div>
                    </div>

                    <div class="admin-card-box">
                        <h4>Action Music Tracks (MP3 / WAV / OGG / M4A)</h4>
                        <div class="audio-tracks-grid">
                            ${AUDIO_EVENTS_META.map((ev) => {
                                const tr = draft.tracks[ev.key] || { enabled: true, url: '', label: '' };
                                const previewSrc = state.pendingAudioPreviewUrls[ev.key] || safeAudioUrl(tr.url, true);
                                const hasTrack = Boolean(previewSrc);
                                const trackLabel = tr.label || (hasTrack ? 'Custom Audio Track' : 'No track assigned');
                                const statusBadge = !hasTrack
                                    ? '<span class="badge badge-source">No MP3</span>'
                                    : (tr.enabled !== false
                                        ? '<span class="badge badge-verified">ON</span>'
                                        : '<span class="badge badge-source">OFF</span>');
                                return `
                                    <div class="audio-track-card ${hasTrack ? 'has-track' : ''}" id="audio-card-${ev.key}">
                                        <div class="audio-track-top">
                                            <div class="audio-track-info">
                                                <div class="audio-track-title-row">
                                                    <strong>${escapeHtml(ev.label)}</strong>
                                                    ${statusBadge}
                                                </div>
                                                <small>${escapeHtml(ev.desc)}</small>
                                            </div>
                                            <label class="sl-switch" title="Turn this track ON / OFF">
                                                <input type="checkbox" ${tr.enabled !== false ? 'checked' : ''} onchange="onSingleAudioTrackToggle('${ev.key}', this.checked)" />
                                                <span class="sl-switch-slider"></span>
                                            </label>
                                        </div>

                                        <div class="audio-track-file-bar">
                                            <span class="audio-track-filename" title="${escapeHtml(trackLabel)}">${hasTrack ? '&#9835; ' : ''}${escapeHtml(trackLabel)}</span>
                                            ${hasTrack ? `
                                                <button type="button" class="btn btn-ghost btn-compact" onclick="previewAdminAudioTrack('${ev.key}')">&#9654; Play</button>
                                            ` : ''}
                                        </div>

                                        ${hasTrack ? `
                                            <audio class="audio-native-player" controls preload="none" src="${escapeHtml(toPlayableAudioSrc(previewSrc))}"></audio>
                                        ` : ''}

                                        <div class="audio-track-controls">
                                            <label for="audio-file-${ev.key}" class="btn btn-primary btn-compact" style="margin:0; cursor:pointer;">
                                                ${hasTrack ? 'Replace MP3' : '+ Add MP3'}
                                            </label>
                                            <input type="file" id="audio-file-${ev.key}" accept=".mp3,audio/mpeg,audio/mp3,audio/wav,audio/ogg,audio/webm,audio/mp4,audio/aac,.wav,.ogg,.m4a" style="display:none;" onchange="handleAdminAudioFileSelected('${ev.key}', this)" />
                                            ${hasTrack ? `
                                                <button type="button" class="btn btn-danger-soft btn-compact" onclick="removeAdminAudioTrack('${ev.key}')">Remove</button>
                                            ` : ''}
                                        </div>

                                        <div class="audio-track-url-row">
                                            <input type="text" class="form-control audio-url-input" placeholder="Or paste MP3 URL (https://... or audio/clip.mp3)" value="${escapeHtml(tr.url || '')}" oninput="onAdminAudioUrlInput('${ev.key}', this.value)" onchange="renderAdminSoundEffectsPane(document.getElementById('admin-main-pane'))" />
                                        </div>
                                    </div>
                                `;
                            }).join('')}
                        </div>
                    </div>
                </form>
            </div>
        `;
    }

    window.renderAdminSoundEffectsPane = renderAdminSoundEffectsPane;

    window.onMasterAudioToggle = function onMasterAudioToggle(checked) {
        if (!state.audioDraft) state.audioDraft = buildAudioDraftFromConfig();
        state.audioDraft.enabled = Boolean(checked);
    };

    window.onMasterAudioVolumeChange = function onMasterAudioVolumeChange(val) {
        if (!state.audioDraft) state.audioDraft = buildAudioDraftFromConfig();
        const pct = Math.min(100, Math.max(0, Number(val) || 0));
        state.audioDraft.volume = Number((pct / 100).toFixed(2));
        const lbl = document.getElementById('audio-master-vol-label');
        if (lbl) lbl.textContent = `${pct}%`;
    };

    window.onSingleAudioTrackToggle = function onSingleAudioTrackToggle(eventKey, checked) {
        if (!state.audioDraft) state.audioDraft = buildAudioDraftFromConfig();
        if (!state.audioDraft.tracks[eventKey]) state.audioDraft.tracks[eventKey] = { enabled: true, url: '', label: '' };
        state.audioDraft.tracks[eventKey].enabled = Boolean(checked);
        renderAdminSoundEffectsPane(document.getElementById('admin-main-pane'));
    };

    window.toggleAllAudioTracksInDraft = function toggleAllAudioTracksInDraft(enableAll) {
        if (!state.audioDraft) state.audioDraft = buildAudioDraftFromConfig();
        state.audioDraft.enabled = Boolean(enableAll);
        AUDIO_EVENTS_META.forEach((ev) => {
            if (!state.audioDraft.tracks[ev.key]) state.audioDraft.tracks[ev.key] = { enabled: Boolean(enableAll), url: '', label: '' };
            state.audioDraft.tracks[ev.key].enabled = Boolean(enableAll);
        });
        renderAdminSoundEffectsPane(document.getElementById('admin-main-pane'));
        showToast(enableAll ? 'All tracks switched ON (click Save to publish).' : 'All tracks switched OFF (click Save to publish).');
    };

    window.handleAdminAudioFileSelected = function handleAdminAudioFileSelected(eventKey, inp) {
        const file = inp?.files?.[0];
        if (!file) return;
        if (file.size > 5 * 1024 * 1024) {
            showToast('Audio file must be 5 MB or smaller.', 'error');
            if (inp) inp.value = '';
            return;
        }
        if (!state.audioDraft) state.audioDraft = buildAudioDraftFromConfig();
        clearPendingAudioFile(eventKey);
        const blobUrl = URL.createObjectURL(file);
        state.pendingAudioFiles[eventKey] = file;
        state.pendingAudioPreviewUrls[eventKey] = blobUrl;
        if (!state.audioDraft.tracks[eventKey]) state.audioDraft.tracks[eventKey] = { enabled: true, url: '', label: '' };
        state.audioDraft.tracks[eventKey].label = file.name;
        state.audioDraft.tracks[eventKey].enabled = true;
        renderAdminSoundEffectsPane(document.getElementById('admin-main-pane'));
        showToast(`Loaded "${file.name}" — preview or click Save to publish.`);
    };

    window.onAdminAudioUrlInput = function onAdminAudioUrlInput(eventKey, val) {
        if (!state.audioDraft) state.audioDraft = buildAudioDraftFromConfig();
        clearPendingAudioFile(eventKey);
        const trimmed = String(val || '').trim();
        if (!state.audioDraft.tracks[eventKey]) state.audioDraft.tracks[eventKey] = { enabled: true, url: '', label: '' };
        state.audioDraft.tracks[eventKey].url = trimmed;
        if (!trimmed) {
            state.audioDraft.tracks[eventKey].label = '';
        } else if (!state.audioDraft.tracks[eventKey].label) {
            state.audioDraft.tracks[eventKey].label = trimmed.split('/').pop().split('?')[0] || 'Audio URL';
        }
    };

    window.removeAdminAudioTrack = function removeAdminAudioTrack(eventKey) {
        if (!state.audioDraft) state.audioDraft = buildAudioDraftFromConfig();
        window.stopAllEventAudio();
        clearPendingAudioFile(eventKey);
        state.audioDraft.tracks[eventKey] = {
            enabled: state.audioDraft.tracks[eventKey]?.enabled !== false,
            url: '',
            label: ''
        };
        renderAdminSoundEffectsPane(document.getElementById('admin-main-pane'));
        showToast('Audio track removed from draft. Click Save to apply.');
    };

    window.previewAdminAudioTrack = function previewAdminAudioTrack(eventKey) {
        if (!state.audioDraft) state.audioDraft = buildAudioDraftFromConfig();
        const tr = state.audioDraft.tracks[eventKey] || {};
        const src = state.pendingAudioPreviewUrls[eventKey] || safeAudioUrl(tr.url, true);
        if (!src) {
            showToast('No audio track set for this event yet.', 'warn');
            return;
        }
        playEventAudio(eventKey, { force: true, customUrl: src, volume: state.audioDraft.volume });
    };

    window.resetAudioDraftFromSaved = function resetAudioDraftFromSaved() {
        window.stopAllEventAudio();
        Object.keys(state.pendingAudioPreviewUrls || {}).forEach(clearPendingAudioFile);
        state.audioDraft = buildAudioDraftFromConfig();
        renderAdminSoundEffectsPane(document.getElementById('admin-main-pane'));
        showToast('Reverted unsaved audio changes.');
    };

    window.loadSampleAudioTracksToDraft = function loadSampleAudioTracksToDraft() {
        window.stopAllEventAudio();
        Object.keys(state.pendingAudioPreviewUrls || {}).forEach(clearPendingAudioFile);
        const sampleTracks = {};
        AUDIO_EVENTS_META.forEach((ev) => {
            const def = DEFAULT_SITE_CONFIG.audio_effects.tracks[ev.key] || {};
            sampleTracks[ev.key] = {
                enabled: true,
                url: def.url || '',
                label: def.label || ''
            };
        });
        state.audioDraft = {
            enabled: true,
            volume: DEFAULT_SITE_CONFIG.audio_effects.volume,
            tracks: sampleTracks
        };
        renderAdminSoundEffectsPane(document.getElementById('admin-main-pane'));
        showToast('Loaded all 18 shuffled sample MP3 tracks! Click Save & Publish to apply.');
    };

    window.saveAudioEffectsForm = async function saveAudioEffectsForm(e) {
        if (e) e.preventDefault();
        if (!canManageSoundEffects()) {
            showToast('You do not have permission to save website sound & music tracks.', 'warn');
            return;
        }
        if (!state.audioDraft) state.audioDraft = buildAudioDraftFromConfig();
        const btn = document.getElementById('save-audio-effects-btn');
        if (btn) { btn.disabled = true; btn.textContent = 'Saving...'; }

        try {
            const pendingKeys = Object.keys(state.pendingAudioFiles || {});
            for (let i = 0; i < pendingKeys.length; i++) {
                const k = pendingKeys[i];
                const file = state.pendingAudioFiles[k];
                if (!file) continue;
                if (btn) btn.textContent = `Uploading (${i + 1}/${pendingKeys.length})...`;
                const publicUrl = await uploadAudioTrackFile(k, file);
                if (!state.audioDraft.tracks[k]) state.audioDraft.tracks[k] = { enabled: true, url: '', label: '' };
                state.audioDraft.tracks[k].url = publicUrl;
                state.audioDraft.tracks[k].label = file.name;
                clearPendingAudioFile(k);
            }

            const cleanTracks = {};
            AUDIO_EVENTS_META.forEach((ev) => {
                const t = state.audioDraft.tracks[ev.key] || {};
                const cleanUrl = safeAudioUrl(t.url || '');
                cleanTracks[ev.key] = {
                    enabled: t.enabled !== false,
                    url: cleanUrl,
                    label: cleanUrl ? String(t.label || '').trim() : ''
                };
            });

            const payload = {
                _customized: true,
                enabled: state.audioDraft.enabled !== false,
                volume: Number.isFinite(Number(state.audioDraft.volume))
                    ? Math.min(1, Math.max(0, Number(state.audioDraft.volume)))
                    : DEFAULT_SITE_CONFIG.audio_effects.volume,
                tracks: cleanTracks
            };
            await saveSiteConfigPatch({ audio_effects: payload });
            state.audioDraft = buildAudioDraftFromConfig();
            renderAdminSoundEffectsPane(document.getElementById('admin-main-pane'));
            showToast('Sound & Music settings saved globally!');
        } catch (err) {
            showToast(`Save failed: ${err.message}`, 'error');
        } finally {
            if (btn) { btn.disabled = false; btn.textContent = 'Save Sound Settings'; }
        }
    };

    // ================= FESTIVAL THEMES ENGINE & SUPER ADMIN STUDIO =================
    const FESTIVAL_THEMES_META = [
        {
            key: 'christmas',
            name: 'Christmas Season',
            localName: 'නත්තල් උත්සවය',
            desc: 'Falling crystal snowflakes, frost sparkles & festive holiday ornaments',
            greeting: 'Merry Christmas & Happy Season from SL Product Facts!',
            accent: '#38bdf8',
            gradient: 'linear-gradient(90deg, rgba(14,165,233,0.18), rgba(239,68,68,0.16), rgba(16,185,129,0.18))',
            direction: 'down'
        },
        {
            key: 'awurudu',
            name: 'Sinhala & Tamil New Year',
            localName: 'සිංහල හා දෙමළ අලුත් අවුරුද්ද',
            desc: 'Falling Awurudu sweets (Kevum, Kokis, Kiribath), Erabadu flowers & oil lamps',
            greeting: 'සුභ අලුත් අවුරුද්දක් වේවා! இனிய புத்தாண்டு நல்வாழ்த்துக்கள்!',
            accent: '#f59e0b',
            gradient: 'linear-gradient(90deg, rgba(245,158,11,0.22), rgba(220,38,38,0.18), rgba(234,179,8,0.2))',
            direction: 'down'
        },
        {
            key: 'vesak',
            name: 'Vesak Festival',
            localName: 'වෙසක් උත්සවය',
            desc: 'Gently rising glowing Atapattama Vesak lanterns, lotus blossoms & golden light',
            greeting: 'සැමට සුභ වෙසක් මංගල්‍යයක් වේවා!',
            accent: '#fbbf24',
            gradient: 'linear-gradient(90deg, rgba(251,191,36,0.2), rgba(249,115,22,0.16), rgba(16,185,129,0.16))',
            direction: 'up'
        },
        {
            key: 'poson',
            name: 'Poson Festival',
            localName: 'පොසොන් උත්සවය',
            desc: 'Serene floating white-gold Poson lanterns, white lotuses & calm starlight',
            greeting: 'පින්බර පොසොන් මංගල්‍යයක් වේවා!',
            accent: '#e2e8f0',
            gradient: 'linear-gradient(90deg, rgba(226,232,240,0.16), rgba(251,191,36,0.16), rgba(148,163,184,0.16))',
            direction: 'up'
        },
        {
            key: 'pongal',
            name: 'Thai Pongal',
            localName: 'තෛපොංගල් • தைப்பொங்கல்',
            desc: 'Pongal clay pots, golden paddy harvest sheaves & warm sunshine rays',
            greeting: 'இனிய தைப்பொங்கல் நல்வாழ்த்துக்கள்! Happy Thai Pongal!',
            accent: '#eab308',
            gradient: 'linear-gradient(90deg, rgba(234,179,8,0.22), rgba(34,197,94,0.16), rgba(249,115,22,0.18))',
            direction: 'down'
        },
        {
            key: 'deepavali',
            name: 'Deepavali Festival',
            localName: 'දීපවාලි • தீபாவளி',
            desc: 'Glowing Diya oil lamps, vibrant Rangoli sparkles & marigold blossoms',
            greeting: 'Happy Deepavali! Festival of Lights & Prosperity!',
            accent: '#f97316',
            gradient: 'linear-gradient(90deg, rgba(249,115,22,0.22), rgba(168,85,247,0.18), rgba(250,204,21,0.2))',
            direction: 'down'
        },
        {
            key: 'eid',
            name: 'Ramadan / Eid Mubarak',
            localName: 'රාමසාන් / ඊද් උත්සවය',
            desc: 'Golden crescent moons, twinkling stars & floating glowing Fanoos lanterns',
            greeting: 'Eid Mubarak! Wishing Peace, Joy & Blessings!',
            accent: '#10b981',
            gradient: 'linear-gradient(90deg, rgba(16,185,129,0.22), rgba(250,204,21,0.18), rgba(6,182,212,0.18))',
            direction: 'up'
        },
        {
            key: 'esala',
            name: 'Esala Perahera',
            localName: 'ඇසළ පෙරහැර මංගල්‍යය',
            desc: 'Rising Coppara torch embers, ceremonial gold sparkles & temple blossoms',
            greeting: 'Esala Perahera Heritage Season!',
            accent: '#fb923c',
            gradient: 'linear-gradient(90deg, rgba(234,88,12,0.22), rgba(220,38,38,0.18), rgba(250,204,21,0.18))',
            direction: 'up'
        },
        {
            key: 'independence',
            name: 'SL Independence Day',
            localName: 'ශ්‍රී ලංකා නිදහස් දිනය',
            desc: 'Maroon, Saffron, Orange & Green Sri Lankan national ribbons & golden stars',
            greeting: 'Happy Sri Lanka Independence Day!',
            accent: '#facc15',
            gradient: 'linear-gradient(90deg, rgba(141,21,58,0.24), rgba(255,190,41,0.2), rgba(0,83,78,0.24))',
            direction: 'down'
        },
        {
            key: 'poya',
            name: 'Full Moon Poya Day',
            localName: 'පුර පසළොස්වක පොහොය දිනය',
            desc: 'Serene floating full moons, lotus petals & golden peaceful fireflies',
            greeting: 'Peaceful Full Moon Poya Day!',
            accent: '#fde047',
            gradient: 'linear-gradient(90deg, rgba(253,224,71,0.16), rgba(56,189,248,0.12), rgba(226,232,240,0.16))',
            direction: 'up'
        },
        {
            key: 'new_year',
            name: 'New Year / 31st Night',
            localName: 'නව වසර • Happy New Year',
            desc: 'Celebratory party confetti streamers & dazzling golden firework bursts',
            greeting: 'Happy New Year! Wishing Success & Growth!',
            accent: '#ec4899',
            gradient: 'linear-gradient(90deg, rgba(236,72,153,0.2), rgba(250,204,21,0.18), rgba(56,189,248,0.2))',
            direction: 'down'
        },
        {
            key: 'valentine',
            name: "Valentine's Season",
            localName: 'ආදරවන්තයින්ගේ දිනය',
            desc: 'Floating glowing hearts & soft crimson rose petals',
            greeting: "Happy Valentine's Season!",
            accent: '#fb7185',
            gradient: 'linear-gradient(90deg, rgba(244,63,94,0.22), rgba(236,72,153,0.18), rgba(251,113,133,0.2))',
            direction: 'down'
        },
        {
            key: 'halloween',
            name: 'Halloween Night',
            localName: 'හැලොවීන් රාත්‍රිය',
            desc: 'Spooky Jack-o-lantern pumpkins, flying bats & purple-orange mist sparks',
            greeting: 'Spooky Halloween Deals & Season!',
            accent: '#a855f7',
            gradient: 'linear-gradient(90deg, rgba(249,115,22,0.22), rgba(168,85,247,0.22), rgba(15,23,42,0.24))',
            direction: 'down'
        }
    ];

    function getFestivalSvgIcon(key, size = 24) {
        const s = Number(size) || 24;
        const wrap = (inner) => `<svg width="${s}" height="${s}" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" class="festival-svg-icon" aria-hidden="true">${inner}</svg>`;
        switch (key) {
            case 'christmas':
                return wrap(`
                    <g stroke="#bae6fd" stroke-width="2" stroke-linecap="round">
                        <line x1="16" y1="3" x2="16" y2="29"/><line x1="4.7" y1="9.5" x2="27.3" y2="22.5"/><line x1="27.3" y1="9.5" x2="4.7" y2="22.5"/>
                        <polyline points="13,6 16,9 19,6"/><polyline points="13,26 16,23 19,26"/>
                        <polyline points="6.5,12.5 9.5,12 9,9"/><polyline points="22.5,20 22.5,23 25.5,22.5"/>
                    </g>
                    <circle cx="16" cy="16" r="3.2" fill="#38bdf8" stroke="#ffffff" stroke-width="1.3"/>
                `);
            case 'awurudu':
                return wrap(`
                    <g>
                        <ellipse cx="16" cy="7.5" rx="3.8" ry="5.8" fill="#ef4444"/>
                        <ellipse cx="24" cy="13.2" rx="3.8" ry="5.8" transform="rotate(72 24 13.2)" fill="#dc2626"/>
                        <ellipse cx="21" cy="22.5" rx="3.8" ry="5.8" transform="rotate(144 21 22.5)" fill="#ef4444"/>
                        <ellipse cx="11" cy="22.5" rx="3.8" ry="5.8" transform="rotate(-144 11 22.5)" fill="#dc2626"/>
                        <ellipse cx="8" cy="13.2" rx="3.8" ry="5.8" transform="rotate(-72 8 13.2)" fill="#ef4444"/>
                        <circle cx="16" cy="16" r="4.2" fill="#fbbf24" stroke="#fef08a" stroke-width="1.2"/>
                    </g>
                `);
            case 'vesak':
                return wrap(`
                    <line x1="16" y1="2" x2="16" y2="5.5" stroke="#fde68a" stroke-width="1.8" stroke-linecap="round"/>
                    <polygon points="16,5 22.5,8.5 25,15 22.5,21.5 16,24.5 9.5,21.5 7,15 9.5,8.5" fill="#f59e0b" stroke="#fef3c7" stroke-width="1.5"/>
                    <circle cx="16" cy="14.8" r="3.6" fill="#fffbeb"/>
                    <line x1="11.5" y1="22.5" x2="10.5" y2="29" stroke="#f43f5e" stroke-width="1.8" stroke-linecap="round"/>
                    <line x1="16" y1="24.5" x2="16" y2="30" stroke="#fbbf24" stroke-width="1.8" stroke-linecap="round"/>
                    <line x1="20.5" y1="22.5" x2="21.5" y2="29" stroke="#10b981" stroke-width="1.8" stroke-linecap="round"/>
                `);
            case 'poson':
                return wrap(`
                    <ellipse cx="16" cy="13" rx="3.6" ry="8.5" fill="#f8fafc"/>
                    <ellipse cx="10.5" cy="15.5" rx="3.4" ry="7.8" transform="rotate(-28 10.5 15.5)" fill="#e2e8f0"/>
                    <ellipse cx="21.5" cy="15.5" rx="3.4" ry="7.8" transform="rotate(28 21.5 15.5)" fill="#e2e8f0"/>
                    <ellipse cx="7.2" cy="19.2" rx="3" ry="6.2" transform="rotate(-52 7.2 19.2)" fill="#cbd5e1"/>
                    <ellipse cx="24.8" cy="19.2" rx="3" ry="6.2" transform="rotate(52 24.8 19.2)" fill="#cbd5e1"/>
                    <circle cx="16" cy="21" r="3.4" fill="#fbbf24"/>
                `);
            case 'pongal':
                return wrap(`
                    <circle cx="16" cy="20" r="8.2" fill="#c2410c" stroke="#fdba74" stroke-width="1.3"/>
                    <rect x="10.5" y="10.5" width="11" height="3.8" rx="1.6" fill="#9a3412"/>
                    <circle cx="13" cy="9.8" r="2.8" fill="#fef9c3"/><circle cx="16.5" cy="8.8" r="3.2" fill="#fef08a"/><circle cx="20" cy="10.4" r="2.4" fill="#fef9c3"/>
                    <path d="M10 19.5 Q16 22.5 22 19.5" stroke="#fde047" stroke-width="1.6" fill="none"/>
                `);
            case 'deepavali':
                return wrap(`
                    <path d="M16 4.5 C19.8 10 19.5 14.5 16 16.5 C12.5 14.5 12.2 10 16 4.5 Z" fill="#fde047" stroke="#f59e0b" stroke-width="1.2"/>
                    <path d="M5.5 17.5 Q16 27.5 26.5 17.5 Z" fill="#d97706" stroke="#fbbf24" stroke-width="1.4"/>
                    <circle cx="7" cy="9" r="1.4" fill="#fb923c"/><circle cx="25" cy="9" r="1.4" fill="#e879f9"/>
                `);
            case 'eid':
                return wrap(`
                    <path d="M19.5 5.5 A10.5 10.5 0 1 0 26.5 22.5 A8.5 8.5 0 1 1 19.5 5.5 Z" fill="#fde047" stroke="#fbbf24" stroke-width="1.2"/>
                    <polygon points="22.5,8.5 23.6,11.2 26.5,11.4 24.2,13.2 25,16 22.5,14.4 20,16 20.8,13.2 18.5,11.4 21.4,11.2" fill="#34d399"/>
                `);
            case 'esala':
                return wrap(`
                    <path d="M16 3.5 C21.5 9.5 22 15.5 16 19.5 C10 15.5 10.5 9.5 16 3.5 Z" fill="#f97316"/>
                    <path d="M16 7.5 C19 11.5 19.2 15.2 16 18 C12.8 15.2 13 11.5 16 7.5 Z" fill="#fde047"/>
                    <rect x="13" y="19" width="6" height="9.5" rx="2" fill="#92400e" stroke="#fbbf24" stroke-width="1.2"/>
                `);
            case 'independence':
                return wrap(`
                    <rect x="3" y="6.5" width="26" height="19" rx="3" fill="#FFBE29" stroke="#fde68a" stroke-width="1.2"/>
                    <rect x="4.8" y="8.3" width="3.8" height="15.4" fill="#00534E"/>
                    <rect x="8.6" y="8.3" width="3.8" height="15.4" fill="#EB7400"/>
                    <rect x="13.6" y="8.3" width="13.6" height="15.4" fill="#8D153A"/>
                    <circle cx="20.4" cy="16" r="3.4" fill="#FFBE29"/>
                `);
            case 'poya':
                return wrap(`
                    <circle cx="16" cy="16" r="10.5" fill="rgba(253,224,71,0.18)"/>
                    <circle cx="16" cy="16" r="7.5" fill="#fef9c3" stroke="#fde047" stroke-width="1.5"/>
                    <circle cx="13.2" cy="13.5" r="1.4" fill="rgba(234,179,8,0.35)"/>
                    <circle cx="18.6" cy="18.2" r="1.8" fill="rgba(234,179,8,0.3)"/>
                `);
            case 'new_year':
                return wrap(`
                    <polygon points="16,3 18.4,11.8 27.5,10 20.6,16 27.5,22 18.4,20.2 16,29 13.6,20.2 4.5,22 11.4,16 4.5,10 13.6,11.8" fill="#facc15" stroke="#fde047" stroke-width="1"/>
                    <circle cx="7" cy="6" r="2" fill="#ec4899"/><circle cx="25.5" cy="6.5" r="2" fill="#38bdf8"/><circle cx="25" cy="25.5" r="2" fill="#10b981"/>
                `);
            case 'valentine':
                return wrap(`
                    <path d="M16 27 C16 27 4.5 19.6 4.5 11.6 C4.5 7.8 7.5 5 11.1 5 C13.4 5 15.1 6.2 16 7.8 C16.9 6.2 18.6 5 20.9 5 C24.5 5 27.5 7.8 27.5 11.6 C27.5 19.6 16 27 16 27 Z" fill="#f43f5e" stroke="#fda4af" stroke-width="1.4"/>
                    <path d="M9.5 10.5 C9.5 9.2 10.5 8.2 11.8 8.2" stroke="#ffe4e6" stroke-width="1.6" stroke-linecap="round"/>
                `);
            case 'halloween':
                return wrap(`
                    <rect x="14.2" y="5" width="3.6" height="5" rx="1.2" fill="#22c55e"/>
                    <ellipse cx="16" cy="18.5" rx="10.5" ry="8.2" fill="#ea580c" stroke="#fb923c" stroke-width="1.3"/>
                    <polygon points="10.5,16 13,14 14,17" fill="#fef08a"/><polygon points="21.5,16 19,14 18,17" fill="#fef08a"/>
                    <path d="M11 21.5 Q16 24.5 21 21.5" stroke="#fef08a" stroke-width="1.8" stroke-linecap="round" fill="none"/>
                `);
            default:
                return wrap(`<circle cx="16" cy="16" r="8" fill="#10b981"/>`);
        }
    }

    const festivalEngine = {
        rafId: null,
        running: false,
        particles: [],
        sprites: [],
        activeKeySig: '',
        lastTs: 0,
        boundVisibility: false,
        settings: null,
        imageCache: new Map()
    };

    function getFestivalDomLayer(createIfMissing = false) {
        let layer = document.getElementById('festival-dom-layer');
        if (!layer && createIfMissing && document.body) {
            layer = document.createElement('div');
            layer.id = 'festival-dom-layer';
            layer.className = 'festival-dom-layer';
            layer.setAttribute('aria-hidden', 'true');
            const canvas = document.getElementById('festival-canvas');
            if (canvas && canvas.parentNode) {
                canvas.parentNode.insertBefore(layer, canvas.nextSibling);
            } else {
                document.body.appendChild(layer);
            }
        }
        return layer;
    }

    function removeFestivalParticleEl(p) {
        if (p && p.el) {
            if (p.el.parentNode) p.el.parentNode.removeChild(p.el);
            p.el = null;
        }
    }

    function clearFestivalDomLayer() {
        for (let i = 0; i < festivalEngine.particles.length; i++) {
            const p = festivalEngine.particles[i];
            if (p) p.el = null;
        }
        const layer = getFestivalDomLayer(false);
        if (layer) layer.innerHTML = '';
    }

    function attachFestivalParticleEl(p, domLayer) {
        if (!p || !p.sp || !p.sp.isCustomImg || !domLayer || !p.sp.url) return null;
        const el = document.createElement('img');
        el.className = 'festival-dom-particle';
        el.alt = '';
        el.draggable = false;
        el.style.visibility = 'hidden';
        el.style.transform = 'translate3d(-9999px, -9999px, 0)';
        const entry = p.sp.imgEntry;
        el.onload = () => {
            if (entry && !entry.ready) {
                entry.ready = true;
                entry.aspect = (el.naturalWidth && el.naturalHeight) ? (el.naturalWidth / el.naturalHeight) : 1;
            }
        };
        el.onerror = () => {
            el.style.visibility = 'hidden';
        };
        el.src = p.sp.url;
        domLayer.appendChild(el);
        p.el = el;
        p._visible = false;
        p._lastDw = 0;
        p._lastDh = 0;
        p._lastOpacity = -1;
        return el;
    }

    function safeFestivalSpriteUrl(url, allowBlob = false) {
        const s = String(url || '').trim();
        if (!s) return '';
        if (/^https?:\/\//i.test(s)) return s;
        if (allowBlob && (/^blob:/i.test(s) || /^data:image\//i.test(s))) return s;
        return '';
    }

    function getCachedFestivalImageEntry(url) {
        if (!url) return null;
        if (festivalEngine.imageCache.has(url)) {
            return festivalEngine.imageCache.get(url);
        }
        const img = new Image();
        const entry = { img, ready: false, aspect: 1 };
        img.onload = () => {
            entry.ready = true;
            entry.aspect = (img.naturalWidth && img.naturalHeight) ? (img.naturalWidth / img.naturalHeight) : 1;
        };
        img.onerror = () => {
            entry.ready = false;
        };
        img.src = url;
        festivalEngine.imageCache.set(url, entry);
        return entry;
    }

    function buildCustomFestivalSprites(customImages = [], dirMode = 'down', spinEnabled = true) {
        const spin = spinEnabled !== false ? 0.55 : 0;
        const out = [];
        customImages.forEach((item, idx) => {
            const safeU = safeFestivalSpriteUrl(item?.url, true);
            if (!safeU) return;
            const imgEntry = getCachedFestivalImageEntry(safeU);
            const dir = dirMode === 'mix' ? (idx % 2 === 0 ? 'down' : 'up') : (dirMode === 'up' ? 'up' : 'down');
            out.push({
                isCustomImg: true,
                url: safeU,
                imgEntry,
                dir,
                spin
            });
        });
        return out;
    }

    function makeFestivalSpriteCanvas(size = 96, drawFn) {
        const c = document.createElement('canvas');
        c.width = size;
        c.height = size;
        const ctx = c.getContext('2d');
        ctx.save();
        ctx.translate(size / 2, size / 2);
        drawFn(ctx, size / 2);
        ctx.restore();
        return c;
    }

    function buildFestivalThemeSprites(themeKey) {
        const mk = (drawFn, dir = 'down', spin = 1) => ({
            canvas: makeFestivalSpriteCanvas(96, drawFn),
            dir,
            spin
        });

        if (themeKey === 'christmas') {
            const drawSnowflake = (arms, col) => (ctx, r) => {
                ctx.strokeStyle = col;
                ctx.fillStyle = col;
                ctx.lineCap = 'round';
                ctx.shadowColor = 'rgba(186, 230, 253, 0.75)';
                ctx.shadowBlur = 8;
                ctx.lineWidth = 3.2;
                const rad = r * 0.68;
                for (let i = 0; i < arms; i++) {
                    ctx.save();
                    ctx.rotate((Math.PI * 2 * i) / arms);
                    ctx.beginPath();
                    ctx.moveTo(0, 0);
                    ctx.lineTo(0, -rad);
                    ctx.moveTo(0, -rad * 0.48);
                    ctx.lineTo(-rad * 0.24, -rad * 0.68);
                    ctx.moveTo(0, -rad * 0.48);
                    ctx.lineTo(rad * 0.24, -rad * 0.68);
                    ctx.moveTo(0, -rad * 0.74);
                    ctx.lineTo(-rad * 0.16, -rad * 0.88);
                    ctx.moveTo(0, -rad * 0.74);
                    ctx.lineTo(rad * 0.16, -rad * 0.88);
                    ctx.stroke();
                    ctx.restore();
                }
                ctx.beginPath();
                ctx.arc(0, 0, 4.2, 0, Math.PI * 2);
                ctx.fill();
            };
            const drawFrostOrb = (ctx, r) => {
                const grad = ctx.createRadialGradient(0, 0, 2, 0, 0, r * 0.65);
                grad.addColorStop(0, 'rgba(255,255,255,0.98)');
                grad.addColorStop(0.45, 'rgba(224,242,254,0.65)');
                grad.addColorStop(1, 'rgba(186,230,253,0)');
                ctx.fillStyle = grad;
                ctx.beginPath();
                ctx.arc(0, 0, r * 0.65, 0, Math.PI * 2);
                ctx.fill();
            };
            const drawOrnament = (col) => (ctx, r) => {
                ctx.fillStyle = '#fbbf24';
                ctx.fillRect(-5, -r * 0.62, 10, 7);
                const g = ctx.createRadialGradient(-r * 0.18, -r * 0.15, 2, 0, 4, r * 0.55);
                g.addColorStop(0, '#ffffff');
                g.addColorStop(0.28, col);
                g.addColorStop(1, '#1e293b');
                ctx.fillStyle = g;
                ctx.beginPath();
                ctx.arc(0, 5, r * 0.48, 0, Math.PI * 2);
                ctx.fill();
            };
            return [
                mk(drawSnowflake(6, '#ffffff'), 'down', 0.8),
                mk(drawSnowflake(6, '#e0f2fe'), 'down', 1),
                mk(drawFrostOrb, 'down', 0),
                mk(drawFrostOrb, 'down', 0),
                mk(drawOrnament('#ef4444'), 'down', 0.25),
                mk(drawOrnament('#10b981'), 'down', 0.25)
            ];
        }

        if (themeKey === 'awurudu') {
            // 1. Konda Kevum (Golden-brown traditional Sri Lankan sweet)
            const drawKevum = (ctx, r) => {
                ctx.shadowColor = 'rgba(245, 158, 11, 0.45)';
                ctx.shadowBlur = 8;
                const g = ctx.createRadialGradient(-5, 0, 3, 0, 6, r * 0.58);
                g.addColorStop(0, '#f59e0b');
                g.addColorStop(0.55, '#b45309');
                g.addColorStop(1, '#78350f');
                ctx.fillStyle = g;
                // Bottom dome
                ctx.beginPath();
                ctx.ellipse(0, 10, r * 0.56, r * 0.36, 0, 0, Math.PI * 2);
                ctx.fill();
                // Top Konda knot
                ctx.beginPath();
                ctx.moveTo(-10, 0);
                ctx.quadraticCurveTo(0, -r * 0.65, 10, 0);
                ctx.closePath();
                ctx.fill();
                // Crispy sugar glaze highlight
                ctx.fillStyle = 'rgba(253, 230, 138, 0.45)';
                ctx.beginPath();
                ctx.ellipse(-7, 5, 7, 3.5, -0.4, 0, Math.PI * 2);
                ctx.fill();
            };
            // 2. Kokis (Crispy golden pinwheel cookie)
            const drawKokis = (ctx, r) => {
                ctx.strokeStyle = '#fbbf24';
                ctx.fillStyle = '#d97706';
                ctx.shadowColor = 'rgba(251, 191, 36, 0.5)';
                ctx.shadowBlur = 7;
                ctx.lineWidth = 4;
                const rad = r * 0.56;
                ctx.beginPath();
                ctx.arc(0, 0, rad, 0, Math.PI * 2);
                ctx.stroke();
                ctx.beginPath();
                ctx.arc(0, 0, rad * 0.42, 0, Math.PI * 2);
                ctx.stroke();
                for (let i = 0; i < 6; i++) {
                    const a = (Math.PI * 2 * i) / 6;
                    ctx.beginPath();
                    ctx.moveTo(0, 0);
                    ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
                    ctx.stroke();
                }
                ctx.beginPath();
                ctx.arc(0, 0, 5, 0, Math.PI * 2);
                ctx.fill();
            };
            // 3. Kiribath (Milk-rice diamond)
            const drawKiribath = (ctx, r) => {
                ctx.save();
                ctx.rotate(0.15);
                ctx.fillStyle = '#f8fafc';
                ctx.strokeStyle = '#cbd5e1';
                ctx.lineWidth = 2;
                ctx.shadowColor = 'rgba(255,255,255,0.45)';
                ctx.shadowBlur = 6;
                ctx.beginPath();
                ctx.moveTo(0, -r * 0.52);
                ctx.lineTo(r * 0.48, 0);
                ctx.lineTo(0, r * 0.52);
                ctx.lineTo(-r * 0.48, 0);
                ctx.closePath();
                ctx.fill();
                ctx.stroke();
                // Tiny lunu miris red dot garnish on top
                ctx.fillStyle = '#ef4444';
                ctx.beginPath();
                ctx.arc(0, -2, 5.5, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();
            };
            // 4. Erabadu Flower (Scarlet New Year blossom)
            const drawErabadu = (ctx, r) => {
                ctx.shadowColor = 'rgba(239, 68, 68, 0.55)';
                ctx.shadowBlur = 8;
                for (let i = 0; i < 5; i++) {
                    ctx.save();
                    ctx.rotate((Math.PI * 2 * i) / 5);
                    ctx.fillStyle = i % 2 === 0 ? '#ef4444' : '#dc2626';
                    ctx.beginPath();
                    ctx.ellipse(0, -r * 0.34, r * 0.2, r * 0.34, 0, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.restore();
                }
                ctx.fillStyle = '#fde047';
                ctx.beginPath();
                ctx.arc(0, 0, 6.5, 0, Math.PI * 2);
                ctx.fill();
            };
            // 5. Oil Lamp (Pahana)
            const drawPahana = (ctx, r) => {
                ctx.fillStyle = '#fb923c';
                ctx.beginPath();
                ctx.ellipse(0, 12, r * 0.48, r * 0.22, 0, 0, Math.PI);
                ctx.closePath();
                ctx.fill();
                ctx.fillStyle = '#fbbf24';
                ctx.shadowColor = '#f59e0b';
                ctx.shadowBlur = 12;
                ctx.beginPath();
                ctx.moveTo(0, -r * 0.55);
                ctx.quadraticCurveTo(10, -4, 0, 6);
                ctx.quadraticCurveTo(-10, -4, 0, -r * 0.55);
                ctx.fill();
            };
            return [
                mk(drawKevum, 'down', 0.45),
                mk(drawKokis, 'down', 0.75),
                mk(drawKiribath, 'down', 0.45),
                mk(drawErabadu, 'down', 0.55),
                mk(drawPahana, 'down', 0.2)
            ];
        }

        if (themeKey === 'vesak' || themeKey === 'poson') {
            const drawLantern = (bodyCol, glowCol) => (ctx, r) => {
                ctx.shadowColor = glowCol;
                ctx.shadowBlur = 14;
                // Tail streamers
                ctx.strokeStyle = glowCol;
                ctx.lineWidth = 2.5;
                for (let x = -10; x <= 10; x += 6) {
                    ctx.beginPath();
                    ctx.moveTo(x, r * 0.34);
                    ctx.lineTo(x + (x * 0.15), r * 0.76);
                    ctx.stroke();
                }
                // Octagonal Atapattama body
                ctx.fillStyle = bodyCol;
                ctx.strokeStyle = '#fef3c7';
                ctx.lineWidth = 2;
                ctx.beginPath();
                for (let i = 0; i < 8; i++) {
                    const a = (Math.PI * 2 * i) / 8;
                    const rad = r * 0.44;
                    const px = Math.cos(a) * rad;
                    const py = Math.sin(a) * rad - 4;
                    if (i === 0) ctx.moveTo(px, py);
                    else ctx.lineTo(px, py);
                }
                ctx.closePath();
                ctx.fill();
                ctx.stroke();
                // Inner bright candle glow
                const g = ctx.createRadialGradient(0, -4, 2, 0, -4, r * 0.35);
                g.addColorStop(0, '#ffffff');
                g.addColorStop(1, 'rgba(255,255,255,0)');
                ctx.fillStyle = g;
                ctx.beginPath();
                ctx.arc(0, -4, r * 0.35, 0, Math.PI * 2);
                ctx.fill();
            };
            const drawLotus = (petalCol) => (ctx, r) => {
                ctx.shadowColor = petalCol;
                ctx.shadowBlur = 8;
                const angles = [-0.65, -0.32, 0, 0.32, 0.65];
                angles.forEach((a, idx) => {
                    ctx.save();
                    ctx.rotate(a);
                    ctx.fillStyle = idx === 2 ? '#ffffff' : petalCol;
                    ctx.beginPath();
                    ctx.ellipse(0, -6, r * 0.17, r * 0.44, 0, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.restore();
                });
                ctx.fillStyle = '#fde047';
                ctx.beginPath();
                ctx.arc(0, 8, 5.5, 0, Math.PI * 2);
                ctx.fill();
            };
            const drawSpark = (col) => (ctx, r) => {
                const g = ctx.createRadialGradient(0, 0, 1, 0, 0, r * 0.45);
                g.addColorStop(0, '#ffffff');
                g.addColorStop(0.4, col);
                g.addColorStop(1, 'rgba(0,0,0,0)');
                ctx.fillStyle = g;
                ctx.beginPath();
                ctx.arc(0, 0, r * 0.45, 0, Math.PI * 2);
                ctx.fill();
            };
            if (themeKey === 'poson') {
                return [
                    mk(drawLantern('rgba(248,250,252,0.92)', '#fde68a'), 'up', 0.12),
                    mk(drawLantern('rgba(254,243,199,0.92)', '#fbbf24'), 'up', 0.12),
                    mk(drawLotus('#e2e8f0'), 'up', 0.2),
                    mk(drawSpark('#fde68a'), 'up', 0)
                ];
            }
            return [
                mk(drawLantern('#fbbf24', '#f59e0b'), 'up', 0.12),
                mk(drawLantern('#f97316', '#fb923c'), 'up', 0.12),
                mk(drawLantern('#10b981', '#34d399'), 'up', 0.12),
                mk(drawLantern('#f43f5e', '#fb7185'), 'up', 0.12),
                mk(drawLotus('#f472b6'), 'up', 0.2),
                mk(drawSpark('#fde047'), 'up', 0)
            ];
        }

        if (themeKey === 'pongal') {
            const drawPongalPot = (ctx, r) => {
                ctx.fillStyle = '#c2410c';
                ctx.beginPath();
                ctx.arc(0, 8, r * 0.42, 0, Math.PI * 2);
                ctx.fill();
                ctx.fillStyle = '#9a3412';
                ctx.fillRect(-13, -12, 26, 8);
                // Overflowing milk foam
                ctx.fillStyle = '#fef9c3';
                ctx.beginPath();
                ctx.arc(-6, -13, 8, 0, Math.PI * 2);
                ctx.arc(5, -14, 9, 0, Math.PI * 2);
                ctx.arc(10, -8, 6, 0, Math.PI * 2);
                ctx.fill();
            };
            const drawPaddy = (ctx, r) => {
                ctx.strokeStyle = '#facc15';
                ctx.fillStyle = '#eab308';
                ctx.lineWidth = 2.6;
                ctx.beginPath();
                ctx.moveTo(0, r * 0.55);
                ctx.quadraticCurveTo(6, 0, -4, -r * 0.55);
                ctx.stroke();
                for (let y = -18; y <= 14; y += 8) {
                    ctx.beginPath();
                    ctx.ellipse(-6, y, 5, 2.5, -0.5, 0, Math.PI * 2);
                    ctx.ellipse(5, y + 3, 5, 2.5, 0.5, 0, Math.PI * 2);
                    ctx.fill();
                }
            };
            const drawSunSpark = (ctx, r) => {
                ctx.fillStyle = '#fde047';
                ctx.shadowColor = '#f59e0b';
                ctx.shadowBlur = 10;
                ctx.beginPath();
                for (let i = 0; i < 8; i++) {
                    const a = (Math.PI * i) / 4;
                    const rad = i % 2 === 0 ? r * 0.55 : r * 0.22;
                    if (i === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
                    else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
                }
                ctx.closePath();
                ctx.fill();
            };
            return [mk(drawPongalPot, 'down', 0.2), mk(drawPaddy, 'down', 0.5), mk(drawSunSpark, 'down', 0.6)];
        }

        if (themeKey === 'deepavali') {
            const drawDiya = (ctx, r) => {
                ctx.fillStyle = '#b45309';
                ctx.beginPath();
                ctx.moveTo(-r * 0.52, 4);
                ctx.quadraticCurveTo(0, r * 0.48, r * 0.52, 4);
                ctx.closePath();
                ctx.fill();
                ctx.shadowColor = '#facc15';
                ctx.shadowBlur = 14;
                ctx.fillStyle = '#fbbf24';
                ctx.beginPath();
                ctx.moveTo(0, -r * 0.58);
                ctx.quadraticCurveTo(11, -6, 0, 5);
                ctx.quadraticCurveTo(-11, -6, 0, -r * 0.58);
                ctx.fill();
            };
            const drawFirework = (col) => (ctx, r) => {
                ctx.strokeStyle = col;
                ctx.shadowColor = col;
                ctx.shadowBlur = 10;
                ctx.lineWidth = 2.8;
                for (let i = 0; i < 10; i++) {
                    const a = (Math.PI * 2 * i) / 10;
                    ctx.beginPath();
                    ctx.moveTo(Math.cos(a) * 5, Math.sin(a) * 5);
                    ctx.lineTo(Math.cos(a) * r * 0.62, Math.sin(a) * r * 0.62);
                    ctx.stroke();
                }
            };
            return [
                mk(drawDiya, 'down', 0.15),
                mk(drawFirework('#facc15'), 'down', 0.8),
                mk(drawFirework('#e879f9'), 'down', 0.8),
                mk(drawFirework('#38bdf8'), 'down', 0.8)
            ];
        }

        if (themeKey === 'eid') {
            const drawCrescent = (ctx, r) => {
                ctx.shadowColor = '#fbbf24';
                ctx.shadowBlur = 12;
                ctx.fillStyle = '#fde047';
                ctx.beginPath();
                ctx.arc(0, 0, r * 0.5, 0, Math.PI * 2);
                ctx.fill();
                ctx.globalCompositeOperation = 'destination-out';
                ctx.beginPath();
                ctx.arc(r * 0.22, -r * 0.12, r * 0.42, 0, Math.PI * 2);
                ctx.fill();
                ctx.globalCompositeOperation = 'source-over';
            };
            const drawStar = (col) => (ctx, r) => {
                ctx.fillStyle = col;
                ctx.shadowColor = col;
                ctx.shadowBlur = 10;
                ctx.beginPath();
                for (let i = 0; i < 10; i++) {
                    const a = (Math.PI * i) / 5 - Math.PI / 2;
                    const rad = i % 2 === 0 ? r * 0.52 : r * 0.22;
                    if (i === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
                    else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
                }
                ctx.closePath();
                ctx.fill();
            };
            const drawFanoos = (ctx, r) => {
                ctx.strokeStyle = '#fbbf24';
                ctx.fillStyle = 'rgba(16, 185, 129, 0.85)';
                ctx.shadowColor = '#34d399';
                ctx.shadowBlur = 12;
                ctx.lineWidth = 2.5;
                ctx.beginPath();
                ctx.moveTo(0, -r * 0.62);
                ctx.lineTo(r * 0.32, -r * 0.18);
                ctx.lineTo(r * 0.24, r * 0.42);
                ctx.lineTo(-r * 0.24, r * 0.42);
                ctx.lineTo(-r * 0.32, -r * 0.18);
                ctx.closePath();
                ctx.fill();
                ctx.stroke();
            };
            return [mk(drawCrescent, 'up', 0.2), mk(drawStar('#fde047'), 'up', 0.5), mk(drawFanoos, 'up', 0.12)];
        }

        if (themeKey === 'esala') {
            const drawEmber = (col) => (ctx, r) => {
                const g = ctx.createRadialGradient(0, 0, 2, 0, 0, r * 0.55);
                g.addColorStop(0, '#fef08a');
                g.addColorStop(0.45, col);
                g.addColorStop(1, 'rgba(0,0,0,0)');
                ctx.fillStyle = g;
                ctx.beginPath();
                ctx.arc(0, 0, r * 0.55, 0, Math.PI * 2);
                ctx.fill();
            };
            const drawTempleFlower = (ctx, r) => {
                for (let i = 0; i < 6; i++) {
                    ctx.save();
                    ctx.rotate((Math.PI * 2 * i) / 6);
                    ctx.fillStyle = i % 2 === 0 ? '#f43f5e' : '#fbbf24';
                    ctx.beginPath();
                    ctx.ellipse(0, -r * 0.3, r * 0.16, r * 0.32, 0, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.restore();
                }
            };
            return [mk(drawEmber('#f97316'), 'up', 0), mk(drawEmber('#ef4444'), 'up', 0), mk(drawTempleFlower, 'up', 0.4)];
        }

        if (themeKey === 'independence') {
            const slCols = ['#8D153A', '#FFBE29', '#EB7400', '#00534E'];
            const drawRibbon = (col) => (ctx, r) => {
                ctx.fillStyle = col;
                ctx.shadowColor = col;
                ctx.shadowBlur = 5;
                ctx.beginPath();
                if (ctx.roundRect) ctx.roundRect(-r * 0.42, -r * 0.16, r * 0.84, r * 0.32, 4);
                else ctx.rect(-r * 0.42, -r * 0.16, r * 0.84, r * 0.32);
                ctx.fill();
            };
            const drawSlFlag = (ctx, r) => {
                const w = r * 1.15;
                const h = r * 0.78;
                const x = -w / 2;
                const y = -h / 2;
                ctx.shadowColor = 'rgba(255, 190, 41, 0.45)';
                ctx.shadowBlur = 7;
                ctx.fillStyle = '#FFBE29';
                ctx.fillRect(x, y, w, h);
                ctx.fillStyle = '#00534E';
                ctx.fillRect(x + 3, y + 3, w * 0.16, h - 6);
                ctx.fillStyle = '#EB7400';
                ctx.fillRect(x + 3 + w * 0.16, y + 3, w * 0.16, h - 6);
                ctx.fillStyle = '#8D153A';
                ctx.fillRect(x + 5 + w * 0.32, y + 3, w - 8 - w * 0.32, h - 6);
                ctx.fillStyle = '#FFBE29';
                ctx.beginPath();
                ctx.arc(x + 5 + w * 0.32 + (w - 8 - w * 0.32) / 2, 0, r * 0.16, 0, Math.PI * 2);
                ctx.fill();
            };
            return [...slCols.map((col) => mk(drawRibbon(col), 'down', 1.1)), mk(drawSlFlag, 'down', 0.22)];
        }

        if (themeKey === 'poya') {
            const drawMoon = (ctx, r) => {
                const g = ctx.createRadialGradient(-4, -4, 3, 0, 0, r * 0.52);
                g.addColorStop(0, '#ffffff');
                g.addColorStop(0.6, '#fef9c3');
                g.addColorStop(1, 'rgba(253,224,71,0)');
                ctx.fillStyle = g;
                ctx.beginPath();
                ctx.arc(0, 0, r * 0.52, 0, Math.PI * 2);
                ctx.fill();
            };
            const drawWhiteLotus = (ctx, r) => {
                ctx.shadowColor = 'rgba(255,255,255,0.6)';
                ctx.shadowBlur = 8;
                [-0.5, 0, 0.5].forEach((a) => {
                    ctx.save();
                    ctx.rotate(a);
                    ctx.fillStyle = '#f8fafc';
                    ctx.beginPath();
                    ctx.ellipse(0, -5, r * 0.18, r * 0.42, 0, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.restore();
                });
            };
            return [mk(drawMoon, 'up', 0), mk(drawWhiteLotus, 'up', 0.25)];
        }

        if (themeKey === 'new_year') {
            const cols = ['#ec4899', '#facc15', '#38bdf8', '#10b981', '#a855f7'];
            const drawConfetti = (col) => (ctx, r) => {
                ctx.fillStyle = col;
                ctx.beginPath();
                if (ctx.roundRect) ctx.roundRect(-r * 0.4, -r * 0.15, r * 0.8, r * 0.3, 3);
                else ctx.rect(-r * 0.4, -r * 0.15, r * 0.8, r * 0.3);
                ctx.fill();
            };
            return cols.map((c) => mk(drawConfetti(c), 'down', 1.3));
        }

        if (themeKey === 'valentine') {
            const drawHeart = (col) => (ctx, r) => {
                ctx.fillStyle = col;
                ctx.shadowColor = col;
                ctx.shadowBlur = 10;
                const s = r * 0.52;
                ctx.beginPath();
                ctx.moveTo(0, s * 0.72);
                ctx.bezierCurveTo(-s * 1.1, s * 0.05, -s * 0.85, -s * 0.9, 0, -s * 0.32);
                ctx.bezierCurveTo(s * 0.85, -s * 0.9, s * 1.1, s * 0.05, 0, s * 0.72);
                ctx.fill();
            };
            return [mk(drawHeart('#f43f5e'), 'down', 0.35), mk(drawHeart('#ec4899'), 'down', 0.35), mk(drawHeart('#fb7185'), 'down', 0.35)];
        }

        if (themeKey === 'halloween') {
            const drawPumpkin = (ctx, r) => {
                ctx.fillStyle = '#ea580c';
                ctx.shadowColor = '#f97316';
                ctx.shadowBlur = 10;
                ctx.beginPath();
                ctx.ellipse(0, 4, r * 0.5, r * 0.4, 0, 0, Math.PI * 2);
                ctx.fill();
                ctx.fillStyle = '#16a34a';
                ctx.fillRect(-3, -r * 0.48, 6, 12);
                ctx.fillStyle = '#fef08a';
                ctx.beginPath();
                ctx.moveTo(-10, -2); ctx.lineTo(-4, 4); ctx.lineTo(-14, 4);
                ctx.moveTo(10, -2); ctx.lineTo(14, 4); ctx.lineTo(4, 4);
                ctx.fill();
            };
            const drawBat = (ctx, r) => {
                ctx.fillStyle = '#c084fc';
                ctx.shadowColor = '#9333ea';
                ctx.shadowBlur = 8;
                ctx.beginPath();
                ctx.ellipse(0, 2, 7, 10, 0, 0, Math.PI * 2);
                ctx.moveTo(-6, 0);
                ctx.quadraticCurveTo(-r * 0.65, -r * 0.45, -r * 0.7, 8);
                ctx.quadraticCurveTo(-r * 0.3, 4, -6, 6);
                ctx.moveTo(6, 0);
                ctx.quadraticCurveTo(r * 0.65, -r * 0.45, r * 0.7, 8);
                ctx.quadraticCurveTo(r * 0.3, 4, 6, 6);
                ctx.fill();
            };
            return [mk(drawPumpkin, 'down', 0.3), mk(drawBat, 'down', 0.2)];
        }

        return [];
    }

    function stopFestivalThemeCanvas() {
        festivalEngine.running = false;
        if (festivalEngine.rafId) {
            cancelAnimationFrame(festivalEngine.rafId);
            festivalEngine.rafId = null;
        }
        const canvas = document.getElementById('festival-canvas');
        if (canvas) {
            const ctx = canvas.getContext('2d');
            if (ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
            canvas.style.display = 'none';
        }
        clearFestivalDomLayer();
        const domLayer = getFestivalDomLayer(false);
        if (domLayer) {
            domLayer.style.display = 'none';
        }
        festivalEngine.particles = [];
    }

    function spawnFestivalParticle(w, h, spritePool, randomY = false, domLayer = null) {
        const sp = spritePool[Math.floor(Math.random() * spritePool.length)];
        const baseScale = 0.55 + Math.random() * 0.75;
        const margin = 60;
        const y = randomY
            ? Math.random() * (h + margin * 2) - margin
            : (sp.dir === 'up' ? h + margin + Math.random() * 40 : -margin - Math.random() * 40);
        const p = {
            sp,
            x: Math.random() * w,
            y,
            baseScale,
            speedMul: 0.72 + Math.random() * 0.62,
            swayAmp: 10 + Math.random() * 26,
            swayFreq: 0.7 + Math.random() * 1.1,
            phase: Math.random() * Math.PI * 2,
            rot: sp.spin ? Math.random() * Math.PI * 2 : 0,
            rotSpeed: ((Math.random() - 0.5) * 1.2) * sp.spin,
            alphaMul: 0.68 + Math.random() * 0.32,
            el: null,
            _visible: false,
            _lastDw: 0,
            _lastDh: 0,
            _lastOpacity: -1
        };
        if (sp.isCustomImg && domLayer) {
            attachFestivalParticleEl(p, domLayer);
        }
        return p;
    }

    function syncFestivalThemeEngine(rawFtConfig) {
        const ft = rawFtConfig || state.siteConfig?.festival_themes || DEFAULT_SITE_CONFIG.festival_themes;
        const activeKeys = Array.isArray(ft.active_themes)
            ? ft.active_themes.filter((k) => FESTIVAL_THEMES_META.some((m) => m.key === k))
            : [];
        const customImages = (ft.custom_enabled && Array.isArray(ft.custom_images))
            ? ft.custom_images.filter((item) => Boolean(safeFestivalSpriteUrl(item?.url, true)))
            : [];
        const customGreeting = String(ft.custom_greeting || '').trim();

        // Greeting Ribbon Banner (Premium SVG icons + text, zero emojis)
        const bannerEl = document.getElementById('site-festival-banner');
        if (bannerEl) {
            const hasBuiltInBanner = activeKeys.length > 0;
            const hasCustomBanner = customImages.length > 0 && Boolean(customGreeting);
            if (ft.enabled && ft.show_banner !== false && (hasBuiltInBanner || hasCustomBanner)) {
                const metas = activeKeys.map((k) => FESTIVAL_THEMES_META.find((m) => m.key === k)).filter(Boolean);
                const segments = metas.map((m) => (
                    `<span class="festival-banner-item">${getFestivalSvgIcon(m.key, 19)}<span>${escapeHtml(m.greeting)}</span></span>`
                ));
                if (hasCustomBanner) {
                    const customIconSvg = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--accent-emerald-bright)" stroke-width="2.2" class="festival-svg-icon" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`;
                    segments.push(`<span class="festival-banner-item">${customIconSvg}<span>${escapeHtml(customGreeting)}</span></span>`);
                }
                const primaryMeta = metas[0];
                bannerEl.style.background = primaryMeta ? primaryMeta.gradient : 'linear-gradient(90deg, rgba(16,185,129,0.2), rgba(6,182,212,0.18), rgba(168,85,247,0.18))';
                bannerEl.style.borderBottomColor = primaryMeta?.accent ? `${primaryMeta.accent}44` : 'rgba(16,185,129,0.3)';
                bannerEl.innerHTML = `<div class="festival-banner-inner">${segments.join('<span class="festival-banner-sep" aria-hidden="true"></span>')}</div>`;
                bannerEl.style.display = 'flex';
            } else {
                bannerEl.style.display = 'none';
            }
        }

        const isMobileViewport = window.innerWidth <= 600;
        if (!ft.enabled || (!activeKeys.length && !customImages.length) || (isMobileViewport && ft.mobile_enabled === false)) {
            stopFestivalThemeCanvas();
            return;
        }

        const canvas = document.getElementById('festival-canvas');
        const domLayer = getFestivalDomLayer(true);
        if (!canvas && !domLayer) return;

        const hasBuiltInSprites = activeKeys.length > 0;
        const hasCustomDomSprites = customImages.length > 0;
        const zIdx = ft.over_modals ? '10060' : '85';

        if (canvas) {
            if (hasBuiltInSprites) {
                canvas.style.display = 'block';
                canvas.style.zIndex = zIdx;
            } else {
                const cCtx = canvas.getContext('2d');
                if (cCtx) cCtx.clearRect(0, 0, canvas.width, canvas.height);
                canvas.style.display = 'none';
            }
        }
        if (domLayer) {
            if (hasCustomDomSprites) {
                domLayer.style.display = 'block';
                domLayer.style.zIndex = zIdx;
            } else {
                clearFestivalDomLayer();
                domLayer.style.display = 'none';
            }
        }

        festivalEngine.running = true;
        festivalEngine.settings = {
            thickness: Math.min(2.6, Math.max(0.4, Number(ft.thickness) || 1.0)),
            speed: Math.min(3.0, Math.max(0.25, Number(ft.speed) || 1.0)),
            density: Math.min(100, Math.max(10, Number(ft.density) || 55)),
            opacity: Math.min(100, Math.max(15, Number(ft.opacity) || 85)) / 100,
            wind: Math.min(100, Math.max(0, Number(ft.wind) ?? 45)) / 100
        };

        const customDir = ft.custom_direction || 'down';
        const customSpin = ft.custom_spin !== false ? '1' : '0';
        const customSig = customImages.map((item) => item.url).join('|') + `@${customDir}@${customSpin}`;
        const keySig = `${activeKeys.slice().sort().join(',')}#${customSig}`;
        if (festivalEngine.activeKeySig !== keySig || !festivalEngine.sprites.length) {
            festivalEngine.activeKeySig = keySig;
            clearFestivalDomLayer();
            let combined = [];
            activeKeys.forEach((k) => {
                combined = combined.concat(buildFestivalThemeSprites(k));
            });
            if (customImages.length) {
                combined = combined.concat(buildCustomFestivalSprites(customImages, customDir, ft.custom_spin !== false));
            }
            festivalEngine.sprites = combined;
            festivalEngine.particles = [];
        }

        const resizeCanvas = () => {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            const w = window.innerWidth;
            const h = window.innerHeight;
            if (canvas && hasBuiltInSprites && (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr))) {
                canvas.width = Math.floor(w * dpr);
                canvas.height = Math.floor(h * dpr);
                canvas.style.width = `${w}px`;
                canvas.style.height = `${h}px`;
            }
            return { w, h, dpr };
        };

        const { w, h } = resizeCanvas();
        const mobileFactor = isMobileViewport ? 0.55 : 1;
        const targetCount = Math.max(6, Math.round((festivalEngine.settings.density / 100) * 78 * mobileFactor));
        while (festivalEngine.particles.length < targetCount) {
            festivalEngine.particles.push(spawnFestivalParticle(w, h, festivalEngine.sprites, true, domLayer));
        }
        if (festivalEngine.particles.length > targetCount) {
            for (let i = targetCount; i < festivalEngine.particles.length; i++) {
                removeFestivalParticleEl(festivalEngine.particles[i]);
            }
            festivalEngine.particles.length = targetCount;
        }

        if (!festivalEngine.boundVisibility) {
            festivalEngine.boundVisibility = true;
            document.addEventListener('visibilitychange', () => {
                festivalEngine.lastTs = performance.now();
            });
            window.addEventListener('resize', () => {
                if (state.siteConfig?.festival_themes?.enabled || state.festivalDraft?.enabled) {
                    syncFestivalThemeEngine(state.festivalDraft || state.siteConfig?.festival_themes);
                }
            });
        }

        if (festivalEngine.rafId) return;

        festivalEngine.lastTs = performance.now();
        const tick = (now) => {
            if (!festivalEngine.running || !festivalEngine.sprites.length) {
                festivalEngine.rafId = null;
                return;
            }
            const cEl = document.getElementById('festival-canvas');
            const dLayer = getFestivalDomLayer(false);
            const hasCanvas = Boolean(cEl && cEl.style.display !== 'none');
            const hasDom = Boolean(dLayer && dLayer.style.display !== 'none');
            if (!hasCanvas && !hasDom) {
                festivalEngine.rafId = null;
                return;
            }
            if (document.hidden) {
                festivalEngine.lastTs = now;
                festivalEngine.rafId = requestAnimationFrame(tick);
                return;
            }

            const dt = Math.min(0.05, Math.max(0.004, (now - festivalEngine.lastTs) / 1000));
            festivalEngine.lastTs = now;

            const vw = window.innerWidth;
            const vh = window.innerHeight;
            let ctx = null;
            if (hasCanvas) {
                const dpr = Math.min(window.devicePixelRatio || 1, 2);
                if (cEl.width !== Math.floor(vw * dpr) || cEl.height !== Math.floor(vh * dpr)) {
                    cEl.width = Math.floor(vw * dpr);
                    cEl.height = Math.floor(vh * dpr);
                }
                ctx = cEl.getContext('2d');
                ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
                ctx.clearRect(0, 0, vw, vh);
            }

            const s = festivalEngine.settings;
            const basePxSize = 26 * s.thickness;
            const baseSpeedPx = 68 * s.speed;
            const tSec = now * 0.001;
            const margin = 65;

            for (let i = 0; i < festivalEngine.particles.length; i++) {
                const p = festivalEngine.particles[i];
                const dirSign = p.sp.dir === 'up' ? -1 : 1;
                p.y += dirSign * baseSpeedPx * p.speedMul * dt;
                const sway = Math.sin(tSec * p.swayFreq + p.phase) * p.swayAmp * s.wind;
                p.x += (s.wind * 16 * dt) + sway * dt;
                p.rot += p.rotSpeed * dt;

                if (p.x > vw + margin) p.x = -margin;
                if (p.x < -margin) p.x = vw + margin;

                if ((dirSign === 1 && p.y > vh + margin) || (dirSign === -1 && p.y < -margin)) {
                    const fresh = spawnFestivalParticle(vw, vh, festivalEngine.sprites, false, null);
                    if (p.el && fresh.sp.isCustomImg && p.sp.url === fresh.sp.url) {
                        fresh.el = p.el;
                        fresh.el.style.transform = 'translate3d(-9999px, -9999px, 0)';
                    } else {
                        removeFestivalParticleEl(p);
                        if (fresh.sp.isCustomImg && dLayer) {
                            attachFestivalParticleEl(fresh, dLayer);
                        }
                    }
                    festivalEngine.particles[i] = fresh;
                    continue;
                }

                const drawSize = basePxSize * p.baseScale;
                const alpha = Math.min(1, Math.max(0.05, s.opacity * p.alphaMul));
                if (p.sp.isCustomImg) {
                    const entry = p.sp.imgEntry;
                    if (!p.el && dLayer) {
                        attachFestivalParticleEl(p, dLayer);
                    }
                    const el = p.el;
                    if (!el) continue;
                    if (!entry || !entry.ready) {
                        if (p._visible) {
                            el.style.visibility = 'hidden';
                            p._visible = false;
                        }
                        continue;
                    }
                    if (!p._visible) {
                        el.style.visibility = 'visible';
                        p._visible = true;
                    }
                    const aspect = entry.aspect || 1;
                    const dw = aspect >= 1 ? drawSize : drawSize * aspect;
                    const dh = aspect >= 1 ? drawSize / aspect : drawSize;
                    if (Math.abs(dw - p._lastDw) > 0.15 || Math.abs(dh - p._lastDh) > 0.15) {
                        el.style.width = `${dw.toFixed(1)}px`;
                        el.style.height = `${dh.toFixed(1)}px`;
                        p._lastDw = dw;
                        p._lastDh = dh;
                    }
                    if (Math.abs(alpha - p._lastOpacity) > 0.01) {
                        el.style.opacity = alpha.toFixed(3);
                        p._lastOpacity = alpha;
                    }
                    const tx = p.x - dw / 2;
                    const ty = p.y - dh / 2;
                    el.style.transform = p.rot !== 0
                        ? `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) rotate(${p.rot.toFixed(4)}rad)`
                        : `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0)`;
                } else if (ctx) {
                    ctx.save();
                    ctx.globalAlpha = alpha;
                    ctx.translate(p.x, p.y);
                    if (p.rot !== 0) ctx.rotate(p.rot);
                    ctx.drawImage(p.sp.canvas, -drawSize / 2, -drawSize / 2, drawSize, drawSize);
                    ctx.restore();
                }
            }

            festivalEngine.rafId = requestAnimationFrame(tick);
        };
        festivalEngine.rafId = requestAnimationFrame(tick);
    }

    function buildFestivalDraftFromConfig() {
        const cur = (state.siteConfig && state.siteConfig.festival_themes) || DEFAULT_SITE_CONFIG.festival_themes;
        return {
            enabled: Boolean(cur.enabled),
            active_themes: Array.isArray(cur.active_themes) ? [...cur.active_themes] : [],
            custom_enabled: Boolean(cur.custom_enabled),
            custom_direction: (cur.custom_direction === 'up' || cur.custom_direction === 'mix') ? cur.custom_direction : 'down',
            custom_spin: cur.custom_spin !== false,
            custom_greeting: String(cur.custom_greeting || '').trim(),
            custom_images: Array.isArray(cur.custom_images) ? cur.custom_images.map((item) => ({ ...item })) : [],
            thickness: Number(cur.thickness) || 1.0,
            speed: Number(cur.speed) || 1.0,
            density: Number(cur.density) || 55,
            opacity: Number(cur.opacity) || 85,
            wind: Number.isFinite(Number(cur.wind)) ? Number(cur.wind) : 45,
            show_banner: cur.show_banner !== false,
            over_modals: Boolean(cur.over_modals),
            mobile_enabled: cur.mobile_enabled !== false
        };
    }

    function renderAdminFestivalThemesPane(pane) {
        if (!pane) return;
        if (!state.festivalDraft) {
            state.festivalDraft = buildFestivalDraftFromConfig();
        }
        const d = state.festivalDraft;
        const activeCount = d.active_themes.length + (d.custom_enabled && d.custom_images.length ? 1 : 0);
        const customImgs = Array.isArray(d.custom_images) ? d.custom_images : [];

        pane.innerHTML = `
            <div class="admin-pane-enter admin-list-stack">
                <div class="admin-section-head">
                    <div>
                        <h3>Festival Themes Studio</h3>
                        <p>Turn ON any Sri Lankan or seasonal festival theme, OR upload your own custom PNG / SVG / Icon files in bulk to fall or float across your website! Tune Thickness, Speed, Density &amp; Opacity live.</p>
                    </div>
                    <div class="festival-head-actions">
                        <button type="button" class="btn btn-ghost btn-compact" onclick="resetFestivalDraftDefaults()">Reset Tuning</button>
                        <button type="button" class="btn btn-danger-soft btn-compact" onclick="turnOffAllFestivalsDraft()">Turn All OFF</button>
                        <button type="button" class="btn btn-primary btn-compact" id="save-festival-top-btn" onclick="saveFestivalThemesForm()">Save &amp; Publish</button>
                    </div>
                </div>

                <!-- Master Toggle & Atmosphere Options -->
                <div class="admin-card-box admin-list-stack">
                    <label class="admin-switch-row" for="ft-enabled">
                        <span>
                            <strong>Enable Festival Themes on Website</strong>
                            <small>${d.enabled && activeCount ? `Live Preview Active: ${activeCount} theme/custom pack(s) running` : 'Turn ON and enable one or more festivals or custom PNG icons below'}</small>
                        </span>
                        <span class="sl-switch">
                            <input type="checkbox" id="ft-enabled" ${d.enabled ? 'checked' : ''} onchange="onFestivalDraftFieldChange('enabled', this.checked)" />
                            <span class="sl-switch-slider"></span>
                        </span>
                    </label>
                    <div class="festival-sub-toggles">
                        <label class="admin-switch-row" for="ft-banner">
                            <span>
                                <strong>Festive Greeting Ribbon</strong>
                                <small>Show top seasonal greeting strip matching active festival(s)</small>
                            </span>
                            <span class="sl-switch">
                                <input type="checkbox" id="ft-banner" ${d.show_banner !== false ? 'checked' : ''} onchange="onFestivalDraftFieldChange('show_banner', this.checked)" />
                                <span class="sl-switch-slider"></span>
                            </span>
                        </label>
                        <label class="admin-switch-row" for="ft-over-modals">
                            <span>
                                <strong>Float Over Modals</strong>
                                <small>Keep particles floating above popup modals too (click-through)</small>
                            </span>
                            <span class="sl-switch">
                                <input type="checkbox" id="ft-over-modals" ${d.over_modals ? 'checked' : ''} onchange="onFestivalDraftFieldChange('over_modals', this.checked)" />
                                <span class="sl-switch-slider"></span>
                            </span>
                        </label>
                        <label class="admin-switch-row" for="ft-mobile">
                            <span>
                                <strong>Enable on Mobile Phones</strong>
                                <small>Automatically optimizes particle count for smooth mobile performance</small>
                            </span>
                            <span class="sl-switch">
                                <input type="checkbox" id="ft-mobile" ${d.mobile_enabled !== false ? 'checked' : ''} onchange="onFestivalDraftFieldChange('mobile_enabled', this.checked)" />
                                <span class="sl-switch-slider"></span>
                            </span>
                        </label>
                    </div>
                </div>

                <!-- Physics & Visual Tuning (Thickness, Speed, Density, Opacity, Wind) -->
                <div class="admin-card-box">
                    <h4 style="margin:0 0 12px;">Theme Particle Tuning (Thickness, Speed &amp; Density)</h4>
                    <div class="festival-sliders-grid">
                        <div class="festival-slider-item">
                            <div class="festival-slider-head">
                                <label for="ft-thickness">Thickness / Size</label>
                                <span id="ft-thickness-val" class="festival-slider-badge">${Math.round(d.thickness * 100)}%</span>
                            </div>
                            <input type="range" id="ft-thickness" class="festival-range" min="0.4" max="2.6" step="0.05" value="${d.thickness}" oninput="onFestivalSliderInput('thickness', this.value, 'ft-thickness-val', v => Math.round(v * 100) + '%')" />
                        </div>
                        <div class="festival-slider-item">
                            <div class="festival-slider-head">
                                <label for="ft-speed">Fall / Float Speed</label>
                                <span id="ft-speed-val" class="festival-slider-badge">${Math.round(d.speed * 100)}%</span>
                            </div>
                            <input type="range" id="ft-speed" class="festival-range" min="0.25" max="3.0" step="0.05" value="${d.speed}" oninput="onFestivalSliderInput('speed', this.value, 'ft-speed-val', v => Math.round(v * 100) + '%')" />
                        </div>
                        <div class="festival-slider-item">
                            <div class="festival-slider-head">
                                <label for="ft-density">Density / Amount</label>
                                <span id="ft-density-val" class="festival-slider-badge">${Math.round(d.density)}%</span>
                            </div>
                            <input type="range" id="ft-density" class="festival-range" min="10" max="100" step="5" value="${d.density}" oninput="onFestivalSliderInput('density', this.value, 'ft-density-val', v => Math.round(v) + '%')" />
                        </div>
                        <div class="festival-slider-item">
                            <div class="festival-slider-head">
                                <label for="ft-opacity">Opacity / Brightness</label>
                                <span id="ft-opacity-val" class="festival-slider-badge">${Math.round(d.opacity)}%</span>
                            </div>
                            <input type="range" id="ft-opacity" class="festival-range" min="15" max="100" step="5" value="${d.opacity}" oninput="onFestivalSliderInput('opacity', this.value, 'ft-opacity-val', v => Math.round(v) + '%')" />
                        </div>
                        <div class="festival-slider-item">
                            <div class="festival-slider-head">
                                <label for="ft-wind">Wind / Sway Drift</label>
                                <span id="ft-wind-val" class="festival-slider-badge">${Math.round(d.wind)}%</span>
                            </div>
                            <input type="range" id="ft-wind" class="festival-range" min="0" max="100" step="5" value="${d.wind}" oninput="onFestivalSliderInput('wind', this.value, 'ft-wind-val', v => Math.round(v) + '%')" />
                        </div>
                    </div>
                </div>

                <!-- Custom Uploaded PNG / SVG / Icon Particles Studio -->
                <div class="admin-card-box admin-list-stack">
                    <div class="festival-custom-head">
                        <div>
                            <h4 style="margin:0;">Custom Uploaded PNG / GIF / Icons / Stickers (${customImgs.length})</h4>
                            <small style="color:var(--text-secondary);">Upload multiple animated GIF, transparent PNG, SVG, WebP, or icon images at once to fall or float across the screen <span style="opacity:0.8;">(Tip: compact GIFs under 400 KB save Supabase egress)</span></small>
                        </div>
                        <label class="sl-switch" title="Enable Custom Uploaded Particles">
                            <input type="checkbox" id="ft-custom-enabled" ${d.custom_enabled ? 'checked' : ''} onchange="onFestivalDraftFieldChange('custom_enabled', this.checked); if (this.checked) onFestivalDraftFieldChange('enabled', true);" />
                            <span class="sl-switch-slider"></span>
                        </label>
                    </div>

                    <div class="festival-custom-controls-row">
                        <label for="ft-custom-files" class="btn btn-primary btn-compact" style="margin:0; cursor:pointer;">+ Upload Multiple GIF / PNG / Icons</label>
                        <input type="file" id="ft-custom-files" multiple accept="image/*,.gif,.png,.webp,.svg,.jpg,.jpeg,.ico,.avif" style="display:none;" onchange="handleFestivalCustomFilesSelected(this)" />
                        ${customImgs.length ? `<button type="button" class="btn btn-danger-soft btn-compact" onclick="clearAllFestivalCustomImages()">Clear All (${customImgs.length})</button>` : ''}
                        <div class="festival-custom-dir-select">
                            <select id="ft-custom-dir" class="form-control" onchange="onFestivalDraftFieldChange('custom_direction', this.value)" aria-label="Custom particle direction">
                                <option value="down" ${d.custom_direction === 'down' ? 'selected' : ''}>Fall Down (Top &rarr; Bottom)</option>
                                <option value="up" ${d.custom_direction === 'up' ? 'selected' : ''}>Float Up (Bottom &rarr; Top)</option>
                                <option value="mix" ${d.custom_direction === 'mix' ? 'selected' : ''}>Mix (Both Directions)</option>
                            </select>
                        </div>
                        <label class="admin-switch-row" for="ft-custom-spin" style="padding:6px 10px; flex:0 0 auto;">
                            <span style="margin-right:8px;">
                                <strong style="font-size:0.8rem;">Gentle Spin</strong>
                            </span>
                            <span class="sl-switch">
                                <input type="checkbox" id="ft-custom-spin" ${d.custom_spin !== false ? 'checked' : ''} onchange="onFestivalDraftFieldChange('custom_spin', this.checked)" />
                                <span class="sl-switch-slider"></span>
                            </span>
                        </label>
                    </div>

                    <div class="festival-custom-url-row">
                        <input type="url" id="ft-custom-url-input" class="form-control" placeholder="Or paste GIF / PNG / SVG / icon image URL (https://...)" />
                        <button type="button" class="btn btn-ghost btn-compact" onclick="addFestivalCustomImageUrl()">+ Add Link</button>
                    </div>

                    <div class="form-group" style="margin:0;">
                        <label for="ft-custom-greeting" style="font-size:0.78rem;">Optional Greeting Ribbon Text (for Custom Upload Theme)</label>
                        <input type="text" id="ft-custom-greeting" class="form-control" placeholder="e.g. Special Season Sale — Shop Local Products!" maxlength="140" value="${escapeHtml(d.custom_greeting || '')}" oninput="onFestivalCustomGreetingInput(this.value)" />
                    </div>

                    ${customImgs.length ? `
                        <div class="festival-custom-grid">
                            ${customImgs.map((imgItem, idx) => `
                                <div class="festival-custom-tile">
                                    <button type="button" class="festival-custom-remove" onclick="removeFestivalCustomImage('${escapeHtml(imgItem.id)}')" title="Remove">&times;</button>
                                    <div class="festival-custom-thumb">
                                        <img src="${escapeHtml(imgItem.url)}" alt="${escapeHtml(imgItem.label || `Icon ${idx + 1}`)}" />
                                    </div>
                                    <div class="festival-custom-label" title="${escapeHtml(imgItem.label || `Icon ${idx + 1}`)}">${escapeHtml(imgItem.label || `Icon ${idx + 1}`)}</div>
                                </div>
                            `).join('')}
                        </div>
                    ` : `
                        <div class="festival-custom-empty">
                            No custom PNG/icons uploaded yet. Click <strong>"+ Upload Multiple PNG / Icons"</strong> to select 1, 5, 10, or 20+ transparent icons/stickers at once!
                        </div>
                    `}
                </div>

                <!-- Individual Sri Lankan & Seasonal Festivals ON/OFF Grid -->
                <div class="admin-card-box">
                    <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap; margin-bottom:12px;">
                        <h4 style="margin:0;">Built-in Sri Lankan &amp; Seasonal Festivals (${d.active_themes.length} / ${FESTIVAL_THEMES_META.length} Selected)</h4>
                        <span style="font-size:0.78rem; color:var(--text-secondary);">Toggle any festival ON to preview live instantly</span>
                    </div>
                    <div class="festival-cards-grid">
                        ${FESTIVAL_THEMES_META.map((m) => {
                            const isOn = d.active_themes.includes(m.key);
                            return `
                                <div class="festival-card ${isOn ? 'is-active' : ''}" style="--ft-accent:${m.accent};">
                                    <div class="festival-card-top">
                                        <div class="festival-card-icon">${getFestivalSvgIcon(m.key, 26)}</div>
                                        <div class="festival-card-titles">
                                            <div class="festival-card-name">${escapeHtml(m.name)}</div>
                                            <div class="festival-card-local">${escapeHtml(m.localName)}</div>
                                        </div>
                                        <label class="sl-switch" title="Toggle ${escapeHtml(m.name)} ON/OFF">
                                            <input type="checkbox" ${isOn ? 'checked' : ''} onchange="toggleFestivalThemeDraft('${m.key}', this.checked)" />
                                            <span class="sl-switch-slider"></span>
                                        </label>
                                    </div>
                                    <p class="festival-card-desc">${escapeHtml(m.desc)}</p>
                                    <div class="festival-card-foot">
                                        <span class="badge ${isOn ? 'badge-verified' : 'badge-source'}">${isOn ? 'ON' : 'OFF'}</span>
                                        <button type="button" class="btn btn-ghost btn-compact" onclick="useOnlyFestivalThemeDraft('${m.key}')">Activate Only This</button>
                                    </div>
                                </div>
                            `;
                        }).join('')}
                    </div>
                </div>
            </div>
        `;
        pane.querySelectorAll('select.form-control').forEach(initPremiumSelect);
    }

    async function isAnimatedWebpFile(file) {
        try {
            const buf = new Uint8Array(await file.slice(0, 32).arrayBuffer());
            if (buf.length < 21) return false;
            const riff = String.fromCharCode(buf[0], buf[1], buf[2], buf[3]);
            const webp = String.fromCharCode(buf[8], buf[9], buf[10], buf[11]);
            const chunk = String.fromCharCode(buf[12], buf[13], buf[14], buf[15]);
            return riff === 'RIFF' && webp === 'WEBP' && chunk === 'VP8X' && (buf[20] & 0x02) !== 0;
        } catch (e) {
            return false;
        }
    }

    window.handleFestivalCustomFilesSelected = async function handleFestivalCustomFilesSelected(inp) {
        const files = Array.from(inp?.files || []);
        if (!files.length) return;
        if (!state.festivalDraft) state.festivalDraft = buildFestivalDraftFromConfig();

        const MAX_ANIMATED_BYTES = 5 * 1024 * 1024;
        let added = 0;
        let skippedTooLarge = 0;
        for (let i = 0; i < files.length; i++) {
            const file = files[i];
            if (!file) continue;
            const extMatch = String(file.name || '').toLowerCase().match(/\.([a-z0-9]+)$/);
            const rawExt = extMatch ? extMatch[1] : '';
            const mime = String(file.type || '').toLowerCase();
            const isGif = rawExt === 'gif' || mime === 'image/gif';
            const isSvg = rawExt === 'svg' || mime === 'image/svg+xml';
            const isWebp = rawExt === 'webp' || mime === 'image/webp';
            try {
                let finalBlob = file;
                let finalExt = rawExt || 'png';
                const isAnimWebp = isWebp ? await isAnimatedWebpFile(file) : false;
                if (isGif || isAnimWebp) {
                    if (file.size > MAX_ANIMATED_BYTES) {
                        skippedTooLarge++;
                        continue;
                    }
                    finalBlob = file;
                    finalExt = isGif ? 'gif' : 'webp';
                } else if (isSvg && file.size <= 1024 * 1024) {
                    finalBlob = file;
                    finalExt = 'svg';
                } else {
                    const comp = await compressImageSource(file, 280, 280, 0.9, true, { maxBytes: 120 * 1024 });
                    finalBlob = comp.blob;
                    finalExt = comp.ext || 'webp';
                }
                const previewUrl = URL.createObjectURL(finalBlob);
                const id = `cf_${Date.now()}_${i}_${Math.random().toString(36).slice(2, 6)}`;
                state.pendingFestivalCustomFiles[id] = {
                    blob: finalBlob,
                    ext: finalExt,
                    previewUrl,
                    label: file.name || `icon_${i + 1}.${finalExt}`
                };
                state.festivalDraft.custom_images.push({
                    id,
                    url: previewUrl,
                    label: file.name || `Icon ${state.festivalDraft.custom_images.length + 1}`
                });
                added++;
            } catch (err) {
                console.warn('Skipping custom festival image:', file.name, err);
            }
        }
        if (inp) inp.value = '';
        if (added > 0) {
            state.festivalDraft.custom_enabled = true;
            state.festivalDraft.enabled = true;
            syncFestivalThemeEngine(state.festivalDraft);
            renderAdminFestivalThemesPane(document.getElementById('admin-main-pane'));
            const warnNote = skippedTooLarge ? ` (${skippedTooLarge} animated file(s) skipped over 5 MB)` : '';
            showToast(`Added ${added} custom image(s)! Live preview active — click Save & Publish to keep permanently.${warnNote}`);
        } else if (skippedTooLarge > 0) {
            showToast('Animated GIF/WebP files must be under 5 MB so they play smoothly without compression.', 'warn');
        } else {
            showToast('Could not read the selected image files.', 'error');
        }
    };

    window.addFestivalCustomImageUrl = function addFestivalCustomImageUrl() {
        const inp = document.getElementById('ft-custom-url-input');
        const clean = safeImageUrl(inp?.value || '');
        if (!clean) {
            showToast('Please enter a valid http:// or https:// image URL.', 'warn');
            return;
        }
        if (!state.festivalDraft) state.festivalDraft = buildFestivalDraftFromConfig();
        const id = `cu_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
        const nameGuess = clean.split('/').pop()?.split('?')[0] || 'Custom Icon';
        state.festivalDraft.custom_images.push({
            id,
            url: clean,
            label: nameGuess.slice(0, 40)
        });
        state.festivalDraft.custom_enabled = true;
        state.festivalDraft.enabled = true;
        if (inp) inp.value = '';
        syncFestivalThemeEngine(state.festivalDraft);
        renderAdminFestivalThemesPane(document.getElementById('admin-main-pane'));
        showToast('Added custom image link!');
    };

    window.removeFestivalCustomImage = function removeFestivalCustomImage(id) {
        if (!state.festivalDraft) state.festivalDraft = buildFestivalDraftFromConfig();
        const pend = state.pendingFestivalCustomFiles?.[id];
        if (pend?.previewUrl && pend.previewUrl.startsWith('blob:')) {
            try { URL.revokeObjectURL(pend.previewUrl); } catch (e) {}
        }
        delete state.pendingFestivalCustomFiles[id];
        state.festivalDraft.custom_images = (state.festivalDraft.custom_images || []).filter((item) => item.id !== id);
        if (!state.festivalDraft.custom_images.length) {
            state.festivalDraft.custom_enabled = false;
        }
        syncFestivalThemeEngine(state.festivalDraft);
        renderAdminFestivalThemesPane(document.getElementById('admin-main-pane'));
    };

    window.clearAllFestivalCustomImages = function clearAllFestivalCustomImages() {
        if (!state.festivalDraft) state.festivalDraft = buildFestivalDraftFromConfig();
        Object.values(state.pendingFestivalCustomFiles || {}).forEach((item) => {
            if (item?.previewUrl && item.previewUrl.startsWith('blob:')) {
                try { URL.revokeObjectURL(item.previewUrl); } catch (e) {}
            }
        });
        state.pendingFestivalCustomFiles = {};
        state.festivalDraft.custom_images = [];
        state.festivalDraft.custom_enabled = false;
        syncFestivalThemeEngine(state.festivalDraft);
        renderAdminFestivalThemesPane(document.getElementById('admin-main-pane'));
        showToast('Cleared custom uploaded images in draft.');
    };

    window.onFestivalCustomGreetingInput = function onFestivalCustomGreetingInput(val) {
        if (!state.festivalDraft) state.festivalDraft = buildFestivalDraftFromConfig();
        state.festivalDraft.custom_greeting = String(val || '');
        syncFestivalThemeEngine(state.festivalDraft);
    };

    window.onFestivalDraftFieldChange = function onFestivalDraftFieldChange(field, val) {
        if (!state.festivalDraft) state.festivalDraft = buildFestivalDraftFromConfig();
        state.festivalDraft[field] = val;
        syncFestivalThemeEngine(state.festivalDraft);
        renderAdminFestivalThemesPane(document.getElementById('admin-main-pane'));
    };

    window.onFestivalSliderInput = function onFestivalSliderInput(field, rawVal, badgeId, formatter) {
        if (!state.festivalDraft) state.festivalDraft = buildFestivalDraftFromConfig();
        const num = Number(rawVal);
        state.festivalDraft[field] = Number.isFinite(num) ? num : state.festivalDraft[field];
        const badge = document.getElementById(badgeId);
        if (badge && typeof formatter === 'function') {
            badge.textContent = formatter(state.festivalDraft[field]);
        }
        syncFestivalThemeEngine(state.festivalDraft);
    };

    window.toggleFestivalThemeDraft = function toggleFestivalThemeDraft(key, enabled) {
        if (!state.festivalDraft) state.festivalDraft = buildFestivalDraftFromConfig();
        const set = new Set(state.festivalDraft.active_themes || []);
        if (enabled) {
            set.add(key);
            state.festivalDraft.enabled = true;
        } else {
            set.delete(key);
        }
        state.festivalDraft.active_themes = Array.from(set);
        syncFestivalThemeEngine(state.festivalDraft);
        renderAdminFestivalThemesPane(document.getElementById('admin-main-pane'));
    };

    window.useOnlyFestivalThemeDraft = function useOnlyFestivalThemeDraft(key) {
        if (!state.festivalDraft) state.festivalDraft = buildFestivalDraftFromConfig();
        state.festivalDraft.enabled = true;
        state.festivalDraft.active_themes = [key];
        syncFestivalThemeEngine(state.festivalDraft);
        renderAdminFestivalThemesPane(document.getElementById('admin-main-pane'));
        const meta = FESTIVAL_THEMES_META.find((m) => m.key === key);
        showToast(`Previewing "${meta?.name || key}" — click Save & Publish to apply for all visitors!`);
    };

    window.turnOffAllFestivalsDraft = function turnOffAllFestivalsDraft() {
        if (!state.festivalDraft) state.festivalDraft = buildFestivalDraftFromConfig();
        state.festivalDraft.enabled = false;
        state.festivalDraft.active_themes = [];
        state.festivalDraft.custom_enabled = false;
        syncFestivalThemeEngine(state.festivalDraft);
        renderAdminFestivalThemesPane(document.getElementById('admin-main-pane'));
        showToast('All festival & custom themes turned OFF in draft. Click Save & Publish to apply.');
    };

    window.resetFestivalDraftDefaults = function resetFestivalDraftDefaults() {
        if (!state.festivalDraft) state.festivalDraft = buildFestivalDraftFromConfig();
        state.festivalDraft.thickness = 1.0;
        state.festivalDraft.speed = 1.0;
        state.festivalDraft.density = 55;
        state.festivalDraft.opacity = 85;
        state.festivalDraft.wind = 45;
        syncFestivalThemeEngine(state.festivalDraft);
        renderAdminFestivalThemesPane(document.getElementById('admin-main-pane'));
        showToast('Reset particle thickness, speed & density to default values.');
    };

    window.saveFestivalThemesForm = async function saveFestivalThemesForm() {
        if (!canManageFestivalThemes()) {
            showToast('You do not have permission to configure festival themes.', 'warn');
            return;
        }
        if (!state.festivalDraft) state.festivalDraft = buildFestivalDraftFromConfig();
        const topBtn = document.getElementById('save-festival-top-btn');
        if (topBtn) { topBtn.disabled = true; topBtn.textContent = 'Saving...'; }
        try {
            const finalCustomImages = [];
            const draftImgs = Array.isArray(state.festivalDraft.custom_images) ? state.festivalDraft.custom_images : [];
            const pendingKeys = draftImgs.filter((im) => Boolean(state.pendingFestivalCustomFiles?.[im.id]));
            let uploadedCount = 0;

            for (let i = 0; i < draftImgs.length; i++) {
                const im = draftImgs[i];
                const pend = state.pendingFestivalCustomFiles?.[im.id];
                if (pend && pend.blob) {
                    uploadedCount++;
                    if (topBtn) topBtn.textContent = `Uploading (${uploadedCount}/${pendingKeys.length})...`;
                    const publicUrl = await uploadProductImage(`festival_custom_${uploadedCount}`, pend.blob, pend.ext || 'png');
                    if (pend.previewUrl && pend.previewUrl.startsWith('blob:')) {
                        try { URL.revokeObjectURL(pend.previewUrl); } catch (e) {}
                    }
                    delete state.pendingFestivalCustomFiles[im.id];
                    im.url = publicUrl;
                    finalCustomImages.push({
                        id: im.id,
                        url: publicUrl,
                        label: im.label || `Icon ${i + 1}`
                    });
                } else {
                    const cleanUrl = safeImageUrl(im.url);
                    if (cleanUrl) {
                        finalCustomImages.push({
                            id: im.id,
                            url: cleanUrl,
                            label: im.label || `Icon ${i + 1}`
                        });
                    }
                }
            }

            const payload = {
                enabled: Boolean(state.festivalDraft.enabled),
                active_themes: Array.isArray(state.festivalDraft.active_themes) ? [...state.festivalDraft.active_themes] : [],
                custom_enabled: Boolean(state.festivalDraft.custom_enabled && finalCustomImages.length),
                custom_direction: (state.festivalDraft.custom_direction === 'up' || state.festivalDraft.custom_direction === 'mix') ? state.festivalDraft.custom_direction : 'down',
                custom_spin: state.festivalDraft.custom_spin !== false,
                custom_greeting: String(state.festivalDraft.custom_greeting || '').trim(),
                custom_images: finalCustomImages,
                thickness: Number(state.festivalDraft.thickness) || 1.0,
                speed: Number(state.festivalDraft.speed) || 1.0,
                density: Number(state.festivalDraft.density) || 55,
                opacity: Number(state.festivalDraft.opacity) || 85,
                wind: Number.isFinite(Number(state.festivalDraft.wind)) ? Number(state.festivalDraft.wind) : 45,
                show_banner: state.festivalDraft.show_banner !== false,
                over_modals: Boolean(state.festivalDraft.over_modals),
                mobile_enabled: state.festivalDraft.mobile_enabled !== false
            };
            await saveSiteConfigPatch({ festival_themes: payload });
            state.festivalDraft = buildFestivalDraftFromConfig();
            syncFestivalThemeEngine(state.festivalDraft);
            renderAdminFestivalThemesPane(document.getElementById('admin-main-pane'));
            const activeTotal = payload.active_themes.length + (payload.custom_enabled ? 1 : 0);
            showToast(payload.enabled && activeTotal
                ? `Published ${activeTotal} festival / custom theme(s) globally!`
                : 'Festival themes saved (currently OFF).');
        } catch (err) {
            showToast(`Save failed: ${err.message}`, 'error');
        } finally {
            if (topBtn) { topBtn.disabled = false; topBtn.textContent = 'Save & Publish'; }
        }
    };

    // ================= SUB-ADMIN USERS & WEBSITE USERS MANAGER =================
    function renderRegisteredWebsiteUsersRows() {
        const q = getLiveFilterQuery(state.websiteUserSearch, 2).toLowerCase();
        const webUsers = (state.websiteUsersCache || []).filter((w) => {
            if (!q) return true;
            return (
                String(w.full_name || '').toLowerCase().includes(q) ||
                String(w.email || '').toLowerCase().includes(q) ||
                String(w.username || '').toLowerCase().includes(q)
            );
        });
        if (!webUsers.length) {
            return '<div class="admin-row-card"><div class="admin-row-sub">No matching website or Google accounts found yet. Users appear here automatically when they Sign In or Create an Account.</div></div>';
        }
        return webUsers.map((w) => {
            const isAlreadyAdmin = Boolean(w.admin_id);
            const safePic = safeImageUrl(w.avatar_url || '');
            const displayName = w.full_name || w.username || w.email || 'User';
            const initials = String(displayName).trim().charAt(0).toUpperCase() || 'U';
            const providerLabel = w.provider === 'google' ? 'Google' : 'Email';
            const subParts = [
                w.email ? escapeHtml(w.email) : '',
                w.username ? `@${escapeHtml(w.username)}` : '',
                providerLabel
            ].filter(Boolean).join(' &bull; ');
            return `
                <div class="admin-row-card">
                    <div style="display:flex; align-items:center; gap:12px; flex:1 1 auto; min-width:0;">
                        ${safePic
                            ? `<img src="${escapeHtml(safePic)}" alt="" style="width:36px; height:36px; border-radius:50%; object-fit:cover; flex-shrink:0; border:1px solid var(--border-subtle);" />`
                            : `<div style="width:36px; height:36px; border-radius:50%; background:rgba(16,185,129,0.14); color:var(--accent-emerald-bright); display:flex; align-items:center; justify-content:center; font-weight:800; font-size:0.86rem; flex-shrink:0;">${escapeHtml(initials)}</div>`
                        }
                        <div class="admin-row-main" style="min-width:0;">
                            <div class="admin-row-title" style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                                <span>${escapeHtml(displayName)}</span>
                                ${isAlreadyAdmin ? '<span class="badge badge-verified">Admin</span>' : ''}
                            </div>
                            <div class="admin-row-sub">${subParts}</div>
                        </div>
                    </div>
                    <div class="admin-row-actions">
                        ${isAlreadyAdmin
                            ? `<button type="button" class="btn btn-ghost btn-compact" onclick="openAdminUserModal('${w.admin_id}')">Edit Services</button>`
                            : `<button type="button" class="btn btn-primary btn-compact" onclick="grantAdminToWebsiteUser('${w.id}')">+ Grant Admin</button>`
                        }
                    </div>
                </div>
            `;
        }).join('');
    }

    window.filterWebsiteUsersList = function filterWebsiteUsersList(val) {
        state.websiteUserSearch = val || '';
        const listEl = document.getElementById('admin-web-users-list');
        if (listEl) listEl.innerHTML = renderRegisteredWebsiteUsersRows();
    };

    async function renderAdminUsersPane(pane) {
        try {
            const { data: res } = await supaFetch('/rest/v1/rpc/admin_list_users', {
                method: 'POST',
                useAnon: true,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ p_token: state.adminSession.token })
            });
            state.adminUsersCache = (res && res.ok && Array.isArray(res.users)) ? res.users : [];
            state.websiteUsersCache = (res && res.ok && Array.isArray(res.website_users)) ? res.website_users : [];
        } catch (e) {
            state.adminUsersCache = [];
            state.websiteUsersCache = [];
        }

        const users = state.adminUsersCache || [];
        pane.innerHTML = `
            <div class="admin-pane-enter admin-list-stack">
                <div class="admin-section-head">
                    <div>
                        <h3>Admin Users &amp; Enabled Services</h3>
                        <p>Grant admin services to any registered/Google user or create custom admins. Users log in normally with their email/username &amp; services unlock automatically.</p>
                    </div>
                    <div class="admin-head-actions">
                        <button type="button" class="btn btn-primary btn-compact" onclick="openAdminUserModal(null)">+ Add New Admin</button>
                    </div>
                </div>

                <div class="admin-card-box">
                    <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap; margin-bottom:12px;">
                        <div>
                            <h4 style="margin:0;">Admin Accounts (${users.length})</h4>
                            <small style="color:var(--text-secondary);">Click <strong>Edit &amp; Services</strong> to customize tabs and permissions for each admin.</small>
                        </div>
                    </div>
                    <div class="admin-list-stack">
                        ${users.map((u) => {
                            const enabledServices = ADMIN_SERVICES_META.filter((s) => adminUserHasServiceKey(u, s.key));
                            const displayName = u.display_name || u.username || 'Admin';
                            const initials = String(displayName).trim().charAt(0).toUpperCase() || 'A';
                            const serviceSummary = u.is_super_admin
                                ? 'All Services (Full Access)'
                                : `${enabledServices.length}/${ADMIN_SERVICES_META.length} services enabled`;
                            const subBits = [
                                `@${escapeHtml(u.username)}`,
                                u.email ? escapeHtml(u.email) : '',
                                u.is_super_admin ? '' : escapeHtml(u.role_label || 'Moderator'),
                                serviceSummary
                            ].filter(Boolean).join(' &bull; ');
                            return `
                                <div class="admin-row-card">
                                    <div style="display:flex; align-items:center; gap:12px; flex:1 1 auto; min-width:0;">
                                        <div style="width:38px; height:38px; border-radius:11px; background:${u.is_super_admin ? 'rgba(245,158,11,0.16)' : 'rgba(16,185,129,0.14)'}; color:${u.is_super_admin ? '#fbbf24' : 'var(--accent-emerald-bright)'}; display:flex; align-items:center; justify-content:center; font-weight:800; font-size:0.9rem; flex-shrink:0;">${escapeHtml(initials)}</div>
                                        <div class="admin-row-main" style="min-width:0;">
                                            <div class="admin-row-title" style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                                                <span>${escapeHtml(displayName)}</span>
                                                ${u.is_super_admin ? '<span class="badge badge-sl">Super Admin</span>' : ''}
                                                ${!u.is_active ? '<span class="badge badge-source">Disabled</span>' : ''}
                                            </div>
                                            <div class="admin-row-sub">${subBits}</div>
                                        </div>
                                    </div>
                                    <div class="admin-row-actions">
                                        <button type="button" class="btn btn-ghost btn-compact" onclick="openAdminUserModal('${u.id}')">Edit &amp; Services</button>
                                        ${!u.is_super_admin ? `<button type="button" class="btn btn-danger-soft btn-compact" onclick="deleteAdminUser('${u.id}', '${escapeHtml(u.username).replace(/'/g, "\\'")}')">Delete</button>` : ''}
                                    </div>
                                </div>
                            `;
                        }).join('')}
                    </div>
                </div>

                <div class="admin-card-box">
                    <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap; margin-bottom:12px;">
                        <div>
                            <h4 style="margin:0;">Website &amp; Google Users (${(state.websiteUsersCache || []).length})</h4>
                            <small style="color:var(--text-secondary);">Promote any signed-up or Google user to an Admin with custom enabled services.</small>
                        </div>
                        <input type="text" class="form-control" style="max-width:280px; flex:1 1 220px;" value="${escapeHtml(state.websiteUserSearch || '')}" placeholder="Search email, name, username..." oninput="filterWebsiteUsersList(this.value)" />
                    </div>
                    <div id="admin-web-users-list" class="admin-list-stack">
                        ${renderRegisteredWebsiteUsersRows()}
                    </div>
                </div>
            </div>
        `;
    }

    window.grantAdminToWebsiteUser = function grantAdminToWebsiteUser(websiteUserId) {
        const w = (state.websiteUsersCache || []).find((x) => x.id === websiteUserId);
        if (!w) return;
        window.openAdminUserModal(null, w);
    };

    window.onSelectWebsiteUserForAdmin = function onSelectWebsiteUserForAdmin(websiteUserId) {
        const hiddenId = document.getElementById('au-website-user-id');
        if (hiddenId) hiddenId.value = websiteUserId || '';
        const w = websiteUserId ? (state.websiteUsersCache || []).find((x) => x.id === websiteUserId) : null;
        if (w) {
            document.getElementById('au-display-name').value = w.full_name || w.username || '';
            document.getElementById('au-username').value = w.username || (w.email ? w.email.split('@')[0] : '');
            document.getElementById('au-email').value = w.email || '';
        }
    };

    window.openAdminUserModal = function openAdminUserModal(userId, prefillWebsiteUser = null) {
        const u = userId ? (state.adminUsersCache || []).find((x) => x.id === userId) : null;
        const w = prefillWebsiteUser || null;
        const isSuperTarget = Boolean(u && u.is_super_admin);
        document.getElementById('admin-user-modal-title').textContent = u
            ? `Edit Admin — ${u.display_name || u.username}`
            : (w ? `Grant Admin Access — ${w.full_name || w.email}` : 'Grant Admin Access by Gmail');
        document.getElementById('au-id').value = u ? u.id : '';
        document.getElementById('au-website-user-id').value = u ? (u.website_user_id || '') : (w ? w.id : '');
        document.getElementById('au-display-name').value = u ? (u.display_name || '') : (w ? (w.full_name || w.username || '') : '');
        document.getElementById('au-username').value = u ? (u.username || '') : (w ? (w.username || (w.email ? w.email.split('@')[0] : '')) : '');
        const emailEl = document.getElementById('au-email');
        const emailLbl = document.getElementById('au-email-label');
        if (emailEl) {
            emailEl.value = u ? (u.email || '') : (w ? (w.email || '') : '');
            emailEl.required = !isSuperTarget;
        }
        if (emailLbl) {
            emailLbl.textContent = isSuperTarget ? 'Gmail Address (Optional for Super Admin)' : 'User Gmail Address *';
        }
        document.getElementById('au-role').value = u ? (u.role_label || 'Moderator') : 'Moderator';
        document.getElementById('au-active').checked = u ? Boolean(u.is_active) : true;
        document.getElementById('au-active').disabled = isSuperTarget;

        const pickGroup = document.getElementById('au-pick-user-group');
        const pickSel = document.getElementById('au-pick-website-user');
        const availableWebUsers = (state.websiteUsersCache || []).filter((x) => !x.admin_id);
        if (pickGroup && pickSel) {
            if (!u && availableWebUsers.length > 0) {
                pickGroup.style.display = 'block';
                pickSel.innerHTML = '<option value="">-- Enter Gmail manually or select registered user --</option>' +
                    availableWebUsers.map((x) => `<option value="${escapeHtml(x.id)}">${escapeHtml(x.full_name || x.username)} (${escapeHtml(x.email)} • ${x.provider === 'google' ? 'Google' : 'Email'})</option>`).join('');
                pickSel.value = w ? w.id : '';
                refreshPremiumSelect(pickSel);
            } else {
                pickGroup.style.display = 'none';
            }
        }

        const grid = document.getElementById('au-services-grid');
        if (grid) {
            const lockedSuper = isSuperTarget;
            const targetObj = u ? { is_super_admin: lockedSuper, services: (u.services || {}) } : { is_super_admin: false, services: {} };
            const tabItems = ADMIN_SERVICES_META.filter((s) => s.group === 'tabs');
            const actionItems = ADMIN_SERVICES_META.filter((s) => s.group !== 'tabs');
            const renderTile = (s) => {
                const checked = lockedSuper || adminUserHasServiceKey(targetObj, s.key);
                return `
                    <label class="admin-service-tile" for="ausvc-${s.key}">
                        <span>
                            ${escapeHtml(s.label)}
                            <small>${escapeHtml(s.desc)}</small>
                        </span>
                        <span class="sl-switch">
                            <input type="checkbox" id="ausvc-${s.key}" data-service-key="${s.key}" ${checked ? 'checked' : ''} ${lockedSuper ? 'disabled' : ''} />
                            <span class="sl-switch-slider"></span>
                        </span>
                    </label>
                `;
            };
            grid.innerHTML = `
                <div class="admin-super-lock-note">
                    <strong>Super Admin Exclusive Tabs:</strong>
                    <span>Access Rules, Site Customizer, Admin Users &amp; Super Admin Login are locked strictly to the Super Admin login.</span>
                </div>
                <div class="admin-services-section-title">Admin Console Tabs Visibility (ON / OFF)</div>
                ${tabItems.map(renderTile).join('')}
                <div class="admin-services-section-title">Catalog, Product &amp; Report Actions</div>
                ${actionItems.map(renderTile).join('')}
            `;
        }
        window.openModal('admin-user-modal');
    };

    window.applyAdminServicePreset = function applyAdminServicePreset(preset) {
        const catalogKeys = new Set([
            'admin_panel_access', 'tab_overview', 'tab_taxonomy', 'tab_products',
            'product_add', 'product_edit', 'product_edit_barcode', 'product_verify',
            'category_add', 'category_edit', 'brand_add', 'brand_edit', 'reports_manage'
        ]);
        document.querySelectorAll('#au-services-grid input[data-service-key]').forEach((cb) => {
            if (cb.disabled) return;
            const k = cb.dataset.serviceKey;
            if (preset === 'full') cb.checked = true;
            else if (preset === 'none') cb.checked = false;
            else if (preset === 'catalog') cb.checked = catalogKeys.has(k);
        });
    };

    function buildUniqueAdminHandleFromEmail(emailStr, excludeId = null) {
        const local = String(emailStr || '').split('@')[0] || 'admin';
        let base = local.toLowerCase().replace(/[^a-z0-9._-]/g, '');
        if (base.length < 3) base = `adm_${base}`.padEnd(5, '0');
        base = base.slice(0, 24);
        const taken = new Set(
            (state.adminUsersCache || [])
                .filter((x) => !excludeId || x.id !== excludeId)
                .map((x) => String(x.username || '').toLowerCase())
        );
        if (!taken.has(base)) return base;
        for (let i = 2; i < 1000; i++) {
            const candidate = `${base.slice(0, 20)}_${i}`;
            if (!taken.has(candidate)) return candidate;
        }
        return `${base.slice(0, 16)}_${Date.now().toString().slice(-5)}`;
    }

    window.submitAdminUserForm = async function submitAdminUserForm(e) {
        e.preventDefault();
        const idVal = document.getElementById('au-id').value.trim() || null;
        const webUid = document.getElementById('au-website-user-id').value.trim() || null;
        const emailVal = document.getElementById('au-email').value.trim().toLowerCase() || null;
        const existingUsername = document.getElementById('au-username').value.trim();
        const finalUsername = existingUsername || buildUniqueAdminHandleFromEmail(emailVal, idVal);
        const btn = document.getElementById('au-submit-btn');
        btn.disabled = true;
        btn.textContent = 'Saving...';

        const services = {
            access_controls: false,
            site_customize: false,
            manage_admins: false
        };
        document.querySelectorAll('#au-services-grid input[data-service-key]').forEach((cb) => {
            if (!SUPER_ADMIN_ONLY_SERVICES.has(cb.dataset.serviceKey)) {
                services[cb.dataset.serviceKey] = Boolean(cb.checked);
            }
        });

        try {
            const { data: res } = await supaFetch('/rest/v1/rpc/admin_upsert_user', {
                method: 'POST',
                useAnon: true,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    p_token: state.adminSession.token,
                    p_id: idVal,
                    p_username: finalUsername,
                    p_display_name: document.getElementById('au-display-name').value.trim(),
                    p_password: '',
                    p_role_label: document.getElementById('au-role').value.trim() || 'Moderator',
                    p_is_active: Boolean(document.getElementById('au-active').checked),
                    p_services: services,
                    p_email: emailVal,
                    p_website_user_id: webUid
                })
            });
            if (res && res.ok) {
                window.closeModal('admin-user-modal');
                await renderAdminUsersPane(document.getElementById('admin-main-pane'));
                showToast('Admin permissions saved!');
            } else {
                throw new Error((res && res.message) || 'Failed to save admin user');
            }
        } catch (err) {
            showToast(err.message, 'error');
        } finally {
            btn.disabled = false;
            btn.textContent = 'Save Admin User';
        }
    };

    window.deleteAdminUser = async function deleteAdminUser(userId, username) {
        const ok = await showCustomConfirm({
            title: 'Delete Admin User?',
            message: `Remove admin "@${username}" permanently? They will immediately lose all admin permissions.`,
            confirmText: 'Delete Admin',
            danger: true
        });
        if (!ok) return;

        try {
            const { data: res } = await supaFetch('/rest/v1/rpc/admin_delete_user', {
                method: 'POST',
                useAnon: true,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ p_token: state.adminSession.token, p_id: userId })
            });
            if (res && res.ok) {
                await renderAdminUsersPane(document.getElementById('admin-main-pane'));
                showToast(`Admin "@${username}" deleted.`);
            } else {
                throw new Error((res && res.message) || 'Delete failed');
            }
        } catch (err) {
            showToast(err.message, 'error');
        }
    };

    // ================= SUPER ADMIN LOGIN CREDENTIALS TAB =================
    function renderAdminSecurityPane(pane) {
        const adm = state.adminSession?.admin || {};
        const panelUser = state.adminSession?.panel_username || 'adminpanel';
        const isSuper = Boolean(adm.is_super_admin);

        if (!isSuper) {
            pane.innerHTML = '<div class="admin-card-box">Only Super Admin can update Super Admin Panel login credentials.</div>';
            return;
        }

        pane.innerHTML = `
            <div class="admin-pane-enter admin-list-stack">
                <div class="admin-section-head">
                    <div>
                        <h3>Super Admin Panel Login</h3>
                        <p>Update the single Super Admin username &amp; password used to unlock the Admin Panel. Users granted admin access unlock automatically via Gmail sign-in.</p>
                    </div>
                    <div class="admin-head-actions">
                        <button type="button" class="btn btn-primary btn-compact" id="sec-panel-btn" onclick="document.getElementById('sec-panel-form')?.requestSubmit()">Update Super Admin Login</button>
                    </div>
                </div>

                <form id="sec-panel-form" class="admin-card-box" onsubmit="submitPanelCredentialsUpdate(event)">
                    <h4>Super Admin Credentials</h4>
                    <div class="form-grid">
                        <div class="form-group">
                            <label for="sec-panel-user">Super Admin Username *</label>
                            <input type="text" id="sec-panel-user" class="form-control" value="${escapeHtml(panelUser)}" required minlength="3" />
                        </div>
                        <div class="form-group">
                            <label for="sec-panel-cur">Current Password *</label>
                            <input type="password" id="sec-panel-cur" class="form-control" placeholder="Current password" required />
                        </div>
                        <div class="form-group">
                            <label for="sec-panel-new">New Password (Optional)</label>
                            <input type="password" id="sec-panel-new" class="form-control" placeholder="Min 6 chars (leave blank to keep)" />
                        </div>
                        <div class="form-group">
                            <label for="sec-panel-conf">Confirm New Password</label>
                            <input type="password" id="sec-panel-conf" class="form-control" placeholder="Repeat new password" />
                        </div>
                    </div>
                </form>
            </div>
        `;
    }

    window.submitPanelCredentialsUpdate = async function submitPanelCredentialsUpdate(e) {
        e.preventDefault();
        const curPass = document.getElementById('sec-panel-cur').value;
        const newUser = document.getElementById('sec-panel-user').value.trim();
        const newPass = document.getElementById('sec-panel-new').value;
        const confPass = document.getElementById('sec-panel-conf').value;
        if (newPass && newPass !== confPass) {
            showToast('New passwords do not match.', 'warn');
            return;
        }
        const btn = document.getElementById('sec-panel-btn');
        if (btn) { btn.disabled = true; btn.textContent = 'Updating...'; }
        try {
            const { data: res } = await supaFetch('/rest/v1/rpc/admin_update_panel_credentials', {
                method: 'POST',
                useAnon: true,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    p_token: state.adminSession.token,
                    p_current_password: curPass,
                    p_new_username: newUser,
                    p_new_password: newPass || null
                })
            });
            if (res && res.ok) {
                state.adminSession.panel_username = res.panel_username || newUser;
                saveAdminSession(state.adminSession);
                document.getElementById('sec-panel-cur').value = '';
                document.getElementById('sec-panel-new').value = '';
                document.getElementById('sec-panel-conf').value = '';
                showToast('Super Admin login credentials updated!');
            } else {
                throw new Error((res && res.message) || 'Update failed');
            }
        } catch (err) {
            showToast(err.message, 'error');
        } finally {
            if (btn) { btn.disabled = false; btn.textContent = 'Update Super Admin Login'; }
        }
    };

    // ================= REALTIME AUTO-SYNC ENGINE (ZERO-WASTE FREE-TIER SAFE) =================
    const rtLocalWrites = new Map();
    const rtLiveCategories = [];
    const rtLiveBrands = [];
    let rtSocket = null;
    let rtHeartbeatTimer = null;
    let rtReconnectTimer = null;
    let rtHideDisconnectTimer = null;
    let rtReconnectAttempt = 0;
    let rtRefCounter = 1;
    let rtDisconnectedAt = 0;
    let rtLastProductSyncIso = new Date().toISOString();
    let rtDeltaSyncInFlight = false;
    let rtLastToastAt = 0;

    function markLocalRealtimeWrite(table, key) {
        const k = `${String(table || '').trim()}:${String(key || '').trim().toLowerCase()}`;
        rtLocalWrites.set(k, Date.now());
        if (rtLocalWrites.size > 60) {
            const cutoff = Date.now() - 8000;
            for (const [ek, ts] of rtLocalWrites.entries()) {
                if (ts < cutoff) rtLocalWrites.delete(ek);
            }
        }
    }

    function isRecentLocalWrite(table, key) {
        const k = `${String(table || '').trim()}:${String(key || '').trim().toLowerCase()}`;
        const ts = rtLocalWrites.get(k);
        if (!ts) return false;
        if (Date.now() - ts < 5000) return true;
        rtLocalWrites.delete(k);
        return false;
    }

    function trackRealtimeProductTimestamp(prod) {
        const raw = prod && (prod.updated_at || prod.created_at);
        if (!raw) return;
        const ms = Date.parse(raw);
        const curMs = Date.parse(rtLastProductSyncIso);
        if (Number.isFinite(ms) && (!Number.isFinite(curMs) || ms > curMs)) {
            rtLastProductSyncIso = new Date(ms).toISOString();
        }
    }

    function syncSessionTaxonomyCacheSnapshot() {
        try {
            sessionStorage.setItem(SS_TAXONOMY_CACHE_KEY, JSON.stringify({
                ts: Date.now(),
                categories: state.categories,
                brands: state.brands,
                shortMap: state.categoryShortLabels || {},
                brandLogoMap: state.brandLogos || {},
                taxonomyCounts: state.taxonomyCounts || { categories: {}, brands: {} }
            }));
        } catch (e) {}
    }

    function refreshOpenModalTaxonomyDropdowns(kind = 'both') {
        if (kind === 'both' || kind === 'category') {
            populateCategorySelect(document.getElementById('f-category')?.value || state.categories[0] || 'General', 'f-category');
            populateCategorySelect(document.getElementById('e-category')?.value || state.categories[0] || 'General', 'e-category');
            renderCategoryPills();
        }
        if (kind === 'both' || kind === 'brand') {
            populateBrandSelect(document.getElementById('f-brand')?.value || '', 'f-brand');
            populateBrandSelect(document.getElementById('e-brand')?.value || '', 'e-brand');
        }
        syncSessionTaxonomyCacheSnapshot();
    }

    function upsertRuntimeTaxonomyInState(kind, rawName, options = {}) {
        const clean = String(rawName || '').trim().replace(/\s+/g, ' ');
        if (!clean) return false;
        const list = kind === 'category' ? state.categories : state.brands;
        const targetLower = clean.toLowerCase();
        const rtBuf = kind === 'category' ? rtLiveCategories : rtLiveBrands;
        if (!rtBuf.some((x) => x.toLowerCase() === targetLower)) rtBuf.push(clean);
        const existingIdx = list.findIndex((item) => String(item || '').toLowerCase() === targetLower);
        let changed = false;

        if (existingIdx === -1) {
            list.push(clean);
            if (kind === 'brand') list.sort((a, b) => a.localeCompare(b));
            changed = true;
        } else if (list[existingIdx] !== clean) {
            list[existingIdx] = clean;
            changed = true;
        }

        if (kind === 'category' && Object.prototype.hasOwnProperty.call(options, 'shortLabel')) {
            const sl = String(options.shortLabel || '').trim();
            if (sl) state.categoryShortLabels[clean] = sl;
            else delete state.categoryShortLabels[clean];
        }
        if (kind === 'brand' && Object.prototype.hasOwnProperty.call(options, 'logoUrl')) {
            const safeLogo = safeBrandLogoUrl(options.logoUrl);
            state.brandLogos[targetLower] = safeLogo;
            try { localStorage.setItem(LS_BRAND_LOGOS_KEY, JSON.stringify(state.brandLogos)); } catch (e) {}
            changed = true;
        }

        if (changed) {
            refreshOpenModalTaxonomyDropdowns(kind);
            refreshVisibleCatalogViews();
        }
        return changed;
    }

    function removeRuntimeTaxonomyInState(kind, rawName) {
        const clean = String(rawName || '').trim().replace(/\s+/g, ' ');
        if (!clean) return false;
        const targetLower = clean.toLowerCase();
        const rtBuf = kind === 'category' ? rtLiveCategories : rtLiveBrands;
        const rtBufIdx = rtBuf.findIndex((item) => String(item || '').toLowerCase() === targetLower);
        if (rtBufIdx !== -1) rtBuf.splice(rtBufIdx, 1);
        const list = kind === 'category' ? state.categories : state.brands;
        const idx = list.findIndex((item) => String(item || '').toLowerCase() === targetLower);
        if (idx === -1) return false;

        list.splice(idx, 1);
        if (kind === 'category') {
            delete state.categoryShortLabels[clean];
        } else {
            delete state.brandLogos[targetLower];
            try { localStorage.setItem(LS_BRAND_LOGOS_KEY, JSON.stringify(state.brandLogos)); } catch (e) {}
        }
        refreshOpenModalTaxonomyDropdowns(kind);
        refreshVisibleCatalogViews();
        return true;
    }

    function doesProductMatchActiveCatalogFilters(p) {
        if (!p || !p.barcode) return false;
        const bc = String(p.barcode || '').trim();
        if (state.category === 'SL479') {
            if (!bc.startsWith('479')) return false;
        } else if (state.category !== 'ALL') {
            if (String(p.category || '').trim().toLowerCase() !== String(state.category || '').trim().toLowerCase()) {
                return false;
            }
        }
        if (state.statusFilter === 'verified' && !p.verified) return false;
        if (state.statusFilter === 'unverified' && p.verified) return false;

        const q = String(state.search || '').trim().toLowerCase();
        if (q) {
            const nameMatch = String(p.name || '').toLowerCase().includes(q);
            const brandMatch = String(p.brand || '').toLowerCase().includes(q);
            const bcMatch = bc.toLowerCase().includes(q);
            if (!nameMatch && !brandMatch && !bcMatch) return false;
        }
        return true;
    }

    function showRealtimeSyncToast(msg, type = 'success') {
        const now = Date.now();
        if (now - rtLastToastAt < 2500) return;
        rtLastToastAt = now;
        showToast(msg, type);
    }

    function applyRealtimeProductRecord(eventType, record, oldRecord) {
        const ev = String(eventType || '').toUpperCase();
        const bc = String(record?.barcode || oldRecord?.barcode || '').trim();
        if (!bc) return;

        if (record) trackRealtimeProductTimestamp(record);
        const isSelfWrite = isRecentLocalWrite('sl_products', bc);

        // Keep dropdown Brands & Categories synced immediately if product carries a new inline brand/category
        if ((ev === 'INSERT' || ev === 'UPDATE') && record) {
            if (record.category) {
                const catAdded = upsertRuntimeTaxonomyInState('category', record.category);
                if (catAdded && !isSelfWrite && document.getElementById('add-modal')?.classList.contains('open')) {
                    showRealtimeSyncToast(`New category "${record.category}" added live to dropdown`);
                }
            }
            if (record.brand) {
                const brAdded = upsertRuntimeTaxonomyInState('brand', record.brand);
                if (brAdded && !isSelfWrite && document.getElementById('add-modal')?.classList.contains('open')) {
                    showRealtimeSyncToast(`New brand "${record.brand}" added live to dropdown`);
                }
            }
        }

        // 1. Surgically update home catalog state.products without reloading entire table
        let catalogChanged = false;
        const idx = (state.products || []).findIndex((item) => String(item?.barcode || '').trim() === bc);

        if (ev === 'DELETE') {
            if (idx !== -1) {
                state.products.splice(idx, 1);
                catalogChanged = true;
            }
        } else if (record) {
            const matches = doesProductMatchActiveCatalogFilters(record);
            if (idx !== -1) {
                if (matches) {
                    state.products[idx] = record;
                } else {
                    state.products.splice(idx, 1);
                }
                catalogChanged = true;
            } else if (matches && (ev === 'INSERT' || state.sort === 'created_at.desc' || state.search.trim())) {
                state.products = dedupeProductsByBarcode([record, ...(state.products || [])]);
                catalogChanged = true;
            }
        }

        if (catalogChanged) {
            renderProducts();
        }

        // 2. Surgically update Admin Products Catalog cache if loaded
        if (Array.isArray(state.adminProductsCache) && state.adminProductsCache.length > 0) {
            const aIdx = state.adminProductsCache.findIndex((item) => String(item?.barcode || '').trim() === bc);
            let adminChanged = false;
            if (ev === 'DELETE') {
                if (aIdx !== -1) { state.adminProductsCache.splice(aIdx, 1); adminChanged = true; }
            } else if (record) {
                if (aIdx !== -1) { state.adminProductsCache[aIdx] = record; adminChanged = true; }
                else if (ev === 'INSERT') { state.adminProductsCache.unshift(record); adminChanged = true; }
            }
            if (adminChanged && isAdminPanelPageOpen() && state.adminPanelTab === 'products' && state.adminProdSubTab === 'products') {
                renderAdminProductsRows();
            }
        }

        // 3. Update open Product Detail modal if inspecting this barcode
        if (document.getElementById('detail-modal')?.classList.contains('open') && state.selectedProduct && String(state.selectedProduct.barcode || '').trim() === bc) {
            if (ev === 'DELETE') {
                window.closeModal('detail-modal');
                if (!isSelfWrite) showToast('This product was removed.', 'warn');
            } else if (record) {
                state.selectedProduct = record;
                renderProductDetailModal(record);
            }
        }

        // 4. Live Add Product modal duplicate collision alert while typing/uploading
        const addModal = document.getElementById('add-modal');
        if (addModal && addModal.classList.contains('open')) {
            const curAddBc = validateBarcode(document.getElementById('f-barcode')?.value || '').barcode;
            if (curAddBc && curAddBc === bc) {
                if (ev === 'INSERT' && record && !isSelfWrite) {
                    const box = document.getElementById('f-barcode-status');
                    state.barcodeExists = true;
                    setAddFormDuplicateLocked(true);
                    if (box) {
                        box.className = 'barcode-status-box warn';
                        box.textContent = `Already exists: "${record.name}" (${record.brand || 'No brand'}). Just added live — Duplicates blocked.`;
                    }
                    showToast(`"${record.name}" (${bc}) was just added by another user!`, 'warn');
                } else if (ev === 'DELETE') {
                    window.checkBarcodeAvailability(curAddBc);
                }
            }
        }

        // 5. Notify non-authors subtly on remote live catalog updates
        if (!isSelfWrite && record) {
            if (ev === 'INSERT') showRealtimeSyncToast(`Live update: "${record.name}" added`);
            else if (ev === 'UPDATE') showRealtimeSyncToast(`Live update: "${record.name}" updated`);
        }
    }

    function applyRealtimeCategoryRecord(eventType, record, oldRecord) {
        const ev = String(eventType || '').toUpperCase();
        const name = String(record?.name || '').trim().replace(/\s+/g, ' ');
        const oldName = String(oldRecord?.name || '').trim().replace(/\s+/g, ' ');
        const isSelfWrite = isRecentLocalWrite('sl_categories', name || oldName);

        if (ev === 'DELETE') {
            if (oldName) removeRuntimeTaxonomyInState('category', oldName);
            return;
        }
        if (ev === 'UPDATE' && oldName && name && oldName.toLowerCase() !== name.toLowerCase()) {
            removeRuntimeTaxonomyInState('category', oldName);
        }
        if (name) {
            const isNew = !state.categories.some((c) => c.toLowerCase() === name.toLowerCase());
            upsertRuntimeTaxonomyInState('category', name, { shortLabel: record?.short_label || '' });
            if (isNew && !isSelfWrite && (document.getElementById('add-modal')?.classList.contains('open') || document.getElementById('edit-modal')?.classList.contains('open'))) {
                showRealtimeSyncToast(`New category synced: ${name}`);
            }
        }
    }

    function applyRealtimeBrandRecord(eventType, record, oldRecord) {
        const ev = String(eventType || '').toUpperCase();
        const name = String(record?.name || '').trim().replace(/\s+/g, ' ');
        const oldName = String(oldRecord?.name || '').trim().replace(/\s+/g, ' ');
        const isSelfWrite = isRecentLocalWrite('sl_brands', name || oldName);

        if (ev === 'DELETE') {
            if (oldName) removeRuntimeTaxonomyInState('brand', oldName);
            return;
        }
        if (ev === 'UPDATE' && oldName && name && oldName.toLowerCase() !== name.toLowerCase()) {
            removeRuntimeTaxonomyInState('brand', oldName);
        }
        if (name) {
            const isNew = !state.brands.some((b) => b.toLowerCase() === name.toLowerCase());
            upsertRuntimeTaxonomyInState('brand', name, { logoUrl: record?.logo_url || '' });
            if (isNew && !isSelfWrite && (document.getElementById('add-modal')?.classList.contains('open') || document.getElementById('edit-modal')?.classList.contains('open'))) {
                showRealtimeSyncToast(`New brand synced: ${name}`);
            }
        }
    }

    function handleRealtimePostgresChange(msgPayload) {
        const d = (msgPayload && msgPayload.data) ? msgPayload.data : msgPayload;
        if (!d || !d.table) return;
        const table = String(d.table).trim();
        const ev = String(d.type || d.eventType || '').toUpperCase();
        const record = d.record || d.new || null;
        const oldRecord = d.old_record || d.old || null;

        if (table === 'sl_products') {
            applyRealtimeProductRecord(ev, record, oldRecord);
        } else if (table === 'sl_categories') {
            applyRealtimeCategoryRecord(ev, record, oldRecord);
        } else if (table === 'sl_brands') {
            applyRealtimeBrandRecord(ev, record, oldRecord);
        } else if (table === 'sl_site_config') {
            if ((ev === 'INSERT' || ev === 'UPDATE') && record?.config && typeof record.config === 'object') {
                state.siteConfig = mergeSiteConfig(record.config);
                applySiteConfigToDOM(true);
                renderCategoryPills();
            }
        }
    }

    async function runRealtimeDeltaSync() {
        const cfg = getConfig();
        if (!cfg.isConfigured || rtDeltaSyncInFlight) return;
        rtDeltaSyncInFlight = true;
        try {
            const sinceIso = rtLastProductSyncIso || new Date(Date.now() - 60000).toISOString();
            const { data } = await supaFetch(
                `/rest/v1/sl_products?updated_at=gt.${encodeURIComponent(sinceIso)}&select=*&order=updated_at.asc&limit=50`,
                { method: 'GET' }
            );
            if (Array.isArray(data) && data.length > 0) {
                data.forEach((row) => applyRealtimeProductRecord('UPDATE', row, null));
            }
            if (rtDisconnectedAt && Date.now() - rtDisconnectedAt > 45000) {
                await loadCategoriesFromDB(true);
            }
        } catch (e) {
            // Silently ignore transient offline delta check
        } finally {
            rtDeltaSyncInFlight = false;
        }
    }

    function disconnectRealtimeSocket(reason = 'manual') {
        clearTimeout(rtReconnectTimer);
        rtReconnectTimer = null;
        clearInterval(rtHeartbeatTimer);
        rtHeartbeatTimer = null;
        if (rtSocket) {
            const sock = rtSocket;
            rtSocket = null;
            try { sock.onclose = null; sock.onerror = null; sock.onmessage = null; sock.close(1000, reason); } catch (e) {}
            rtDisconnectedAt = Date.now();
        }
    }

    function connectRealtimeSocket() {
        const cfg = getConfig();
        if (!cfg.isConfigured || !cfg.SUPABASE_URL || !cfg.SUPABASE_ANON_KEY) return;
        if (document.visibilityState === 'hidden') return;
        if (typeof navigator !== 'undefined' && navigator.onLine === false) return;
        if (rtSocket && (rtSocket.readyState === WebSocket.OPEN || rtSocket.readyState === WebSocket.CONNECTING)) return;

        let wsUrl = '';
        try {
            const parsed = new URL(cfg.SUPABASE_URL);
            const wsProto = parsed.protocol === 'http:' ? 'ws:' : 'wss:';
            wsUrl = `${wsProto}//${parsed.host}/realtime/v1/websocket?apikey=${encodeURIComponent(cfg.SUPABASE_ANON_KEY)}&vsn=1.0.0`;
        } catch (e) {
            return;
        }

        try {
            const sock = new WebSocket(wsUrl);
            rtSocket = sock;

            sock.onopen = () => {
                if (rtSocket !== sock) return;
                rtReconnectAttempt = 0;
                const joinRef = String(rtRefCounter++);
                sock.send(JSON.stringify({
                    topic: 'realtime:public-sync',
                    event: 'phx_join',
                    payload: {
                        config: {
                            broadcast: { ack: false, self: false },
                            presence: { enabled: false },
                            postgres_changes: [
                                { event: '*', schema: 'public', table: 'sl_products' },
                                { event: '*', schema: 'public', table: 'sl_categories' },
                                { event: '*', schema: 'public', table: 'sl_brands' },
                                { event: '*', schema: 'public', table: 'sl_site_config' }
                            ]
                        },
                        access_token: cfg.SUPABASE_ANON_KEY
                    },
                    ref: joinRef
                }));
                clearInterval(rtHeartbeatTimer);
                rtHeartbeatTimer = setInterval(() => {
                    if (rtSocket === sock && sock.readyState === WebSocket.OPEN) {
                        sock.send(JSON.stringify({
                            topic: 'phoenix',
                            event: 'heartbeat',
                            payload: {},
                            ref: String(rtRefCounter++)
                        }));
                    }
                }, 28000);
            };

            sock.onmessage = (ev) => {
                if (rtSocket !== sock) return;
                try {
                    const msg = JSON.parse(ev.data);
                    if (msg && msg.event === 'postgres_changes' && msg.payload) {
                        handleRealtimePostgresChange(msg.payload);
                    } else if (msg && msg.event === 'broadcast' && msg.payload?.event === 'report_status') {
                        handleRealtimeReportStatusBroadcast(msg.payload.payload || {});
                    }
                } catch (e) {}
            };

            sock.onerror = () => {
                // onclose handles backoff reconnect
            };

            sock.onclose = () => {
                if (rtSocket === sock) {
                    rtSocket = null;
                    rtDisconnectedAt = Date.now();
                }
                clearInterval(rtHeartbeatTimer);
                rtHeartbeatTimer = null;
                if (document.visibilityState === 'hidden') return;
                if (typeof navigator !== 'undefined' && navigator.onLine === false) return;
                const backoffMs = Math.min(60000, 3000 * Math.pow(2, Math.min(4, rtReconnectAttempt++)));
                clearTimeout(rtReconnectTimer);
                rtReconnectTimer = setTimeout(() => {
                    connectRealtimeSocket();
                }, backoffMs);
            };
        } catch (e) {
            rtSocket = null;
        }
    }

    function initSupabaseRealtimeSync() {
        connectRealtimeSocket();
        document.addEventListener('visibilitychange', () => {
            if (document.visibilityState === 'hidden') {
                clearTimeout(rtHideDisconnectTimer);
                rtHideDisconnectTimer = setTimeout(() => {
                    if (document.visibilityState === 'hidden') {
                        disconnectRealtimeSocket('tab_hidden');
                    }
                }, 2500);
            } else {
                clearTimeout(rtHideDisconnectTimer);
                const wasDisconnectedMs = rtDisconnectedAt ? (Date.now() - rtDisconnectedAt) : 0;
                connectRealtimeSocket();
                if (wasDisconnectedMs >= 4000) {
                    runRealtimeDeltaSync();
                }
            }
        });
        window.addEventListener('online', () => {
            connectRealtimeSocket();
            runRealtimeDeltaSync();
        });
        window.addEventListener('pagehide', () => {
            disconnectRealtimeSocket('pagehide');
        });
    }

    function broadcastRealtimeEvent(eventName, payload) {
        if (!rtSocket || rtSocket.readyState !== WebSocket.OPEN) return false;
        try {
            rtSocket.send(JSON.stringify({
                topic: 'realtime:public-sync',
                event: 'broadcast',
                payload: { event: eventName, payload: payload || {} },
                ref: String(rtRefCounter++)
            }));
            return true;
        } catch (e) {
            return false;
        }
    }

    function handleRealtimeReportStatusBroadcast(data, options = {}) {
        const repId = String(data?.id || '').trim();
        const nextSt = String(data?.status || '').trim().toLowerCase();
        if (!repId || !nextSt) return;

        let matchedUserReq = null;
        if (state.profileActivity && Array.isArray(state.profileActivity.requests)) {
            const rIdx = state.profileActivity.requests.findIndex((r) => String(r?.id || '') === repId);
            if (rIdx !== -1) {
                state.profileActivity.requests[rIdx] = {
                    ...state.profileActivity.requests[rIdx],
                    status: nextSt
                };
                matchedUserReq = state.profileActivity.requests[rIdx];
                if (isProfilePageOpen()) {
                    renderProfilePage();
                }
            }
        }

        if (Array.isArray(state.adminReportsCache) && state.adminReportsCache.length > 0) {
            const aIdx = state.adminReportsCache.findIndex((r) => String(r?.id || '') === repId);
            if (aIdx !== -1 && state.adminReportsCache[aIdx].status !== nextSt) {
                state.adminReportsCache[aIdx] = {
                    ...state.adminReportsCache[aIdx],
                    status: nextSt
                };
                renderAdminSidebar();
                if (isAdminPanelPageOpen() && state.adminPanelTab === 'products' && state.adminProdSubTab === 'reports') {
                    renderAdminReportsRows();
                }
            }
        }

        if (matchedUserReq && !options.silentToast) {
            const itemLabel = matchedUserReq.product_name || matchedUserReq.barcode || 'your report';
            showToast(`Report update: "${itemLabel}" marked ${nextSt}!`);
        }
    }

    window.__slRealtime = {
        handleEvent: handleRealtimePostgresChange,
        handleBroadcast: handleRealtimeReportStatusBroadcast,
        disconnect: disconnectRealtimeSocket,
        connect: connectRealtimeSocket,
        deltaSync: runRealtimeDeltaSync,
        isConnected: () => Boolean(rtSocket && rtSocket.readyState === WebSocket.OPEN)
    };

    // ================= BOOTSTRAP =================
    document.addEventListener('DOMContentLoaded', async () => {
        try { localStorage.removeItem('SL_FACTS_RUNTIME_CONFIG'); } catch (e) {}
        loadStoredSessions();
        const savedTheme = localStorage.getItem(LS_THEME_KEY) || state.siteConfig.default_theme || 'dark';
        applyTheme(savedTheme);
        document.querySelectorAll('select.form-control, select.select-control').forEach(initPremiumSelect);
        bindImageDropzone('f-image-dropzone', 'add');
        bindImageDropzone('e-image-dropzone', 'edit');
        bindProductDraftPersistence();
        bindSecretAdminTrigger();

        const pillsBar = document.getElementById('category-pills');
        if (pillsBar) {
            pillsBar.addEventListener('wheel', (ev) => {
                if (pillsBar.scrollWidth > pillsBar.clientWidth && Math.abs(ev.deltaY) > Math.abs(ev.deltaX)) {
                    ev.preventDefault();
                    pillsBar.scrollLeft += ev.deltaY;
                }
            }, { passive: false });
        }

        await handleOAuthRedirectCallback();
        await verifyAdminSessionOnBoot();
        renderAuthNavbarButton();
        applySiteConfigToDOM(false);
        await restoreRouteFromHash(window.location.hash, true);
        initMobileNavigationHistory();
        restoreAddProductDraftIfAny();
        initHomeSearchHardwareScanner();
        initHomeSearchPersistentFocus();
        window.addEventListener('popstate', handleNavigationPopstate);
        window.addEventListener('hashchange', () => {
            if (isHandlingPopstate) return;
            restoreRouteFromHash(window.location.hash, false);
        });
        window.addEventListener('storage', (ev) => {
            if (ev && ev.key === 'SL_FACTS_TAXONOMY_SYNC_PING') {
                loadCategoriesFromDB();
            }
        });
        window.refreshAll();
        initSupabaseRealtimeSync();
    });
})();
