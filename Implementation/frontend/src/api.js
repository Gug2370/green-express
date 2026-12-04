import axios from "axios";

// Send API calls to the Express server and attach the user's token when present.
const api = axios.create({ baseURL: "http://localhost:8800/api" });
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = "Bearer " + token;
  return config;
});

export function errorMessage(err) {
  return err.response?.data?.message || "Cannot reach the server. Is the backend running on port 8800?";
}

export function formatPrice(amount) {
  const value = Number(amount);
  if (!Number.isFinite(value)) return "Price unavailable";
  return value.toLocaleString("en-IN", { minimumFractionDigits: 0, maximumFractionDigits: 2 });
}

export function estimatePrice(service, weight) {
  const basePrice = Number(service?.base_price);
  const pricePerKg = Number(service?.price_per_kg);
  const parcelWeight = Number(weight);
  if (![basePrice, pricePerKg, parcelWeight].every(Number.isFinite) || basePrice < 0 || pricePerKg < 0 || parcelWeight <= 0) {
    return null;
  }
  return Number((basePrice + pricePerKg * parcelWeight).toFixed(2));
}

export function formatDate(date) {
  return new Date(date).toLocaleString("en-GB", {
    day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit",
  });
}

export default api;
