import api from "./api";

export const authService = {
  login: (data) => api.post("/login", data).then((r) => r.data),
  register: (data) => api.post("/register", data).then((r) => r.data),
  me: () => api.get("/me").then((r) => r.data),
  logout: () => api.post("/logout").then((r) => r.data),
};