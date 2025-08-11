export function debounce(fnc, delay) {
  let timer;
  return function (...args) {
    clearTimeout(timer);

    return new Promise((resolve) => {
      timer = setTimeout(() => resolve(fnc.apply(this, args)), delay);
    });
  };
}
