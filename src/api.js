import { debounce } from "./debounce.js";
import { loading } from "./states/loader.js";
import { pageNo } from "./states/pageNo.js";

export const searchApiCall = debounce(fetchApiCall, 400);

const API_KEY = "";

async function fetchApiCall(title, signal) {
  loading.set(true);

  try {
    const url = `https://www.omdbapi.com/?s=${encodeURIComponent(
      title
    )}&apikey=${API_KEY}&page=${pageNo.get() || 1}&r=json&type=movie`;

    const response = await fetch(url, {
      headers: { Accept: "application/json" },
      signal,
    });

    const data = await response.json();

    if (data.Response === "True") {
      if (!data.Search)
        return { status: false, message: `No results of "${title}"` };

      return { status: true, data: data.Search };
    } else return { status: false, message: `Error searching movies` };
  } catch (error) {
    if (error.name === "AbortError") {
      return { status: false, message: "Search request timed out" };
    }
    return { status: false, message: `Error searching movies` };
  }
}
