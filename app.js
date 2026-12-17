const API_URL = 'https://dummyjson.com/products?limit=196';

let products = [];

const productGridEl = document.getElementById('productGrid');
const loadingMessageEl = document.getElementById('loadingMessage');
const errorMessageEl = document.getElementById('errorMessage');
const categoryFilterEl = document.getElementById('categoryFilter');
const sortProductsEl = document.getElementById('sortProducts');

// Function for fetchting products from API

const fetchProducts = async () => {
  try {
    loadingMessageEl.textContent = 'Produkterna laddas...';
    errorMessageEl.textContent = '';

    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error('Det gick inte att hämta produkterna!');
    }

    const data = await response.json();
    products = data.products;
    filterProducts();

    console.log(products);
  } catch (error) {
    errorMessageEl.textContent =
      'Något gick fel när produkterna skulle hämtas.';

    console.log(error);
  } finally {
    loadingMessageEl.textContent = '';
  }
};

// Function to render all products

const renderProducts = (productsToRender) => {
  productGridEl.innerHTML = '';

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

          <button class="add-to-cart" data-product-id="${product.id}">
            <i class="fa-solid fa-cart-plus"></i>
            Lägg i varukorg
          </button>
        </div>
      </div>
    `;

    productGridEl.appendChild(productCard);
  });
};

// Function to filter products by category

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

// Function to sort products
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

fetchProducts();

// Event listeners
categoryFilterEl.addEventListener('change', filterProducts);
sortProductsEl.addEventListener('change', filterProducts);
