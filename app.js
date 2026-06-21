/* ==========================================================================
   NK MUSHROOMS - SPA ENGINE & STATE CONTROLLER
   ========================================================================== */

// 1. Data Models and Store
const INITIAL_PRODUCTS = [
  {
    id: 1,
    name: "Fresh Oyster Mushrooms (250g Pack)",
    category: "fresh",
    weight: "250g Pack",
    price: 99,
    image: "images/mushroom_pack.png",
    tag: "Fresh Harvest",
    description: "Our signature fresh white oyster mushrooms, harvested daily. Delicate, mild, and savory. Perfect for stir-fries, soups, and everyday cooking.",
    nutrition: ["Protein: 3.3g", "Fiber: 2.3g", "Fat: 0.4g", "Calories: 28 kcal", "Rich in Vitamin D & Potassium"],
    uses: "Excellent in dry pepper fry, scrambled eggs, gravies, and noodle stir-fries.",
    storage: "Store in a breathable paper bag in the refrigerator crisper drawer. Consume within 5-7 days."
  },
  {
    id: 2,
    name: "Fresh Oyster Mushrooms (500g Pack)",
    category: "fresh",
    weight: "500g Pack",
    price: 179,
    image: "images/mushroom_pack.png",
    tag: "Popular Choice",
    description: "A larger pack of fresh oyster mushrooms for mushroom-loving families. Nutrient-rich and picked fresh at sunrise.",
    nutrition: ["Protein: 6.6g", "Fiber: 4.6g", "Fat: 0.8g", "Calories: 56 kcal", "High Selenium & Beta-Glucans"],
    uses: "Great for making a hearty batch of mushroom biryani, curries, or roasting with olive oil.",
    storage: "Refrigerate in a paper bag. Do not pack tightly. Keep dry. Good for 5-7 days."
  },
  {
    id: 3,
    name: "Fresh Oyster Mushrooms (1kg Pack)",
    category: "fresh",
    weight: "1kg Pack",
    price: 299,
    image: "images/oyster_hero.png",
    tag: "Value Pack",
    description: "One kilogram of premium grade-A oyster mushroom clusters. Specially packed in ventilated cardboard boxes for maximum shelf life.",
    nutrition: ["Protein: 13.2g", "Fiber: 9.2g", "Fat: 1.6g", "Calories: 112 kcal", "Immunity Strengthening Superfood"],
    uses: "Perfect for hotel kitchens, meal prepping, or dehydrating to make custom mushroom powders.",
    storage: "Keep in a cool ventilated spot or spread in the refrigerator crisper. Keep dry. Good for 5-7 days."
  },
  {
    id: 7,
    name: "Fresh Oyster Mushrooms (2kg Pack)",
    category: "fresh",
    weight: "2kg Pack",
    price: 549,
    image: "images/oyster_hero.png",
    tag: "Best for Families",
    description: "Two kilograms of farm-fresh oyster mushrooms — ideal for large families, small restaurants, or batch meal prep. Harvested and packed same day.",
    nutrition: ["Protein: 26.4g", "Fiber: 18.4g", "Fat: 3.2g", "Calories: 224 kcal", "Rich in B-vitamins & Antioxidants"],
    uses: "Great for curries, gravies, dry fry, and semi-dry dishes. Cook in large batches and refrigerate.",
    storage: "Spread in refrigerator crisper. Keep in paper bag. Consume within 5-7 days."
  },
  {
    id: 8,
    name: "Fresh Oyster Mushrooms (3kg Pack)",
    category: "fresh",
    weight: "3kg Pack",
    price: 799,
    image: "images/oyster_hero.png",
    tag: "Catering Pack",
    description: "Three kilograms of fresh oyster mushrooms — ideal for small hotels, cloud kitchens, and weekly family stocking. Farm-dispatched on the same day.",
    nutrition: ["Protein: 39.6g", "Fiber: 27.6g", "Fat: 4.8g", "Calories: 336 kcal", "Zero Cholesterol Superfood"],
    uses: "Bulk cooking for catering events, restaurant starters, mushroom stew, or dehydration.",
    storage: "Spread in shallow trays in refrigerator. Use within 5-7 days for best freshness."
  },
  {
    id: 4,
    name: "DIY Oyster Mushroom Grow Kit",
    category: "kits",
    weight: "1 Unit (Complete Box)",
    price: 280,
    image: "images/grow_kit.png",
    tag: "Fun & Educational",
    description: "Grow your own fresh oyster mushrooms right on your kitchen counter! Our DIY Grow Kit is fully colonized and includes a mini spray bottle.",
    nutrition: ["Yields 2-3 harvests", "First harvest in 10-14 days", "100% organic substrate", "Fun for kids & plant lovers"],
    uses: "Spray with water twice daily. Place in a humid area away from direct sunlight. Harvest when caps flatten.",
    storage: "Keep in a cool, shaded spot. If not opening immediately, store unopened in a cool room for up to 3 weeks."
  },
  {
    id: 5,
    name: "Commercial Wholesaler Oyster Pack",
    category: "bulk",
    weight: "5kg Commercial Crate",
    price: 1249,
    image: "images/farm_gallery.png",
    tag: "Wholesale Rate",
    description: "High-grade commercial bulk harvest packs suited for supermarkets, restaurants, and catering services. Shipped in cooling crates.",
    nutrition: ["Wholesale price discount", "Uniform cap sizing", "Direct farm dispatch log", "Daily harvest selection"],
    uses: "Ideal bulk ingredient for commercial culinary preparation or packaging under local grocery brands.",
    storage: "Place immediately in cold storage or temperature-controlled rooms (5-8°C)."
  },
  {
    id: 6,
    name: "Reseller Bulk Oyster Pack",
    category: "bulk",
    weight: "10kg Commercial Crate",
    price: 2299,
    image: "images/farm_gallery.png",
    tag: "Best Value Bulk",
    description: "Our largest bulk pack designed for secondary distributors, local vegetable stores, and heavy-use hotel chains.",
    nutrition: ["Deepest volume discount", "Priority same-day dispatch", "Eco-friendly crate packaging", "Grade-A cluster selection"],
    uses: "Commercial cooking, wholesale distribution, or drying/preservation processes.",
    storage: "Store in commercial cold storage. Keep ventilated."
  }
];


const INITIAL_RECIPES = [
  {
    id: "rec-1",
    name: "Oyster Mushroom Pepper Fry",
    time: "20 min",
    servings: "3 Servings",
    image: "images/oyster_hero.png",
    excerpt: "A classic South Indian stir-fry featuring fresh oyster mushrooms, cracked black pepper, curry leaves, and spices.",
    ingredients: [
      "250g Fresh Oyster Mushrooms (shredded)",
      "1 large Onion (finely sliced)",
      "2 Green Chillies (slit)",
      "1 tsp Ginger-Garlic Paste",
      "1.5 tsp Black Pepper Powder (freshly ground)",
      "1 sprig Curry Leaves",
      "1/2 tsp Mustard Seeds",
      "2 tbsp Coconut Oil / Cooking Oil",
      "Salt to taste"
    ],
    steps: [
      "Clean mushrooms and gently shred them into thin strips.",
      "Heat coconut oil in a pan, add mustard seeds and curry leaves. Let them splutter.",
      "Add sliced onions, green chillies, and ginger-garlic paste. Sauté until onions turn translucent.",
      "Add the shredded mushrooms and salt. Do not add water; mushrooms will release moisture.",
      "Cook on medium heat for 7-8 minutes until the water evaporates and mushrooms cook through.",
      "Sprinkle the freshly ground black pepper powder, stir-fry on high heat for 2 minutes until dry and slightly browned. Serve hot with rice or rotis."
    ]
  },
  {
    id: "rec-2",
    name: "Mushroom Biryani (South Indian Style)",
    time: "40 min",
    servings: "4 Servings",
    image: "images/farm_gallery.png",
    excerpt: "An aromatic, one-pot basmati rice dish prepared with clean organic oyster clusters, mint, coriander, and spices.",
    ingredients: [
      "400g Oyster Mushrooms (thickly sliced)",
      "2 cups Basmati Rice (soaked for 20 mins)",
      "1 large Onion (sliced)",
      "2 Tomatoes (chopped)",
      "1/2 cup Mint & Coriander Leaves (chopped)",
      "1 tbsp Biryani Masala",
      "2 tbsp Ghee & Oil mix",
      "Spices: 1 Bay leaf, 2 Cardamom, 1 Cinnamon stick, 3 Cloves",
      "Salt and Water as required"
    ],
    steps: [
      "Heat ghee and oil in a pressure cooker or deep pot. Add whole spices and sauté for 30 seconds.",
      "Add onions and fry until golden brown, then add ginger-garlic paste and tomatoes. Cook until soft.",
      "Stir in mint, coriander leaves, biryani masala, and sliced oyster mushrooms. Sauté for 3 minutes.",
      "Add drained basmati rice and gently toss. Pour 3.5 cups of water and add salt.",
      "Bring to a boil, cover, and cook on low heat for 12 minutes (or 2 whistles in a pressure cooker).",
      "Fluff gently and serve hot with onion raita."
    ]
  },
  {
    id: "rec-3",
    name: "Creamy Oyster Mushroom Soup",
    time: "25 min",
    servings: "2 Servings",
    image: "images/mushroom_pack.png",
    excerpt: "A rich, velvet-textured soup made with mushrooms, garlic, and fresh herbs. Perfect for chilly evenings.",
    ingredients: [
      "200g Fresh Oyster Mushrooms (diced)",
      "2 tbsp Butter",
      "3 cloves Garlic (minced)",
      "1 small Onion (finely chopped)",
      "2 tbsp Whole Wheat Flour / All-purpose Flour",
      "2 cups Vegetable Broth / Water",
      "1/2 cup Milk or Fresh Cream",
      "1/2 tsp Dried Thyme or Oregano",
      "Salt & Black pepper to taste"
    ],
    steps: [
      "Melt butter in a pot. Add minced garlic and chopped onions. Sauté until soft.",
      "Add diced oyster mushrooms and thyme. Cook for 5 minutes until mushrooms are soft and juices release.",
      "Sprinkle flour over mushrooms and stir well for 1 minute to cook the raw flour taste.",
      "Gradually whisk in broth to prevent lumps. Bring to a boil, then simmer on low for 10 minutes.",
      "Stir in milk or cream, adjust salt and pepper, and simmer for another 2 minutes. Garnish with parsley and serve warm."
    ]
  },
  {
    id: "rec-4",
    name: "Chettinad Mushroom Curry",
    time: "35 min",
    servings: "4 Servings",
    image: "images/oyster_hero.png",
    excerpt: "A fiery, spice-rich traditional curry made with freshly roasted coconut masala paste and oyster mushrooms.",
    ingredients: [
      "300g Oyster Mushrooms (halved)",
      "1 Onion (chopped)",
      "1 Tomato (chopped)",
      "1 sprig Curry Leaves",
      "1/2 tsp Fennel Seeds",
      "Masala Paste: 1/2 cup Grated Coconut, 1 tsp Fennel, 1 tsp Cumin, 1 tsp Coriander seeds, 4 Dry Red Chillies, 10 Cashew nuts (roasted and ground with water)"
    ],
    steps: [
      "Dry roast the ingredients for the masala paste and blend into a smooth paste using a little water.",
      "Heat oil in a pan, add fennel seeds, curry leaves, and chopped onions. Cook until light brown.",
      "Add tomatoes and cook until mushy. Add the ground masala paste and sauté for 3 minutes until oil separates.",
      "Add mushrooms and salt, mix well to coat with spices. Pour 1 cup of water and cover.",
      "Cook on medium heat for 8-10 minutes until the curry reaches a thick gravy consistency. Garnish with coriander leaves."
    ]
  }
];

const INITIAL_SUBSCRIBERS = [
  { email: "karthik.tn@gmail.com", date: "2026-06-12", source: "Footer Form" },
  { email: "priya_chef@organicbazaar.in", date: "2026-06-15", source: "Home Section" },
  { email: "nirmal.salem@yahoo.com", date: "2026-06-20", source: "Bulk Order Page" }
];

const INITIAL_ORDERS = [
  {
    id: "NKM-83920",
    customer: "Rajesh Kannan",
    phone: "9845612301",
    email: "rajesh@gmail.com",
    address: "Door 12, Park Road, Adyar, Chennai",
    pincode: "600020",
    district: "chennai",
    payment: "online",
    items: [
      { id: 1, name: "Fresh Oyster Mushrooms (250g Pack)", qty: 2, price: 99 },
      { id: 4, name: "DIY Oyster Mushroom Grow Kit", qty: 1, price: 280 }
    ],
    subtotal: 478,
    delivery: 50,
    discount: 0,
    total: 528,
    status: "delivered",
    date: "2026-06-18",
    history: [
      { status: "ordered", time: "2026-06-18 10:15 AM" },
      { status: "processing", time: "2026-06-18 11:30 AM" },
      { status: "dispatched", time: "2026-06-18 04:00 PM" },
      { status: "delivered", time: "2026-06-19 11:45 AM" }
    ]
  },
  {
    id: "NKM-28471",
    customer: "Dr. Shalini S.",
    phone: "9443298765",
    email: "shalini.s@me.com",
    address: "Flat 4A, Green Meadows, K.P. Road, Madurai",
    pincode: "625001",
    district: "madurai",
    payment: "online",
    items: [
      { id: 2, name: "Fresh Oyster Mushrooms (500g Pack)", qty: 1, price: 179 }
    ],
    subtotal: 179,
    delivery: 80,
    discount: 0,
    total: 259,
    status: "processing",
    date: "2026-06-21",
    history: [
      { status: "ordered", time: "2026-06-21 08:30 AM" },
      { status: "processing", time: "2026-06-21 09:45 AM" }
    ]
  }
];

class AppState {
  constructor() {
    // Always load products fresh from INITIAL_PRODUCTS to pick up price/catalog changes.
    // Cart, wishlist, orders, and subscribers are persisted across sessions.
    this.products = INITIAL_PRODUCTS;
    this.cart = this.loadLocalStorage('nkm_cart', []);
    this.wishlist = this.loadLocalStorage('nkm_wishlist', []);
    this.orders = this.loadLocalStorage('nkm_orders', INITIAL_ORDERS);
    this.subscribers = this.loadLocalStorage('nkm_subscribers', INITIAL_SUBSCRIBERS);
    
    this.activeCoupon = null;
    this.deliveryCharges = 0;
    
    // Demo variables
    this.coupons = {
      "MUSHLOVE": 0.15,      // 15% off
      "FIRSTHARVEST": 0.10,  // 10% off
      "FRESH20": 0.20        // 20% off
    };
  }

  loadLocalStorage(key, fallback) {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : fallback;
  }

  saveState() {
    localStorage.setItem('nkm_cart', JSON.stringify(this.cart));
    localStorage.setItem('nkm_wishlist', JSON.stringify(this.wishlist));
    localStorage.setItem('nkm_orders', JSON.stringify(this.orders));
    localStorage.setItem('nkm_subscribers', JSON.stringify(this.subscribers));
  }

  resetDemo() {
    this.products = INITIAL_PRODUCTS;
    this.cart = [];
    this.wishlist = [];
    this.orders = INITIAL_ORDERS;
    this.subscribers = INITIAL_SUBSCRIBERS;
    this.activeCoupon = null;
    this.deliveryCharges = 0;
    this.saveState();
  }
}

const state = new AppState();

// 2. Client-Side Hash Router
const routes = {
  '': 'home-view',
  '#': 'home-view',
  '#/': 'home-view',
  '#/shop': 'shop-view',
  '#/product': 'product-view',
  '#/recipes': 'recipes-view',
  '#/about': 'about-view',
  '#/contact': 'contact-view',
  '#/bulk': 'bulk-view',
  '#/cart': 'cart-view',
  '#/admin': 'admin-view'
};

function router() {
  const hash = window.location.hash || '#/';
  
  // Close any open side drawers when transitioning pages
  closeMobileMenu();
  closeCartDrawer();
  closeWishlistDrawer();

  // Highlight Nav Links
  const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === hash || (hash === '#/' && href === '#/')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  // Dynamic Product details routing helper
  if (hash.startsWith('#/product/')) {
    const productId = parseInt(hash.replace('#/product/', ''));
    const view = document.getElementById('product-view');
    activateView('product-view');
    renderProductDetailsPage(productId);
    updateSEO(`Product Details | NK Mushrooms`, `Explore fresh oyster mushroom specifications, nutritional benefits, and culinary instructions.`);
    return;
  }

  // General routing match
  const viewId = routes[hash] || 'home-view';
  activateView(viewId);

  // Trigger view specific rendering
  if (viewId === 'home-view') {
    renderHomeProducts();
    initTestimonialsSlider();
    updateSEO(`NK Mushrooms | Premium Oyster Mushrooms & Grow Kits Tamil Nadu`, `Farm-fresh, chemical-free oyster mushrooms grown with love and delivered fresh across Tamil Nadu. Shop 250g, 500g, 1kg packs & grow kits.`);
  } else if (viewId === 'shop-view') {
    renderShopProducts();
    updateSEO(`Shop Fresh Oyster Mushrooms | NK Mushrooms`, `Browse our selection of fresh daily harvest oyster mushrooms packs, wholesale volumes, and DIY mushroom grow boxes.`);
  } else if (viewId === 'recipes-view') {
    renderRecipes();
    updateSEO(`Mushroom Recipe Kitchen | NK Mushrooms`, `Discover delicious South Indian pepper fry, biryani, soups, and traditional curries using fresh oyster mushrooms.`);
  } else if (viewId === 'about-view') {
    updateSEO(`About Our Farm & Story | NK Mushrooms`, `Learn how Mr. Nithish Kumar founded NK Mushrooms to grow high-protein, sustainable, chemical-free oyster mushrooms in Tamil Nadu.`);
  } else if (viewId === 'contact-view') {
    updateSEO(`Contact Farm Support | NK Mushrooms`, `Reach our cultivation facility in Gingee (Villupuram). Call us, email, or chat live on WhatsApp for organic supplies.`);
  } else if (viewId === 'bulk-view') {
    updateSEO(`Bulk Wholesale Orders | NK Mushrooms`, `Request custom pricing and scheduled deliveries for restaurants, hotels, resellers, and supermarkets across Tamil Nadu.`);
  } else if (viewId === 'cart-view') {
    renderDetailedCartPage();
    updateSEO(`Shopping Basket | NK Mushrooms`, `Review chosen items, calculate district delivery charges, apply coupons, and checkout securely.`);
  } else if (viewId === 'admin-view') {
    renderAdminDashboard();
    updateSEO(`Admin Control Panel | NK Mushrooms`, `NK Mushrooms inner systems management console.`);
  }
}

function activateView(viewId) {
  const views = document.querySelectorAll('.page-view');
  views.forEach(view => {
    if (view.id === viewId) {
      view.classList.add('active');
    } else {
      view.classList.remove('active');
    }
  });
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function updateSEO(title, description) {
  document.title = title;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) {
    metaDesc.setAttribute('content', description);
  }
}

// 3. UI Interactions & Event Listeners Setup
document.addEventListener('DOMContentLoaded', () => {
  // Router Init
  window.addEventListener('hashchange', router);
  router(); // Run on first load

  // Mobile Menu Toggles
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const closeSidebarBtn = document.getElementById('close-sidebar-btn');
  const mobileSidebar = document.getElementById('mobile-sidebar');
  const sidebarOverlay = document.getElementById('sidebar-overlay');

  hamburgerBtn.addEventListener('click', openMobileMenu);
  closeSidebarBtn.addEventListener('click', closeMobileMenu);
  sidebarOverlay.addEventListener('click', closeMobileMenu);

  // Cart Drawer Toggles
  const cartToggleBtn = document.getElementById('cart-toggle-btn');
  const closeCartBtn = document.getElementById('close-cart-btn');
  const cartDrawer = document.getElementById('cart-drawer');
  const cartOverlay = document.getElementById('cart-overlay');

  cartToggleBtn.addEventListener('click', openCartDrawer);
  closeCartBtn.addEventListener('click', closeCartDrawer);
  cartOverlay.addEventListener('click', closeCartDrawer);

  // Wishlist Drawer Toggles
  const wishlistToggleBtn = document.getElementById('wishlist-toggle-btn');
  const closeWishlistBtn = document.getElementById('close-wishlist-btn');
  const wishlistDrawer = document.getElementById('wishlist-drawer');
  const wishlistOverlay = document.getElementById('wishlist-overlay');

  wishlistToggleBtn.addEventListener('click', openWishlistDrawer);
  closeWishlistBtn.addEventListener('click', closeWishlistDrawer);
  wishlistOverlay.addEventListener('click', closeWishlistDrawer);

  // Close drawers & redirect actions inside drawers
  document.addEventListener('click', (e) => {
    if (e.target.classList.contains('close-cart-and-shop') || e.target.classList.contains('view-cart-page-btn')) {
      closeCartDrawer();
    }
    if (e.target.classList.contains('close-wishlist-and-shop')) {
      closeWishlistDrawer();
    }
  });

  // Global Lightbox Actions
  const lightboxModal = document.getElementById('lightbox-modal');
  const lightboxCloseBtn = document.getElementById('lightbox-close-btn');
  const lightboxImage = document.getElementById('lightbox-image');
  const lightboxCaption = document.getElementById('lightbox-caption');

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('.lightbox-trigger');
    if (trigger) {
      const src = trigger.getAttribute('data-image');
      const caption = trigger.getAttribute('data-caption');
      lightboxImage.src = src;
      lightboxCaption.textContent = caption;
      lightboxModal.classList.add('active');
    }
  });

  lightboxCloseBtn.addEventListener('click', () => {
    lightboxModal.classList.remove('active');
  });

  lightboxModal.addEventListener('click', (e) => {
    if (e.target === lightboxModal) {
      lightboxModal.classList.remove('active');
    }
  });

  // Global FAQ Accordion Toggle
  document.addEventListener('click', (e) => {
    const questionBtn = e.target.closest('.faq-question');
    if (questionBtn) {
      const item = questionBtn.parentElement;
      item.classList.toggle('active');
    }
  });

  // Floating WhatsApp Support Box
  const waBtn = document.getElementById('wa-widget-btn');
  const waChatWindow = document.getElementById('wa-chat-window');
  const waCloseBtn = document.getElementById('wa-chat-close-btn');

  waBtn.addEventListener('click', () => {
    waChatWindow.classList.toggle('active');
    // Hide the notification badge when opened
    const badge = waBtn.querySelector('.wa-notification-ping');
    if (badge) badge.style.display = 'none';
  });

  waCloseBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    waChatWindow.classList.remove('active');
  });

  // Newsletter Form Submit
  const newsletterForm = document.getElementById('newsletter-form');
  const newsletterSuccessMsg = document.getElementById('newsletter-success-msg');

  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('newsletter-email').value;
    
    // Check if email already subscribed
    const exists = state.subscribers.some(sub => sub.email === email);
    if (!exists) {
      state.subscribers.push({
        email: email,
        date: new Date().toISOString().split('T')[0],
        source: "Home Section"
      });
      state.saveState();
    }

    newsletterForm.style.display = 'none';
    newsletterSuccessMsg.style.display = 'flex';
    showToast("Successfully subscribed to fresh farm updates!");
  });

  // Contact Form Submit
  const contactForm = document.getElementById('contact-form-element');
  const contactSuccessAlert = document.getElementById('contact-form-success-alert');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    contactForm.style.display = 'none';
    contactSuccessAlert.style.display = 'flex';
    showToast("Message sent! We'll reply soon.");
  });

  document.getElementById('reset-contact-form-btn').addEventListener('click', () => {
    contactForm.reset();
    contactForm.style.display = 'flex';
    contactSuccessAlert.style.display = 'none';
  });

  // Bulk Inquiry Form Submit
  const bulkForm = document.getElementById('bulk-inquiry-form');
  const bulkSuccessAlert = document.getElementById('bulk-success-alert');

  bulkForm.addEventListener('submit', (e) => {
    e.preventDefault();
    bulkForm.style.display = 'none';
    bulkSuccessAlert.style.display = 'flex';
    showToast("Bulk quotation request submitted successfully!");
  });

  document.getElementById('reset-bulk-form-btn').addEventListener('click', () => {
    bulkForm.reset();
    bulkForm.style.display = 'block';
    bulkSuccessAlert.style.display = 'none';
  });

  // Shop Page Search, Sort and Filter Listeners
  const searchInput = document.getElementById('shop-search-input');
  const clearSearchBtn = document.getElementById('clear-search-btn');
  const sortSelect = document.getElementById('shop-sort');

  searchInput.addEventListener('input', () => {
    if (searchInput.value.length > 0) {
      clearSearchBtn.classList.add('active');
    } else {
      clearSearchBtn.classList.remove('active');
    }
    renderShopProducts();
  });

  clearSearchBtn.addEventListener('click', () => {
    searchInput.value = '';
    clearSearchBtn.classList.remove('active');
    renderShopProducts();
  });

  sortSelect.addEventListener('change', renderShopProducts);

  const categoryFilterTabs = document.getElementById('category-filter-tabs');
  categoryFilterTabs.addEventListener('click', (e) => {
    const tab = e.target.closest('.filter-tab');
    if (tab) {
      document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      renderShopProducts();
    }
  });

  document.getElementById('reset-filters-btn').addEventListener('click', () => {
    searchInput.value = '';
    clearSearchBtn.classList.remove('active');
    sortSelect.value = 'default';
    document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
    document.querySelector('.filter-tab[data-category="all"]').classList.add('active');
    renderShopProducts();
  });

  // Checkout Dynamic Computations Listeners
  const districtSelect = document.getElementById('delivery-district');
  if (districtSelect) {
    districtSelect.addEventListener('change', calculateCheckoutTotals);
  }

  const applyCouponBtn = document.getElementById('apply-coupon-btn');
  if (applyCouponBtn) {
    applyCouponBtn.addEventListener('click', handleApplyCoupon);
  }

  // Checkout Place Order form submission
  const checkoutForm = document.getElementById('checkout-form');
  if (checkoutForm) {
    checkoutForm.addEventListener('submit', handleCheckoutSubmit);
  }

  // Admin resets demo database
  const adminResetBtn = document.getElementById('admin-reset-demo-btn');
  if (adminResetBtn) {
    adminResetBtn.addEventListener('click', () => {
      state.resetDemo();
      renderAdminDashboard();
      showToast("Database reset to original demo data!");
    });
  }

  // Admin Add Product form submit
  const adminAddProductForm = document.getElementById('admin-add-product-form');
  if (adminAddProductForm) {
    adminAddProductForm.addEventListener('submit', handleAdminAddProduct);
  }

  // Razorpay simulated events
  const rzpCloseBtn = document.getElementById('razorpay-close-btn');
  const rzpPayBtn = document.getElementById('rzp-pay-button');

  rzpCloseBtn.addEventListener('click', closeRazorpayModal);
  rzpPayBtn.addEventListener('click', simulateRazorpaySuccess);

  // Sync badges initially
  updateBadges();
  renderCartDrawer();
  renderWishlistDrawer();
});

// Mobile menu helpers
function openMobileMenu() {
  document.getElementById('mobile-sidebar').classList.add('active');
  document.getElementById('sidebar-overlay').classList.add('active');
}
function closeMobileMenu() {
  document.getElementById('mobile-sidebar').classList.remove('active');
  document.getElementById('sidebar-overlay').classList.remove('active');
}

// Cart drawer helpers
function openCartDrawer() {
  renderCartDrawer();
  document.getElementById('cart-drawer').classList.add('active');
  document.getElementById('cart-overlay').classList.add('active');
}
function closeCartDrawer() {
  document.getElementById('cart-drawer').classList.remove('active');
  document.getElementById('cart-overlay').classList.remove('active');
}

// Wishlist drawer helpers
function openWishlistDrawer() {
  renderWishlistDrawer();
  document.getElementById('wishlist-drawer').classList.add('active');
  document.getElementById('wishlist-overlay').classList.add('active');
}
function closeWishlistDrawer() {
  document.getElementById('wishlist-drawer').classList.remove('active');
  document.getElementById('wishlist-overlay').classList.remove('active');
}

// 4. Cart & Wishlist Logic
function updateBadges() {
  const cartCount = state.cart.reduce((sum, item) => sum + item.qty, 0);
  const wishlistCount = state.wishlist.length;

  document.getElementById('cart-badge').textContent = cartCount;
  document.getElementById('wishlist-badge').textContent = wishlistCount;
}

function addToCart(productId, qty = 1, silent = false) {
  const product = state.products.find(p => p.id === productId);
  if (!product) return;

  const existingItem = state.cart.find(item => item.id === productId);
  if (existingItem) {
    existingItem.qty += qty;
  } else {
    state.cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      weight: product.weight,
      image: product.image,
      qty: qty
    });
  }

  state.saveState();
  updateBadges();
  renderCartDrawer();
  
  if (!silent) {
    showToast(`Added ${qty} x ${product.name} to basket!`);
    openCartDrawer();
  }
}

function removeFromCart(productId) {
  state.cart = state.cart.filter(item => item.id !== productId);
  state.saveState();
  updateBadges();
  renderCartDrawer();
  
  // If we are on the cart page, re-render it
  if (window.location.hash === '#/cart') {
    renderDetailedCartPage();
  }
  showToast("Removed item from basket.");
}

function updateCartQty(productId, delta) {
  const item = state.cart.find(item => item.id === productId);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(productId);
  } else {
    state.saveState();
    updateBadges();
    renderCartDrawer();
    if (window.location.hash === '#/cart') {
      renderDetailedCartPage();
    }
  }
}

function renderCartDrawer() {
  const container = document.getElementById('cart-drawer-items');
  const footer = document.getElementById('cart-drawer-footer');
  
  if (state.cart.length === 0) {
    container.innerHTML = `
      <div class="empty-cart-message">
        <i class="bx bx-shopping-bag empty-icon"></i>
        <p>Your basket is currently empty.</p>
        <a href="#/shop" class="btn btn-primary close-cart-and-shop">Start Shopping</a>
      </div>
    `;
    footer.style.display = 'none';
    return;
  }

  footer.style.display = 'block';
  
  let html = '';
  let subtotal = 0;
  
  state.cart.forEach(item => {
    subtotal += item.price * item.qty;
    html += `
      <div class="cart-item-card">
        <img src="${item.image}" alt="${item.name}" class="cart-item-img">
        <div class="cart-item-info">
          <span class="cart-item-title">${item.name}</span>
          <span class="cart-item-weight">${item.weight}</span>
          <div class="cart-item-bottom-row">
            <div class="qty-selector">
              <button class="qty-btn" onclick="updateCartQty(${item.id}, -1)">-</button>
              <span class="qty-value">${item.qty}</span>
              <button class="qty-btn" onclick="updateCartQty(${item.id}, 1)">+</button>
            </div>
            <span class="cart-item-price">₹${(item.price * item.qty).toFixed(2)}</span>
            <button class="remove-cart-item-btn" onclick="removeFromCart(${item.id})" aria-label="Remove item"><i class="bx bx-trash"></i></button>
          </div>
        </div>
      </div>
    `;
  });

  container.innerHTML = html;
  document.getElementById('cart-drawer-subtotal').textContent = `₹${subtotal.toFixed(2)}`;
}

function toggleWishlist(productId) {
  const product = state.products.find(p => p.id === productId);
  if (!product) return;

  const index = state.wishlist.findIndex(id => id === productId);
  if (index > -1) {
    state.wishlist.splice(index, 1);
    showToast(`Removed from wishlist: ${product.name}`);
  } else {
    state.wishlist.push(productId);
    showToast(`Added to wishlist: ${product.name}`);
  }

  state.saveState();
  updateBadges();
  renderWishlistDrawer();
  
  // Re-render current page to show active wishlist heart state
  if (window.location.hash === '#/' || window.location.hash === '') {
    renderHomeProducts();
  } else if (window.location.hash === '#/shop') {
    renderShopProducts();
  } else if (window.location.hash.startsWith('#/product/')) {
    renderProductDetailsPage(productId);
  }
}

function renderWishlistDrawer() {
  const container = document.getElementById('wishlist-drawer-items');
  
  if (state.wishlist.length === 0) {
    container.innerHTML = `
      <div class="empty-wishlist-message">
        <i class="bx bx-heart empty-icon"></i>
        <p>No items in your wishlist yet.</p>
        <a href="#/shop" class="btn btn-primary close-wishlist-and-shop">Explore Shop</a>
      </div>
    `;
    return;
  }

  let html = '';
  state.wishlist.forEach(id => {
    const product = state.products.find(p => p.id === id);
    if (!product) return;

    html += `
      <div class="wishlist-item-card">
        <img src="${product.image}" alt="${product.name}" class="wishlist-item-img">
        <div class="wishlist-item-info">
          <span class="wishlist-item-title">${product.name}</span>
          <span class="wishlist-item-price">₹${product.price.toFixed(2)}</span>
        </div>
        <div class="wishlist-item-actions">
          <button class="wishlist-add-to-cart-btn" onclick="addToCart(${product.id}, 1); toggleWishlist(${product.id})" title="Move to Cart"><i class="bx bx-cart-add"></i></button>
          <button class="wishlist-remove-btn" onclick="toggleWishlist(${product.id})" title="Remove"><i class="bx bx-trash"></i></button>
        </div>
      </div>
    `;
  });

  container.innerHTML = html;
}

// 5. Toast Notifications
function showToast(message, type = "success") {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast ${type === "error" ? "toast-error" : ""}`;
  
  const icon = type === "error" ? "bx bx-error-circle" : "bx bx-check-circle";
  
  toast.innerHTML = `
    <i class="${icon} toast-icon"></i>
    <span class="toast-msg">${message}</span>
    <button class="toast-close" onclick="this.parentElement.remove()" aria-label="Close Toast"><i class="bx bx-x"></i></button>
  `;
  
  container.appendChild(toast);
  
  // Slide out and remove after 3s
  setTimeout(() => {
    toast.classList.add('toast-out');
    toast.addEventListener('animationend', () => {
      toast.remove();
    });
  }, 3000);
}

// 6. Home Page Render Elements
function renderHomeProducts() {
  const container = document.getElementById('home-products-grid');
  if (!container) return;

  // Take the first 3 products for Home Preview
  const displayProducts = state.products.slice(0, 3);
  let html = '';

  displayProducts.forEach(product => {
    const isWishlisted = state.wishlist.includes(product.id);
    html += `
      <div class="product-card">
        <button class="product-wishlist-btn ${isWishlisted ? 'wishlisted' : ''}" onclick="toggleWishlist(${product.id})" aria-label="Add to Wishlist">
          <i class="bx ${isWishlisted ? 'bxs-heart' : 'bx-heart'}"></i>
        </button>
        <a href="#/product/${product.id}" class="product-image-container">
          <img src="${product.image}" alt="${product.name}" class="product-img">
          <span class="product-tag">${product.tag}</span>
        </a>
        <div class="product-card-body">
          <span class="product-card-category">${product.category}</span>
          <h3 class="product-card-title"><a href="#/product/${product.id}">${product.name}</a></h3>
          <span class="product-card-weight">${product.weight}</span>
          <div class="product-card-price-row">
            <span class="product-card-price">₹${product.price.toFixed(2)}</span>
            <button class="product-add-action-btn" onclick="addToCart(${product.id}, 1)" aria-label="Add to Cart">
              <i class="bx bx-cart-add"></i>
            </button>
          </div>
        </div>
      </div>
    `;
  });

  container.innerHTML = html;
}

// Testimonials Slider Logic
let currentSlideIndex = 0;
let sliderAutoplayInterval = null;

const testimonialsData = [
  {
    text: "The freshness is incomparable. We make mushroom pepper dry twice a week now, and the kids love it. Highly recommended organic farm!",
    name: "Mrs. Revathi S.",
    role: "Home Maker, Coimbatore",
    rating: 5
  },
  {
    text: "Excellent logistics. As a restaurant chef, consistency in size and quality is key. NK Mushrooms delivers pristine grades daily right to our kitchen door.",
    name: "Chef M. Karthikeyan",
    role: "Acura Gourmet Hotel, Trichy",
    rating: 5
  },
  {
    text: "The DIY Grow Kit was a fascinating experiment for my biology students. We harvested our first crop within 11 days. Splendid yield!",
    name: "Prof. Raghavan S.",
    role: "Vice Principal, PSG School",
    rating: 5
  }
];

function initTestimonialsSlider() {
  const container = document.getElementById('testimonials-slider');
  const dotsContainer = document.getElementById('slider-dots-container');
  if (!container || !dotsContainer) return;

  // Build slides
  let slideHtml = '';
  let dotsHtml = '';

  testimonialsData.forEach((slide, index) => {
    let starsHtml = '';
    for (let i = 0; i < slide.rating; i++) {
      starsHtml += '<i class="bx bxs-star"></i>';
    }
    
    slideHtml += `
      <div class="testimonial-slide">
        <div class="testi-card">
          <i class="bx bxs-quote-left testi-quote-icon"></i>
          <p class="testi-text">"${slide.text}"</p>
          <div class="testi-stars">${starsHtml}</div>
          <h4 class="testi-author-name">${slide.name}</h4>
          <span class="testi-author-role">${slide.role}</span>
        </div>
      </div>
    `;

    dotsHtml += `
      <span class="slider-dot ${index === 0 ? 'active' : ''}" onclick="goToSlide(${index})"></span>
    `;
  });

  container.innerHTML = slideHtml;
  dotsContainer.innerHTML = dotsHtml;

  // Bind controls
  document.getElementById('prev-testi-btn').onclick = prevSlide;
  document.getElementById('next-testi-btn').onclick = nextSlide;

  // Start Autoplay
  startSliderAutoplay();
}

function goToSlide(index) {
  const container = document.getElementById('testimonials-slider');
  if (!container) return;
  
  currentSlideIndex = index;
  container.style.transform = `translateX(-${currentSlideIndex * 100}%)`;

  // Update dots
  const dots = document.querySelectorAll('.slider-dot');
  dots.forEach((dot, idx) => {
    if (idx === currentSlideIndex) {
      dot.classList.add('active');
    } else {
      dot.classList.remove('active');
    }
  });

  // Reset autoplay timer
  startSliderAutoplay();
}

function nextSlide() {
  let next = currentSlideIndex + 1;
  if (next >= testimonialsData.length) {
    next = 0;
  }
  goToSlide(next);
}

function prevSlide() {
  let prev = currentSlideIndex - 1;
  if (prev < 0) {
    prev = testimonialsData.length - 1;
  }
  goToSlide(prev);
}

function startSliderAutoplay() {
  if (sliderAutoplayInterval) clearInterval(sliderAutoplayInterval);
  sliderAutoplayInterval = setInterval(nextSlide, 5000);
}

// 7. Shop Page Catalog Render
function renderShopProducts() {
  const container = document.getElementById('shop-products-grid');
  const searchInput = document.getElementById('shop-search-input');
  const sortSelect = document.getElementById('shop-sort');
  const noProductsMsg = document.getElementById('no-products-found');
  const filtersInfo = document.getElementById('active-filters-info');

  if (!container) return;

  const searchQuery = searchInput.value.toLowerCase().trim();
  const selectedCategoryTab = document.querySelector('#category-filter-tabs .filter-tab.active');
  const category = selectedCategoryTab ? selectedCategoryTab.getAttribute('data-category') : 'all';
  const sortVal = sortSelect.value;

  // Filter products
  let filtered = state.products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery) || 
                          product.description.toLowerCase().includes(searchQuery);
    const matchesCategory = (category === 'all') || (product.category === category);
    return matchesSearch && matchesCategory;
  });

  // Sort products
  if (sortVal === 'price-low') {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sortVal === 'price-high') {
    filtered.sort((a, b) => b.price - a.price);
  } else if (sortVal === 'name-asc') {
    filtered.sort((a, b) => a.name.localeCompare(b.name));
  }

  // Render info text
  filtersInfo.textContent = `Showing ${filtered.length} products ${category !== 'all' ? `in category '${category}'` : ''} ${searchQuery ? `for "${searchQuery}"` : ''}`;

  if (filtered.length === 0) {
    container.innerHTML = '';
    noProductsMsg.style.display = 'flex';
    return;
  }

  noProductsMsg.style.display = 'none';
  
  let html = '';
  filtered.forEach(product => {
    const isWishlisted = state.wishlist.includes(product.id);
    html += `
      <div class="product-card">
        <button class="product-wishlist-btn ${isWishlisted ? 'wishlisted' : ''}" onclick="toggleWishlist(${product.id})" aria-label="Add to Wishlist">
          <i class="bx ${isWishlisted ? 'bxs-heart' : 'bx-heart'}"></i>
        </button>
        <a href="#/product/${product.id}" class="product-image-container">
          <img src="${product.image}" alt="${product.name}" class="product-img">
          <span class="product-tag">${product.tag}</span>
        </a>
        <div class="product-card-body">
          <span class="product-card-category">${product.category}</span>
          <h3 class="product-card-title"><a href="#/product/${product.id}">${product.name}</a></h3>
          <span class="product-card-weight">${product.weight}</span>
          <div class="product-card-price-row">
            <span class="product-card-price">₹${product.price.toFixed(2)}</span>
            <button class="product-add-action-btn" onclick="addToCart(${product.id}, 1)" aria-label="Add to Cart">
              <i class="bx bx-cart-add"></i>
            </button>
          </div>
        </div>
      </div>
    `;
  });

  container.innerHTML = html;
}

// 8. Product Details View Render
function renderProductDetailsPage(productId) {
  const container = document.getElementById('product-details-container');
  if (!container) return;

  const product = state.products.find(p => p.id === productId);
  if (!product) {
    container.innerHTML = `
      <div class="center-text section-padding">
        <i class="bx bx-error-circle" style="font-size:4rem; color:var(--accent-red)"></i>
        <h2>Product Not Found</h2>
        <p>This product code does not exist in our catalog.</p>
        <a href="#/shop" class="btn btn-primary margin-top-large">Return to Shop</a>
      </div>
    `;
    return;
  }

  const isWishlisted = state.wishlist.includes(product.id);
  
  let nutritionBullets = '';
  product.nutrition.forEach(n => {
    nutritionBullets += `<li><i class="bx bxs-check-circle"></i> ${n}</li>`;
  });

  container.innerHTML = `
    <div class="product-details-grid">
      <div class="product-gallery-wrapper">
        <img src="${product.image}" alt="${product.name}" class="main-detail-img">
      </div>
      <div class="detail-info-pane">
        <div class="detail-badge-row">
          <span class="section-badge">${product.category}</span>
          <span class="product-tag">${product.tag}</span>
        </div>
        <h1 class="detail-p-title">${product.name}</h1>
        
        <div class="detail-rating-row">
          <div class="stars-list">
            <i class="bx bxs-star"></i><i class="bx bxs-star"></i><i class="bx bxs-star"></i><i class="bx bxs-star"></i><i class="bx bxs-star"></i>
          </div>
          <span class="reviews-count-txt">(12 Customer Reviews)</span>
        </div>

        <div class="detail-price-box">
          <span class="detail-price">₹${product.price.toFixed(2)}</span>
        </div>

        <p class="detail-desc-text">${product.description}</p>

        <div class="detail-buying-actions-row">
          <div class="detail-qty-wrapper">
            <span class="qty-label">Quantity</span>
            <div class="qty-selector detail-qty-selector">
              <button class="qty-btn detail-qty-btn" onclick="updateDetailsPageQty(-1)">-</button>
              <span class="qty-value detail-qty-value" id="detail-qty-num">1</span>
              <button class="qty-btn detail-qty-btn" onclick="updateDetailsPageQty(1)">+</button>
            </div>
          </div>
          <button class="btn btn-primary detail-add-btn" id="detail-add-to-cart-action-btn">
            Add to Basket <i class="bx bx-shopping-bag"></i>
          </button>
          <button class="detail-fav-btn ${isWishlisted ? 'active' : ''}" onclick="toggleWishlist(${product.id})" title="Wishlist toggle">
            <i class="bx ${isWishlisted ? 'bxs-heart' : 'bx-heart'}"></i>
          </button>
        </div>

        <!-- Product Extra specs tabs -->
        <div class="product-tabs-widget">
          <div class="details-tabs-header">
            <button class="details-tab-btn active" data-detail-tab="nutrition">Nutrition</button>
            <button class="details-tab-btn" data-detail-tab="uses">Culinary Uses</button>
            <button class="details-tab-btn" data-detail-tab="storage">Storage Info</button>
          </div>
          <div class="details-tab-content active" id="detail-tab-nutrition">
            <ul class="detail-bullet-list">
              ${nutritionBullets}
            </ul>
          </div>
          <div class="details-tab-content" id="detail-tab-uses">
            <p>${product.uses}</p>
          </div>
          <div class="details-tab-content" id="detail-tab-storage">
            <p>${product.storage}</p>
          </div>
        </div>

      </div>
    </div>
  `;

  // Bind qty adder button
  document.getElementById('detail-add-to-cart-action-btn').addEventListener('click', () => {
    const qty = parseInt(document.getElementById('detail-qty-num').textContent);
    addToCart(product.id, qty);
  });

  // Bind tabs
  const tabBtns = container.querySelectorAll('.details-tab-btn');
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      container.querySelectorAll('.details-tab-content').forEach(c => c.classList.remove('active'));
      
      btn.classList.add('active');
      const targetId = `detail-tab-${btn.getAttribute('data-detail-tab')}`;
      container.querySelector(`#${targetId}`).classList.add('active');
    });
  });
}

function updateDetailsPageQty(delta) {
  const el = document.getElementById('detail-qty-num');
  if (!el) return;
  let val = parseInt(el.textContent) + delta;
  if (val < 1) val = 1;
  el.textContent = val;
}

// 9. Recipes Page Render
function renderRecipes() {
  const container = document.getElementById('recipes-grid');
  if (!container) return;

  let html = '';
  INITIAL_RECIPES.forEach(recipe => {
    let ingHtml = '';
    recipe.ingredients.forEach(i => {
      ingHtml += `<li><i class="bx bxs-circle"></i> ${i}</li>`;
    });

    let stepHtml = '';
    recipe.steps.forEach((step, idx) => {
      stepHtml += `
        <div class="recipe-step-item">
          <span class="step-num-badge">${idx + 1}</span>
          <p class="step-text">${step}</p>
        </div>
      `;
    });

    html += `
      <div class="recipe-card" id="recipe-${recipe.id}">
        <div class="recipe-image-box">
          <img src="${recipe.image}" alt="${recipe.name}" class="recipe-img">
          <span class="recipe-meta-overlay"><i class="bx bx-time"></i> ${recipe.time} • ${recipe.servings}</span>
        </div>
        <div class="recipe-body">
          <h3 class="recipe-title">${recipe.name}</h3>
          <p class="recipe-desc-excerpt">${recipe.excerpt}</p>
          <button class="recipe-expand-btn" onclick="toggleRecipeExpand('${recipe.id}')">
            View Full Recipe <i class="bx bx-chevron-down"></i>
          </button>
        </div>
        <div class="recipe-details-drawer">
          <h4 class="recipe-sub-title">Ingredients</h4>
          <ul class="recipe-ingredients-list">
            ${ingHtml}
          </ul>
          <h4 class="recipe-sub-title">Preparation Steps</h4>
          <div class="recipe-steps-list">
            ${stepHtml}
          </div>
        </div>
      </div>
    `;
  });

  container.innerHTML = html;
}

function toggleRecipeExpand(recipeId) {
  const el = document.getElementById(`recipe-${recipeId}`);
  if (!el) return;
  el.classList.toggle('expanded');
}

// 10. Detailed Cart/Checkout page Logic
function renderDetailedCartPage() {
  const container = document.getElementById('cart-page-items');
  const layout = document.getElementById('cart-page-layout');
  const emptyPage = document.getElementById('empty-cart-page-container');

  if (state.cart.length === 0) {
    layout.style.display = 'none';
    emptyPage.style.display = 'flex';
    return;
  }

  layout.style.display = 'grid';
  emptyPage.style.display = 'none';

  let html = '';
  state.cart.forEach(item => {
    html += `
      <div class="cart-page-item-row">
        <img src="${item.image}" alt="${item.name}" class="cart-page-item-img">
        <div class="cart-page-item-details">
          <h3 class="cart-page-item-title">${item.name}</h3>
          <span class="cart-page-item-weight">${item.weight}</span>
        </div>
        <div class="qty-selector">
          <button class="qty-btn" onclick="updateCartQty(${item.id}, -1)">-</button>
          <span class="qty-value">${item.qty}</span>
          <button class="qty-btn" onclick="updateCartQty(${item.id}, 1)">+</button>
        </div>
        <span class="cart-page-item-price">₹${(item.price * item.qty).toFixed(2)}</span>
        <button class="remove-cart-item-btn" onclick="removeFromCart(${item.id})" aria-label="Remove item"><i class="bx bx-trash"></i></button>
      </div>
    `;
  });

  container.innerHTML = html;
  
  // Clear coupon input and calculations on reload
  const couponInput = document.getElementById('coupon-input');
  if (couponInput) couponInput.value = '';
  document.getElementById('coupon-feedback').className = 'coupon-feedback';
  document.getElementById('coupon-feedback').textContent = '';
  
  // Reset district
  const districtSelect = document.getElementById('delivery-district');
  if (districtSelect) districtSelect.value = '';
  document.getElementById('delivery-details-hint').textContent = "Select a district to compute delivery rates.";

  state.activeCoupon = null;
  state.deliveryCharges = 0;
  calculateCheckoutTotals();
}

function calculateCheckoutTotals() {
  let subtotal = state.cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  
  // Calculate Coupon Discount
  let discount = 0;
  if (state.activeCoupon) {
    const rate = state.coupons[state.activeCoupon];
    discount = subtotal * rate;
  }

  // Calculate Delivery Fee based on District Zones
  const districtSelect = document.getElementById('delivery-district');
  const district = districtSelect ? districtSelect.value : "";
  const hintEl = document.getElementById('delivery-details-hint');

  let deliveryCharges = 0;

  if (district) {
    if (district === "villupuram" || district === "pondicherry") {
      deliveryCharges = subtotal >= 600 ? 0 : 30;
      hintEl.innerHTML = `<span style="color:var(--leaf-green); font-weight:600">Local Zone Selected.</span> ${subtotal >= 600 ? 'Free Shipping Active!' : 'Delivery fee is ₹30. Add items worth ₹' + (600 - subtotal) + ' more for FREE shipping.'}`;
    } else if (["chennai", "cuddalore", "vellore", "trichy"].includes(district)) {
      deliveryCharges = subtotal >= 600 ? 0 : 50;
      hintEl.innerHTML = `<span style="color:var(--leaf-green); font-weight:600">Central Zone Selected.</span> ${subtotal >= 600 ? 'Free Shipping Active!' : 'Delivery fee is ₹50. Add items worth ₹' + (600 - subtotal) + ' more for FREE shipping.'}`;
    } else {
      deliveryCharges = subtotal >= 600 ? 0 : 80;
      hintEl.innerHTML = `<span style="color:var(--leaf-green); font-weight:600">Outer Zone Selected.</span> ${subtotal >= 600 ? 'Free Shipping Active!' : 'Delivery fee is ₹80. Add items worth ₹' + (600 - subtotal) + ' more for FREE shipping.'}`;
    }
  }

  state.deliveryCharges = deliveryCharges;
  let grandTotal = subtotal - discount + deliveryCharges;

  // Render text
  document.getElementById('summary-subtotal').textContent = `₹${subtotal.toFixed(2)}`;
  
  const discountRow = document.getElementById('summary-discount-row');
  const discountVal = document.getElementById('summary-discount');
  if (discount > 0) {
    discountRow.style.display = 'flex';
    discountVal.textContent = `-₹${discount.toFixed(2)}`;
  } else {
    discountRow.style.display = 'none';
  }

  document.getElementById('summary-delivery').textContent = `₹${deliveryCharges.toFixed(2)}`;
  document.getElementById('summary-grand-total').textContent = `₹${grandTotal.toFixed(2)}`;
}

function handleApplyCoupon() {
  const input = document.getElementById('coupon-input').value.toUpperCase().trim();
  const feedback = document.getElementById('coupon-feedback');

  if (!input) {
    feedback.className = 'coupon-feedback';
    feedback.textContent = '';
    return;
  }

  if (state.coupons.hasOwnProperty(input)) {
    state.activeCoupon = input;
    feedback.className = 'coupon-feedback success';
    feedback.textContent = `Coupon "${input}" applied! ${(state.coupons[input] * 100)}% off.`;
    showToast("Coupon applied successfully!");
  } else {
    state.activeCoupon = null;
    feedback.className = 'coupon-feedback error';
    feedback.textContent = `Invalid coupon code.`;
    showToast("Invalid coupon code.", "error");
  }

  calculateCheckoutTotals();
}

// 11. Checkout Form and Razorpay Modal
let pendingOrderData = null;

function handleCheckoutSubmit(e) {
  e.preventDefault();
  
  const district = document.getElementById('delivery-district').value;
  if (!district) {
    showToast("Please choose a delivery district.", "error");
    return;
  }

  // Pre-calculate totals
  const subtotal = state.cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const discount = state.activeCoupon ? (subtotal * state.coupons[state.activeCoupon]) : 0;
  const delivery = state.deliveryCharges;
  const total = subtotal - discount + delivery;

  const orderData = {
    customer: document.getElementById('shipping-name').value,
    phone: document.getElementById('shipping-phone').value,
    email: document.getElementById('shipping-email').value,
    address: document.getElementById('shipping-address').value,
    pincode: document.getElementById('shipping-pincode').value,
    district: district,
    payment: document.getElementById('shipping-payment').value,
    items: [...state.cart],
    subtotal: subtotal,
    discount: discount,
    delivery: delivery,
    total: total,
    date: new Date().toISOString().split('T')[0]
  };

  if (orderData.payment === 'razorpay') {
    launchRazorpayModal(orderData);
  } else {
    // COD Flow
    finalizeOrderPlacement(orderData);
  }
}

function finalizeOrderPlacement(orderData) {
  const orderId = `NKM-${Math.floor(10000 + Math.random() * 90000)}`;
  
  const fullOrder = {
    id: orderId,
    ...orderData,
    status: 'pending',
    history: [
      { status: 'ordered', time: new Date().toLocaleString() }
    ]
  };

  state.orders.push(fullOrder);
  state.cart = []; // Empty cart
  state.saveState();
  updateBadges();

  showToast(`Order placed! ID: ${orderId} — Check WhatsApp for your receipt.`);
  
  // Redirect to shop after order
  window.location.hash = '#/shop';

  // Always trigger the WhatsApp message redirect
  triggerWhatsAppMessage(orderId, orderData);
}

function triggerWhatsAppMessage(orderId, orderData) {
  let itemsText = '';
  orderData.items.forEach(item => {
    itemsText += `- ${item.name} (${item.weight}) x ${item.qty} (₹${(item.price * item.qty).toFixed(2)})\n`;
  });

  const discountText = orderData.discount > 0 
    ? `- Discount: -₹${orderData.discount.toFixed(2)} (${state.activeCoupon || 'Coupon'})\n` 
    : '';

  const message = `Vanakkam! *NK Mushrooms Order* 🍄\n` +
    `*Order ID:* ${orderId}\n` +
    `*Date:* ${orderData.date}\n\n` +
    `*Items:*\n${itemsText}\n` +
    `*Order Summary:*\n` +
    `- Subtotal: ₹${orderData.subtotal.toFixed(2)}\n` +
    discountText +
    `- Delivery Charges: ₹${orderData.delivery.toFixed(2)} (${orderData.district.toUpperCase()} Zone)\n` +
    `- *Grand Total:* *₹${orderData.total.toFixed(2)}*\n\n` +
    `*Delivery Details:*\n` +
    `- Name: ${orderData.customer}\n` +
    `- Phone: ${orderData.phone}\n` +
    `- Address: ${orderData.address}\n` +
    `- Pincode: ${orderData.pincode}\n\n` +
    `*Payment Method:* Online Payment (UPI QR - Paid)`;

  const waUrl = `https://wa.me/918778933656?text=${encodeURIComponent(message)}`;
  window.open(waUrl, '_blank');
}

function launchRazorpayModal(orderData) {
  pendingOrderData = orderData;
  document.getElementById('rzp-amount-display').textContent = `₹${orderData.total.toFixed(2)}`;
  document.getElementById('razorpay-modal').classList.add('active');
}

function closeRazorpayModal() {
  document.getElementById('razorpay-modal').classList.remove('active');
  pendingOrderData = null;
}

function simulateRazorpaySuccess() {
  if (!pendingOrderData) return;
  
  const data = { ...pendingOrderData };
  closeRazorpayModal();
  
  // Show visual success state
  showToast("Razorpay Payment Captured successfully!", "success");
  
  // Place order
  finalizeOrderPlacement(data);
}


// 12. Admin Dashboard Management Panel Logic
function renderAdminDashboard() {
  if (window.location.hash !== '#/admin') return;

  // Calculte Stats
  let totalRevenue = state.orders.filter(o => o.status === 'delivered').reduce((sum, o) => sum + o.total, 0);
  let totalOrdersCount = state.orders.length;
  let totalItemsCount = state.orders.reduce((sum, o) => sum + o.items.reduce((s, i) => s + i.qty, 0), 0);
  let newslettersCount = state.subscribers.length;

  document.getElementById('admin-stat-revenue').textContent = `₹${totalRevenue.toFixed(2)}`;
  document.getElementById('admin-stat-orders').textContent = totalOrdersCount;
  document.getElementById('admin-stat-items').textContent = totalItemsCount;
  document.getElementById('admin-stat-newsletters').textContent = newslettersCount;

  document.getElementById('admin-orders-count').textContent = state.orders.length;
  document.getElementById('admin-products-count').textContent = state.products.length;
  document.getElementById('admin-subscribers-count').textContent = state.subscribers.length;

  // Render SVG sales chart
  renderAdminSalesChart();

  // Render Orders Table
  renderAdminOrdersTable();

  // Render Inventory Table
  renderAdminInventoryTable();

  // Render Subscribers Table
  renderAdminSubscribersTable();

  // Bind Admin inner tab buttons
  const tabBtns = document.querySelectorAll('.admin-tab-btn');
  tabBtns.forEach(btn => {
    btn.onclick = () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.admin-tab-content').forEach(c => c.classList.remove('active'));

      btn.classList.add('active');
      const targetId = `admin-tab-${btn.getAttribute('data-tab')}`;
      document.getElementById(targetId).classList.add('active');
    };
  });
}

function renderAdminSalesChart() {
  const container = document.getElementById('admin-chart-container');
  if (!container) return;

  // We'll draw a modern bar chart representing mock weekly sales using an inline SVG.
  // Data days: Mon - Sun
  const values = [400, 1200, 800, 1500, 2100, 2400, 1800];
  const labels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  
  let barsSvg = '';
  const chartHeight = 200;
  const chartWidth = 500;
  const barWidth = 40;
  const spacing = 24;

  values.forEach((val, idx) => {
    const x = 50 + idx * (barWidth + spacing);
    // scale max 2500 -> 160px height
    const h = (val / 2500) * 150;
    const y = chartHeight - h;

    barsSvg += `
      <g>
        <rect x="${x}" y="${y}" width="${barWidth}" height="${h}" rx="4" fill="var(--forest-green)">
          <animate attributeName="height" from="0" to="${h}" dur="1s" fill="freeze" />
          <animate attributeName="y" from="${chartHeight}" to="${y}" dur="1s" fill="freeze" />
        </rect>
        <text x="${x + barWidth/2}" y="${y - 8}" text-anchor="middle" font-size="10" font-weight="700" fill="var(--leaf-green)">₹${val}</text>
        <text x="${x + barWidth/2}" y="${chartHeight + 16}" text-anchor="middle" font-size="11" fill="var(--charcoal-light)">${labels[idx]}</text>
      </g>
    `;
  });

  container.innerHTML = `
    <svg viewBox="0 0 ${chartWidth} ${chartHeight + 25}" class="chart-svg">
      <!-- Grid lines -->
      <line x1="30" y1="50" x2="480" y2="50" stroke="#f1f5f9" stroke-width="1" />
      <line x1="30" y1="100" x2="480" y2="100" stroke="#f1f5f9" stroke-width="1" />
      <line x1="30" y1="150" x2="480" y2="150" stroke="#f1f5f9" stroke-width="1" />
      <line x1="30" y1="${chartHeight}" x2="480" y2="${chartHeight}" stroke="var(--border-color)" stroke-width="1" />
      
      <!-- Axis Labels -->
      <text x="20" y="52" text-anchor="end" font-size="9" fill="var(--charcoal-light)">2.5k</text>
      <text x="20" y="102" text-anchor="end" font-size="9" fill="var(--charcoal-light)">1.5k</text>
      <text x="20" y="152" text-anchor="end" font-size="9" fill="var(--charcoal-light)">500</text>

      ${barsSvg}
    </svg>
  `;
}

function renderAdminOrdersTable() {
  const tbody = document.getElementById('admin-orders-tbody');
  if (!tbody) return;

  if (state.orders.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" class="center-text">No orders received yet.</td></tr>`;
    return;
  }

  let html = '';
  // Show newest first
  const ordersCopy = [...state.orders].reverse();
  
  ordersCopy.forEach(order => {
    html += `
      <tr>
        <td><strong>${order.id}</strong></td>
        <td>${order.customer}</td>
        <td>${order.district.toUpperCase()}</td>
        <td>₹${order.total.toFixed(2)}</td>
        <td>${order.payment.toUpperCase()}</td>
        <td>
          <select class="admin-order-status-select" onchange="updateAdminOrderStatus('${order.id}', this.value)">
            <option value="pending" ${order.status === 'pending' ? 'selected' : ''}>Pending</option>
            <option value="processing" ${order.status === 'processing' ? 'selected' : ''}>Processing</option>
            <option value="dispatched" ${order.status === 'dispatched' ? 'selected' : ''}>Dispatched</option>
            <option value="delivered" ${order.status === 'delivered' ? 'selected' : ''}>Delivered</option>
          </select>
        </td>
        <td>
          <div class="admin-action-btn-row">
            <button class="admin-btn-action" onclick="sendAdminWhatsAppNotification('${order.id}')" title="Send WhatsApp Update"><i class="bx bxl-whatsapp"></i></button>
            <button class="admin-btn-action delete" onclick="deleteAdminOrder('${order.id}')" title="Delete Order"><i class="bx bx-trash"></i></button>
          </div>
        </td>
      </tr>
    `;
  });

  tbody.innerHTML = html;
}

window.updateAdminOrderStatus = function(orderId, newStatus) {
  const order = state.orders.find(o => o.id === orderId);
  if (!order) return;

  order.status = newStatus;
  
  // Add history event
  order.history.push({
    status: newStatus,
    time: new Date().toLocaleString()
  });

  state.saveState();
  renderAdminDashboard();
  showToast(`Order ${orderId} updated to: ${newStatus.toUpperCase()}`);
};

window.sendAdminWhatsAppNotification = function(orderId) {
  const order = state.orders.find(o => o.id === orderId);
  if (!order) return;

  const messages = {
    'pending': `Vanakkam ${order.customer}! Your order ${order.id} has been registered successfully. We are preparing it next.`,
    'processing': `Vanakkam ${order.customer}! Your order ${order.id} is in the harvest/packaging stage at our farm.`,
    'dispatched': `Vanakkam ${order.customer}! Your order ${order.id} is dispatched and will be delivered shortly.`,
    'delivered': `Vanakkam ${order.customer}! Your fresh oyster mushrooms are delivered. Enjoy cooking with NK Mushrooms!`
  };

  const text = encodeURIComponent(messages[order.status]);
  const waUrl = `https://wa.me/91${order.phone}?text=${text}`;
  
  // Open simulated external whatsapp link in a new window
  window.open(waUrl, '_blank');
  showToast(`Simulated WhatsApp notification sent to ${order.customer}!`);
};

window.deleteAdminOrder = function(orderId) {
  if (confirm(`Are you sure you want to delete order ${orderId}?`)) {
    state.orders = state.orders.filter(o => o.id !== orderId);
    state.saveState();
    renderAdminDashboard();
    showToast(`Deleted order ${orderId}`);
  }
};

function renderAdminInventoryTable() {
  const tbody = document.getElementById('admin-products-tbody');
  if (!tbody) return;

  let html = '';
  state.products.forEach(product => {
    html += `
      <tr>
        <td>
          <div class="admin-table-product-cell">
            <img src="${product.image}" alt="${product.name}" class="admin-table-product-img">
            <span><strong>${product.name}</strong></span>
          </div>
        </td>
        <td>${product.category.toUpperCase()}</td>
        <td>${product.weight}</td>
        <td>₹${product.price.toFixed(2)}</td>
        <td><span style="color:var(--leaf-green); font-weight:600">In Stock</span></td>
        <td>
          <div class="admin-action-btn-row">
            <button class="admin-btn-action delete" onclick="deleteAdminProduct(${product.id})" title="Delete Product"><i class="bx bx-trash"></i></button>
          </div>
        </td>
      </tr>
    `;
  });

  tbody.innerHTML = html;
}

window.deleteAdminProduct = function(productId) {
  if (confirm(`Are you sure you want to delete this product?`)) {
    state.products = state.products.filter(p => p.id !== productId);
    state.saveState();
    renderAdminDashboard();
    showToast("Product deleted from catalog.");
  }
};

function handleAdminAddProduct(e) {
  e.preventDefault();

  const name = document.getElementById('admin-p-name').value;
  const weight = document.getElementById('admin-p-weight').value;
  const price = parseFloat(document.getElementById('admin-p-price').value);
  const category = document.getElementById('admin-p-category').value;
  const image = document.getElementById('admin-p-image').value;

  const newId = state.products.reduce((max, p) => p.id > max ? p.id : max, 0) + 1;

  const newProduct = {
    id: newId,
    name: name,
    category: category,
    weight: weight,
    price: price,
    image: image,
    tag: "New Harvest",
    description: `Premium grade fresh ${category} item added directly from farm catalog settings. Hand-cultivated.`,
    nutrition: ["Fresh organic yield", "Zero chemical pesticides"],
    uses: "Fits multi-purpose mushroom recipes.",
    storage: "Refrigerate and consume within 5-7 days."
  };

  state.products.push(newProduct);
  state.saveState();
  
  // Reset Form
  document.getElementById('admin-add-product-form').reset();
  
  // Re-render
  renderAdminDashboard();
  showToast(`Added ${name} successfully! Check Shop page.`);
}

function renderAdminSubscribersTable() {
  const tbody = document.getElementById('admin-subscribers-tbody');
  if (!tbody) return;

  if (state.subscribers.length === 0) {
    tbody.innerHTML = `<tr><td colspan="3" class="center-text">No newsletter subscribers yet.</td></tr>`;
    return;
  }

  let html = '';
  // Show newest first
  const subsCopy = [...state.subscribers].reverse();

  subsCopy.forEach(sub => {
    html += `
      <tr>
        <td>${sub.email}</td>
        <td>${sub.date}</td>
        <td>${sub.source || 'Footer Form'}</td>
      </tr>
    `;
  });

  tbody.innerHTML = html;
}
