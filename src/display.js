import { getMovies } from "./app.js";
import { pageNo } from "./states/pageNo.js";

const resultsDiv = document.querySelector("div#results");

export function displayError(error) {
  resultsDiv.innerHTML = "";
  const errorDiv = document.createElement("div");
  errorDiv.innerText = error;
  resultsDiv.appendChild(errorDiv);
}

export function displaySearchResults(movies) {
  resultsDiv.innerHTML = "";
  const movieDataDiv = document.createElement("div");
  movieDataDiv.style = "display: flex; gap: 20px; flex-wrap: wrap";

  for (const movie of movies) {
    const movieDiv = `<div style="display:flex; flex-direction: column; gap: 5px; flex-wrap: wrap; box-sizing: border-box; align-items: center; width: 350px; text-align: center;">
      <img src = "${movie.Poster}" alt = "${movie.Title}" title="${movie.Title}" style="width: 300px; padding: 10px"/>
      <div><b>${movie.Title}</b></div>
      <div>${movie.Year}</div>
    </div>`;

    movieDataDiv.innerHTML += movieDiv;
  }

  const title = document.querySelector("input#q").value;
  const pageBtns = document.createElement("div");

  const backBtn = document.createElement("button");
  backBtn.innerText = "<";
  backBtn.onclick = () => {
    if (pageNo.get() - 1 <= 1) backBtn.disabled = true;
    else pageNo.set((prev) => --prev);
    getMovies(title);
  };

  const forwardBtn = document.createElement("button");
  forwardBtn.innerText = ">";
  forwardBtn.onclick = () => {
    if (movies.length <= 20) forwardBtn.disabled = true;
    else pageNo.set((prev) => ++prev);
    getMovies(title);
  };

  pageBtns.appendChild(backBtn);
  pageBtns.appendChild(forwardBtn);

  pageBtns.style = "display: flex; gap: 10px";

  resultsDiv.appendChild(movieDataDiv);
  resultsDiv.appendChild(pageBtns);
}
