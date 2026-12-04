export function saveToStorage(key, data) {

  localStorage.setItem(
    key,
    JSON.stringify(data)
  );

}

export function getFromStorage(key) {

  const item =
    localStorage.getItem(key);

  return item
    ? JSON.parse(item)
    : null;

}

export function removeFromStorage(key) {

  localStorage.removeItem(key);

}