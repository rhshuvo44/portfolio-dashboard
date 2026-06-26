import axios from "axios";

/**
 * Centralized Axios instance for all API calls.
 *
 * Currently unused by the services layer (which reads from mock data),
 * but fully configured so that swapping a service from mock data to
 * real HTTP calls only requires changing the function body - not this
 * client setup.
 *
 * To connect a real backend:
 * 1. Set NEXT_PUBLIC_API_BASE_URL in .env.local (e.g. http://localhost:5000/api/v1)
 * 2. In each services/*.service.ts file, replace the mock implementation
 *    with a call through `apiClient` (examples are commented in each file).
 */
export const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000/api/v1",
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
});

// Attach access token from localStorage to every request, if present.
apiClient.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("portfolio_cms_auth_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

// Centralized response/error handling. Extend this to add refresh-token
// retry logic once the real backend is connected.
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 && typeof window !== "undefined") {
      // Placeholder for future refresh-token flow or redirect-to-login logic.
    }
    return Promise.reject(error);
  }
);
