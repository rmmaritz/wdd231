const params =
  new URLSearchParams(
    window.location.search
  );

document.getElementById(
  "display-name"
).textContent =
  params.get("name") || "";

document.getElementById(
  "display-email"
).textContent =
  params.get("email") || "";

document.getElementById(
  "display-subject"
).textContent =
  params.get("subject") || "";

document.getElementById(
  "display-message"
).textContent =
  params.get("message") || "";

const requestType =
  params.get("requestType");

const productName =
  params.get("productName");

const productRow =
  document.getElementById(
    "product-row"
  );

if (productName) {

  document.getElementById(
    "submission-type"
  ).textContent =
    "Product Enquiry";

  document.getElementById(
    "submission-extra"
  ).textContent =
    productName;

}
else if (
  requestType === "studio"
) {

  if (productRow) {
    productRow.style.display =
      "none";
  }

  document.getElementById(
    "submission-type"
  ).textContent =
    "Studio Listing Request";

}
else if (
  requestType === "event"
) {

  if (productRow) {
    productRow.style.display =
      "none";
  }

  document.getElementById(
    "submission-type"
  ).textContent =
    "Event Submission Request";

}

else {

  if (productRow) {
    productRow.style.display =
      "none";
  }

  document.getElementById(
    "submission-type"
  ).textContent =
    "General Enquiry";

}