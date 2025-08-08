import axiosClient from "./axiosClient"

export const newsApi = {
  getAll: () => axiosClient.get("/news"),
  create: (data) => axiosClient.post("/news", data),
  update: (id, data) => axiosClient.put(`/news/${id}`, data),
  delete: (id) => axiosClient.delete(`/news/${id}`),
}