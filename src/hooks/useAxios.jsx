import axios from "axios";

export const useAxios = () => {
  const token = localStorage.getItem("token");

  const api = axios.create({
    baseURL: "http://82.112.227.155:5006/api/",

    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    validateStatus: function (status) {
      return (
        (status >= 200 && status < 300) ||
        status === 400 ||
        status === 401 ||
        status === 403 ||
        status === 404 ||
        status === 500
      );
    },
  });

  api.interceptors.request.use(
    (config) => {
      const token = localStorage.getItem("token");
      if (token) config.headers.Authorization = `Bearer ${token}`;
      return config;
    },
    (error) => Promise.reject(error)
  );

  api.interceptors.response.use(
    (response) => {
      // Check if token is invalid or expired
      if (
        response.status === 401 ||
        (response.data &&
          response.data.success === false &&
          response.data.message === "Token is not valid.")
      ) {
        // Clear token and user data from localStorage
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        // Redirect to login page
        window.location.href = "/login";
      }
      return response;
    },
    (error) => {
      // Handle network errors or other errors
      if (error.response && error.response.status === 401) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        window.location.href = "/login";
      }
      return Promise.reject(error);
    }
  );

  return api;
};
