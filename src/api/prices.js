// endpoint pricewatch_api
const API_URL = "http://localhost:3000";

export async function getPrices(filters = {}) {
  const params = new URLSearchParams(filters);
  const res = await fetch(`${API_URL}/prices?${params}`);
  return res.json();
}

export async function createPrice(price) {
  const res = await fetch(`${API_URL}/prices`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(price),
  });
  const data = await res.json();
  if (!res.ok) {
    const msg = data?.message ? (Array.isArray(data.message) ? data.message.join(' ') : data.message) : 'Erro ao cadastrar preço.';
    const error = new Error(msg);
    error.status = res.status;
    throw error;
  }
  return data;
}

export async function getMinRecent(days = 14) {
  const res = await fetch(`${API_URL}/prices/min-recent?days=${days}`);
  return res.json();
}
