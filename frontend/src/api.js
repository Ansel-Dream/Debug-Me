const API_BASE_URL = "http://localhost:5000/api";

export async function login(payload) {
  const response = await fetch(`${API_BASE_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  return response.json();
}

export async function getDashboard(token) {
  const response = await fetch(`${API_BASE_URL}/dashboard`, {
    headers: { Authorization: token }
  });
  return response.json();
}

export async function getOrders(filters) {
  const params = new URLSearchParams(filters);
  const response = await fetch(`${API_BASE_URL}/orders?${params.toString()}`);
  return response.json();
}

export async function createOrder(payload, token) {
  const response = await fetch(`${API_BASE_URL}/orders`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: token
    },
    body: JSON.stringify(payload)
  });
  return response.json();
}

export async function getInventory() {
  const response = await fetch(`${API_BASE_URL}/inventory`);
  return response.json();
}

export async function getTickets(filters) {
  const params = new URLSearchParams(filters);
  const response = await fetch(`${API_BASE_URL}/tickets?${params.toString()}`);
  return response.json();
}
