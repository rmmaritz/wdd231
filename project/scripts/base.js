function initializeNavigation() {

  const menuButton =
    document.getElementById("menu-toggle");

  const navLinks =
    document.querySelector(".nav-links");

  if (menuButton && navLinks) {

    menuButton.addEventListener("click", () => {

      navLinks.classList.toggle("show");

    });

  }

}

function updateFooterDates() {

  const currentYear =
    document.getElementById("currentyear");

  const lastModified =
    document.getElementById("lastmodifieddate");

  if (currentYear) {

    currentYear.textContent =
      new Date().getFullYear();

  }

  if (lastModified) {

    lastModified.textContent =
      document.lastModified;

  }

}

document.addEventListener("DOMContentLoaded", () => {

  initializeNavigation();

  updateFooterDates();

});