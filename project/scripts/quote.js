import {
  saveToStorage,
  getFromStorage
} from "./storage.js";

const API_KEY =
  "cC3J80VJ0qXlr39gnMKHcT9Bqk44SfXN2lxVk443";

const QUOTE_URL =
  "https://api.api-ninjas.com/v2/quoteoftheday";

function displayQuote(quote) {

  document.querySelector("#quote-text").textContent =
    `"${quote.quote}"`;

  document.querySelector("#quote-author").textContent =
    `— ${quote.author}`;

}

export async function getQuote() {

  const today =
    new Date()
      .toISOString()
      .split("T")[0];

  const savedQuote =
    getFromStorage("dailyQuote");

  if (
    savedQuote &&
    savedQuote.date === today
  ) {
    displayQuote(savedQuote);
    return;
  }

  try {

    const response =
      await fetch(QUOTE_URL, {
        headers: {
          "X-Api-Key": API_KEY
        }
      });

    if (!response.ok) {

      throw new Error(
        `HTTP Error: ${response.status}`
      );

    }

    const data =
      await response.json();

    console.log("Quote API:", data);

    const quote = {
      date: today,

      quote: Array.isArray(data)
        ? data[0].quote
        : data.quote,

      author: Array.isArray(data)
        ? data[0].author
        : data.author
    };

    saveToStorage(
      "dailyQuote",
      quote
    );

    displayQuote(quote);

  } catch (error) {

    console.error(
      "Quote Error:",
      error
    );

    document.querySelector("#quote-text")
      .textContent =
      "Success comes from showing up every day and giving your best effort.";

    document.querySelector("#quote-author")
      .textContent =
      "Dance Your Sox Off";

  }

}