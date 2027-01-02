// API URL, global variables and DOM element references.
// These variables store data and connect JavaScript to HTML elements.
const API_URL = 'https://dummyjson.com/products?limit=196';

let products = [];
let cart = [];
let currentSlide = 0;

const productGridEl = document.getElementById('productGrid');
const loadingMessageEl = document.getElementById('loadingMessage');
const errorMessageEl = document.getElementById('errorMessage');
const categoryFilterEl = document.getElementById('categoryFilter');
const sortProductsEl = document.getElementById('sortProducts');
const cartItemsEl = document.getElementById('cartItems');
const cartCountEl = document.getElementById('cartCount');
const cartTotalEl = document.getElementById('cartTotal');
const cartButtonEl = document.querySelector('.cart-button');
const cartOverlayEl = document.getElementById('cartOverlay');
const closeCartEl = document.getElementById('closeCart');
const checkoutButtonEl = document.getElementById('checkoutButton');
const confirmationOverlayEl = document.getElementById('confirmationOverlay');
const continueShoppingButtonEl = document.getElementById(
  'continueShoppingButton',
);
const menuToggleEl = document.getElementById('menuToggle');
const navigationEl = document.querySelector('.navigation');
const heroSlides = document.querySelectorAll('.hero-slide');
const heroIndicators = document.querySelectorAll('.indicator');

// -------------------------------------------------------------
// Function for fetchting products from API
// -------------------------------------------------------------
const fetchProducts = async () => {
  try {
    loadingMessageEl.textContent = 'Produkterna laddas...';
    errorMessageEl.textContent = '';
    productGridEl.innerHTML = '';

    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error('Det gick inte att hämta produkterna!');
    }

    const data = await response.json();
    products = data.products;
    if (!products || products.length === 0) {
      throw new Error('Inga produkter kunde hämtas från API:et.');
    }
    filterProducts();
  } catch (error) {
    productGridEl.innerHTML = '';
    errorMessageEl.textContent =
      'Vi kunde tyvärr inte hämta produkterna. Försök igen senare.';

    console.error(error);
  } finally {
    loadingMessageEl.textContent = '';
  }
};

// -------------------------------------------------------------
// Function to render all products
// -------------------------------------------------------------
const renderProducts = (productsToRender) => {
  productGridEl.innerHTML = '';

  if (productsToRender.length === 0) {
    productGridEl.innerHTML = `<p>Inga produkter hittades.</p>`;
    return;
  }

  productsToRender.forEach((product) => {
    const productCard = document.createElement('article');

    productCard.classList.add('product-card');

    productCard.innerHTML = `
      <div class="product-image">
        <img src="${product.thumbnail}" alt="${product.title}">
      </div>

      <div class="product-info">
        <h3>${product.title}</h3>

        <p class="product-category">
          ${product.category}
        </p>

        <div class="product-bottom">
          <span class="product-price">
            ${product.price.toFixed(2)} USD
          </span>

          <button type="button" class="add-to-cart" data-product-id="${product.id}">
            <i class="fa-solid fa-cart-plus"></i>
            Lägg i varukorg
          </button>
        </div>
      </div>
    `;

    productGridEl.appendChild(productCard);
  });
};

// -------------------------------------------------------------
// Function to render cart
// -------------------------------------------------------------
const renderCart = () => {
  cartItemsEl.innerHTML = '';

  if (cart.length === 0) {
    cartItemsEl.innerHTML = `
      <p class="empty-cart">Din varukorg är tom.</p>
    `;
  } else {
    cart.forEach((product) => {
      const cartItem = document.createElement('div');

      cartItem.classList.add('cart-item');

      cartItem.innerHTML = `
        <img src="${product.thumbnail}" alt="${product.title}" class="cart-item-image">

        <div class="cart-item-info">
          <h3>${product.title}</h3>
          <p>Pris: ${product.price.toFixed(2)} USD</p>
        </div>

        <div class="cart-item-actions">
          <button type="button" class="decrease-quantity" data-product-id="${product.id}">
            -
          </button>

          <span>${product.quantity}</span>

          <button type="button" class="increase-quantity" data-product-id="${product.id}">
            +
          </button>

          <button type="button" class="remove-product" data-product-id="${product.id}">
            Ta bort
          </button>
        </div>
      `;

      cartItemsEl.appendChild(cartItem);
    });
  }

  // Calculate total quantity in cart
  let totalQuantity = 0;

  cart.forEach((product) => {
    totalQuantity += product.quantity;
  });

  cartCountEl.textContent = totalQuantity;

  // Calculate total price in cart
  const total = calculateCartTotal();

  cartTotalEl.textContent = `${total.toFixed(2)} USD`;
};

// -------------------------------------------------------------
// Function to add products to cart
// -------------------------------------------------------------

const addToCart = (productId) => {
  // Find produkt in produktarray with find(finds the first element)
  const selectedProduct = products.find((product) => {
    return product.id === Number(productId);
  });

  if (!selectedProduct) {
    return;
  }

  // Control if the product already exists in shopping cart
  const existingProduct = cart.find((product) => {
    return product.id === selectedProduct.id;
  });

  if (existingProduct) {
    existingProduct.quantity++;
  } else {
    cart.push({
      // Spread syntax(copy from one object to another)
      ...selectedProduct,
      quantity: 1,
    });
  }
  renderCart();
};

// -------------------------------------------------------------
// Function to change hero slide
// -------------------------------------------------------------
const showSlide = (slideIndex) => {
  if (
    slideIndex < 0 ||
    slideIndex >= heroSlides.length ||
    slideIndex >= heroIndicators.length
  ) {
    return;
  }
  heroSlides.forEach((slide) => {
    slide.classList.remove('active');
  });

  heroIndicators.forEach((indicator) => {
    indicator.classList.remove('active');
  });

  heroSlides[slideIndex].classList.add('active');
  heroIndicators[slideIndex].classList.add('active');

  currentSlide = slideIndex;
};

// -------------------------------------------------------------
// Function to automatically change hero slide
// -------------------------------------------------------------
const nextSlide = () => {
  currentSlide++;

  if (currentSlide === heroSlides.length) {
    currentSlide = 0;
  }

  showSlide(currentSlide);
};

// Change slide every 5 seconds
setInterval(nextSlide, 5000);

// -------------------------------------------------------------
// Function to increase product quantity
// -------------------------------------------------------------
const increaseQuantity = (productId) => {
  const selectedProduct = cart.find((product) => {
    return product.id === Number(productId);
  });

  if (selectedProduct) {
    selectedProduct.quantity++;
  }

  renderCart();
};

// -------------------------------------------------------------
// Function to decrease product quantity
// -------------------------------------------------------------
const decreaseQuantity = (productId) => {
  const selectedProduct = cart.find((product) => {
    return product.id === Number(productId);
  });

  if (!selectedProduct) {
    return;
  }

  if (selectedProduct.quantity > 1) {
    selectedProduct.quantity--;
  } else {
    cart = cart.filter((product) => {
      return product.id !== Number(productId);
    });
  }

  renderCart();
};

// -------------------------------------------------------------
// Function to remove product from cart
// -------------------------------------------------------------
const removeProduct = (productId) => {
  cart = cart.filter((product) => {
    return product.id !== Number(productId);
  });

  renderCart();
};

// -------------------------------------------------------------
// Function to complete order
// -------------------------------------------------------------
const checkout = () => {
  if (cart.length === 0) {
    cartItemsEl.innerHTML = `
      <p class="empty-cart">
        Din varukorg är tom. Lägg till produkter innan du beställer.
      </p>
    `;
    return;
  }

  cart = [];

  renderCart();

  cartOverlayEl.classList.remove('active');

  showConfirmation();
};

// -------------------------------------------------------------
// Function to calculate total price:
// -------------------------------------------------------------
const calculateCartTotal = () => {
  let total = 0;

  cart.forEach((product) => {
    total += product.price * product.quantity;
  });

  return total;
};

// -------------------------------------------------------------
// Function to show order confirmation
// -------------------------------------------------------------
const showConfirmation = () => {
  confirmationOverlayEl.classList.add('active');
};

// -------------------------------------------------------------
// Function to filter products by category
// -------------------------------------------------------------
const filterProducts = () => {
  const selectedCategory = categoryFilterEl.value;

  let filteredProducts = products.filter((product) => {
    return (
      product.category === 'furniture' ||
      product.category === 'home-decoration' ||
      product.category === 'kitchen-accessories'
    );
  });

  if (selectedCategory !== 'all') {
    filteredProducts = filteredProducts.filter((product) => {
      return product.category === selectedCategory;
    });
  }

  const sortedProducts = sortProducts(filteredProducts);
  renderProducts(sortedProducts);
};

// -------------------------------------------------------------
// Function to sort products
// -------------------------------------------------------------
const sortProducts = (productsToSort) => {
  const selectedSort = sortProductsEl.value;

  let sortedProducts = [...productsToSort];

  if (selectedSort === 'price-low') {
    sortedProducts.sort((a, b) => a.price - b.price);
  } else if (selectedSort === 'price-high') {
    sortedProducts.sort((a, b) => b.price - a.price);
  } else if (selectedSort === 'name-asc') {
    sortedProducts.sort((a, b) => a.title.localeCompare(b.title, 'sv'));
  } else if (selectedSort === 'name-desc') {
    sortedProducts.sort((a, b) => b.title.localeCompare(a.title, 'sv'));
  }

  return sortedProducts;
};

// -------------------------------------------------------------
// Event listeners
// -------------------------------------------------------------
// Filter and sort change listeners
categoryFilterEl.addEventListener('change', filterProducts);
sortProductsEl.addEventListener('change', filterProducts);

productGridEl.addEventListener('click', (event) => {
  const button = event.target.closest('.add-to-cart');

  if (button) {
    const productId = button.dataset.productId;

    addToCart(productId);
  }
});

// Open cart
cartButtonEl.addEventListener('click', () => {
  cartOverlayEl.classList.add('active');
});

// Close cart
closeCartEl.addEventListener('click', () => {
  cartOverlayEl.classList.remove('active');
});

// Close cart when clicking outside
// Event holds info about which element user clicked on
cartOverlayEl.addEventListener('click', (event) => {
  if (event.target === cartOverlayEl) {
    cartOverlayEl.classList.remove('active');
  }
});

// All shopping cart buttons action
cartItemsEl.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-product-id]');

  if (!button) {
    return;
  }
  const productId = event.target.dataset.productId;

  if (event.target.classList.contains('increase-quantity')) {
    increaseQuantity(productId);
  } else if (event.target.classList.contains('decrease-quantity')) {
    decreaseQuantity(productId);
  } else if (event.target.classList.contains('remove-product')) {
    removeProduct(productId);
  }
});

// Order att checkout
checkoutButtonEl.addEventListener('click', checkout);

// Button after ordered
continueShoppingButtonEl.addEventListener('click', () => {
  confirmationOverlayEl.classList.remove('active');
});

// Open and close navigation menu
menuToggleEl.addEventListener('click', () => {
  const isOpen = navigationEl.classList.toggle('active');

  menuToggleEl.setAttribute('aria-expanded', isOpen);
});

// Navigation menu links click
navigationEl.addEventListener('click', (event) => {
  const link = event.target.closest('a');

  if (link) {
    navigationEl.querySelector('.active')?.classList.remove('active');
    link.classList.add('active');
    navigationEl.classList.remove('active');
    menuToggleEl.setAttribute('aria-expanded', 'false');
  }
});

// Go through every indicator and add click event
heroIndicators.forEach((indicator, index) => {
  indicator.addEventListener('click', () => {
    showSlide(index);
  });
});

fetchProducts();
