
import axiosClient from "./axiosClient"

export const servicesApi = {
  getAll: () => axiosClient.get("/services"),
  create: (data) => axiosClient.post("/services", data),
  update: (id, data) => axiosClient.put(`/services/${id}`, data),
  delete: (id) => axiosClient.delete(`/services/${id}`),
}