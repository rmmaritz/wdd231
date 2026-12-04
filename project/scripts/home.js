import { getQuote } from "./quote.js";
import { loadFeaturedProducts } from "./products.js";
import { loadFeaturedStudio } from "./studios.js";
import { loadFeaturedEvent } from "./events.js";
import { initializeDialogs } from "./dialogs.js";


document.addEventListener("DOMContentLoaded", () => {

  getQuote();

  loadFeaturedProducts();
  loadFeaturedStudio();
  loadFeaturedEvent();
  initializeDialogs();

  const newsletterForm =
    document.getElementById("newsletter-form");

  if (newsletterForm) {

    newsletterForm.addEventListener(
      "submit",
      (event) => {

        event.preventDefault();

        const email =
          document.getElementById(
            "email"
          ).value;

        alert(
          `Thank you for subscribing, ${email}!`
        );

      }
    );

  }

});