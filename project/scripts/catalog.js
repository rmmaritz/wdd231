import {
  loadCatalogProducts,
  getProducts,
  displayProducts
} from "./products.js";
import { initializeDialogs } from "./dialogs.js";

document.addEventListener(
  "DOMContentLoaded",
  async () => {

    initializeDialogs();
    await loadCatalogProducts();
    initializeFilters();
    initializeViewToggle();
  }
);

function initializeFilters() {

  const filterButtons =
    document.querySelectorAll(
      ".filter-btn"
    );

  const container =
    document.getElementById(
      "catalog-container"
    );

  filterButtons.forEach(button => {

    button.addEventListener(
      "click",
      async () => {

        filterButtons.forEach(
          btn =>
            btn.classList.remove(
              "active-filter"
            )
        );

        button.classList.add(
          "active-filter"
        );

        const category =
          button.dataset.category;

        const products =
          await getProducts();

        const filteredProducts =
          category === "all"

            ? products

            : products.filter(
              product =>
                product.category
                  .toLowerCase() ===
                category.toLowerCase()
            );

        displayProducts(
          filteredProducts,
          container
        );

        const currentView =
          localStorage.getItem(
            "catalogView"
          ) || "grid";

        setView(
          currentView,
          container
        );

      }
    );

  });

  document
    .querySelector(
      '.filter-btn[data-category="all"]'
    )
    ?.classList.add(
      "active-filter"
    );
}

function initializeViewToggle() {

  const gridButton =
    document.getElementById(
      "grid-view"
    );

  const listButton =
    document.getElementById(
      "list-view"
    );

  const container =
    document.getElementById(
      "catalog-container"
    );

  const savedView =
    localStorage.getItem(
      "catalogView"
    ) || "grid";

  setView(
    savedView,
    container
  );

  if (gridButton) {

    gridButton.addEventListener(
      "click",
      () => {
        setView(
          "grid",
          container
        );
      }
    );

  }

  if (listButton) {

    listButton.addEventListener(
      "click",
      () => {
        setView(
          "list",
          container
        );
      }
    );

  }

}

function setView(
  view,
  container
) {

  container.className =
    view === "grid"

      ? "product-grid"

      : "product-list";

  document
    .getElementById("grid-view")
    ?.classList.toggle(
      "active-view",
      view === "grid"
    );

  document
    .getElementById("list-view")
    ?.classList.toggle(
      "active-view",
      view === "list"
    );

  localStorage.setItem(
    "catalogView",
    view
  );

}