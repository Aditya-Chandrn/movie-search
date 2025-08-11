import { displayError, displaySearchResults } from "./display.js";
import { loading } from "./states/loader.js";
import { searchApiCall } from "./api.js";
import { getFavorites, getPopular } from "./favorite.js";

const inputDiv = document.querySelector("input#q");
inputDiv.addEventListener(
  "input",
  async (e) => await getMovies(e.target.value.trim())
);

const favoritesBtn = document.querySelector("button#favorites");
favoritesBtn.onclick = () => {
  const favorites = getFavorites();
  displaySearchResults(favorites);
};

const homeBtn = document.querySelector("button#home");
homeBtn.onclick = () => {
  const popular = getPopular();
  displaySearchResults(popular);
};

await getMovies(null, true);

export async function getMovies(title, favorite = false) {
  if (!favorite && !title) return;

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 20 * 1000);

  try {
    const result = await (favorite
      ? getPopular(controller.signal)
      : searchApiCall(title, controller.signal));

    loading.set(false);
    if (result.status) displaySearchResults(result.data);
    else displayError(result.message);
  } catch (error) {
    if (error.name === "AbortError") {
      displayError("Search request timed out");
    } else {
      displayError("Error searching movies");
    }
  } finally {
    clearTimeout(timeoutId);
  }
}
