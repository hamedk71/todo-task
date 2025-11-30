// Common types will be defined here
// API Error Response (can be used across different API modules)
export interface ApiError {
  message: string
  status?: number
}
