import { fetchData } from "./dataService.js";

const EVENTS_FILE =
  "./data/events.json";

export async function getEvents() {

  const data =
    await fetchData(EVENTS_FILE);

  return data?.events || [];

}

function createEventCard(event) {
  const formattedDate =
    new Date(event.date)
      .toLocaleDateString(
        "en-ZA",
        {
          day: "numeric",
          month: "long",
          year: "numeric"
        }
      );
  return `
        <article class="event-card">

            <img
                src="${event.image}"
                alt="${event.title}"
                class="community-image">

            <div class="community-content">

                <h3>${event.title}</h3>

                <p><strong>Date:</strong> ${formattedDate}</p>

                <p><strong>Venue:</strong> ${event.venue}</p>

                <p><strong>Host:</strong> ${event.host}</p>

                <p>${event.description || ""}</p>

            </div>

        </article>
    `;
}

export async function loadFeaturedEvent() {

  const container =
    document.getElementById(
      "featured-event-card"
    );

  if (!container) return;

  const events =
    await getEvents();

  if (!events.length) {

    container.innerHTML =
      "<p>No upcoming events.</p>";

    return;

  }

  const today = new Date();

  const upcomingEvents =
    events.filter(
      event =>
        new Date(event.date) >= today
    );

  if (!upcomingEvents.length) {

    container.innerHTML =
      "<p>No upcoming events.</p>";

    return;

  }

  const featuredEvent =
    upcomingEvents
      .sort(
        (a, b) =>
          new Date(a.date) -
          new Date(b.date)
      )[0];

  container.innerHTML =
    createEventCard(
      featuredEvent
    );

}

export async function loadAllEvents() {

  const container =
    document.getElementById(
      "events-container"
    );

  if (!container) return;

  const events =
    await getEvents();

  container.innerHTML =
    events
      .sort(
        (a, b) =>
          new Date(a.date) -
          new Date(b.date)
      )
      .map(createEventCard)
      .join("");

}