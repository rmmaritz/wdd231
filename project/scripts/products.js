import { fetchData } from "./dataService.js";
import { showProductDialog } from "./dialogs.js";

const PRODUCTS_FILE =
  "./data/products.json";

export async function getProducts() {

  const data =
    await fetchData(PRODUCTS_FILE);

  return data?.products || [];

}

function createProductCard(product) {

  return `
        <article class="product-card">

            <img
                src="${product.image}"
                alt="${product.name}"
                loading="lazy">

            <div class="product-content">

                <h3>${product.name}</h3>

                <p>${product.description}</p>

                <p>
                    <strong>Sizes:</strong>
                    ${product.sizes}
                </p>

            </div>

            <button
                class="secondary-btn product-details-btn"
                data-product-id="${product.id}">

                Learn More

            </button>

        </article>
    `;
}

function initializeProductButtons(products) {

  const buttons =
    document.querySelectorAll(
      ".product-details-btn"
    );

  buttons.forEach(button => {

    button.addEventListener(
      "click",
      () => {

        const productId =
          button.dataset.productId;

        const product =
          products.find(
            item =>
              String(item.id) ===
              productId
          );

        if (product) {

          showProductDialog(
            product
          );

        }

      }
    );

  });

}

export function displayProducts(
  products,
  container
) {

  container.innerHTML =
    products
      .map(createProductCard)
      .join("");

  initializeProductButtons(
    products
  );

}

export async function loadFeaturedProducts() {

  const container =
    document.getElementById(
      "featured-products"
    );

  if (!container) return;

  const products =
    await getProducts();

  const randomProducts =
    [...products]
      .sort(
        () =>
          Math.random() - 0.5
      )
      .slice(0, 3);

  displayProducts(
    randomProducts,
    container
  );

}

export async function loadCatalogProducts() {

  const container =
    document.getElementById(
      "catalog-container"
    );

  if (!container) return;

  const products =
    await getProducts();

  displayProducts(
    products,
    container
  );

}

export async function getProductById(id) {

  const products =
    await getProducts();

  return products.find(
    product =>
      product.id === id
  );

}