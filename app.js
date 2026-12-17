const API_URL = 'https://dummyjson.com/products?limit=196';

let products = [];

const productGridEl = document.getElementById('productGrid');
const loadingMessageEl = document.getElementById('loadingMessage');
const errorMessageEl = document.getElementById('errorMessage');

// 1. Function for fetchting products from API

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
    renderProducts();

    console.log(products);
  } catch (error) {
    errorMessageEl.textContent =
      'Något gick fel när produkterna skulle hämtas.';

    console.log(error);
  } finally {
    loadingMessageEl.textContent = '';
  }
};

// 2. Function to render all products

const renderProducts = () => {
  productGridEl.innerHTML = '';

  products.forEach((product) => {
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

fetchProducts();
