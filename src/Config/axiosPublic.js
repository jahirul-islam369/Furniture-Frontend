import axios from "axios";

const axiosPublic = axios.create({
  // baseURL: "http://",
  baseURL: "https://furniture-backend-mm7a.onrender.com",

  withCredentials: true,

  //   timeout: 1000,
  //   headers: { "X-Custom-Header": "foobar" },
});

export default axiosPublic;
