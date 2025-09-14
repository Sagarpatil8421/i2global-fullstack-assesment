import axios from "axios";

const api = axios.create({
  baseURL: "http://127.0.0.1:8000/api",
});

export const signupUser = (data) => api.post("/users/signup/", data);
export const loginUser = (data) => api.post("/users/login/", data);

export const createNote = (data) => api.post("/notes/create/", data);
export const getNotes = (userId) => api.get(`/notes/list/?user_id=${userId}`);
export const updateNote = (id, data) => api.put(`/notes/update/${id}/`, data);
export const deleteNote = (id) => api.delete(`/notes/delete/${id}/`);

export default api;
