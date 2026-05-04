// ==================== FOOD ITEMS DATABASE ====================
const foodItems = [
  { id: 1, name: "Masala Dosa", category: "South Indian", type: "veg", price: 129, originalPrice: 159, rating: 4.8, image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/40/Masala_Dosa.JPG/1200px-Masala_Dosa.JPG", featured: true, restaurant: "South Spice", ingredients: "Rice, Urad, Spices, Vegetables" },
  { id: 2, name: "Idli Sambar", category: "South Indian", type: "veg", price: 99, originalPrice: 129, rating: 4.7, image: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f1/Idli_sambar.jpg/1200px-Idli_sambar.jpg", restaurant: "Dosa King", ingredients: "Rice, Urad, Lentils, Tamarind" },
  { id: 3, name: "Paneer Butter Masala", category: "North Indian", type: "veg", price: 229, originalPrice: 279, rating: 4.9, image: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/Paneer_makhani.jpg/1200px-Paneer_makhani.jpg", featured: true, restaurant: "North Indian Express", ingredients: "Paneer, Butter, Cream, Tomato" },
  { id: 4, name: "Butter Naan", category: "North Indian", type: "veg", price: 49, originalPrice: 69, rating: 4.8, image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/Naan_bread%2C_from_Flickr%2C_by_Meal_Makeover_Moms.jpg/1200px-Naan_bread%2C_from_Flickr%2C_by_Meal_Makeover_Moms.jpg", restaurant: "Tandoori Palace", ingredients: "Wheat, Butter, Yogurt" },
  { id: 5, name: "Chicken Biryani", category: "Biryani", type: "non-veg", price: 249, originalPrice: 299, rating: 4.8, image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Hydrabadi_Chicken_Biryani.jpg/1200px-Hydrabadi_Chicken_Biryani.jpg", featured: true, restaurant: "Biryani House", ingredients: "Rice, Chicken, Spices, Basmati" },
  { id: 6, name: "Tandoori Chicken", category: "North Indian", type: "non-veg", price: 249, originalPrice: 299, rating: 4.9, image: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/09/Tandoori-chicken.jpg/1200px-Tandoori-chicken.jpg", restaurant: "Tandoori Palace", ingredients: "Chicken, Yogurt, Spices" },
  { id: 7, name: "Pav Bhaji", category: "Street Food", type: "veg", price: 149, originalPrice: 189, rating: 4.6, image: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b9/Pav_bhaji_at_khau_galli.jpg/1200px-Pav_bhaji_at_khau_galli.jpg", restaurant: "Street Bites", ingredients: "Potatoes, Peas, Spices, Butter" },
  { id: 8, name: "Samosa", category: "Snacks", type: "veg", price: 39, originalPrice: 59, rating: 4.8, image: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/Singara%2C_Bengali_samosa.jpg/1200px-Singara%2C_Bengali_samosa.jpg", restaurant: "Snack Junction", ingredients: "Wheat, Potatoes, Peas, Spices" },
  { id: 9, name: "Gulab Jamun", category: "Desserts", type: "veg", price: 79, originalPrice: 99, rating: 4.9, image: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/Gulab_jamun_%28Flickr%29.jpg/1200px-Gulab_jamun_%28Flickr%29.jpg", restaurant: "Sweet Dreams", ingredients: "Milk Powder, Sugar, Cardamom" },
  { id: 10, name: "Filter Coffee", category: "Beverages", type: "veg", price: 69, originalPrice: 89, rating: 4.8, image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/45/A_small_cup_of_coffee.JPG/1200px-A_small_cup_of_coffee.JPG", restaurant: "Coffee Corner", ingredients: "Coffee, Chicory, Sugar, Milk" },
  { id: 11, name: "Veg Biryani", category: "Biryani", type: "veg", price: 219, originalPrice: 269, rating: 4.7, image: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/11/Veg_Biryani.jpg/1200px-Veg_Biryani.jpg", restaurant: "Biryani House", ingredients: "Rice, Vegetables, Spices, Basmati" },
  { id: 12, name: "Chole Bhature", category: "North Indian", type: "veg", price: 179, originalPrice: 219, rating: 4.7, image: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Chole_Bhature.jpg/1200px-Chole_Bhature.jpg", restaurant: "Punjabi Dhaba", ingredients: "Chickpeas, Wheat Flour, Spices" },
  { id: 13, name: "Uttapam", category: "South Indian", type: "veg", price: 119, originalPrice: 149, rating: 4.7, image: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ee/Uttapam.jpg/1200px-Uttapam.jpg", featured: true, restaurant: "South Spice", ingredients: "Rice, Urad, Onions, Tomatoes" },
  { id: 14, name: "Chaat Papdi", category: "Street Food", type: "veg", price: 89, originalPrice: 119, rating: 4.6, image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6a/Papdi_chaat.jpg/1200px-Papdi_chaat.jpg", restaurant: "Street Bites", ingredients: "Papdi, Potatoes, Chickpeas, Yogurt" },
  { id: 15, name: "Murgh Makhani (Butter Chicken)", category: "North Indian", type: "non-veg", price: 259, originalPrice: 329, rating: 4.9, image: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/Butter_chicken_%28murgh_makhani%29_2.jpg/1200px-Butter_chicken_%28murgh_makhani%29_2.jpg", featured: true, restaurant: "North Indian Express", ingredients: "Chicken, Butter, Cream, Tomato, Spices" },
  { id: 16, name: "Malai Kofta", category: "North Indian", type: "veg", price: 199, originalPrice: 249, rating: 4.8, image: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cc/Malai_Kofta.jpg/1200px-Malai_Kofta.jpg", restaurant: "North Indian Express", ingredients: "Paneer, Potatoes, Cream, Spices" },
  { id: 17, name: "Prawn Biryani", category: "Biryani", type: "non-veg", price: 329, originalPrice: 399, rating: 4.9, image: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/Prawn_biryani.jpg/1200px-Prawn_biryani.jpg", restaurant: "Biryani House", ingredients: "Rice, Prawns, Spices, Basmati" },
  { id: 18, name: "Aloo Paratha", category: "North Indian", type: "veg", price: 99, originalPrice: 129, rating: 4.7, image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/Aloo_Paratha_with_Pickle_%26_Yoghurt.jpg/1200px-Aloo_Paratha_with_Pickle_%26_Yoghurt.jpg", restaurant: "Punjabi Dhaba", ingredients: "Wheat, Potatoes, Ghee, Spices" },
  { id: 19, name: "Rasmalai", category: "Desserts", type: "veg", price: 89, originalPrice: 119, rating: 4.8, image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/Rasmalai_%281%29.jpg/1200px-Rasmalai_%281%29.jpg", restaurant: "Sweet Dreams", ingredients: "Milk, Cardamom, Sugar, Cream" },
  { id: 20, name: "Mango Lassi", category: "Beverages", type: "veg", price: 79, originalPrice: 99, rating: 4.8, image: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Mango_Lassi.jpg/1200px-Mango_Lassi.jpg", restaurant: "Juice Bar", ingredients: "Mango, Yogurt, Sugar, Milk" },
  { id: 21, name: "Pesarattu", category: "South Indian", type: "veg", price: 99, originalPrice: 129, rating: 4.6, image: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b7/Pesarattu_2015.jpg/1200px-Pesarattu_2015.jpg", restaurant: "Dosa King", ingredients: "Green Moong, Rice, Ginger, Spices" },
  { id: 22, name: "Paneer Tikka", category: "North Indian", type: "veg", price: 179, originalPrice: 229, rating: 4.8, image: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/Paneer_tikka_at_a_restaurant_in_Bangalore.jpg/1200px-Paneer_tikka_at_a_restaurant_in_Bangalore.jpg", featured: true, restaurant: "Tandoori Palace", ingredients: "Paneer, Yogurt, Spices, Peppers" },
  { id: 23, name: "Chicken Tikka Masala", category: "North Indian", type: "non-veg", price: 239, originalPrice: 299, rating: 4.9, image: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/17/Chicken_tikka_masala.jpg/1200px-Chicken_tikka_masala.jpg", restaurant: "Tandoori Palace", ingredients: "Chicken, Yogurt, Cream, Tomato" },
  { id: 24, name: "Vada Pav", category: "Street Food", type: "veg", price: 49, originalPrice: 69, rating: 4.7, image: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Vadapav.jpg/1200px-Vadapav.jpg", restaurant: "Street Bites", ingredients: "Potato, Gram Flour, Oil" },
  { id: 25, name: "Fish Curry", category: "North Indian", type: "non-veg", price: 279, originalPrice: 349, rating: 4.8, image: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Fish_curry_%28Kerala%29.jpg/1200px-Fish_curry_%28Kerala%29.jpg", restaurant: "Coastal Kitchen", ingredients: "Fish, Coconut, Spices, Tomato" },
  { id: 26, name: "Methi Paratha", category: "North Indian", type: "veg", price: 89, originalPrice: 119, rating: 4.7, image: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/Methi_paratha.jpg/1200px-Methi_paratha.jpg", restaurant: "Punjabi Dhaba", ingredients: "Wheat, Fenugreek, Ghee" },
  { id: 27, name: "Khichdi", category: "South Indian", type: "veg", price: 109, originalPrice: 139, rating: 4.6, image: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/Khichdi.jpg/1200px-Khichdi.jpg", restaurant: "Home Kitchen", ingredients: "Rice, Lentils, Vegetables" },
  { id: 28, name: "Jalebi", category: "Desserts", type: "veg", price: 69, originalPrice: 89, rating: 4.7, image: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2c/Jalebi_%28for_the_love_of_food%29.jpg/1200px-Jalebi_%28for_the_love_of_food%29.jpg", restaurant: "Sweet Dreams", ingredients: "Maida, Sugar Syrup, Saffron" },
  { id: 29, name: "Masala Chai", category: "Beverages", type: "veg", price: 39, originalPrice: 59, rating: 4.8, image: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/Masala_chai.jpg/1200px-Masala_chai.jpg", restaurant: "Tea Corner", ingredients: "Tea, Milk, Sugar, Spices" },
  { id: 30, name: "Shrimp Momos", category: "Street Food", type: "non-veg", price: 149, originalPrice: 189, rating: 4.7, image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Momos_-_Tibetan_dumplings_%28cropped%29.jpg/1200px-Momos_-_Tibetan_dumplings_%28cropped%29.jpg", restaurant: "Asian Wok", ingredients: "Shrimp, Wheat, Vegetables" },
  { id: 31, name: "Veg Momos", category: "Street Food", type: "veg", price: 99, originalPrice: 129, rating: 4.8, image: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/39/Veg_momos%2C_Kathmandu.jpg/1200px-Veg_momos%2C_Kathmandu.jpg", featured: true, restaurant: "Asian Wok", ingredients: "Cabbage, Wheat, Spices" },
  { id: 32, name: "Lachcha Paratha", category: "North Indian", type: "veg", price: 79, originalPrice: 109, rating: 4.8, image: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/Laccha_Paratha.jpg/1200px-Laccha_Paratha.jpg", restaurant: "Punjabi Dhaba", ingredients: "Wheat, Ghee, Salt" },
  { id: 33, name: "Seekh Kebab", category: "North Indian", type: "non-veg", price: 199, originalPrice: 259, rating: 4.8, image: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/50/Seekh_kebab.jpg/1200px-Seekh_kebab.jpg", restaurant: "Tandoori Palace", ingredients: "Meat, Spices, Ginger, Garlic" },
  { id: 34, name: "Kheer", category: "Desserts", type: "veg", price: 99, originalPrice: 129, rating: 4.9, image: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/06/Kheer.jpg/1200px-Kheer.jpg", restaurant: "Sweet Dreams", ingredients: "Rice, Milk, Sugar, Cardamom" },
  { id: 35, name: "Barfi", category: "Desserts", type: "veg", price: 89, originalPrice: 119, rating: 4.8, image: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/Barfi_%28cropped%29.jpg/1200px-Barfi_%28cropped%29.jpg", restaurant: "Sweet Dreams", ingredients: "Milk Powder, Sugar, Nuts" },
];

// ==================== STATE MANAGEMENT ====================
let cart = JSON.parse(localStorage.getItem('cravyooCart')) || {};
let favorites = JSON.parse(localStorage.getItem('cravyooFavorites')) || [];
let activeFilter = 'all';
let activeSortBy = 'popular';
let currentLocation = null;

// ==================== DOM ELEMENTS ====================
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const cartBtn = document.getElementById('cartBtn');
const cartCount = document.getElementById('cartCount');
const cartDrawer = document.getElementById('cartDrawer');
const closeCart = document.getElementById('closeCart');
const checkoutBtn = document.getElementById('checkoutBtn');
const checkoutModal = document.getElementById('checkoutModal');
const closeCheckout = document.getElementById('closeCheckout');
const cancelCheckout = document.getElementById('cancelCheckout');
const successModal = document.getElementById('successModal');
const continueShoppingBtn = document.getElementById('continueShoppingBtn');
const checkoutForm = document.getElementById('checkoutForm');
const foodGrid = document.getElementById('foodGrid');
const globalSearch = document.getElementById('globalSearch');
const filterBtns = document.querySelectorAll('.filter-btn');
const sortSelect = document.getElementById('sortSelect');
const categoryItems = document.querySelectorAll('.category-item');
const overlay = document.getElementById('overlay');
const faqQuestions = document.querySelectorAll('.faq-question');
const toast = document.getElementById('toast');
const themeToggle = document.getElementById('themeToggle');
const currentLocationBtn = document.getElementById('currentLocationBtn');
const addressInput = document.getElementById('addressInput');
const findRestaurantsBtn = document.getElementById('findFoodBtn');
const foodDetailModal = document.getElementById('foodDetailModal');
const closeFoodDetail = document.getElementById('closeFoodDetail');
const offerDetailModal = document.getElementById('offerDetailModal');
const closeOfferDetail = document.getElementById('closeOfferDetail');
const sliderDots = document.getElementById('sliderDots');
const sliderImages = document.querySelectorAll('.slider-img');

// ==================== HAMBURGER MENU ====================
hamburger.addEventListener('click', () => {
  navMenu.classList.toggle('active');
  hamburger.classList.toggle('active');
});

document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('active');
    hamburger.classList.remove('active');
  });
});

// ==================== THEME TOGGLE ====================
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  localStorage.setItem('cravyooDarkMode', document.body.classList.contains('dark-mode'));
  themeToggle.innerHTML = document.body.classList.contains('dark-mode') ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
});

if (localStorage.getItem('cravyooDarkMode') === 'true') {
  document.body.classList.add('dark-mode');
  themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
}

// ==================== FOOD SLIDER ====================
let currentSlide = 0;
function initSlider() {
  sliderImages.forEach((img, index) => {
    const dot = document.createElement('button');
    dot.className = 'slider-dot' + (index === 0 ? ' active' : '');
    dot.addEventListener('click', () => goToSlide(index));
    sliderDots.appendChild(dot);
  });
  setInterval(nextSlide, 4000);
}

function goToSlide(index) {
  sliderImages.forEach(img => img.classList.remove('active'));
  document.querySelectorAll('.slider-dot').forEach(dot => dot.classList.remove('active'));
  currentSlide = index;
  sliderImages[currentSlide].classList.add('active');
  document.querySelectorAll('.slider-dot')[currentSlide].classList.add('active');
}

function nextSlide() {
  goToSlide((currentSlide + 1) % sliderImages.length);
}

// ==================== GEOLOCATION ====================
currentLocationBtn.addEventListener('click', () => {
  if (navigator.geolocation) {
    currentLocationBtn.disabled = true;
    currentLocationBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        currentLocation = { latitude, longitude };
        getAddressFromCoordinates(latitude, longitude);
        currentLocationBtn.disabled = false;
        currentLocationBtn.innerHTML = '<i class="fas fa-crosshairs"></i>';
      },
      (error) => {
        showLocationError('Unable to get your location. Please check permissions.');
        currentLocationBtn.disabled = false;
        currentLocationBtn.innerHTML = '<i class="fas fa-crosshairs"></i>';
      }
    );
  }
});

function getAddressFromCoordinates(lat, lon) {
  const cities = {
    'Chennai': { lat: 13.0827, lon: 80.2707 },
    'Bangalore': { lat: 12.9716, lon: 77.5946 },
    'Delhi': { lat: 28.7041, lon: 77.1025 },
    'Mumbai': { lat: 19.0760, lon: 72.8777 },
  };

  let closest = 'Chennai';
  let minDistance = Infinity;
  
  for (const [city, coords] of Object.entries(cities)) {
    const distance = Math.sqrt((coords.lat - lat) ** 2 + (coords.lon - lon) ** 2);
    if (distance < minDistance) {
      minDistance = distance;
      closest = city;
    }
  }

  addressInput.value = closest;
  showToast(`Location set to ${closest}`);
}

function showLocationError(message) {
  document.getElementById('locationError').textContent = message;
  document.getElementById('locationError').style.display = 'block';
  setTimeout(() => {
    document.getElementById('locationError').style.display = 'none';
  }, 3000);
}

// ==================== CART DRAWER ====================
cartBtn.addEventListener('click', () => {
  cartDrawer.classList.add('active');
  overlay.classList.add('active');
});

closeCart.addEventListener('click', () => {
  cartDrawer.classList.remove('active');
  overlay.classList.remove('active');
});

overlay.addEventListener('click', () => {
  cartDrawer.classList.remove('active');
  checkoutModal.classList.remove('active');
  foodDetailModal.classList.remove('active');
  offerDetailModal.classList.remove('active');
  overlay.classList.remove('active');
});

// ==================== CHECKOUT MODAL ====================
checkoutBtn.addEventListener('click', () => {
  if (Object.keys(cart).length === 0) {
    showToast('Please add items to cart first!', 'error');
    return;
  }
  cartDrawer.classList.remove('active');
  checkoutModal.classList.add('active');
  overlay.classList.add('active');
  updateCheckoutSummary();
});

closeCheckout.addEventListener('click', () => {
  checkoutModal.classList.remove('active');
  overlay.classList.remove('active');
});

cancelCheckout.addEventListener('click', () => {
  checkoutModal.classList.remove('active');
  overlay.classList.remove('active');
});

closeFoodDetail.addEventListener('click', () => {
  foodDetailModal.classList.remove('active');
  overlay.classList.remove('active');
});

closeOfferDetail.addEventListener('click', () => {
  offerDetailModal.classList.remove('active');
  overlay.classList.remove('active');
});

// ==================== RENDER FOOD GRID ====================
function renderFoodGrid(items = foodItems) {
  foodGrid.innerHTML = '';
  
  if (items.length === 0) {
    foodGrid.innerHTML = '<div style="grid-column: 1 / -1; text-align: center; padding: 3rem; color: var(--text-tertiary);">No items found</div>';
    return;
  }

  items.forEach(item => {
    const card = document.createElement('div');
    card.className = 'food-card';
    card.style.cursor = 'pointer';
    
    const isFavorite = favorites.includes(item.id);
    const discount = Math.round(((item.originalPrice - item.price) / item.originalPrice) * 100);
    
    card.innerHTML = `
      <div class="food-image" style="background-image: url('${item.image}'); background-size: cover; background-position: center;">
        ${item.featured ? '<div class="food-tag">⭐ Featured</div>' : ''}
        <button class="food-favorite ${isFavorite ? 'active' : ''}" data-id="${item.id}" onclick="event.stopPropagation()">
          <i class="fas fa-heart"></i>
        </button>
      </div>
      <div class="food-content">
        <h3 class="food-name">${item.name}</h3>
        <p class="food-category">${item.category}</p>
        <p style="font-size: 0.8rem; color: var(--text-tertiary); margin-bottom: 0.5rem;"><i class="fas fa-store"></i> ${item.restaurant}</p>
        <div class="food-rating">
          <i class="fas fa-star"></i>
          <span>${item.rating}</span>
        </div>
        <div class="food-price">
          <span class="food-price-current">₹${item.price}</span>
          <span class="food-price-original">₹${item.originalPrice}</span>
          <span style="margin-left: auto; color: var(--success); font-weight: 700;">${discount}% OFF</span>
        </div>
        <div class="food-footer">
          <button class="btn-add-cart" data-id="${item.id}" onclick="event.stopPropagation(); addToCart(${item.id})">Add to Cart</button>
          <div class="qty-selector" data-id="${item.id}" style="display: ${cart[item.id] ? 'flex' : 'none'};">
            <button class="qty-btn qty-decrease" data-id="${item.id}" onclick="event.stopPropagation(); decreaseQty(${item.id})">−</button>
            <span class="qty-display">${cart[item.id] || 0}</span>
            <button class="qty-btn qty-increase" data-id="${item.id}" onclick="event.stopPropagation(); increaseQty(${item.id})">+</button>
          </div>
        </div>
      </div>
    `;
    
    card.addEventListener('click', () => showFoodDetail(item.id));
    foodGrid.appendChild(card);
  });
}

// ==================== CART FUNCTIONS ====================
function addToCart(id) {
  cart[id] = (cart[id] || 0) + 1;
  updateCart();
  showToast('Added to cart!');
}

function increaseQty(id) {
  cart[id] = (cart[id] || 0) + 1;
  updateCart();
}

function decreaseQty(id) {
  if (cart[id] > 1) {
    cart[id]--;
  } else {
    delete cart[id];
  }
  updateCart();
}

function updateCart() {
  localStorage.setItem('cravyooCart', JSON.stringify(cart));
  updateCartCount();
  renderFoodGrid(getFilteredAndSortedItems());
  renderCartItems();
  updateCartSummary();
}

function updateCartCount() {
  const count = Object.values(cart).reduce((sum, qty) => sum + qty, 0);
  cartCount.textContent = count;
}

function renderCartItems() {
  const cartItemsContainer = document.getElementById('cartItems');
  const items = Object.entries(cart).map(([id, qty]) => {
    const item = foodItems.find(f => f.id === parseInt(id));
    return { ...item, qty };
  });

  if (items.length === 0) {
    cartItemsContainer.innerHTML = `
      <div class="empty-cart-message">
        <i class="fas fa-shopping-cart"></i>
        <p>Your cart is empty</p>
        <p style="font-size: 0.9rem;">Add delicious items from our menu</p>
      </div>
    `;
    return;
  }

  cartItemsContainer.innerHTML = items.map(item => `
    <div class="cart-item">
      <div class="cart-item-image" style="background-image: url('${item.image}'); background-size: cover; background-position: center;"></div>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">₹${item.price} each</div>
        <div class="cart-item-qty">
          <button class="qty-mini-btn" data-id="${item.id}" data-action="decrease" onclick="handleCartQty(${item.id}, 'decrease')">−</button>
          <span style="min-width: 30px; text-align: center;">${item.qty}</span>
          <button class="qty-mini-btn" data-id="${item.id}" data-action="increase" onclick="handleCartQty(${item.id}, 'increase')">+</button>
          <button class="remove-item" data-id="${item.id}" onclick="removeFromCart(${item.id})">Remove</button>
        </div>
      </div>
    </div>
  `).join('');
}

function handleCartQty(id, action) {
  if (action === 'increase') {
    cart[id]++;
  } else {
    if (cart[id] > 1) cart[id]--;
    else delete cart[id];
  }
  updateCart();
}

function removeFromCart(id) {
  delete cart[id];
  updateCart();
  showToast('Item removed from cart');
}

function updateCartSummary() {
  const items = Object.entries(cart).map(([id, qty]) => {
    const item = foodItems.find(f => f.id === parseInt(id));
    return { ...item, qty };
  });

  const subtotal = items.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const deliveryFee = subtotal > 299 ? 0 : 40;
  const gst = Math.round(subtotal * 0.05);
  const grandTotal = subtotal + deliveryFee + gst;

  document.getElementById('subtotal').textContent = `₹${subtotal}`;
  document.getElementById('deliveryFee').textContent = deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`;
  document.getElementById('gst').textContent = `₹${gst}`;
  document.getElementById('grandTotal').textContent = `₹${grandTotal}`;
}

function updateCheckoutSummary() {
  const items = Object.entries(cart).map(([id, qty]) => {
    const item = foodItems.find(f => f.id === parseInt(id));
    return { ...item, qty };
  });

  const subtotal = items.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const deliveryFee = subtotal > 299 ? 0 : 40;
  const gst = Math.round(subtotal * 0.05);
  const grandTotal = subtotal + deliveryFee + gst;

  const summaryItemsContainer = document.getElementById('summaryItems');
  summaryItemsContainer.innerHTML = items.map(item => `
    <div style="display: flex; justify-content: space-between; padding: 0.5rem 0; border-bottom: 1px solid var(--border-color);">
      <span>${item.name} × ${item.qty}</span>
      <span>₹${item.price * item.qty}</span>
    </div>
  `).join('');

  document.getElementById('summarySubtotal').textContent = `₹${subtotal}`;
  document.getElementById('summaryDelivery').textContent = deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`;
  document.getElementById('summaryGST').textContent = `₹${gst}`;
  document.getElementById('summaryTotal').textContent = `₹${grandTotal}`;
}

// ==================== FILTER & SORT ====================
function getFilteredAndSortedItems() {
  let filtered = foodItems;

  if (activeFilter !== 'all') {
    filtered = filtered.filter(item => item.type === activeFilter);
  }

  const searchTerm = globalSearch.value.toLowerCase();
  if (searchTerm) {
    filtered = filtered.filter(item =>
      item.name.toLowerCase().includes(searchTerm) ||
      item.category.toLowerCase().includes(searchTerm) ||
      item.restaurant.toLowerCase().includes(searchTerm)
    );
  }

  switch (activeSortBy) {
    case 'price-low':
      filtered.sort((a, b) => a.price - b.price);
      break;
    case 'price-high':
      filtered.sort((a, b) => b.price - a.price);
      break;
    case 'rating':
      filtered.sort((a, b) => b.rating - a.rating);
      break;
    case 'popular':
    default:
      filtered.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
  }

  return filtered;
}

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeFilter = btn.getAttribute('data-filter');
    renderFoodGrid(getFilteredAndSortedItems());
  });
});

sortSelect.addEventListener('change', (e) => {
  activeSortBy = e.target.value;
  renderFoodGrid(getFilteredAndSortedItems());
});

globalSearch.addEventListener('input', () => {
  renderFoodGrid(getFilteredAndSortedItems());
});

categoryItems.forEach(item => {
  item.addEventListener('click', () => {
    const category = item.getAttribute('data-category');
    globalSearch.value = category;
    renderFoodGrid(getFilteredAndSortedItems());
  });
});

// ==================== FAVORITES ====================
function toggleFavorite(id) {
  if (favorites.includes(id)) {
    favorites = favorites.filter(f => f !== id);
    showToast('Removed from favorites');
  } else {
    favorites.push(id);
    showToast('Added to favorites!');
  }
  localStorage.setItem('cravyooFavorites', JSON.stringify(favorites));
  renderFoodGrid(getFilteredAndSortedItems());
}

// ==================== FOOD DETAIL MODAL ====================
function showFoodDetail(id) {
  const item = foodItems.find(f => f.id === id);
  if (!item) return;

  const discount = Math.round(((item.originalPrice - item.price) / item.originalPrice) * 100);

  document.getElementById('detailFoodImage').src = item.image;
  document.getElementById('detailFoodName').textContent = item.name;
  document.getElementById('detailFoodRestaurant').textContent = `${item.restaurant} • ${item.category}`;
  document.getElementById('detailPriceCurrent').textContent = `₹${item.price}`;
  document.getElementById('detailPriceOriginal').textContent = `₹${item.originalPrice}`;
  document.getElementById('detailDiscount').textContent = `${discount}% OFF`;
  document.getElementById('detailIngredients').textContent = item.ingredients || 'Fresh ingredients';
  document.getElementById('detailFoodDesc').textContent = `Delicious ${item.name} from ${item.restaurant}. Made with premium quality ingredients and authentic recipes.`;

  let stars = '';
  for (let i = 0; i < 5; i++) {
    stars += `<i class="fas fa-star" style="color: ${i < Math.floor(item.rating) ? 'var(--warning)' : 'var(--border-color)'}"></i>`;
  }
  document.getElementById('detailStars').innerHTML = stars;
  document.getElementById('detailRating').textContent = `${item.rating} (${Math.floor(Math.random() * 500) + 100} reviews)`;

  const typeHTML = item.type === 'veg' ? '<span style="color: green; font-weight: 700;">🟢 Vegetarian</span>' : '<span style="color: red; font-weight: 700;">🔴 Non-Veg</span>';
  document.getElementById('foodType').innerHTML = typeHTML;

  document.getElementById('detailQty').value = 1;

  document.getElementById('addToCartFromModal').onclick = () => {
    const qty = parseInt(document.getElementById('detailQty').value);
    cart[item.id] = (cart[item.id] || 0) + qty;
    updateCart();
    foodDetailModal.classList.remove('active');
    overlay.classList.remove('active');
    showToast(`Added ${qty} ${item.name}(s) to cart!`);
  };

  document.getElementById('qtyIncrease').onclick = () => {
    const input = document.getElementById('detailQty');
    if (input.value < 10) input.value++;
  };

  document.getElementById('qtyDecrease').onclick = () => {
    const input = document.getElementById('detailQty');
    if (input.value > 1) input.value--;
  };

  foodDetailModal.classList.add('active');
  overlay.classList.add('active');
}

// ==================== OFFER DETAIL MODAL ====================
const offers = [
  {
    id: 1,
    title: "First Order Discount",
    code: "FIRST50",
    badge: "50% OFF",
    icon: "🎁",
    description: "Get 50% off on your first order using code FIRST50. Maximum discount of ₹500.",
    terms: ["Valid for new users only", "Minimum order value ₹100", "Maximum discount ₹500", "Valid for all food items"]
  },
  {
    id: 2,
    title: "Free Delivery",
    code: "FREEDEL",
    badge: "FREE",
    icon: "🚚",
    description: "Get free delivery on orders above ₹299. No minimum order value restrictions.",
    terms: ["Order value must be above ₹299", "Valid all days", "Applicable to all locations", "Cannot be combined with other offers"]
  },
  {
    id: 3,
    title: "Festival Combos",
    code: "FESTIVAL150",
    badge: "COMBO",
    icon: "🍽️",
    description: "Save up to ₹150 on our special festival meal combos. Perfect for families.",
    terms: ["Valid on combo meals only", "Minimum order ₹400", "Cannot be used on individual items", "Limited time offer"]
  },
  {
    id: 4,
    title: "Pizza Bonanza",
    code: "PIZZA2FOR1",
    badge: "BUY 1 GET 1",
    icon: "🍕",
    description: "Buy 1 pizza get 1 absolutely free. Valid on select vegetarian pizzas.",
    terms: ["Valid on regular size pizzas", "Both pizzas must be same price", "Not valid with other offers", "One coupon per order"]
  }
];

function showOfferDetail(element) {
  const offerId = parseInt(element.getAttribute('data-offer-id'));
  const offer = offers.find(o => o.id === offerId);
  
  if (!offer) return;

  document.getElementById('offerIcon').innerHTML = offer.icon;
  document.getElementById('offerTitle').textContent = offer.title;
  document.getElementById('offerSubtitle').textContent = offer.badge;
  document.getElementById('couponCode').textContent = offer.code;
  document.getElementById('offerDescription').textContent = offer.description;

  const termsHTML = offer.terms.map(term => `<li>${term}</li>`).join('');
  document.getElementById('offerTerms').innerHTML = termsHTML;

  const eligibleItemsHTML = foodItems.slice(0, 4).map(item => `
    <div class="eligible-item">
      <div class="eligible-item-name">${item.name}</div>
      <div style="color: var(--primary); font-weight: 700; margin-top: 0.25rem;">₹${item.price}</div>
    </div>
  `).join('');
  document.getElementById('eligibleItems').innerHTML = eligibleItemsHTML;

  offerDetailModal.classList.add('active');
  overlay.classList.add('active');
}

function copyCouponCode() {
  const code = document.getElementById('couponCode').textContent;
  navigator.clipboard.writeText(code);
  showToast('Coupon code copied!');
}

function applyOfferAndShop() {
  offerDetailModal.classList.remove('active');
  overlay.classList.remove('active');
  document.querySelector('#menu').scrollIntoView({ behavior: 'smooth' });
}

// ==================== CHECKOUT ====================
checkoutForm.addEventListener('submit', (e) => {
  e.preventDefault();

  if (Object.keys(cart).length === 0) {
    showToast('Your cart is empty!', 'error');
    return;
  }

  const formData = {
    name: document.getElementById('fullName').value.trim(),
    phone: document.getElementById('phone').value.trim(),
    email: document.getElementById('email').value.trim(),
    address: document.getElementById('address').value.trim(),
    city: document.getElementById('city').value.trim(),
    postalCode: document.getElementById('postalCode').value.trim(),
    payment: document.querySelector('input[name="payment"]:checked').value,
    instructions: document.getElementById('instructions').value.trim(),
  };

  if (!formData.name || !formData.phone || !formData.address || !formData.city || !formData.postalCode) {
    showToast('Please fill in all required fields', 'error');
    return;
  }

  const items = Object.entries(cart).map(([id, qty]) => {
    const item = foodItems.find(f => f.id === parseInt(id));
    return { ...item, qty };
  });

  const subtotal = items.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const deliveryFee = subtotal > 299 ? 0 : 40;
  const gst = Math.round(subtotal * 0.05);
  const grandTotal = subtotal + deliveryFee + gst;

  const orderId = `ORD${Date.now()}`;
  const orders = JSON.parse(localStorage.getItem('cravyooOrders')) || [];
  orders.push({
    orderId,
    ...formData,
    items,
    subtotal,
    deliveryFee,
    gst,
    grandTotal,
    timestamp: new Date().toLocaleString(),
  });
  localStorage.setItem('cravyooOrders', JSON.stringify(orders));

  checkoutModal.classList.remove('active');
  successModal.classList.add('active');
  overlay.classList.add('active');

  const itemsList = items.map(item => `${item.name} (×${item.qty})`).join(', ');
  document.getElementById('successMessage').innerHTML = `
    <p style="font-size: 1rem; margin: 1rem 0;">Your order has been confirmed!</p>
    <p style="font-size: 0.9rem; color: var(--text-secondary);">Order ID: <strong>${orderId}</strong></p>
  `;
  document.getElementById('successDetails').innerHTML = `
    <p><strong>Name:</strong> ${formData.name}</p>
    <p><strong>Phone:</strong> ${formData.phone}</p>
    <p><strong>Address:</strong> ${formData.address}, ${formData.city} - ${formData.postalCode}</p>
    <p><strong>Payment:</strong> ${formData.payment}</p>
    <p><strong>Items:</strong> ${itemsList}</p>
    <p><strong>Total Amount:</strong> ₹${grandTotal}</p>
    <p style="margin-top: 1rem; color: var(--success); font-weight: 700;"><i class="fas fa-check-circle"></i> Estimated Delivery: 30-45 minutes</p>
  `;

  checkoutForm.reset();
  cart = {};
  updateCart();
  showToast('Order placed successfully!');
});

continueShoppingBtn.addEventListener('click', () => {
  successModal.classList.remove('active');
  overlay.classList.remove('active');
  renderFoodGrid(getFilteredAndSortedItems());
});

// ==================== FAQ ACCORDION ====================
faqQuestions.forEach(question => {
  question.addEventListener('click', () => {
    const faqItem = question.parentElement;
    faqItem.classList.toggle('active');
  });
});

// ==================== TOAST NOTIFICATION ====================
function showToast(message, type = 'success') {
  const toastMessage = document.getElementById('toastMessage');
  const toastIcon = toast.querySelector('i');
  
  toastMessage.textContent = message;
  toast.classList.remove('active');
  
  if (type === 'error') {
    toastIcon.className = 'fas fa-exclamation-circle';
    toast.style.background = 'var(--danger)';
  } else {
    toastIcon.className = 'fas fa-check-circle';
    toast.style.background = 'var(--success)';
  }
  
  setTimeout(() => toast.classList.add('active'), 10);
  setTimeout(() => toast.classList.remove('active'), 3000);
}

// ==================== SMOOTH SCROLL ====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (href !== '#' && document.querySelector(href)) {
      e.preventDefault();
      document.querySelector(href).scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// ==================== FIND RESTAURANTS ====================
findRestaurantsBtn.addEventListener('click', () => {
  const location = addressInput.value.trim();
  if (!location) {
    showToast('Please enter a location', 'error');
    return;
  }
  showToast(`Finding restaurants near ${location}...`);
  setTimeout(() => {
    document.querySelector('#menu').scrollIntoView({ behavior: 'smooth' });
    showToast(`🎉 Found 5+ restaurants in ${location}!`);
  }, 1500);
});

// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', () => {
  initSlider();
  renderFoodGrid(getFilteredAndSortedItems());
  updateCartCount();
  updateCartSummary();

  if (filterBtns.length > 0) {
    filterBtns[0].classList.add('active');
  }
});

// ==================== SAVE STATE ON BEFORE UNLOAD ====================
window.addEventListener('beforeunload', () => {
  localStorage.setItem('cravyooCart', JSON.stringify(cart));
  localStorage.setItem('cravyooFavorites', JSON.stringify(favorites));
});