import api from "./api";

export const courseService = {
  getAll: (mine = false) => api.get("/courses", { params: { mine: mine ? 1 : 0 } }).then((r) => r.data),
  getOne: (id) => api.get(`/courses/${id}`).then((r) => r.data),
  create: (data) => api.post("/courses", data).then((r) => r.data),
  update: (id, data) => api.put(`/courses/${id}`, data).then((r) => r.data),
  remove: (id) => api.delete(`/courses/${id}`).then((r) => r.data),

  getLessons: (courseId) => api.get(`/courses/${courseId}/lessons`).then((r) => r.data),
  addLesson: (courseId, data) => api.post(`/courses/${courseId}/lessons`, data).then((r) => r.data),
  updateLesson: (lessonId, data) => api.put(`/lessons/${lessonId}`, data).then((r) => r.data),
  removeLesson: (lessonId) => api.delete(`/lessons/${lessonId}`).then((r) => r.data),

  enroll: (courseId) => api.post(`/courses/${courseId}/enroll`).then((r) => r.data),
  completeLesson: (courseId, lessonId) =>
    api.post(`/courses/${courseId}/complete-lesson`, { lesson_id: lessonId }).then((r) => r.data),
  myEnrollments: () => api.get("/enrollments").then((r) => r.data),
};