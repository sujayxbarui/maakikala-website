/**
 * MAA KI KALA - Organized 3-Category Catalog (Flower Pots, Bouquets, Keychains)
 * Features: Color Swatch Variant Pickers, Single-Line Horizontal Carousels,
 * Direct Buy Now & Add to Cart, Standard Checkout, Wishlist & WebMCP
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

  function buildFolderImages(folder) {
    const encodedFolder = encodeURIComponent(folder);
    return VIEW_FILES.map(v => ({
      src: `assets/${encodedFolder}/${v.file}`,
      label: v.label
    }));
  }

  // Keep the original gallery URLs for the large view. Lists and thumbnails
  // use smaller copies, with a fallback for any products added later.
  function preview(src) {
    return src.replace(/^assets\/([^/]+)\/(0[1-6])_[^/]+\.(?:jpg|png|webp)$/i, 'assets/previews/$1-$2.webp');
  }

  document.addEventListener('error', event => {
    const image = event.target;
    if (image instanceof HTMLImageElement && image.dataset.original) {
      const original = image.dataset.original;
      delete image.dataset.original;
      image.src = original;
    }
  }, true);

  function buildSingleImage(src, label) {
    return [{ src: src, label: label || 'Front View' }];
  }

  const RawCatalog = [
    // ==================== 1. FLOWER POTS ====================
    {
      id: 'potted-sunflower',
      folder: 'Potted_Sunflower',
      title: 'Maa Ki Dua - Potted Crochet Sunflower',
      price: 249,
      mrp: 399,
      category: 'Flower Pots',
      badge: 'Bestseller',
      rating: '4.9',
      reviews: 142,
      description: 'Hand-crocheted sunflower in a woven ruffled yarn pot. Ideal for study desks, bedside tables, and car dashboards — stays vibrant forever without watering.'
    },
    {
      id: 'potted-tulip',
      customImages: buildSingleImage('assets/Potted_Tulip/01_front.jpg', 'Front View'),
      title: 'Potted Crimson Tulip Crochet Planter',
      price: 249,
      mrp: 399,
      category: 'Flower Pots',
      badge: 'New Arrival',
      rating: '4.9',
      reviews: 68,
      description: 'Single velvet-crimson Dutch crochet tulip with lush green leaf set inside a hand-knitted textured beige planter pot.'
    },
    {
      id: 'potted-three-flowers',
      customImages: buildSingleImage('assets/Potted_Three_Flowers/01_front.jpg', 'Front View'),
      title: 'Trio Daisy & Bluebell Crochet Pot',
      price: 289,
      mrp: 449,
      category: 'Flower Pots',
      badge: '3-Bloom Pot',
      rating: '5.0',
      reviews: 91,
      description: 'Signature three-flower table planter featuring one cornflower-blue bloom and two cream-and-blue crochet daisies with twin green leaves.'
    },
    {
      id: 'potted-rose',
      customImages: buildSingleImage('assets/Potted_Rose/01_front.webp', 'Front View'),
      title: 'Potted Velvet Rose Crochet Planter',
      price: 249,
      mrp: 399,
      category: 'Flower Pots',
      badge: 'Romantic Pick',
      rating: '4.9',
      reviews: 84,
      description: 'Everlasting layered red crochet rose blooming from a cozy knitted earth-tone pot — never wilts on study desks or gift shelves.'
    },

    // ==================== 2. BOUQUETS ====================
    {
      id: 'bouquet-picnic-rose',
      customImages: buildSingleImage('assets/Bouquet_Picnic_Rose/01_front.jpg', 'Front View'),
      title: 'Pastel Picnic Rose & Lace Crochet Bouquet',
      price: 899,
      mrp: 1399,
      category: 'Bouquets',
      badge: 'Hand-Wrapped',
      rating: '4.9',
      reviews: 57,
      description: 'Romantic blush-pink and ivory crochet roses arranged with daisies, sage eucalyptus leaves, lace trim, and artisanal parchment wrap.'
    },
    {
      id: 'bouquet-lavender-garden',
      customImages: buildSingleImage('assets/Bouquet_Lavender_Garden/01_front.jpg', 'Front View'),
      title: 'Lavender Meadow & Cosmos Crochet Bouquet',
      price: 999,
      mrp: 1499,
      category: 'Bouquets',
      badge: 'Luxe Gift',
      rating: '5.0',
      reviews: 73,
      description: 'Abundant purple and lilac crochet bouquet with calla lily, white cosmos, lavender stalks, and pastel satin ribbon wrap.'
    },
    {
      id: 'bouquet-five-sunflowers',
      customImages: buildSingleImage('assets/Bouquet_Five_Sunflowers/01_front.jpg', 'Front View'),
      title: 'Five Sunflowers & Lilac Ribbon Crochet Bouquet',
      price: 1099,
      mrp: 1649,
      category: 'Bouquets',
      badge: 'Bestseller',
      rating: '5.0',
      reviews: 89,
      description: 'Five radiant hand-crocheted golden sunflowers nestled with lush green leaves in lavender designer paper and satin bow.'
    },
    {
      id: 'bouquet-royal-navy',
      customImages: buildSingleImage('assets/Bouquet_Royal_Navy/01_front.jpg', 'Front View'),
      title: 'Royal Navy Lily & Ivory Rose Crochet Bouquet',
      price: 1129,
      mrp: 1699,
      category: 'Bouquets',
      badge: 'Signature Edition',
      rating: '4.9',
      reviews: 64,
      description: 'Striking midnight-navy lily, deep blue tulips, and creamy white crochet roses wrapped in gold-trimmed white parchment with satin ribbon.'
    },

    // ==================== 3. KEYCHAINS (Small ₹149 / Big ₹189, Deduplicated with Color Pickers!) ====================
    {
      id: 'smiley-star-keychain',
      folder: 'Pink_Smiley_Star',
      title: 'Smiley Star Crochet Keychain',
      price: 149,
      mrp: 249,
      category: 'Keychains',
      badge: '5 Colors',
      rating: '4.9',
      reviews: 214,
      description: 'Soft five-pointed plush crochet star keychain available in five pastel shades, handcrafted with soft milk cotton yarn.',
      variants: [
        { name: 'Blush Pink', hex: '#F4A6B8', folder: 'Pink_Smiley_Star' },
        { name: 'Sky Blue', hex: '#9EC5DB', folder: 'Blue_Smiley_Star' },
        { name: 'Ivory Cream', hex: '#F5EBD6', folder: 'Cream_Smiley_Star' },
        { name: 'Butter Cream', hex: '#F3DDA5', folder: 'Cream_Star' },
        { name: 'Soft Lavender', hex: '#B99FBC', folder: 'Lavender_Star' }
      ]
    },
    {
      id: 'frosted-donut-keychain',
      folder: 'Pink_Donut',
      title: 'Frosted Donut Crochet Keychain',
      price: 149,
      mrp: 249,
      category: 'Keychains',
      badge: '3 Flavors',
      rating: '4.8',
      reviews: 185,
      description: 'Softly stuffed ring donut crochet keychain with hand-stitched icing drizzle and sprinkles.',
      variants: [
        { name: 'Strawberry Pink', hex: '#E87390', folder: 'Pink_Donut' },
        { name: 'Choco Cream', hex: '#F3EAD3', folder: 'Cream_Pastry' },
        { name: 'Golden Glaze', hex: '#F6DC78', folder: 'Yellow_Drizzle_Pastry' }
      ]
    },
    {
      id: 'smiling-corn-keychain',
      folder: 'Orange_Corn',
      title: 'Smiling Corn Crochet Keychain',
      price: 149,
      mrp: 249,
      category: 'Keychains',
      badge: '2 Colors',
      rating: '4.9',
      reviews: 101,
      description: 'Cheerful sweet corn tucked inside leafy green crochet husks with happy embroidered smile.',
      variants: [
        { name: 'Golden Orange', hex: '#F59E0B', folder: 'Orange_Corn' },
        { name: 'Sunny Yellow', hex: '#FACC15', folder: 'Yellow_Corn' }
      ]
    },
    {
      id: 'soccer-football-keychain',
      folder: 'Football',
      title: 'Soccer Football Crochet Keychain',
      price: 149,
      mrp: 249,
      category: 'Keychains',
      badge: '2 Styles',
      rating: '4.9',
      reviews: 133,
      description: 'Monochrome spherical crochet ball keychain — ideal gift for football fans and athletes.',
      variants: [
        { name: 'Classic Hexagon', hex: '#1F2937', folder: 'Football' },
        { name: 'Geometric Panel', hex: '#E5E7EB', folder: 'Black_White_Ball' }
      ]
    },
    {
      id: 'yellow-smiley-flower',
      folder: 'Yellow_Smiley_Flower',
      title: 'Sunshine Smiley Flower Keychain',
      price: 149,
      mrp: 249,
      category: 'Keychains',
      badge: 'Bestseller',
      rating: '4.9',
      reviews: 118,
      description: 'Cheerful golden-yellow crochet flower charm with an embroidered smile and rust-free steel keyring.'
    },
    {
      id: 'avocado-2',
      folder: 'Avocado 2',
      title: 'Happy Smiling Avocado Crochet Keychain',
      price: 189,
      mrp: 299,
      category: 'Keychains',
      badge: 'Big Plush',
      rating: '4.9',
      reviews: 148,
      description: 'Plush olive-green and cream crochet avocado complete with raised brown pit and cheerful smile.'
    },
    {
      id: 'cherries',
      folder: 'Cherries',
      title: 'Pearl-Strapped Crimson Cherries Keychain',
      price: 189,
      mrp: 299,
      category: 'Keychains',
      badge: 'Aesthetic Pick',
      rating: '5.0',
      reviews: 132,
      description: 'Twin deep-crimson crochet cherries with leafy green stems and an elegant faux-pearl wrist loop.'
    },
    {
      id: 'eyeball',
      folder: 'Eyeball',
      title: 'Nazar Battu - Evil Eye Protection Keychain',
      price: 149,
      mrp: 249,
      category: 'Keychains',
      badge: 'Bestseller',
      rating: '4.9',
      reviews: 173,
      description: 'Traditional concentric navy, ivory, turquoise, and obsidian crochet Evil Eye amulet for cars, homes, and bags.'
    },
    {
      id: 'white-heart-character',
      folder: 'White_Heart_Character',
      title: 'Floppy-Ear Bunny with Pink Heart Keychain',
      price: 189,
      mrp: 299,
      category: 'Keychains',
      badge: 'Big Plush',
      rating: '4.9',
      reviews: 127,
      description: 'Soft ivory crochet bunny holding a hand-stitched blush pink heart — a sweet keepsake for birthdays and anniversaries.'
    },
    {
      id: 'panda-full-body',
      folder: 'Panda_Full_Body',
      title: 'Full-Body Crochet Panda Keychain',
      price: 189,
      mrp: 299,
      category: 'Keychains',
      badge: 'Big Plush',
      rating: '4.9',
      reviews: 164,
      description: 'Hand-knitted black-and-white full-body panda amigurumi charm with secure metal clasp.'
    },
    {
      id: 'panda-face',
      folder: 'Panda_Face',
      title: 'Cute Crochet Panda Face Keychain',
      price: 149,
      mrp: 249,
      category: 'Keychains',
      badge: 'Handcrafted',
      rating: '4.8',
      reviews: 76,
      description: 'Minimalist round panda face crafted in plush milk cotton yarn with embroidered nose and rounded ears.'
    },
    {
      id: 'chick-with-flower',
      folder: 'Chick_With_Flower',
      title: 'Little Chick Holding Pink Flower Keychain',
      price: 189,
      mrp: 299,
      category: 'Keychains',
      badge: 'Big Plush',
      rating: '5.0',
      reviews: 94,
      description: 'Adorable plump cream crochet chick cradling a handmade pink bloom with delicate green stem detail.'
    },
    {
      id: 'doraemon',
      folder: 'Doraemon',
      title: 'Blue Robot Cat Crochet Keychain',
      price: 189,
      mrp: 299,
      category: 'Keychains',
      badge: 'Trending',
      rating: '4.9',
      reviews: 185,
      description: 'Playful blue-and-white crochet character medallion with signature red nose and hand-stitched whiskers.'
    },
    {
      id: 'red-blue-character',
      folder: 'Red_Blue_Character',
      title: 'Web-Hero Full Plush Crochet Keychain',
      price: 189,
      mrp: 299,
      category: 'Keychains',
      badge: 'Big Plush',
      rating: '4.9',
      reviews: 112,
      description: 'Miniature full-body red and blue hero amigurumi with stitched web lines and hanging yarn loop.'
    },
    {
      id: 'red-mask',
      folder: 'Red_Mask',
      title: 'Crimson Web-Mask Crochet Keychain',
      price: 149,
      mrp: 249,
      category: 'Keychains',
      badge: 'Handcrafted',
      rating: '4.8',
      reviews: 88,
      description: 'Vibrant crimson crochet emblem featuring bold web stitching and white felt eyes on a steel keyring.'
    },
    {
      id: 'penguin',
      folder: 'Penguin',
      title: 'Chubby Crochet Penguin Keychain',
      price: 189,
      mrp: 299,
      category: 'Keychains',
      badge: 'Big Plush',
      rating: '4.9',
      reviews: 69,
      description: 'Cozy hand-crocheted baby penguin with tiny flippers and soft rounded belly.'
    },
    {
      id: 'mouse',
      folder: 'Mouse',
      title: 'Cream Mouse with Blush Ears Keychain',
      price: 149,
      mrp: 249,
      category: 'Keychains',
      badge: 'Handcrafted',
      rating: '4.8',
      reviews: 54,
      description: 'Sweet ivory crochet mouse face with pastel pink inner ears and delicately stitched whiskers.'
    },
    {
      id: 'octopus',
      folder: 'Octopus',
      title: 'Sunshine Yellow Crochet Octopus Keychain',
      price: 189,
      mrp: 299,
      category: 'Keychains',
      badge: 'Big Plush',
      rating: '4.9',
      reviews: 103,
      description: 'Curly-tentacled pastel yellow baby octopus amigurumi with rosy embroidered cheeks.'
    },
    {
      id: 'turtle',
      folder: 'Turtle',
      title: 'Little Sea Turtle Crochet Keychain',
      price: 189,
      mrp: 299,
      category: 'Keychains',
      badge: 'Big Plush',
      rating: '4.9',
      reviews: 81,
      description: 'Charming textured-shell crochet turtle designed to clip onto totes, diaries, and car keys.'
    },
    {
      id: 'strawberry',
      folder: 'Strawberry',
      title: 'Juicy Crochet Strawberry Keychain',
      price: 149,
      mrp: 249,
      category: 'Keychains',
      badge: 'Handcrafted',
      rating: '4.8',
      reviews: 91,
      description: 'Textured berry-red crochet strawberry topped with leafy green calyx on a silver keyring.'
    },
    {
      id: 'pineapple',
      folder: 'Pineapple',
      title: 'Golden Textured Pineapple Keychain',
      price: 149,
      mrp: 249,
      category: 'Keychains',
      badge: 'Handcrafted',
      rating: '4.9',
      reviews: 63,
      description: 'Bobble-stitch golden crochet pineapple crowned with sculpted dark-green yarn leaves.'
    },
    {
      id: 'cupcake',
      folder: 'Cupcake',
      title: 'Berry Frosting Crochet Cupcake Keychain',
      price: 189,
      mrp: 299,
      category: 'Keychains',
      badge: 'Big Plush',
      rating: '4.9',
      reviews: 78,
      description: 'Powder-blue crochet cup topped with whipped white ruffle frosting and bright magenta berry rosettes.'
    },
    {
      id: 'crescent-moon',
      folder: 'Crescent_Moon',
      title: 'Sleepy Crescent Moon Crochet Keychain',
      price: 149,
      mrp: 249,
      category: 'Keychains',
      badge: 'Minimalist',
      rating: '4.9',
      reviews: 95,
      description: 'Ivory crochet crescent moon with peaceful closed eyelashes and tiny blush cheek stitch.'
    },
    {
      id: 'sun-face',
      folder: 'Sun_Face',
      title: 'Radiant Smiling Sun Crochet Keychain',
      price: 149,
      mrp: 249,
      category: 'Keychains',
      badge: 'Handcrafted',
      rating: '4.9',
      reviews: 72,
      description: 'Warm saffron-yellow scalloped sun plush charm with joyful embroidered smile.'
    }
  ];

  // Hydrate catalog with variants & image arrays
  const CrochetCatalog = RawCatalog.map(item => {
    let variants = null;
    let images = [];
    if (item.variants && item.variants.length) {
      variants = item.variants.map(v => ({
        ...v,
        image: `assets/${encodeURIComponent(v.folder)}/01_front.png`,
        images: buildFolderImages(v.folder)
      }));
      images = variants[0].images;
    } else if (item.folder) {
      images = buildFolderImages(item.folder);
    } else if (item.customImages) {
      images = item.customImages;
    }

    return {
      ...item,
      variants,
      images,
      image: images[0] ? images[0].src : 'assets/logo_gold.png'
    };
  });

  const groups = {
    'Smiley Stars': ['smiley-star-keychain'],
    'Animal Charms': ['panda-face','panda-full-body','penguin','white-heart-character','mouse','turtle','chick-with-flower','octopus'],
    'Sweet Treats': ['frosted-donut-keychain','cupcake','cherries','strawberry','pineapple'],
    'Nazar & Luck': ['eyeball']
  };
  const CATEGORY_ORDER = ['Flower Pots', 'Bouquets', 'Keychains'];

  function loadStoredWishlist() {
    try {
      const saved = JSON.parse(localStorage.getItem('maakikala_wishlist') || '[]');
      return new Set(Array.isArray(saved) ? saved : []);
    } catch (e) {
      return new Set();
    }
  }

  function saveStoredWishlist() {
    try {
      localStorage.setItem('maakikala_wishlist', JSON.stringify(Array.from(StoreState.wishlist)));
    } catch (e) {}
  }

  // Store State
  const StoreState = {
    cart: [
      {
        id: 'potted-sunflower',
        title: 'Maa Ki Dua - Potted Crochet Sunflower',
        price: 249,
        mrp: 399,
        quantity: 1,
        image: 'assets/Potted_Sunflower/01_front.png',
        category: 'Flower Pots',
        variantName: null
      }
    ],
    selectedVariantByProduct: {},
    expandedShelves: {},
    activeCategory: 'All',
    activeSort: 'featured',
    activeQuery: '',
    wishlist: loadStoredWishlist(),
    activePdpProduct: null,
    pdpQty: 1,
    tiers: { tier1: 499, tier2: 999, tier3: 1499 }
  };

  // DOM References
  const productGridEl = document.getElementById('CatalogProductGrid');
  const catalogCountEl = document.getElementById('CatalogCountLabel');
  const filterBtns = document.querySelectorAll('.js-category-filter');
  const sortSelect = document.getElementById('CatalogSortSelect');
  const inlineSearchInput = document.getElementById('CatalogInlineSearch');
  const headerSearchForm = document.getElementById('HeaderSearchForm');
  const headerSearchInput = document.getElementById('HeaderSearchInput');

  const cartDrawer = document.getElementById('CartDrawer');
  const cartOverlay = document.getElementById('CartDrawerOverlay');
  const cartTriggers = document.querySelectorAll('.js-cart-trigger');
  const cartCloseBtn = document.getElementById('CartDrawerClose');
  const cartItemsContainer = document.getElementById('CartDrawerItems');
  const cartSubtotalEl = document.getElementById('CartSubtotalVal');
  const cartBubbleEls = document.querySelectorAll('.cart-bubble');
  const wishlistBadgeEls = document.querySelectorAll('.wishlist-bubble');
  const thresholdBarFill = document.getElementById('ThresholdBarFill');
  const thresholdMsg = document.getElementById('ThresholdMsg');
  const primaryCheckoutBtn = document.getElementById('PrimaryCheckoutBtn');

  const searchModal = document.getElementById('SearchModalOverlay');
  const searchInput = document.getElementById('SearchInputField');
  const searchResultsContainer = document.getElementById('SearchResultsList');
  const searchCloseBtn = document.getElementById('SearchCloseBtn');
  const pdpModal = document.getElementById('PdpModalOverlay');
  const pdpCloseBtn = document.getElementById('PdpModalClose');

  function getSelectedVariant(product) {
    if (!product.variants || !product.variants.length) return null;
    const idx = StoreState.selectedVariantByProduct[product.id] || 0;
    return product.variants[idx] || product.variants[0];
  }

  function getActiveImage(product) {
    const v = getSelectedVariant(product);
    return v ? v.image : product.image;
  }

  function getActiveImages(product) {
    const v = getSelectedVariant(product);
    return v ? v.images : product.images;
  }

  // Build Single Clean Product Card (Color Swatches + Direct Add to Cart & Buy Now)
  function buildProductCardHtml(p) {
    const discountPct = Math.round(((p.mrp - p.price) / p.mrp) * 100);
    const saveAmount = p.mrp - p.price;
    const selectedIdx = StoreState.selectedVariantByProduct[p.id] || 0;
    const activeImg = getActiveImage(p);
    const selectedVar = getSelectedVariant(p);
    const isLiked = StoreState.wishlist.has(p.id);

    let colorPickerHtml = '';
    if (p.variants && p.variants.length) {
      const swatches = p.variants.map((v, i) => `
        <button type="button"
                class="color-swatch-btn ${i === selectedIdx ? 'active' : ''}"
                style="background-color: ${v.hex};"
                title="${v.name}"
                aria-label="Select color ${v.name}"
                onclick="event.stopPropagation(); window.selectCardVariant('${p.id}', ${i});"></button>
      `).join('');

      colorPickerHtml = `
        <div class="color-picker-wrap">
          <span class="color-selected-label">Color: <strong id="CardColorName_${p.id}">${selectedVar.name}</strong></span>
          <div class="color-swatches-row" id="CardSwatches_${p.id}">
            ${swatches}
          </div>
        </div>
      `;
    }

    return `
      <div class="product-card" data-kind="${p.category}" data-product-id="${p.id}">
        <button type="button" class="product-media-wrap" onclick="window.openProductModal('${p.id}')">
          <div class="product-badges">
            <span class="badge-discount">-${discountPct}%</span>
          </div>
          <img id="CardImg_${p.id}" src="${preview(activeImg)}" data-original="${activeImg}" decoding="async" alt="${p.title}" class="product-img" loading="lazy">
          ${matchMedia('(hover:hover)').matches && getActiveImages(p)[1] ? `<img class="second" loading="lazy" src="${preview(getActiveImages(p)[1].src)}" data-original="${getActiveImages(p)[1].src}" decoding="async" fetchpriority="low" alt="">` : ''}
          <span class="product-quick-view-pill">Quick view</span>
        </button>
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
          ${colorPickerHtml}
          <div class="delivery-snippet">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="1" y="3" width="15" height="13"></rect>
              <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon>
              <circle cx="5.5" cy="18.5" r="2.5"></circle>
              <circle cx="18.5" cy="18.5" r="2.5"></circle>
            </svg>
            <span>3–4 Days • COD Available</span>
          </div>
          <div class="stepper"><button aria-label="Decrease quantity" onclick="this.nextElementSibling.stepDown()">−</button><input type="number" aria-label="Quantity" min="1" max="99" value="1" readonly><button aria-label="Increase quantity" onclick="this.previousElementSibling.stepUp()">+</button></div>
          <div class="card-actions-row">
            <button type="button" class="btn-card-cart" onclick="window.addToCartById('${p.id}', +this.closest('.product-card').querySelector('input').value)">Add to Cart</button>
            <button type="button" class="btn-card-buy" onclick="window.buyNowById('${p.id}', +this.closest('.product-card').querySelector('input').value)">Buy Now</button>
          </div>
          <button type="button"
                  class="btn-card-wishlist ${isLiked ? 'liked' : ''}"
                  data-wishlist-id="${p.id}"
                  onclick="event.stopPropagation(); window.toggleWishlist('${p.id}');">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="${isLiked ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
            <span>${isLiked ? 'Added to Wishlist' : 'Add to Wishlist'}</span>
          </button>
        </div>
      </div>
    `;
  }

  // Select Color Variant on Card
  window.selectCardVariant = function (productId, variantIdx) {
    const product = CrochetCatalog.find(p => p.id === productId);
    if (!product || !product.variants || !product.variants[variantIdx]) return;

    StoreState.selectedVariantByProduct[productId] = variantIdx;
    const chosen = product.variants[variantIdx];

    const imgEl = document.getElementById(`CardImg_${productId}`);
    if (imgEl) {
      imgEl.dataset.original = chosen.image;
      imgEl.src = preview(chosen.image);
      const second = imgEl.parentElement.querySelector('.second');
      if (second) {
        second.dataset.original = chosen.images[1].src;
        second.src = preview(chosen.images[1].src);
      }
    }

    const labelEl = document.getElementById(`CardColorName_${productId}`);
    if (labelEl) labelEl.textContent = chosen.name;

    const swatchesWrap = document.getElementById(`CardSwatches_${productId}`);
    if (swatchesWrap) {
      swatchesWrap.querySelectorAll('.color-swatch-btn').forEach((btn, i) => {
        btn.classList.toggle('active', i === variantIdx);
      });
    }
  };

  // Render Organized Category Shelves (Clean Multi-Row Grids, No Horizontal Scrolling)
  function renderCatalogGrid() {
    if (!productGridEl) return;

    const cleanQuery = (StoreState.activeQuery || '').toLowerCase().trim();
    let items = CrochetCatalog.filter(p => {
      const matchesCat = StoreState.activeCategory === 'All' || p.category === StoreState.activeCategory || groups[StoreState.activeCategory]?.includes(p.id);
      const matchesQuery = !cleanQuery ||
        p.title.toLowerCase().includes(cleanQuery) ||
        p.category.toLowerCase().includes(cleanQuery) ||
        p.description.toLowerCase().includes(cleanQuery) ||
        (p.variants && p.variants.some(v => v.name.toLowerCase().includes(cleanQuery)));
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
      catalogCountEl.textContent = `Showing ${items.length} of ${CrochetCatalog.length} products`;
    }

    if (items.length === 0) {
      productGridEl.innerHTML = `
        <div style="text-align:center; padding: 3rem 1rem; border: 1px solid var(--color-border); border-radius: var(--radius-md); background: #FAFAFA;">
          <p style="font-weight: 700; color: var(--color-primary); margin-bottom: 6px;">No matching crochet items found</p>
          <p style="font-size: 0.85rem; color: var(--color-text-muted); margin-bottom: 16px;">Try clearing your search or selecting All Categories.</p>
          <button type="button" class="btn-primary" onclick="window.resetCatalogFilters()">Reset Filters</button>
        </div>
      `;
      return;
    }

    const useShelves = StoreState.activeCategory === 'All' && StoreState.activeSort === 'featured' && !cleanQuery;
    if (useShelves) {
      productGridEl.innerHTML = CATEGORY_ORDER.map(catName => {
        const shelfItems = items.filter(p => p.category === catName);
        if (!shelfItems.length) return '';

        return `
          <div class="catalog-shelf">
            <div class="catalog-shelf-header">
              <div class="catalog-shelf-title-wrap">
                <h3 class="catalog-shelf-title">${catName}</h3>
                <span class="catalog-shelf-count">${shelfItems.length} ${shelfItems.length === 1 ? 'item' : 'items'}</span>
              </div>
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
    if (headerSearchInput) headerSearchInput.value = '';
    if (sortSelect) sortSelect.value = 'featured';
    filterBtns.forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-category') === 'All');
    });
    renderCatalogGrid();
  };

  // Amazon-Style Product Detail Gallery Modal (With Color Picker & Normal Buy Now)
  window.openProductModal = function (productId) {
    const product = CrochetCatalog.find(p => p.id === productId);
    if (!product || !pdpModal) return;

    StoreState.activePdpProduct = product;
    StoreState.pdpQty = 1;

    const discountPct = Math.round(((product.mrp - product.price) / product.mrp) * 100);
    const saveAmount = product.mrp - product.price;
    const isLiked = StoreState.wishlist.has(product.id);
    const activeImages = getActiveImages(product);
    const selectedIdx = StoreState.selectedVariantByProduct[product.id] || 0;
    const selectedVar = getSelectedVariant(product);

    const thumbsHtml = activeImages.map((imgObj, idx) => `
      <button type="button"
              class="pdp-thumb-btn ${idx === 0 ? 'active' : ''}"
              onclick="window.selectPdpImage(${idx})"
              onmouseenter="window.selectPdpImage(${idx})"
              title="${imgObj.label}"
              data-thumb-idx="${idx}">
        <img src="${preview(imgObj.src)}" data-original="${imgObj.src}" decoding="async" fetchpriority="low" alt="${product.title} - ${imgObj.label}">
      </button>
    `).join('');

    let pdpColorHtml = '';
    if (product.variants && product.variants.length) {
      const swatches = product.variants.map((v, i) => `
        <button type="button"
                class="color-swatch-btn ${i === selectedIdx ? 'active' : ''}"
                style="background-color: ${v.hex}; width: 28px; height: 28px;"
                title="${v.name}"
                onclick="window.selectPdpVariant('${product.id}', ${i})"></button>
      `).join('');
      pdpColorHtml = `
        <div class="color-picker-wrap" style="margin: 12px 0;">
          <span class="color-selected-label" style="font-size:0.82rem;">Select Color: <strong id="PdpColorLabel">${selectedVar.name}</strong></span>
          <div class="color-swatches-row" id="PdpSwatches">${swatches}</div>
        </div>
      `;
    }

    const bodyEl = document.getElementById('PdpModalBody');
    bodyEl.innerHTML = `
      <div class="pdp-modal-grid">
        <div class="pdp-gallery-wrap">
          <div class="pdp-thumbs-rail" id="PdpThumbsRail">
            ${thumbsHtml}
          </div>

          <div class="pdp-main-stage">
            <img id="PdpMainImage" src="${activeImages[0].src}" alt="${product.title}">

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

            <span id="PdpViewCaption" class="pdp-view-caption">${activeImages[0].label}</span>
          </div>
        </div>

        <div class="pdp-info-panel">
          <span class="pdp-brand-link">MAA KI KALA • ${product.category}</span>
          <h2 class="pdp-modal-title">${product.title}</h2>

          <div class="product-rating" style="margin-bottom: 4px;">
            <span style="font-weight: 700; font-size: 0.875rem;">${product.rating}</span>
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

          ${pdpColorHtml}

          <p style="font-size: 0.875rem; color: var(--color-text-muted); line-height: 1.6;">
            ${product.description}
          </p>

          <ul class="pdp-highlights-list">
            <li>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
              <span>100% Handcrafted using soft, colorfast milk cotton yarn</span>
            </li>
            <li>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
              <span>Woven by Indian mother artisans • Dispatched within 48 hours</span>
            </li>
          </ul>

          <div class="pdp-qty-row">
            <span style="font-size: 0.8125rem; font-weight: 700;">Quantity:</span>
            <div class="cart-qty-control">
              <button type="button" class="qty-btn" onclick="window.updatePdpQty(-1)">−</button>
              <span id="PdpQtyVal" class="qty-val">1</span>
              <button type="button" class="qty-btn" onclick="window.updatePdpQty(1)">+</button>
            </div>
            <span style="font-size: 0.75rem; font-weight: 600; color: var(--color-accent-green);">In Stock</span>
          </div>

          <div class="pdp-buy-actions">
            <button type="button" class="btn-secondary" style="width: 100%;" onclick="window.addPdpProductToCart()">
              Add to Cart
            </button>
            <button type="button" class="btn-primary" style="width: 100%;" onclick="window.buyPdpNow('${product.id}')">
              Buy Now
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

    pdpModal.querySelector('.pdp-modal-container').scrollTop = 0;
    pdpModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  window.selectPdpVariant = function (productId, variantIdx) {
    window.selectCardVariant(productId, variantIdx);
    const product = CrochetCatalog.find(p => p.id === productId);
    if (!product || !product.variants || !product.variants[variantIdx]) return;
    const chosen = product.variants[variantIdx];

    const labelEl = document.getElementById('PdpColorLabel');
    if (labelEl) labelEl.textContent = chosen.name;

    const swatches = document.getElementById('PdpSwatches');
    if (swatches) {
      swatches.querySelectorAll('.color-swatch-btn').forEach((btn, i) => {
        btn.classList.toggle('active', i === variantIdx);
      });
    }

    const rail = document.getElementById('PdpThumbsRail');
    if (rail) {
      rail.innerHTML = chosen.images.map((imgObj, idx) => `
        <button type="button"
                class="pdp-thumb-btn ${idx === 0 ? 'active' : ''}"
                onclick="window.selectPdpImage(${idx})"
                onmouseenter="window.selectPdpImage(${idx})"
                title="${imgObj.label}"
                data-thumb-idx="${idx}">
          <img src="${preview(imgObj.src)}" data-original="${imgObj.src}" decoding="async" fetchpriority="low" alt="${product.title} - ${imgObj.label}">
        </button>
      `).join('');
    }
    window.selectPdpImage(0);
  };

  window.closeProductModal = function () {
    if (pdpModal) {
      pdpModal.classList.remove('active');
      document.body.style.overflow = '';
    }
  };

  window.selectPdpImage = function (idx) {
    const product = StoreState.activePdpProduct;
    if (!product) return;
    const imgs = getActiveImages(product);
    if (!imgs[idx]) return;

    const mainImg = document.getElementById('PdpMainImage');
    const caption = document.getElementById('PdpViewCaption');
    if (mainImg && mainImg.getAttribute('src') !== imgs[idx].src) {
      mainImg.src = imgs[idx].src;
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
        mainImg.animate([{ opacity: 0.5, transform: 'translateX(8px)' }, { opacity: 1, transform: 'none' }], 210);
      }
    }
    if (caption) caption.textContent = imgs[idx].label;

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
    const v = getSelectedVariant(product);
    window.addToCart({
      id: v ? `${product.id}--${v.name}` : product.id,
      title: v ? `${product.title} (${v.name})` : product.title,
      price: product.price,
      mrp: product.mrp,
      image: getActiveImage(product),
      category: product.category,
      quantity: StoreState.pdpQty
    });
    window.closeProductModal();
  };

  window.buyPdpNow = function (productId) {
    const product = CrochetCatalog.find(p => p.id === productId);
    if (!product) return;
    const v = getSelectedVariant(product);
    const qty = StoreState.pdpQty || 1;
    const total = product.price * qty;
    const summaryLabel = `${qty}x ${product.title}${v ? ' (' + v.name + ')' : ''}`;
    window.closeProductModal();
    showCheckoutModal(total, summaryLabel);
  };

  window.buyNowById = function (productId, quantity = 1) {
    const product = CrochetCatalog.find(p => p.id === productId);
    if (!product) return;
    const v = getSelectedVariant(product);
    const summaryLabel = `${quantity}x ${product.title}${v ? ' (' + v.name + ')' : ''}`;
    showCheckoutModal(product.price * quantity, summaryLabel);
  };

  function showStoreToast(msg) {
    if (!document || !document.body) return;
    const prev = document.getElementById('StoreToastBanner');
    if (prev) prev.remove();
    const toast = document.createElement('div');
    toast.id = 'StoreToastBanner';
    toast.className = 'store-toast';
    toast.innerHTML = `
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
      <span>${msg}</span>
    `;
    document.body.appendChild(toast);
    setTimeout(() => {
      if (toast && toast.remove) toast.remove();
    }, 2000);
  }

  window.toggleWishlist = function (productId) {
    if (StoreState.wishlist.has(productId)) {
      StoreState.wishlist.delete(productId);
      showStoreToast('Removed from Wishlist');
    } else {
      StoreState.wishlist.add(productId);
      showStoreToast('Added to Wishlist');
    }
    saveStoredWishlist();
    wishlistBadgeEls.forEach(b => { b.textContent = StoreState.wishlist.size; });

    const liked = StoreState.wishlist.has(productId);
    document.querySelectorAll(`[data-wishlist-id="${productId}"]`).forEach(cardBtn => {
      cardBtn.classList.toggle('liked', liked);
      const svg = cardBtn.querySelector('svg');
      if (svg) svg.setAttribute('fill', liked ? 'currentColor' : 'none');
      const label = cardBtn.querySelector('span');
      if (label) label.textContent = liked ? 'Added to Wishlist' : 'Add to Wishlist';
    });

    const pdpBtn = document.getElementById('PdpWishlistBtn');
    if (pdpBtn && StoreState.activePdpProduct && StoreState.activePdpProduct.id === productId) {
      pdpBtn.classList.toggle('liked', liked);
      const svg = pdpBtn.querySelector('svg');
      if (svg) svg.setAttribute('fill', liked ? 'currentColor' : 'none');
    }
  };

  window.openWishlistModal = function () {
    const items = CrochetCatalog.filter(p => StoreState.wishlist.has(p.id));
    if (items.length === 0) {
      alert('Your Wish List is currently empty. Click the heart icon on any product to save it!');
      return;
    }
    if (searchModal && searchResultsContainer) {
      searchModal.classList.add('active');
      document.body.style.overflow = 'hidden';
      if (searchInput) searchInput.value = 'Wish List (' + items.length + ')';
      searchResultsContainer.innerHTML = items.map(p => `
        <div class="search-result-row" onclick="window.closeSearchModal(); window.openProductModal('${p.id}');">
          <img src="${preview(getActiveImage(p))}" data-original="${getActiveImage(p)}" loading="lazy" alt="${p.title}" class="search-result-img">
          <div class="search-result-info">
            <div class="search-result-title">${p.title}</div>
            <div style="font-size: 0.75rem; color: var(--color-text-muted);">${p.category}</div>
          </div>
          <div class="search-result-price">₹${p.price}</div>
        </div>
      `).join('');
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

  window.filterCatalogByCategory = function (category) {
    StoreState.activeCategory = category;
    const subset = document.getElementById('subset');
    if (subset) {
      subset.hidden = !groups[category];
      subset.textContent = category;
      subset.dataset.category = category;
    }
    StoreState.activeQuery = '';
    if (inlineSearchInput) inlineSearchInput.value = '';
    filterBtns.forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-category') === category);
    });
    renderCatalogGrid();
    const section = document.getElementById('featured-products');
    if (section) section.scrollIntoView({ behavior: 'instant' });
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

    if (thresholdBarFill) thresholdBarFill.style.width = percentage + '%';

    if (thresholdMsg) {
      if (subtotal === 0) {
        thresholdMsg.innerHTML = 'Add ₹499 more to unlock a <strong>Complimentary Blessing Card</strong>';
      } else if (subtotal < StoreState.tiers.tier1) {
        thresholdMsg.innerHTML = `Add <strong>₹${StoreState.tiers.tier1 - subtotal}</strong> more to unlock a <strong>Complimentary Blessing Card</strong>`;
      } else if (subtotal < StoreState.tiers.tier2) {
        thresholdMsg.innerHTML = `Add <strong>₹${StoreState.tiers.tier2 - subtotal}</strong> more for a <strong>Free Crochet Daisy Keychain & Free Express Shipping</strong>`;
      } else if (subtotal < StoreState.tiers.tier3) {
        thresholdMsg.innerHTML = `Add <strong>₹${StoreState.tiers.tier3 - subtotal}</strong> more for <strong>Complimentary Luxury Box Packaging</strong>`;
      } else {
        thresholdMsg.innerHTML = `<strong>Complimentary Keychain, Packaging & Free Delivery Unlocked</strong>`;
      }
    }

    document.querySelectorAll('.tier-item').forEach(el => {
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
          <div style="font-size: 0.95rem; font-weight: 700; color: var(--color-primary); margin-bottom: 6px;">Your cart is empty</div>
          <p style="font-size: 0.8125rem; margin-bottom: 24px;">Explore our flower pots, bouquets, and handcrafted keychains.</p>
          <button class="btn-primary" onclick="window.closeCartDrawer();" style="padding: 10px 24px; font-size: 0.8125rem;">Continue Shopping</button>
        </div>
      `;
      if (cartSubtotalEl) cartSubtotalEl.textContent = '₹0.00';
      updateThresholdBar();
      return;
    }

    cartItemsContainer.innerHTML = StoreState.cart.map((item, index) => `
      <div class="cart-item-row" data-item-id="${item.id}">
        <img ${cartDrawer?.classList.contains('active') ? `src="${preview(item.image)}" data-original="${item.image}"` : ''} alt="${item.title}" class="cart-item-img">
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
    `).join('');

    if (cartSubtotalEl) cartSubtotalEl.textContent = '₹' + getSubtotal().toLocaleString('en-IN');
    updateThresholdBar();
  }

  window.addToCart = function (product) {
    window.flyToBag?.(preview(product.image));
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
    renderCart();
    showStoreToast(`Added "${product.title}" to cart`);
  };

  window.addToCartById = function (productId, quantity = 1) {
    const p = CrochetCatalog.find(item => item.id === productId);
    if (!p) return;
    const v = getSelectedVariant(p);
    window.addToCart({
      quantity,
      id: v ? `${p.id}--${v.name}` : p.id,
      title: v ? `${p.title} (${v.name})` : p.title,
      price: p.price,
      mrp: p.mrp,
      image: getActiveImage(p),
      category: p.category
    });
  };

  window.closeCartDrawer = closeCart;

  // Search Modal
  function openSearch(initialQuery) {
    if (searchModal) {
      searchModal.classList.add('active');
      document.body.style.overflow = 'hidden';
      if (searchInput) {
        searchInput.value = initialQuery || '';
        searchInput.focus();
        renderSearchResults(initialQuery || '');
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
        (p.variants && p.variants.some(v => v.name.toLowerCase().includes(cleanQuery)))
      );
    }

    if (matched.length === 0) {
      searchResultsContainer.innerHTML = `
        <div style="text-align: center; padding: 24px; color: var(--color-text-muted); font-size: 0.875rem;">
          No crochet creations found matching "${query}". Try searching for <strong>Sunflower</strong>, <strong>Bouquet</strong>, <strong>Star</strong>, or <strong>Panda</strong>.
        </div>
      `;
      return;
    }

    searchResultsContainer.innerHTML = matched.map(p => `
      <div class="search-result-row" onclick="window.closeSearchModal(); window.openProductModal('${p.id}');">
        <img src="${preview(getActiveImage(p))}" data-original="${getActiveImage(p)}" loading="lazy" alt="${p.title}" class="search-result-img">
        <div class="search-result-info">
          <div class="search-result-title">${p.title}</div>
          <div style="font-size: 0.75rem; color: var(--color-text-muted);">${p.category}${p.variants ? ` • ${p.variants.length} colors` : ''}</div>
        </div>
        <div style="text-align: right; display: flex; align-items: center; gap: 8px;">
          <div class="search-result-price">₹${p.price}</div>
          <button type="button" onclick="event.stopPropagation(); window.addToCartById('${p.id}'); window.closeSearchModal();" style="font-size: 0.6875rem; font-weight: 700; color: var(--color-primary); background: #F0F0F0; border: none; padding: 5px 10px; border-radius: 4px; cursor: pointer;">+ Cart</button>
        </div>
      </div>
    `).join('');
  }

  window.closeSearchModal = closeSearch;
  window.triggerSearchTag = function (tag) {
    openSearch(tag);
  };

  // Normal Standard Checkout Modal
  function showCheckoutModal(amount, summaryText) {
    const existing = document.getElementById('NormalCheckoutModal');
    if (existing) existing.remove();

    const modalHtml = `
      <div id="NormalCheckoutModal" style="position:fixed; inset:0; background:rgba(0,0,0,0.55); z-index:999; display:flex; align-items:center; justify-content:center; padding:16px;">
        <div style="background:#FFFFFF; border-radius:12px; max-width:440px; width:100%; padding:24px; box-shadow:var(--shadow-lg); position:relative; font-family:var(--font-family); max-height:92vh; overflow-y:auto;">
          <button id="CheckoutModalClose" style="position:absolute; top:16px; right:16px; background:none; border:none; font-size:1.1rem; cursor:pointer; color:#666;">✕</button>
          
          <h3 style="font-weight:800; color:var(--color-primary); font-size:1.15rem; margin-bottom:4px;">Checkout</h3>
          <p style="font-size:0.8125rem; color:var(--color-text-muted); margin-bottom:16px;">${summaryText || 'Your MAA KI KALA Order'}</p>

          <div style="margin-bottom:12px;">
            <label style="font-size:0.72rem; font-weight:700; text-transform:uppercase; display:block; margin-bottom:4px;">Full Name</label>
            <input type="text" id="ChkName" placeholder="Recipient full name" style="width:100%; padding:9px 12px; border:1px solid #DCDCDC; border-radius:6px; font-size:0.875rem;">
          </div>

          <div style="margin-bottom:12px;">
            <label style="font-size:0.72rem; font-weight:700; text-transform:uppercase; display:block; margin-bottom:4px;">Mobile Number</label>
            <input type="tel" id="ChkPhone" placeholder="+91 98765 43210" style="width:100%; padding:9px 12px; border:1px solid #DCDCDC; border-radius:6px; font-size:0.875rem;">
          </div>

          <div style="margin-bottom:14px;">
            <label style="font-size:0.72rem; font-weight:700; text-transform:uppercase; display:block; margin-bottom:4px;">Delivery Address & PIN Code</label>
            <textarea id="ChkAddr" rows="2" placeholder="House / Flat, Street, City, PIN Code" style="width:100%; padding:9px 12px; border:1px solid #DCDCDC; border-radius:6px; font-size:0.875rem;"></textarea>
          </div>

          <div style="margin-bottom:16px;">
            <label style="font-size:0.72rem; font-weight:700; text-transform:uppercase; display:block; margin-bottom:6px;">Payment Method</label>
            <div style="display:flex; gap:10px;">
              <label style="flex:1; border:1px solid var(--color-primary); background:#FAFAFA; padding:10px; border-radius:6px; font-size:0.8125rem; font-weight:700; display:flex; align-items:center; gap:6px; cursor:pointer;">
                <input type="radio" name="payMethod" checked> UPI / Card
              </label>
              <label style="flex:1; border:1px solid #E0E0E0; padding:10px; border-radius:6px; font-size:0.8125rem; font-weight:600; display:flex; align-items:center; gap:6px; cursor:pointer;">
                <input type="radio" name="payMethod"> Cash on Delivery
              </label>
            </div>
          </div>

          <div style="border-top:1px solid #EEEEEE; padding-top:12px; margin-bottom:14px; display:flex; justify-content:space-between; align-items:center;">
            <span style="font-weight:600; color:var(--color-text-muted); font-size:0.875rem;">Total Payable</span>
            <span style="font-weight:800; font-size:1.25rem; color:var(--color-primary);">₹${amount.toLocaleString('en-IN')}</span>
          </div>

          <button id="CheckoutConfirmBtn" class="btn-primary" style="width:100%; justify-content:center;">
            Place Order
          </button>
        </div>
      </div>
    `;

    document.body.insertAdjacentHTML('beforeend', modalHtml);
    const modal = document.getElementById('NormalCheckoutModal');
    const closeBtn = document.getElementById('CheckoutModalClose');
    const confirmBtn = document.getElementById('CheckoutConfirmBtn');

    closeBtn.addEventListener('click', () => modal.remove());
    confirmBtn.addEventListener('click', () => {
      confirmBtn.textContent = 'Placing order...';
      confirmBtn.disabled = true;
      setTimeout(() => {
        modal.innerHTML = `
          <div style="background:#FFFFFF; border-radius:12px; max-width:400px; width:100%; padding:36px 24px; text-align:center; font-family:var(--font-family);">
            <div style="width:48px; height:48px; border-radius:50%; background:var(--color-accent-green-bg); color:var(--color-accent-green); display:flex; align-items:center; justify-content:center; margin:0 auto 16px;">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
            </div>
            <h3 style="font-size:1.35rem; font-weight:800; margin-bottom:8px;">Order Confirmed</h3>
            <p style="font-size:0.875rem; color:var(--color-text-muted); margin-bottom:20px; line-height:1.5;">
              Order #MKK-${Math.floor(100000 + Math.random() * 900000)} has been placed.<br>
              Our artisan mothers have begun preparing your pieces with care.
            </p>
            <div style="background:#FAFAFA; border:1px solid #EEEEEE; padding:12px; border-radius:6px; font-size:0.8125rem; font-weight:600; color:var(--color-accent-green); margin-bottom:20px;">
              Dispatching within 48 Hours • PAN India Tracking
            </div>
            <button onclick="document.getElementById('NormalCheckoutModal').remove(); window.closeCartDrawer();" class="btn-primary" style="width:100%; justify-content:center;">Continue Shopping</button>
          </div>
        `;
        StoreState.cart = [];
        renderCart();
      }, 900);
    });
  }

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
    const dateStr = d.toLocaleDateString('en-IN', { weekday: 'short', month: 'short', day: 'numeric' });

    result.className = 'pincode-result success';
    result.innerHTML = `
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
      <span>Express Delivery available to <strong>${pin}</strong> by <strong>${dateStr}</strong> (Cash on Delivery Available)</span>
    `;
    result.style.display = 'flex';
  };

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
    document.querySelectorAll('.bundle-checkbox:checked').forEach(cb => {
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

  if (headerSearchForm) {
    headerSearchForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const q = headerSearchInput ? headerSearchInput.value.trim() : '';
      openSearch(q);
    });
  }

  if (cartTriggers) cartTriggers.forEach(btn => btn.addEventListener('click', openCart));
  if (cartCloseBtn) cartCloseBtn.addEventListener('click', closeCart);
  if (cartOverlay) cartOverlay.addEventListener('click', closeCart);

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
        StoreState.cart[parseInt(plusBtn.dataset.index, 10)].quantity += 1;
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
        StoreState.cart.splice(parseInt(removeBtn.dataset.index, 10), 1);
        renderCart();
      }
    });
  }

  if (primaryCheckoutBtn) {
    primaryCheckoutBtn.addEventListener('click', function () {
      const subtotal = getSubtotal();
      if (subtotal === 0) {
        alert('Please add items to your cart first.');
        return;
      }
      showCheckoutModal(subtotal, `${getTotalItems()} item(s) in your cart`);
    });
  }

  function registerWebMcpTools() {
    if (typeof navigator === 'undefined' || !navigator.modelContext || typeof navigator.modelContext.registerTool !== 'function') {
      return;
    }
    const tools = [
      {
        name: 'search_crochet_products',
        description: 'Search MAA KI KALA handcrafted crochet products (Flower Pots, Bouquets, Keychains).',
        inputSchema: {
          type: 'object',
          properties: {
            query: { type: 'string', description: 'Search keyword' },
            category: { type: 'string', description: 'Category: Flower Pots, Bouquets, or Keychains' }
          }
        },
        execute: async function (args) {
          const q = ((args && args.query) || '').toLowerCase().trim();
          const cat = ((args && args.category) || '').toLowerCase().trim();
          const matches = CrochetCatalog.filter(p =>
            (!q || p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)) &&
            (!cat || p.category.toLowerCase() === cat)
          ).map(p => ({ id: p.id, title: p.title, category: p.category, priceINR: p.price, mrpINR: p.mrp, colors: p.variants ? p.variants.map(v => v.name) : [] }));
          return { content: [{ type: 'text', text: JSON.stringify(matches) }] };
        }
      },
      {
        name: 'get_product_details',
        description: 'Get details, pricing, available colors, and studio images for a product.',
        inputSchema: { type: 'object', properties: { productId: { type: 'string' } }, required: ['productId'] },
        execute: async function (args) {
          const p = CrochetCatalog.find(item => item.id === (args && args.productId));
          return { content: [{ type: 'text', text: JSON.stringify(p || { error: 'Not found' }) }] };
        }
      },
      {
        name: 'add_to_gifting_basket',
        description: 'Add a product to the shopping cart.',
        inputSchema: { type: 'object', properties: { productId: { type: 'string' }, quantity: { type: 'number' } }, required: ['productId'] },
        execute: async function (args) {
          const p = CrochetCatalog.find(item => item.id === (args && args.productId));
          if (!p) return { content: [{ type: 'text', text: JSON.stringify({ error: 'Not found' }) }] };
          window.addToCart({ id: p.id, title: p.title, price: p.price, mrp: p.mrp, image: p.image, category: p.category, quantity: (args && args.quantity) || 1 });
          return { content: [{ type: 'text', text: JSON.stringify({ added: p.title, subtotalINR: getSubtotal(), totalItems: getTotalItems() }) }] };
        }
      },
      {
        name: 'check_pincode_delivery',
        description: 'Check estimated delivery and COD availability for a 6-digit Indian PIN code.',
        inputSchema: { type: 'object', properties: { pincode: { type: 'string' } }, required: ['pincode'] },
        execute: async function (args) {
          const pin = String((args && args.pincode) || '').trim();
          if (!/^\d{6}$/.test(pin)) return { content: [{ type: 'text', text: JSON.stringify({ valid: false }) }] };
          const d = new Date(); d.setDate(d.getDate() + 3);
          return { content: [{ type: 'text', text: JSON.stringify({ valid: true, pincode: pin, estimatedDelivery: d.toDateString(), codAvailable: true }) }] };
        }
      }
    ];
    tools.forEach(tool => { try { navigator.modelContext.registerTool(tool); } catch (e) {} });
  }

  window.MaaKiKalaCatalog = CrochetCatalog;

  function initStore() {
    try {
      const params = new URLSearchParams(window.location.search || '');
      const catParam = params.get('category');
      if (catParam && (catParam === 'All' || CATEGORY_ORDER.includes(catParam))) {
        StoreState.activeCategory = catParam;
        filterBtns.forEach(btn => {
          btn.classList.toggle('active', btn.getAttribute('data-category') === catParam);
        });
      }
    } catch (e) {}
    wishlistBadgeEls.forEach(b => { b.textContent = StoreState.wishlist.size; });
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
