function debounce(fn, delay) {
  let timeoutId = null;
  return function (...args) {
    if (timeoutId) clearTimeout(timeoutId);
    timeoutId = setTimeout(() => {
      fn.apply(this, args);
      timeoutId = null;
    }, delay);
  };
}

function myPromiseAll(promises) {
  const arr = Array.from(promises);
  if (arr.length === 0) return Promise.resolve([]);
  const results = [];
  let done = 0;
  return new Promise((resolve, reject) => {
    arr.forEach((p, i) => {
      Promise.resolve(p)
        .then((val) => {
          results[i] = val;
          done++;
          if (done === arr.length) resolve(results);
        })
        .catch(reject);
    });
  });
}

module.exports = { debounce, myPromiseAll };
