import axios from "axios";

const api = axios.create({
  baseURL: "https://hackathon.techinfo.uz/api",
  timeout: 0,
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;
