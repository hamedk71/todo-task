import axios, { AxiosInstance, AxiosError } from 'axios'
import { API_BASE_URL } from '../constants'

// Create axios instance with base configuration
const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000, // 10 seconds
})

// Request interceptor (optional - for adding auth tokens, etc.)
apiClient.interceptors.request.use(
  config => {
    // Add any request modifications here (e.g., auth tokens)
    return config
  },
  error => {
    return Promise.reject(error)
  }
)

// Response interceptor (optional - for error handling)
apiClient.interceptors.response.use(
  response => {
    return response
  },
  (error: AxiosError) => {
    // Handle common errors here
    return Promise.reject(error)
  }
)

export default apiClient
