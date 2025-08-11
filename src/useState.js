export function useState(initValue, onChange) {
  let state = initValue;

  function set(newValue) {
    if (typeof newValue === "function") state = newValue(state);
    else state = newValue;

    if (onChange) onChange(state);
  }

  function get() {
    return state;
  }

  return { get, set };
}
