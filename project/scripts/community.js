import {
  loadAllStudios
} from "./studios.js";

import {
  loadAllEvents
} from "./events.js";

document.addEventListener(
  "DOMContentLoaded",
  () => {

    loadAllStudios();

    loadAllEvents();

    initializeViewToggle();

  }
);

function initializeViewToggle() {

  const gridButton =
    document.getElementById("grid-view");

  const listButton =
    document.getElementById("list-view");

  const studiosContainer =
    document.getElementById(
      "studios-container"
    );

  const eventsContainer =
    document.getElementById(
      "events-container"
    );

  const savedView =
    localStorage.getItem(
      "communityView"
    ) || "grid";

  setView(
    savedView,
    studiosContainer,
    eventsContainer
  );

  if (gridButton) {

    gridButton.addEventListener(
      "click",
      () => {

        setView(
          "grid",
          studiosContainer,
          eventsContainer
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
          studiosContainer,
          eventsContainer
        );

      }
    );

  }

}

function setView(
  view,
  studiosContainer,
  eventsContainer
) {

  studiosContainer.className =
    view === "grid"
      ? "directory-grid"
      : "directory-list";

  eventsContainer.className =
    view === "grid"
      ? "directory-grid"
      : "directory-list";

  document
    .getElementById("grid-view")
    .classList.toggle(
      "active-view",
      view === "grid"
    );

  document
    .getElementById("list-view")
    .classList.toggle(
      "active-view",
      view === "list"
    );

  localStorage.setItem(
    "communityView",
    view
  );

}