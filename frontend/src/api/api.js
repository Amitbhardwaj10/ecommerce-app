import axios from "axios";

const apiRoot = import.meta.env.PROD
  ? "/api/v1"
  : import.meta.env.VITE_API_BASE_URL || "http://localhost:8080/api/v1";

export const api = axios.create({
	baseURL: apiRoot.replace(/\/api\/?$/, "/api/v1"),
	withCredentials: true,
});

let refreshRequest;

api.interceptors.response.use(
	(response) => response,
	async (error) => {
		const originalRequest = error.config;
		const isUnauthorized = error.response?.status === 401;
		const isAuthRequest = /\/auth\/(login|register|refresh)(\?|$)/.test(originalRequest?.url || "");

		if (!isUnauthorized || !originalRequest || originalRequest._retried || isAuthRequest) {
			return Promise.reject(error);
		}

		originalRequest._retried = true;
		try {
			refreshRequest ||= api.post("/auth/refresh").finally(() => {
				refreshRequest = null;
			});
			await refreshRequest;
			return api(originalRequest);
		} catch (refreshError) {
			return Promise.reject(refreshError);
		}
	},
);
