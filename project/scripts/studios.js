import { fetchData } from "./dataService.js";

const STUDIOS_FILE =
  "./data/studios.json";

export async function getStudios() {

  const data =
    await fetchData(STUDIOS_FILE);

  return data?.studios || [];

}

function createStudioCard(studio) {

  return `
        <article class="studio-card">

            <img
                src="${studio.image}"
                alt="${studio.name}"
                class="community-image">

            <div class="community-content">

                <h3>${studio.name}</h3>

                <p>
                    <strong>Location:</strong>
                    ${studio.city}
                </p>

                <p>
                    <strong>Styles:</strong>
                    ${studio.styles}
                </p>

                <a
                    class="accent-btn"
                    href="${studio.website}"
                    target="_blank"
                    rel="noopener noreferrer">
                    Visit Website
                </a>

            </div>

        </article>
    `;
}

export async function loadFeaturedStudio() {

  const container =
    document.getElementById(
      "featured-studio-card"
    );

  if (!container) return;

  const studios =
    await getStudios();

  if (!studios.length) {

    container.innerHTML =
      "<p>No studios available.</p>";

    return;
  }

  const featuredStudio =
    studios.find(
      studio =>
        studio.featured
    ) || studios[0];

  container.innerHTML =
    createStudioCard(
      featuredStudio
    );

}

export async function loadAllStudios() {

  const container =
    document.getElementById(
      "studios-container"
    );

  if (!container) return;

  const studios =
    await getStudios();

  container.innerHTML =
    studios
      .map(createStudioCard)
      .join("");

}