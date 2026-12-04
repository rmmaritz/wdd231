const params = new URLSearchParams(window.location.search);
const product = params.get("product");
const request = params.get("request");

const requestField = document.getElementById("request-type");
const productField = document.getElementById("product-name");

if (requestField) {requestField.value = request || "";}
if (productField) {productField.value = product || "";}

const subjectField = document.getElementById("inquiry-subject");
const messageField = document.getElementById("inquiry-message");

if (product) {
  subjectField.value =
    `Product Enquiry: ${product}`;
  subjectField.readOnly = true;
  messageField.value =
    `Hello,
I would like to know more about pricing and ordering for ${product}.
Please contact me at your earliest convenience.
Thank you.`;
}

else if (
  request === "studio"
) {
  subjectField.value =
    "Studio Listing Request";
  subjectField.readOnly = true;
  messageField.value =
    `Hello,
I would like to request that my dance studio be listed in the Dance Your Sox Off Suppliers directory.
Studio Name:
Location:
Dance Styles:
Website:
Thank you.`;
}

else if (
  request === "event"
) {
  subjectField.value =
    "Event Submission Request";
  subjectField.readOnly = true;
  messageField.value =
    `Hello,
I would like to submit an event for inclusion in the Dance Your Sox Off Suppliers event directory.
Event Name:
Date:
Venue:
Description:
Thank you.`;
}

else {
  subjectField.readOnly = false;
}

window.addEventListener("DOMContentLoaded", () => {

  document.getElementById("inquiry-name").value = localStorage.getItem("inquiryName") || "";
  document.getElementById("inquiry-email").value = localStorage.getItem("inquiryEmail") || "";

  if (
    !product &&
    !request
  ) {
    document.getElementById(
      "inquiry-subject"
    ).value =
      localStorage.getItem(
        "inquirySubject"
      ) || "";
    document.getElementById(
      "inquiry-message"
    ).value =
      localStorage.getItem(
        "inquiryMessage"
      ) || "";
  }
}
);

document.getElementById("contact-form").addEventListener("submit", (e) => {
  localStorage.setItem("inquiryName", document.getElementById("inquiry-name").value);
  localStorage.setItem("inquiryEmail", document.getElementById("inquiry-email").value);
  localStorage.setItem("inquirySubject", document.getElementById("inquiry-subject").value);
  localStorage.setItem("inquiryMessage", document.getElementById("inquiry-message").value);

  const formMessage =
    document.getElementById(
      "form-message"
    );

  formMessage.textContent =
    "Thank you. Your enquiry has been submitted successfully.";

  formMessage.classList.add(
    "show-message"
  );

  formMessage.setAttribute(
    "tabindex",
    "-1"
  );

  formMessage.focus();

  formMessage.scrollIntoView({
    behavior: "smooth",
    block: "center"
  });
});