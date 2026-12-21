/**
 * MAA KI KALA - Full 33-SKU Crochet Catalog, Amazon-Style Gallery Modal, Search & Cart Engine
 * 100% Emoji-Free • Real Local Assets • Minimal Plus Jakarta Sans
 */

(function () {
  'use strict';

  const VIEW_FILES = [
    { file: '01_front.png', label: 'Front View' },
    { file: '02_back.png', label: 'Back View' },
    { file: '03_left_profile.png', label: 'Left Profile' },
    { file: '04_right_profile.png', label: 'Right Profile' },
    { file: '05_stitch_detail.png', label: 'Stitch Detail' },
    { file: '06_lifestyle.png', label: 'Lifestyle View' }
  ];

  function buildProductImages(folder) {
    const encodedFolder = encodeURIComponent(folder);
    return VIEW_FILES.map(v => ({
      src: `assets/${encodedFolder}/${v.file}`,
      label: v.label
    }));
  }

  // All 33 Real Products Mapped to Assets Folders (Demo Prices Ready for Custom Pricing)
  const CrochetCatalog = [
    {
      id: 'potted-sunflower',
      folder: 'Potted_Sunflower',
      title: 'Maa Ki Dua - Potted Crochet Sunflower',
      price: 499,
      mrp: 699,
      category: 'Florals & Desk',
      badge: 'Bestseller',
      rating: '4.9',
      reviews: 142,
      description: 'Hand-crocheted sunflower in a woven ruffled yarn pot. Designed for study desks, bedside tables, and car dashboards — stays vibrant forever without watering.'
    },
    {
      id: 'yellow-smiley-flower',
      folder: 'Yellow_Smiley_Flower',
      title: 'Sunshine Smiley Flower Keychain',
      price: 249,
      mrp: 349,
      category: 'Florals & Desk',
      badge: 'Customer Favorite',
      rating: '4.9',
      reviews: 118,
      description: 'Cheerful golden-yellow crochet flower charm with an embroidered smile and rust-free steel keyring for bags, keys, and pouches.'
    },
    {
      id: 'chick-with-flower',
      folder: 'Chick_With_Flower',
      title: 'Little Chick Holding Pink Flower Keychain',
      price: 349,
      mrp: 499,
      category: 'Characters & Animals',
      badge: 'Handcrafted',
      rating: '5.0',
      reviews: 94,
      description: 'Adorable plump cream crochet chick cradling a handmade pink bloom with delicate green stem detail.'
    },
    {
      id: 'white-heart-character',
      folder: 'White_Heart_Character',
      title: 'Floppy-Ear Bunny with Pink Heart Plush Keychain',
      price: 399,
      mrp: 549,
      category: 'Characters & Animals',
      badge: 'Gift Choice',
      rating: '4.9',
      reviews: 127,
      description: 'Soft ivory crochet bunny holding a hand-stitched blush pink heart — a sweet keepsake for birthdays and anniversaries.'
    },
    {
      id: 'panda-full-body',
      folder: 'Panda_Full_Body',
      title: 'Full-Body Crochet Panda Keychain',
      price: 349,
      mrp: 499,
      category: 'Characters & Animals',
      badge: 'Bestseller',
      rating: '4.9',
      reviews: 164,
      description: 'Hand-knitted black-and-white full-body panda amigurumi charm with secure metal clasp for backpacks and keys.'
    },
    {
      id: 'panda-face',
      folder: 'Panda_Face',
      title: 'Cute Crochet Panda Face Bag Charm',
      price: 249,
      mrp: 349,
      category: 'Characters & Animals',
      badge: 'Handcrafted',
      rating: '4.8',
      reviews: 76,
      description: 'Minimalist round panda face crafted in plush milk cotton yarn with embroidered nose and rounded ears.'
    },
    {
      id: 'doraemon',
      folder: 'Doraemon',
      title: 'Blue Robot Cat Inspired Crochet Keychain',
      price: 299,
      mrp: 449,
      category: 'Characters & Animals',
      badge: 'Trending',
      rating: '4.9',
      reviews: 185,
      description: 'Playful blue-and-white crochet character medallion with signature red nose and hand-stitched whiskers.'
    },
    {
      id: 'red-blue-character',
      folder: 'Red_Blue_Character',
      title: 'Web-Hero Full Plush Crochet Charm',
      price: 399,
      mrp: 599,
      category: 'Characters & Animals',
      badge: 'Limited Batch',
      rating: '4.9',
      reviews: 112,
      description: 'Miniature full-body red and blue hero amigurumi with stitched web lines and hanging yarn loop.'
    },
    {
      id: 'red-mask',
      folder: 'Red_Mask',
      title: 'Crimson Web-Mask Crochet Keychain',
      price: 279,
      mrp: 399,
      category: 'Characters & Animals',
      badge: 'Handcrafted',
      rating: '4.8',
      reviews: 88,
      description: 'Vibrant crimson crochet emblem featuring bold web stitching and white felt-cut hero eyes on a steel keyring.'
    },
    {
      id: 'penguin',
      folder: 'Penguin',
      title: 'Chubby Crochet Penguin Keychain',
      price: 299,
      mrp: 429,
      category: 'Characters & Animals',
      badge: 'Handcrafted',
      rating: '4.9',
      reviews: 69,
      description: 'Cozy hand-crocheted baby penguin with tiny flippers and soft rounded belly.'
    },
    {
      id: 'mouse',
      folder: 'Mouse',
      title: 'Cream Mouse with Blush Ears Keychain',
      price: 269,
      mrp: 379,
      category: 'Characters & Animals',
      badge: 'Handcrafted',
      rating: '4.8',
      reviews: 54,
      description: 'Sweet ivory crochet mouse face with pastel pink inner ears and delicately stitched whiskers.'
    },
    {
      id: 'octopus',
      folder: 'Octopus',
      title: 'Sunshine Yellow Crochet Octopus Charm',
      price: 299,
      mrp: 449,
      category: 'Characters & Animals',
      badge: 'Popular',
      rating: '4.9',
      reviews: 103,
      description: 'Curly-tentacled pastel yellow baby octopus amigurumi with rosy embroidered cheeks.'
    },
    {
      id: 'turtle',
      folder: 'Turtle',
      title: 'Little Sea Turtle Crochet Keychain',
      price: 299,
      mrp: 429,
      category: 'Characters & Animals',
      badge: 'Handcrafted',
      rating: '4.9',
      reviews: 81,
      description: 'Charming textured-shell crochet turtle designed to clip onto totes, diaries, and car keys.'
    },
    {
      id: 'avocado-2',
      folder: 'Avocado 2',
      title: 'Happy Smiling Avocado Crochet Keychain',
      price: 299,
      mrp: 449,
      category: 'Fruits & Desserts',
      badge: 'Bestseller',
      rating: '4.9',
      reviews: 148,
      description: 'Plush olive-green and cream crochet avocado complete with raised brown pit and cheerful smile.'
    },
    {
      id: 'cherries',
      folder: 'Cherries',
      title: 'Pearl-Strapped Crimson Cherries Bag Charm',
      price: 329,
      mrp: 479,
      category: 'Fruits & Desserts',
      badge: 'Aesthetic Pick',
      rating: '5.0',
      reviews: 132,
      description: 'Twin deep-crimson crochet cherries with leafy green stems and an elegant faux-pearl wrist loop.'
    },
    {
      id: 'strawberry',
      folder: 'Strawberry',
      title: 'Juicy Crochet Strawberry Keychain',
      price: 229,
      mrp: 329,
      category: 'Fruits & Desserts',
      badge: 'Handcrafted',
      rating: '4.8',
      reviews: 91,
      description: 'Textured berry-red crochet strawberry topped with leafy green calyx on a silver keyring.'
    },
    {
      id: 'pineapple',
      folder: 'Pineapple',
      title: 'Golden Textured Pineapple Keychain',
      price: 279,
      mrp: 399,
      category: 'Fruits & Desserts',
      badge: 'Handcrafted',
      rating: '4.9',
      reviews: 63,
      description: 'Bobble-stitch golden crochet pineapple crowned with sculpted dark-green yarn leaves.'
    },
    {
      id: 'cupcake',
      folder: 'Cupcake',
      title: 'Berry Frosting Crochet Cupcake Charm',
      price: 299,
      mrp: 429,
      category: 'Fruits & Desserts',
      badge: 'Sweet Gift',
      rating: '4.9',
      reviews: 78,
      description: 'Powder-blue crochet cup topped with whipped white ruffle frosting and bright magenta berry rosettes.'
    },
    {
      id: 'pink-donut',
      folder: 'Pink_Donut',
      title: 'Strawberry Frosted Crochet Donut Keychain',
      price: 249,
      mrp: 349,
      category: 'Fruits & Desserts',
      badge: 'Handcrafted',
      rating: '4.8',
      reviews: 84,
      description: 'Softly stuffed ring donut finished in strawberry pink glaze with playful yarn drizzle details.'
    },
    {
      id: 'cream-pastry',
      folder: 'Cream_Pastry',
      title: 'Choco-Swirl Cream Donut Keychain',
      price: 249,
      mrp: 349,
      category: 'Fruits & Desserts',
      badge: 'Handcrafted',
      rating: '4.8',
      reviews: 57,
      description: 'Vanilla-cream crocheted ring pastry accented with rich cocoa yarn drizzle.'
    },
    {
      id: 'yellow-drizzle-pastry',
      folder: 'Yellow_Drizzle_Pastry',
      title: 'Golden Glaze Pastry Crochet Charm',
      price: 249,
      mrp: 349,
      category: 'Fruits & Desserts',
      badge: 'Handcrafted',
      rating: '4.7',
      reviews: 44,
      description: 'Warm butter-yellow crocheted pastry ring with delicate hand-stitched glaze swirls.'
    },
    {
      id: 'orange-corn',
      folder: 'Orange_Corn',
      title: 'Golden-Orange Smiling Corn Keychain',
      price: 269,
      mrp: 379,
      category: 'Fruits & Desserts',
      badge: 'Novelty',
      rating: '4.9',
      reviews: 52,
      description: 'Playful orange-gold sweet corn tucked inside folded green crochet husk leaves.'
    },
    {
      id: 'yellow-corn',
      folder: 'Yellow_Corn',
      title: 'Sunny Yellow Smiling Corn Keychain',
      price: 269,
      mrp: 379,
      category: 'Fruits & Desserts',
      badge: 'Novelty',
      rating: '4.8',
      reviews: 49,
      description: 'Cheerful bright-yellow corn cob wrapped in leafy green crochet husks with happy stitched expression.'
    },
    {
      id: 'eyeball',
      folder: 'Eyeball',
      title: 'Nazar Battu - Evil Eye Protection Keychain',
      price: 249,
      mrp: 349,
      category: 'Celestial & Stars',
      badge: 'Bestseller',
      rating: '4.9',
      reviews: 173,
      description: 'Traditional concentric navy, ivory, turquoise, and obsidian crochet Evil Eye amulet for cars, homes, and bags.'
    },
    {
      id: 'crescent-moon',
      folder: 'Crescent_Moon',
      title: 'Sleepy Crescent Moon Crochet Charm',
      price: 249,
      mrp: 349,
      category: 'Celestial & Stars',
      badge: 'Minimalist',
      rating: '4.9',
      reviews: 95,
      description: 'Ivory crochet crescent moon with peaceful closed eyelashes and tiny blush cheek stitch.'
    },
    {
      id: 'sun-face',
      folder: 'Sun_Face',
      title: 'Radiant Smiling Sun Crochet Keychain',
      price: 249,
      mrp: 349,
      category: 'Celestial & Stars',
      badge: 'Handcrafted',
      rating: '4.9',
      reviews: 72,
      description: 'Warm saffron-yellow scalloped sun plush charm with joyful embroidered smile.'
    },
    {
      id: 'blue-smiley-star',
      folder: 'Blue_Smiley_Star',
      title: 'Sky Blue Smiley Star Keychain',
      price: 229,
      mrp: 329,
      category: 'Celestial & Stars',
      badge: 'Handcrafted',
      rating: '4.8',
      reviews: 61,
      description: 'Five-pointed sky-blue crochet star cushion charm with sweet smiling expression.'
    },
    {
      id: 'pink-smiley-star',
      folder: 'Pink_Smiley_Star',
      title: 'Blush Pink Smiley Star Keychain',
      price: 229,
      mrp: 329,
      category: 'Celestial & Stars',
      badge: 'Handcrafted',
      rating: '4.9',
      reviews: 87,
      description: 'Pastel rose-pink five-pointed star plush keychain handcrafted from soft cotton yarn.'
    },
    {
      id: 'cream-smiley-star',
      folder: 'Cream_Smiley_Star',
      title: 'Ivory Cream Smiley Star Keychain',
      price: 229,
      mrp: 329,
      category: 'Celestial & Stars',
      badge: 'Handcrafted',
      rating: '4.8',
      reviews: 55,
      description: 'Neutral warm-ivory plush star charm with minimalist stitched smile.'
    },
    {
      id: 'cream-star',
      folder: 'Cream_Star',
      title: 'Classic Minimalist Cream Star Keychain',
      price: 199,
      mrp: 299,
      category: 'Celestial & Stars',
      badge: 'Minimalist',
      rating: '4.8',
      reviews: 46,
      description: 'Clean, unadorned ivory crochet star — understated elegance for keys and linen totes.'
    },
    {
      id: 'lavender-star',
      folder: 'Lavender_Star',
      title: 'Soft Lavender Crochet Star Keychain',
      price: 219,
      mrp: 319,
      category: 'Celestial & Stars',
      badge: 'Aesthetic Pick',
      rating: '4.9',
      reviews: 68,
      description: 'Soothing pastel-lilac handcrafted crochet star puffy charm.'
    },
    {
      id: 'football',
      folder: 'Football',
      title: 'Classic Soccer Football Crochet Keychain',
      price: 249,
      mrp: 349,
      category: 'Sports & Classic',
      badge: 'Sports Pick',
      rating: '4.9',
      reviews: 92,
      description: 'Plump monochrome spherical crochet football charm — an ideal gift for football fans and athletes.'
    },
    {
      id: 'black-white-ball',
      folder: 'Black_White_Ball',
      title: 'Monochrome Geometric Ball Keychain',
      price: 229,
      mrp: 329,
      category: 'Sports & Classic',
      badge: 'Handcrafted',
      rating: '4.8',
      reviews: 41,
      description: 'Crisp black-and-white paneled crochet sphere charm with sturdy metal keyring.'
    }
  ].map(item => ({
    ...item,
    images: buildProductImages(item.folder),
    image: `assets/${encodeURIComponent(item.folder)}/01_front.png`
  }));

  // Store State
  const StoreState = {
    cart: [
      {
        id: 'potted-sunflower',
        title: 'Maa Ki Dua - Potted Crochet Sunflower',
        price: 499,
        mrp: 699,
        quantity: 1,
        image: 'assets/Potted_Sunflower/01_front.png',
        category: 'Florals & Desk'
      }
    ],
    activeCategory: 'All',
    activeSort: 'featured',
    activeQuery: '',
    wishlist: new Set(),
    activePdpProduct: null,
    pdpQty: 1,
    tiers: {
      tier1: 499,
      tier2: 999,
      tier3: 1499
    }
  };

  const CATEGORY_ORDER = [
    'Florals & Desk',
    'Characters & Animals',
    'Fruits & Desserts',
    'Celestial & Stars',
    'Sports & Classic'
  ];

  // DOM References
  const productGridEl = document.getElementById('CatalogProductGrid');
  const catalogCountEl = document.getElementById('CatalogCountLabel');
  const filterBtns = document.querySelectorAll('.js-category-filter');
  const sortSelect = document.getElementById('CatalogSortSelect');
  const inlineSearchInput = document.getElementById('CatalogInlineSearch');

  const cartDrawer = document.getElementById('CartDrawer');
  const cartOverlay = document.getElementById('CartDrawerOverlay');
  const cartTriggers = document.querySelectorAll('.js-cart-trigger');
  const cartCloseBtn = document.getElementById('CartDrawerClose');
  const cartItemsContainer = document.getElementById('CartDrawerItems');
  const cartSubtotalEl = document.getElementById('CartSubtotalVal');
  const cartBubbleEls = document.querySelectorAll('.cart-bubble');
  const thresholdBarFill = document.getElementById('ThresholdBarFill');
  const thresholdMsg = document.getElementById('ThresholdMsg');
  const fastrrCheckoutBtn = document.getElementById('FastrrCheckoutBtn');

  const searchModal = document.getElementById('SearchModalOverlay');
  const searchInput = document.getElementById('SearchInputField');
  const searchResultsContainer = document.getElementById('SearchResultsList');
  const searchTriggerBtns = document.querySelectorAll('.js-search-trigger');
  const searchCloseBtn = document.getElementById('SearchCloseBtn');

  const pdpModal = document.getElementById('PdpModalOverlay');
  const pdpCloseBtn = document.getElementById('PdpModalClose');

  // Build Single Clean Product Card
  function buildProductCardHtml(p) {
    const discountPct = Math.round(((p.mrp - p.price) / p.mrp) * 100);
    const saveAmount = p.mrp - p.price;
    return `
      <div class="product-card" data-product-id="${p.id}">
        <div class="product-media-wrap" onclick="window.openProductModal('${p.id}')">
          <div class="product-badges">
            <span class="badge-discount">-${discountPct}%</span>
          </div>
          <img src="${p.image}" alt="${p.title}" class="product-img" loading="lazy">
          <span class="product-quick-view-pill">View 6 Angles</span>
        </div>
        <div class="product-info">
          <div class="product-meta-row">
            <span class="product-category-tag">${p.category}</span>
            <span class="product-tag-pill">${p.badge}</span>
          </div>
          <h3 class="product-title" onclick="window.openProductModal('${p.id}')">${p.title}</h3>
          <div class="product-rating">
            <div class="star-rating-svg">★★★★★</div>
            <span class="review-count">(${p.reviews})</span>
          </div>
          <div class="product-price-row">
            <span class="price-current">₹${p.price}</span>
            <span class="price-mrp">₹${p.mrp}</span>
            <span class="price-save">Save ₹${saveAmount}</span>
          </div>
          <div class="delivery-snippet">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="1" y="3" width="15" height="13"></rect>
              <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon>
              <circle cx="5.5" cy="18.5" r="2.5"></circle>
              <circle cx="18.5" cy="18.5" r="2.5"></circle>
            </svg>
            <span>3–4 Days • COD</span>
          </div>
          <button type="button" class="product-action-btn" onclick="window.addToCartById('${p.id}')">
            + Add to Basket
          </button>
        </div>
      </div>
    `;
  }

  // Render Organized Category Shelves or Filtered Grid
  function renderCatalogGrid() {
    if (!productGridEl) return;

    const cleanQuery = (StoreState.activeQuery || '').toLowerCase().trim();
    let items = CrochetCatalog.filter(p => {
      const matchesCat = StoreState.activeCategory === 'All' || p.category === StoreState.activeCategory;
      const matchesQuery = !cleanQuery ||
        p.title.toLowerCase().includes(cleanQuery) ||
        p.category.toLowerCase().includes(cleanQuery) ||
        p.description.toLowerCase().includes(cleanQuery);
      return matchesCat && matchesQuery;
    });

    if (StoreState.activeSort === 'price-asc') {
      items = [...items].sort((a, b) => a.price - b.price);
    } else if (StoreState.activeSort === 'price-desc') {
      items = [...items].sort((a, b) => b.price - a.price);
    } else if (StoreState.activeSort === 'name-asc') {
      items = [...items].sort((a, b) => a.title.localeCompare(b.title));
    }

    if (catalogCountEl) {
      catalogCountEl.textContent = `Showing ${items.length} of ${CrochetCatalog.length} creations`;
    }

    if (items.length === 0) {
      productGridEl.innerHTML = `
        <div style="text-align:center; padding: 3rem 1rem; border: 1px solid var(--color-border); border-radius: var(--radius-md); background: #FAFAFA;">
          <p style="font-weight: 700; color: var(--color-primary); margin-bottom: 6px;">No matching crochet items found</p>
          <p style="font-size: 0.85rem; color: var(--color-text-muted); margin-bottom: 16px;">Try clearing your search or selecting All categories.</p>
          <button type="button" class="btn-primary" onclick="window.resetCatalogFilters()">Reset Filters</button>
        </div>
      `;
      return;
    }

    // Group neatly by category shelves when showing All + Featured without search query
    const useShelves = StoreState.activeCategory === 'All' && StoreState.activeSort === 'featured' && !cleanQuery;
    if (useShelves) {
      productGridEl.innerHTML = CATEGORY_ORDER.map(catName => {
        const shelfItems = items.filter(p => p.category === catName);
        if (!shelfItems.length) return '';
        return `
          <div class="catalog-shelf">
            <div class="catalog-shelf-header">
              <h3 class="catalog-shelf-title">${catName}</h3>
              <span class="catalog-shelf-count">${shelfItems.length} ${shelfItems.length === 1 ? 'item' : 'items'}</span>
            </div>
            <div class="product-grid">
              ${shelfItems.map(buildProductCardHtml).join('')}
            </div>
          </div>
        `;
      }).join('');
    } else {
      productGridEl.innerHTML = `
        <div class="product-grid">
          ${items.map(buildProductCardHtml).join('')}
        </div>
      `;
    }
  }

  window.resetCatalogFilters = function () {
    StoreState.activeCategory = 'All';
    StoreState.activeSort = 'featured';
    StoreState.activeQuery = '';
    if (inlineSearchInput) inlineSearchInput.value = '';
    if (sortSelect) sortSelect.value = 'featured';
    filterBtns.forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-category') === 'All');
    });
    renderCatalogGrid();
  };

  // Amazon-Style Product Detail Gallery Modal
  window.openProductModal = function (productId) {
    const product = CrochetCatalog.find(p => p.id === productId);
    if (!product || !pdpModal) return;

    StoreState.activePdpProduct = product;
    StoreState.pdpQty = 1;

    const discountPct = Math.round(((product.mrp - product.price) / product.mrp) * 100);
    const saveAmount = product.mrp - product.price;
    const isLiked = StoreState.wishlist.has(product.id);

    const thumbsHtml = product.images.map((imgObj, idx) => `
      <button type="button"
              class="pdp-thumb-btn ${idx === 0 ? 'active' : ''}"
              onclick="window.selectPdpImage(${idx})"
              onmouseenter="window.selectPdpImage(${idx})"
              title="${imgObj.label}"
              data-thumb-idx="${idx}">
        <img src="${imgObj.src}" alt="${product.title} - ${imgObj.label}">
      </button>
    `).join('');

    const bodyEl = document.getElementById('PdpModalBody');
    bodyEl.innerHTML = `
      <div class="pdp-modal-grid">
        <!-- Left & Center: Amazon-Style Vertical Thumbnail Strip + Main Stage -->
        <div class="pdp-gallery-wrap">
          <div class="pdp-thumbs-rail">
            ${thumbsHtml}
          </div>

          <div class="pdp-main-stage">
            <img id="PdpMainImage" src="${product.images[0].src}" alt="${product.title}">
            
            <!-- Top-Right Share & Wishlist Icons (Matching Amazon Screenshot) -->
            <div class="pdp-stage-actions">
              <button type="button" class="pdp-stage-icon-btn" onclick="window.shareProduct('${product.id}')" title="Share Product" aria-label="Share Product">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"></path>
                  <polyline points="16 6 12 2 8 6"></polyline>
                  <line x1="12" y1="2" x2="12" y2="15"></line>
                </svg>
              </button>
              <button type="button" id="PdpWishlistBtn" class="pdp-stage-icon-btn ${isLiked ? 'liked' : ''}" onclick="window.toggleWishlist('${product.id}')" title="Save to Wishlist" aria-label="Save to Wishlist">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="${isLiked ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                </svg>
              </button>
            </div>

            <span id="PdpViewCaption" class="pdp-view-caption">${product.images[0].label}</span>
          </div>
        </div>

        <!-- Right Column: Product Information & Checkout Controls -->
        <div class="pdp-info-panel">
          <span class="pdp-brand-link">MAA KI KALA • ${product.category}</span>
          <h2 class="pdp-modal-title">${product.title}</h2>

          <div class="product-rating" style="margin-bottom: 4px;">
            <span style="font-weight: 700; font-size: 0.875rem; color: var(--color-primary);">${product.rating}</span>
            <div class="star-rating-svg">★★★★★</div>
            <span class="review-count">(${product.reviews} verified ratings)</span>
          </div>

          <div class="pdp-price-box">
            <div class="pdp-price-row">
              <span class="pdp-price-main">₹${product.price}</span>
              <span class="pdp-price-mrp">M.R.P.: ₹${product.mrp}</span>
              <span class="pdp-price-badge">${discountPct}% OFF</span>
            </div>
            <div style="font-size: 0.75rem; color: var(--color-text-muted);">
              You save ₹${saveAmount} • Inclusive of all taxes
            </div>
          </div>

          <p style="font-size: 0.875rem; color: var(--color-text-muted); line-height: 1.6;">
            ${product.description}
          </p>

          <ul class="pdp-highlights-list">
            <li>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
              <span>100% Handcrafted using soft, colorfast milk cotton yarn</span>
            </li>
            <li>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
              <span>Woven by Indian mother artisans • Dispatched within 48 hours</span>
            </li>
            <li>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
              <span>Includes 6 verified studio views — inspect stitch detail on left</span>
            </li>
          </ul>

          <div class="pdp-qty-row">
            <span style="font-size: 0.8125rem; font-weight: 700; color: var(--color-primary);">Quantity:</span>
            <div class="cart-qty-control">
              <button type="button" class="qty-btn" onclick="window.updatePdpQty(-1)">−</button>
              <span id="PdpQtyVal" class="qty-val">1</span>
              <button type="button" class="qty-btn" onclick="window.updatePdpQty(1)">+</button>
            </div>
            <span style="font-size: 0.75rem; font-weight: 600; color: var(--color-accent-green);">In Stock</span>
          </div>

          <div class="pdp-buy-actions">
            <button type="button" class="btn-primary" style="width: 100%; justify-content: center;" onclick="window.addPdpProductToCart()">
              Add to Gifting Basket
            </button>
            <button type="button" class="btn-fastrr-checkout" style="margin-bottom: 0;" onclick="window.buyPdpNow('${product.id}')">
              <span>Buy Now with Fastrr 1-Click</span>
              <span class="fastrr-badge">UPI / COD</span>
            </button>
          </div>

          <div class="pincode-checker-box">
            <div class="pincode-label">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                <circle cx="12" cy="10" r="3"></circle>
              </svg>
              <span>Check Delivery & COD Availability</span>
            </div>
            <div class="pincode-input-row">
              <input type="text" id="PdpPincodeInput" class="pincode-input" placeholder="Enter 6-digit PIN code" maxlength="6">
              <button type="button" class="pincode-btn" onclick="window.checkPincode('PdpPincodeInput', 'PdpPincodeResult')">Check</button>
            </div>
            <div id="PdpPincodeResult" class="pincode-result"></div>
          </div>
        </div>
      </div>
    `;

    pdpModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  window.closeProductModal = function () {
    if (pdpModal) {
      pdpModal.classList.remove('active');
      document.body.style.overflow = '';
    }
  };

  window.selectPdpImage = function (idx) {
    const product = StoreState.activePdpProduct;
    if (!product || !product.images[idx]) return;

    const mainImg = document.getElementById('PdpMainImage');
    const caption = document.getElementById('PdpViewCaption');
    if (mainImg) mainImg.src = product.images[idx].src;
    if (caption) caption.textContent = product.images[idx].label;

    document.querySelectorAll('.pdp-thumb-btn').forEach(btn => {
      const btnIdx = parseInt(btn.getAttribute('data-thumb-idx'), 10);
      btn.classList.toggle('active', btnIdx === idx);
    });
  };

  window.updatePdpQty = function (delta) {
    StoreState.pdpQty = Math.max(1, StoreState.pdpQty + delta);
    const el = document.getElementById('PdpQtyVal');
    if (el) el.textContent = StoreState.pdpQty;
  };

  window.addPdpProductToCart = function () {
    const product = StoreState.activePdpProduct;
    if (!product) return;
    window.addToCart({
      id: product.id,
      title: product.title,
      price: product.price,
      mrp: product.mrp,
      image: product.image,
      category: product.category,
      quantity: StoreState.pdpQty
    });
    window.closeProductModal();
  };

  window.buyPdpNow = function (productId) {
    const product = CrochetCatalog.find(p => p.id === productId);
    if (!product) return;
    const total = product.price * (StoreState.pdpQty || 1);
    window.closeProductModal();
    showFastrrCheckoutModal(total);
  };

  window.toggleWishlist = function (productId) {
    if (StoreState.wishlist.has(productId)) {
      StoreState.wishlist.delete(productId);
    } else {
      StoreState.wishlist.add(productId);
    }
    const btn = document.getElementById('PdpWishlistBtn');
    if (btn) {
      const liked = StoreState.wishlist.has(productId);
      btn.classList.toggle('liked', liked);
      const svg = btn.querySelector('svg');
      if (svg) svg.setAttribute('fill', liked ? 'currentColor' : 'none');
    }
  };

  window.shareProduct = function (productId) {
    const product = CrochetCatalog.find(p => p.id === productId);
    if (!product) return;
    if (navigator.share) {
      navigator.share({
        title: product.title + ' | MAA KI KALA',
        text: product.description,
        url: window.location.href
      }).catch(() => {});
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href).then(() => {
        alert('Link copied! Share ' + product.title + ' with friends and family.');
      });
    }
  };

  // Filter by Category
  window.filterCatalogByCategory = function (category) {
    StoreState.activeCategory = category;
    filterBtns.forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-category') === category);
    });
    renderCatalogGrid();
    const section = document.getElementById('featured-products');
    if (section) section.scrollIntoView({ behavior: 'smooth' });
  };

  // Cart Functions
  function openCart() {
    if (cartDrawer && cartOverlay) {
      cartDrawer.classList.add('active');
      cartOverlay.classList.add('active');
      document.body.style.overflow = 'hidden';
      renderCart();
    }
  }

  function closeCart() {
    if (cartDrawer && cartOverlay) {
      cartDrawer.classList.remove('active');
      cartOverlay.classList.remove('active');
      document.body.style.overflow = '';
    }
  }

  function getSubtotal() {
    return StoreState.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  }

  function getTotalItems() {
    return StoreState.cart.reduce((count, item) => count + item.quantity, 0);
  }

  function updateThresholdBar() {
    const subtotal = getSubtotal();
    const maxTier = StoreState.tiers.tier3;
    const percentage = Math.min((subtotal / maxTier) * 100, 100);

    if (thresholdBarFill) {
      thresholdBarFill.style.width = percentage + '%';
    }

    if (thresholdMsg) {
      if (subtotal === 0) {
        thresholdMsg.innerHTML = 'Add ₹499 more to unlock a <strong>Complimentary Blessing Card</strong>';
      } else if (subtotal < StoreState.tiers.tier1) {
        const diff = StoreState.tiers.tier1 - subtotal;
        thresholdMsg.innerHTML = `Add <strong>₹${diff}</strong> more to unlock a <strong>Complimentary Blessing Card</strong>`;
      } else if (subtotal < StoreState.tiers.tier2) {
        const diff = StoreState.tiers.tier2 - subtotal;
        thresholdMsg.innerHTML = `Add <strong>₹${diff}</strong> more for a <strong>Free Crochet Daisy Keychain & Free Express Shipping</strong>`;
      } else if (subtotal < StoreState.tiers.tier3) {
        const diff = StoreState.tiers.tier3 - subtotal;
        thresholdMsg.innerHTML = `Add <strong>₹${diff}</strong> more for <strong>Complimentary Luxury Box Packaging</strong>`;
      } else {
        thresholdMsg.innerHTML = `<strong>Complimentary Keychain, Packaging & Free Delivery Unlocked</strong>`;
      }
    }

    const tierItems = document.querySelectorAll('.tier-item');
    tierItems.forEach(el => {
      const tierVal = parseInt(el.getAttribute('data-tier-val'), 10);
      el.classList.toggle('unlocked', subtotal >= tierVal);
    });
  }

  function renderCart() {
    if (!cartItemsContainer) return;

    const totalCount = getTotalItems();
    cartBubbleEls.forEach(b => { b.textContent = totalCount; });

    if (StoreState.cart.length === 0) {
      cartItemsContainer.innerHTML = `
        <div style="text-align:center; padding: 48px 16px; color: var(--color-text-muted);">
          <div style="font-size: 0.95rem; font-weight: 700; color: var(--color-primary); margin-bottom: 6px;">Your basket is empty</div>
          <p style="font-size: 0.8125rem; margin-bottom: 24px;">Discover our 33 handmade crochet creations crafted with care.</p>
          <button class="btn-primary" onclick="window.closeCartDrawer();" style="padding: 10px 24px; font-size: 0.8125rem;">Explore Creations</button>
        </div>
      `;
      if (cartSubtotalEl) cartSubtotalEl.textContent = '₹0.00';
      updateThresholdBar();
      return;
    }

    let html = '';
    StoreState.cart.forEach((item, index) => {
      html += `
        <div class="cart-item-row" data-item-id="${item.id}">
          <img src="${item.image}" alt="${item.title}" class="cart-item-img">
          <div class="cart-item-details">
            <div class="cart-item-name">${item.title}</div>
            <div class="cart-item-price">₹${item.price} <span style="font-size:0.75rem; color:var(--color-text-light); text-decoration:line-through; font-weight:400;">₹${item.mrp}</span></div>
            <div class="cart-qty-control">
              <button class="qty-btn js-qty-minus" data-index="${index}">−</button>
              <span class="qty-val">${item.quantity}</span>
              <button class="qty-btn js-qty-plus" data-index="${index}">+</button>
            </div>
          </div>
          <button class="cart-item-remove js-item-remove" data-index="${index}" title="Remove item">✕</button>
        </div>
      `;
    });

    cartItemsContainer.innerHTML = html;
    if (cartSubtotalEl) {
      cartSubtotalEl.textContent = '₹' + getSubtotal().toLocaleString('en-IN');
    }

    updateThresholdBar();
  }

  window.addToCart = function (product) {
    const qtyToAdd = product.quantity || 1;
    const existing = StoreState.cart.find(i => i.id === product.id);
    if (existing) {
      existing.quantity += qtyToAdd;
    } else {
      StoreState.cart.push({
        id: product.id,
        title: product.title,
        price: product.price,
        mrp: product.mrp || Math.round(product.price * 1.35),
        quantity: qtyToAdd,
        image: product.image,
        category: product.category || 'Handmade Crochet'
      });
    }
    openCart();
  };

  window.addToCartById = function (productId) {
    const p = CrochetCatalog.find(item => item.id === productId);
    if (!p) return;
    window.addToCart({
      id: p.id,
      title: p.title,
      price: p.price,
      mrp: p.mrp,
      image: p.image,
      category: p.category
    });
  };

  window.closeCartDrawer = closeCart;

  // Live Search Modal across all 33 real items
  function openSearch() {
    if (searchModal) {
      searchModal.classList.add('active');
      document.body.style.overflow = 'hidden';
      if (searchInput) {
        searchInput.value = '';
        searchInput.focus();
        renderSearchResults('');
      }
    }
  }

  function closeSearch() {
    if (searchModal) {
      searchModal.classList.remove('active');
      document.body.style.overflow = '';
    }
  }

  function renderSearchResults(query) {
    if (!searchResultsContainer) return;
    const cleanQuery = query.toLowerCase().trim();

    let matched = CrochetCatalog;
    if (cleanQuery.length > 0) {
      matched = CrochetCatalog.filter(p =>
        p.title.toLowerCase().includes(cleanQuery) ||
        p.category.toLowerCase().includes(cleanQuery) ||
        p.description.toLowerCase().includes(cleanQuery) ||
        p.folder.toLowerCase().includes(cleanQuery)
      );
    }

    if (matched.length === 0) {
      searchResultsContainer.innerHTML = `
        <div style="text-align: center; padding: 24px; color: var(--color-text-muted); font-size: 0.875rem;">
          No crochet creations found matching "${query}". Try searching for <strong>Sunflower</strong>, <strong>Panda</strong>, <strong>Avocado</strong>, or <strong>Star</strong>.
        </div>
      `;
      return;
    }

    searchResultsContainer.innerHTML = matched.map(p => `
      <div class="search-result-row" onclick="window.closeSearchModal(); window.openProductModal('${p.id}');">
        <img src="${p.image}" alt="${p.title}" class="search-result-img">
        <div class="search-result-info">
          <div class="search-result-title">${p.title}</div>
          <div style="font-size: 0.75rem; color: var(--color-text-muted);">${p.category} • 6 studio views</div>
        </div>
        <div style="text-align: right; display: flex; align-items: center; gap: 10px;">
          <div class="search-result-price">₹${p.price}</div>
          <button type="button" onclick="event.stopPropagation(); window.addToCartById('${p.id}'); window.closeSearchModal();" style="font-size: 0.6875rem; font-weight: 700; color: var(--color-primary); background: #F0F0F0; border: none; padding: 5px 10px; border-radius: 4px; cursor: pointer;">+ Add</button>
        </div>
      </div>
    `).join('');
  }

  window.closeSearchModal = closeSearch;
  window.triggerSearchTag = function (tag) {
    if (searchModal && !searchModal.classList.contains('active')) {
      openSearch();
    }
    if (searchInput) {
      searchInput.value = tag;
      renderSearchResults(tag);
    }
  };

  // Fastrr 1-Click Checkout Modal
  function showFastrrCheckoutModal(amount) {
    const existing = document.getElementById('FastrrModal');
    if (existing) existing.remove();

    const modalHtml = `
      <div id="FastrrModal" style="position:fixed; inset:0; background:rgba(0,0,0,0.55); z-index:999; display:flex; align-items:center; justify-content:center; padding:16px;">
        <div style="background:#FFFFFF; border-radius:12px; max-width:420px; width:100%; padding:24px; box-shadow:var(--shadow-lg); position:relative; font-family:var(--font-family);">
          <button id="FastrrModalClose" style="position:absolute; top:16px; right:16px; background:none; border:none; font-size:1.1rem; cursor:pointer; color:#666;">✕</button>
          
          <div style="display:flex; align-items:center; gap:8px; margin-bottom:4px;">
            <span style="background:var(--color-primary); color:#FFF; font-weight:800; font-size:0.6875rem; padding:3px 8px; border-radius:4px; letter-spacing:0.05em;">FASTRR</span>
            <span style="font-weight:700; color:var(--color-primary); font-size:0.9375rem;">1-Click Express Checkout</span>
          </div>
          <p style="font-size:0.8125rem; color:var(--color-text-muted); margin-bottom:20px;">Pre-filled delivery details across India</p>
          
          <div style="margin-bottom:14px;">
            <label style="font-size:0.75rem; font-weight:700; text-transform:uppercase; letter-spacing:0.05em; display:block; margin-bottom:4px; color:var(--color-text);">Mobile Number</label>
            <input type="tel" id="FastrrPhoneInput" value="+91 9501177705" style="width:100%; padding:10px 12px; border:1px solid #DCDCDC; border-radius:6px; font-size:0.875rem;">
          </div>

          <div style="margin-bottom:14px;">
            <label style="font-size:0.75rem; font-weight:700; text-transform:uppercase; letter-spacing:0.05em; display:block; margin-bottom:4px; color:var(--color-text);">Shipping Address</label>
            <input type="text" id="FastrrAddressInput" value="Flat 402, Green Park Avenue, New Delhi - 110016" style="width:100%; padding:10px 12px; border:1px solid #DCDCDC; border-radius:6px; font-size:0.875rem;">
          </div>

          <div style="margin-bottom:18px;">
            <label style="font-size:0.75rem; font-weight:700; text-transform:uppercase; letter-spacing:0.05em; display:block; margin-bottom:6px; color:var(--color-text);">Payment Option</label>
            <div style="display:flex; gap:10px;">
              <label style="flex:1; border:1px solid var(--color-primary); background:#FAFAFA; padding:10px; border-radius:6px; font-size:0.8125rem; font-weight:700; display:flex; align-items:center; gap:6px; cursor:pointer;">
                <input type="radio" name="payMethod" checked> UPI / Card
              </label>
              <label style="flex:1; border:1px solid #E0E0E0; padding:10px; border-radius:6px; font-size:0.8125rem; font-weight:600; display:flex; align-items:center; gap:6px; cursor:pointer;">
                <input type="radio" name="payMethod"> Cash on Delivery
              </label>
            </div>
          </div>

          <div style="border-top:1px solid #EEEEEE; padding-top:14px; margin-bottom:16px; display:flex; justify-content:space-between; align-items:center;">
            <span style="font-weight:600; color:var(--color-text-muted); font-size:0.875rem;">Amount Payable</span>
            <span style="font-weight:800; font-size:1.25rem; color:var(--color-primary);">₹${amount.toLocaleString('en-IN')}</span>
          </div>

          <button id="FastrrConfirmBtn" style="width:100%; background:var(--color-primary); color:#FFFFFF; font-weight:700; padding:13px; border:none; border-radius:24px; font-size:0.875rem; cursor:pointer; letter-spacing:0.02em;">
            Confirm & Complete Order
          </button>
        </div>
      </div>
    `;

    document.body.insertAdjacentHTML('beforeend', modalHtml);
    const modal = document.getElementById('FastrrModal');
    const closeBtn = document.getElementById('FastrrModalClose');
    const confirmBtn = document.getElementById('FastrrConfirmBtn');

    closeBtn.addEventListener('click', () => modal.remove());
    confirmBtn.addEventListener('click', () => {
      confirmBtn.innerHTML = 'Securing order...';
      confirmBtn.disabled = true;
      setTimeout(() => {
        modal.innerHTML = `
          <div style="background:#FFFFFF; border-radius:12px; max-width:400px; width:100%; padding:36px 24px; text-align:center; font-family:var(--font-family);">
            <div style="width:48px; height:48px; border-radius:50%; background:var(--color-accent-green-bg); color:var(--color-accent-green); display:flex; align-items:center; justify-content:center; margin:0 auto 16px;">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
            </div>
            <h3 style="font-size:1.35rem; font-weight:800; color:var(--color-primary); margin-bottom:8px;">Order Confirmed</h3>
            <p style="font-size:0.875rem; color:var(--color-text-muted); margin-bottom:20px; line-height:1.5;">
              Order #MKK-${Math.floor(100000 + Math.random() * 900000)} has been placed.<br>
              Our artisan mothers have begun crafting your pieces with care.
            </p>
            <div style="background:#FAFAFA; border:1px solid #EEEEEE; padding:12px; border-radius:6px; font-size:0.8125rem; font-weight:600; color:var(--color-accent-green); margin-bottom:24px;">
              Dispatching within 48 Hours • WhatsApp Notification Sent
            </div>
            <button onclick="document.getElementById('FastrrModal').remove(); window.closeCartDrawer();" class="btn-primary" style="width:100%; justify-content:center;">Continue Shopping</button>
          </div>
        `;
        StoreState.cart = [];
        renderCart();
      }, 900);
    });
  }

  // Pincode Validator
  window.checkPincode = function (inputId, resultId) {
    const input = document.getElementById(inputId);
    const result = document.getElementById(resultId);
    if (!input || !result) return;

    const pin = input.value.trim();
    if (!/^\d{6}$/.test(pin)) {
      result.innerHTML = '<span style="color:var(--color-accent-red);">Please enter a valid 6-digit Indian PIN code.</span>';
      result.style.display = 'block';
      return;
    }

    const d = new Date();
    d.setDate(d.getDate() + 3);
    const options = { weekday: 'short', month: 'short', day: 'numeric' };
    const dateStr = d.toLocaleDateString('en-IN', options);

    result.className = 'pincode-result success';
    result.innerHTML = `
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <polyline points="20 6 9 17 4 12"></polyline>
      </svg>
      <span>Express Delivery available to <strong>${pin}</strong> by <strong>${dateStr}</strong> (Cash on Delivery Available)</span>
    `;
    result.style.display = 'flex';
  };

  // Bundle Calculator
  window.updateBundleTotal = function () {
    const checkboxes = document.querySelectorAll('.bundle-checkbox:checked');
    let total = 0;
    let mrp = 0;

    checkboxes.forEach(cb => {
      total += parseInt(cb.dataset.price, 10);
      mrp += parseInt(cb.dataset.mrp, 10);
    });

    const totalEl = document.getElementById('BundleTotalPrice');
    const mrpEl = document.getElementById('BundleMrpCrossed');
    const saveEl = document.getElementById('BundleSavingsVal');

    if (totalEl) totalEl.textContent = '₹' + total.toLocaleString('en-IN');
    if (mrpEl) mrpEl.textContent = '₹' + mrp.toLocaleString('en-IN');
    if (saveEl) saveEl.textContent = '₹' + (mrp - total).toLocaleString('en-IN');
  };

  window.addBundleToCart = function () {
    const checkboxes = document.querySelectorAll('.bundle-checkbox:checked');
    checkboxes.forEach(cb => {
      window.addToCart({
        id: cb.dataset.id,
        title: cb.dataset.title,
        price: parseInt(cb.dataset.price, 10),
        mrp: parseInt(cb.dataset.mrp, 10),
        image: cb.dataset.img
      });
    });
  };

  // Event Bindings
  if (filterBtns) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', function () {
        window.filterCatalogByCategory(this.getAttribute('data-category'));
      });
    });
  }

  if (sortSelect) {
    sortSelect.addEventListener('change', function () {
      StoreState.activeSort = this.value;
      renderCatalogGrid();
    });
  }

  if (inlineSearchInput) {
    inlineSearchInput.addEventListener('input', function () {
      StoreState.activeQuery = this.value;
      renderCatalogGrid();
    });
  }

  if (cartTriggers) {
    cartTriggers.forEach(btn => btn.addEventListener('click', openCart));
  }
  if (cartCloseBtn) cartCloseBtn.addEventListener('click', closeCart);
  if (cartOverlay) cartOverlay.addEventListener('click', closeCart);

  if (searchTriggerBtns) {
    searchTriggerBtns.forEach(btn => btn.addEventListener('click', openSearch));
  }
  if (searchCloseBtn) searchCloseBtn.addEventListener('click', closeSearch);
  if (searchModal) {
    searchModal.addEventListener('click', function (e) {
      if (e.target === searchModal) closeSearch();
    });
  }
  if (searchInput) {
    searchInput.addEventListener('input', function (e) {
      renderSearchResults(e.target.value);
    });
  }

  if (pdpCloseBtn) pdpCloseBtn.addEventListener('click', window.closeProductModal);
  if (pdpModal) {
    pdpModal.addEventListener('click', function (e) {
      if (e.target === pdpModal) window.closeProductModal();
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeCart();
      closeSearch();
      window.closeProductModal();
    }
  });

  if (cartItemsContainer) {
    cartItemsContainer.addEventListener('click', function (e) {
      const plusBtn = e.target.closest('.js-qty-plus');
      const minusBtn = e.target.closest('.js-qty-minus');
      const removeBtn = e.target.closest('.js-item-remove');

      if (plusBtn) {
        const index = parseInt(plusBtn.dataset.index, 10);
        StoreState.cart[index].quantity += 1;
        renderCart();
      } else if (minusBtn) {
        const index = parseInt(minusBtn.dataset.index, 10);
        if (StoreState.cart[index].quantity > 1) {
          StoreState.cart[index].quantity -= 1;
        } else {
          StoreState.cart.splice(index, 1);
        }
        renderCart();
      } else if (removeBtn) {
        const index = parseInt(removeBtn.dataset.index, 10);
        StoreState.cart.splice(index, 1);
        renderCart();
      }
    });
  }

  if (fastrrCheckoutBtn) {
    fastrrCheckoutBtn.addEventListener('click', function () {
      const subtotal = getSubtotal();
      if (subtotal === 0) {
        alert('Please add items to your basket first.');
        return;
      }
      showFastrrCheckoutModal(subtotal);
    });
  }

  // WebMCP In-Browser Agent Tool Registration
  function registerWebMcpTools() {
    if (typeof navigator === 'undefined' || !navigator.modelContext || typeof navigator.modelContext.registerTool !== 'function') {
      return;
    }

    const tools = [
      {
        name: 'search_crochet_products',
        description: 'Search MAA KI KALA handcrafted crochet products by keyword or category.',
        inputSchema: {
          type: 'object',
          properties: {
            query: { type: 'string', description: 'Search keyword (e.g. sunflower, panda, avocado, star)' },
            category: { type: 'string', description: 'Optional category name' }
          }
        },
        execute: async function (args) {
          const q = ((args && args.query) || '').toLowerCase().trim();
          const cat = ((args && args.category) || '').toLowerCase().trim();
          const matches = CrochetCatalog.filter(function (p) {
            const matchQ = !q || p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q);
            const matchC = !cat || p.category.toLowerCase() === cat;
            return matchQ && matchC;
          }).map(function (p) {
            return { id: p.id, title: p.title, category: p.category, priceINR: p.price, mrpINR: p.mrp, image: p.image };
          });
          return { content: [{ type: 'text', text: JSON.stringify(matches) }] };
        }
      },
      {
        name: 'get_product_details',
        description: 'Get full details, pricing, and 6 studio angle image paths for a specific crochet product.',
        inputSchema: {
          type: 'object',
          properties: {
            productId: { type: 'string', description: 'Product ID slug (e.g. potted-sunflower)' }
          },
          required: ['productId']
        },
        execute: async function (args) {
          const p = CrochetCatalog.find(function (item) { return item.id === (args && args.productId); });
          if (!p) {
            return { content: [{ type: 'text', text: JSON.stringify({ error: 'Product not found' }) }] };
          }
          return { content: [{ type: 'text', text: JSON.stringify(p) }] };
        }
      },
      {
        name: 'add_to_gifting_basket',
        description: 'Add a handcrafted crochet item to the shopping basket by productId and quantity.',
        inputSchema: {
          type: 'object',
          properties: {
            productId: { type: 'string', description: 'Product ID slug' },
            quantity: { type: 'number', description: 'Quantity to add (default 1)' }
          },
          required: ['productId']
        },
        execute: async function (args) {
          const p = CrochetCatalog.find(function (item) { return item.id === (args && args.productId); });
          if (!p) {
            return { content: [{ type: 'text', text: JSON.stringify({ error: 'Product not found' }) }] };
          }
          window.addToCart({ id: p.id, title: p.title, price: p.price, mrp: p.mrp, image: p.image, category: p.category, quantity: (args && args.quantity) || 1 });
          return { content: [{ type: 'text', text: JSON.stringify({ added: p.title, subtotalINR: getSubtotal(), totalItems: getTotalItems() }) }] };
        }
      },
      {
        name: 'check_pincode_delivery',
        description: 'Check estimated PAN India express delivery date and Cash on Delivery availability for a 6-digit PIN code.',
        inputSchema: {
          type: 'object',
          properties: {
            pincode: { type: 'string', description: '6-digit Indian PIN code' }
          },
          required: ['pincode']
        },
        execute: async function (args) {
          const pin = String((args && args.pincode) || '').trim();
          if (!/^\d{6}$/.test(pin)) {
            return { content: [{ type: 'text', text: JSON.stringify({ valid: false, message: 'Invalid 6-digit Indian PIN code' }) }] };
          }
          const d = new Date();
          d.setDate(d.getDate() + 3);
          return {
            content: [{
              type: 'text',
              text: JSON.stringify({
                valid: true,
                pincode: pin,
                estimatedDelivery: d.toDateString(),
                codAvailable: true
              })
            }]
          };
        }
      }
    ];

    tools.forEach(function (tool) {
      try {
        navigator.modelContext.registerTool(tool);
      } catch (err) {
        // Ignore duplicate registration on hot reload
      }
    });
  }

  // Expose catalog for debugging / inspection
  window.MaaKiKalaCatalog = CrochetCatalog;

  function initStore() {
    renderCatalogGrid();
    renderCart();
    registerWebMcpTools();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initStore);
  } else {
    initStore();
  }
})();
