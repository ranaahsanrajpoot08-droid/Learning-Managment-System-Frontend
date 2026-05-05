import api from "./api";

export const quizService = {
  getAll: () => api.get("/quizzes").then((r) => r.data),
  getOne: (id) => api.get(`/quizzes/${id}`).then((r) => r.data),
  create: (data) => api.post("/quizzes", data).then((r) => r.data),
  update: (id, data) => api.put(`/quizzes/${id}`, data).then((r) => r.data),
  remove: (id) => api.delete(`/quizzes/${id}`).then((r) => r.data),
  submit: (id, answers) => api.post(`/quizzes/${id}/submit`, { answers }).then((r) => r.data),
  myResults: () => api.get("/my-results").then((r) => r.data),
};