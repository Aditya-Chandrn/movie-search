import { searchApiCall } from "./api.js";

export async function getPopular(signal) {
  let popular = JSON.parse(localStorage.getItem("popularMovies"));

  const DEFAULT_QUERY = "marvel";

  if (!popular || !Array.isArray(popular)) {
    popular = await searchApiCall(DEFAULT_QUERY, signal);

    if (Array.isArray(popular.data))
      localStorage.setItem("popularMovies", JSON.stringify(popular.data));
  }

  return popular;
}

export function addToFavorite(movie) {
  let popular = JSON.parse(localStorage.getItem("popularMovies"));
  popular.push(movie);
  localStorage.setItem("popularMovies", JSON.stringify(popular));
}

export function getFavorites() {
  let favorites = JSON.parse(localStorage.getItem("favoriteMovies")) || [];

  if (!favorites || !favorites.isArray()) {
    if (favorites.isArray())
      localStorage.setItem("favoriteMovies", JSON.stringify(favorites));
  }

  return favorites;
}
