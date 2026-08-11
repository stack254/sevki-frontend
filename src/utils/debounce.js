export const debounce = (callback, delay) => {
  let timerId;

  const debounced = (...args) => {
    window.clearTimeout(timerId);
    timerId = window.setTimeout(() => callback(...args), delay);
  };

  debounced.cancel = () => window.clearTimeout(timerId);
  return debounced;
};
