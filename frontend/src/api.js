import axios from "axios";

const baseURL =
  import.meta.env.MODE === "production"
    ? import.meta.env.VITE_API_URL_PRODUCTION
    : import.meta.env.VITE_API_URL_LOCAL;

if (import.meta.env.MODE === "production") {
  console.log("[PROD] Using backend URL:", baseURL);
}

const api = axios.create({
  baseURL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

export const regenerateMealPlan = (data) => {
  return api.post("/mealplan/regenerate", data);
};

export default api;
