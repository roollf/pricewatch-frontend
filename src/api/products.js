// endpoint pricewatch_api
const API_URL = "http://localhost:3000";

export async function getProducts(name) {
  let url = `${API_URL}/products`;
  if (name) {
    url += `?name=${encodeURIComponent(name)}`;
  }
  const res = await fetch(url);
  return res.json();
}

export async function createProduct(product) {
  const res = await fetch(`${API_URL}/products`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(product),
  });
  return res.json();
}

export async function updateProduct(id, update) {
  const res = await fetch(`${API_URL}/products/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(update),
  });
  return res.json();
}
