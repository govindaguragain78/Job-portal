import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:7878/api/v1",
  withCredentials: true,
});

export default API;