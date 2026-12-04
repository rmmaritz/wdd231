let productDialog;

export function initializeDialogs() {
  initializeResourceDialogs();
  initializeProductDialog();
}

function initializeResourceDialogs() {
  const sizeDialog =
    document.getElementById("size-dialog");
  const careDialog =
    document.getElementById("care-dialog");
  const openSizeButton =
    document.getElementById("open-size-guide");
  const closeSizeButton =
    document.getElementById("close-size-guide");
  const openCareButton =
    document.getElementById("open-care-guide");
  const closeCareButton =
    document.getElementById("close-care-guide");
  if (openSizeButton && sizeDialog) {
    openSizeButton.addEventListener(
      "click",
      () => sizeDialog.showModal()
    );
    enableBackdropClose(sizeDialog);
  }

  if (closeSizeButton && sizeDialog) {
    closeSizeButton.addEventListener(
      "click",
      () => sizeDialog.close()
    );
  }

  if (openCareButton && careDialog) {
    openCareButton.addEventListener(
      "click",
      () => careDialog.showModal()
    );

    enableBackdropClose(careDialog);
  }

  if (closeCareButton && careDialog) {
    closeCareButton.addEventListener(
      "click",
      () => careDialog.close()
    );
  }
}

function initializeProductDialog() {

  productDialog =
    document.getElementById(
      "product-dialog"
    );

  if (productDialog) {
    enableBackdropClose(
      productDialog
    );
  }
}

export function showProductDialog(product) {
  if (!productDialog) return;
  productDialog.innerHTML = `
        <button
            class="close-dialog-btn">
            ✕
        </button>
        <h2>${product.name}</h2>
        <p>
            ${product.description}
        </p>
        <div class="product-details">
            <p>
                <strong>Price:</strong>
                ${product.price}
            </p>
            <p>
                <strong>Sizes:</strong>
                ${product.sizes}
            </p>

            <p>
                <strong>Style:</strong>
                ${product.style}
            </p>

            <p>
                <strong>Colour:</strong>
                ${product.colour}
            </p>

            <p>
                <strong>Care:</strong>
                ${product.care}
            </p>

            <p>
                <strong>Availability:</strong>
                ${product.stock}
            </p>
        </div>

        <button
          class="accent-btn enquire-btn"
          data-product-name="${product.name}">

          Enquire Now
        </button>
    `;

  productDialog
    .querySelector(".close-dialog-btn")
    .addEventListener(
      "click",
      () => productDialog.close()
    );

  productDialog
    .querySelector(".enquire-btn")
    .addEventListener(
      "click",
      () => {

        const productName =
          encodeURIComponent(
            product.name
          );

        window.location.href =
          `contact.html?product=${productName}#contact-section`;

      }
    );

  productDialog.showModal();

}

function enableBackdropClose(dialog) {

  dialog.addEventListener(
    "click",
    (event) => {

      if (event.target === dialog) {

        dialog.close();

      }

    }
  );

}