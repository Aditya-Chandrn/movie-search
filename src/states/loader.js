import { useState } from "../useState.js";

export const loading = useState(false, (state) => addLoader(state));

function addLoader(loadState) {
  const resultsDiv = document.querySelector("div#results");
  let timer;
  if (loadState) {
    const loaderDiv = document.createElement("div");
    loaderDiv.classList.add("loader");
    resultsDiv.appendChild(loaderDiv);

    let i = 0;
    let dots = "";
    timer = setInterval(() => {
      if (i++ % 5) dots += " .";
      else dots = "";
      loaderDiv.innerText = "Loading" + dots;
    }, 200);
  } else {
    resultsDiv.innerHTML = "";
    clearInterval(timer);
  }
}
