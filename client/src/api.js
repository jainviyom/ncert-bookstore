const SESSION_KEY = 'ncert-bookstore-session-id';

function getSessionId() {
  let id = localStorage.getItem(SESSION_KEY);
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem(SESSION_KEY, id);
  }
  return id;
}

async function request(path, options = {}) {
  const res = await fetch(`/api${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      'x-session-id': getSessionId(),
      ...options.headers,
    },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Request failed: ${res.status}`);
  }
  return data;
}

export const api = {
  getClasses: () => request('/classes'),
  getSubjects: (classNumber) => request(`/classes/${classNumber}/subjects`),
  getCatalogEntry: (classNumber, subjectSlug) => request(`/catalog/${classNumber}/${subjectSlug}`),
  getCart: () => request('/cart'),
  addToCart: (bookCode, chapterNumber) =>
    request('/cart/items', { method: 'POST', body: JSON.stringify({ bookCode, chapterNumber }) }),
  updateCartItem: (itemId, quantity) =>
    request(`/cart/items/${itemId}`, { method: 'PATCH', body: JSON.stringify({ quantity }) }),
  removeCartItem: (itemId) => request(`/cart/items/${itemId}`, { method: 'DELETE' }),
  checkout: (payment) => request('/checkout', { method: 'POST', body: JSON.stringify({ payment }) }),
  getOrders: () => request('/orders'),
  getOrder: (orderId) => request(`/orders/${orderId}`),
};
