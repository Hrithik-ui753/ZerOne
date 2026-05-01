import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

export const optimizeDiet = async (params) => {
  try {
    const response = await api.post('/optimize', params)
    return response.data
  } catch (error) {
    if (error.response) {
      // The server responded with an error status
      throw new Error(error.response.data.error || 'Server error occurred')
    } else if (error.request) {
      // The request was made but no response was received
      throw new Error('Unable to connect to server. Please check your connection.')
    } else {
      // Something happened in setting up the request
      throw new Error('Request failed. Please try again.')
    }
  }
}

export const getFoods = async () => {
  try {
    const response = await api.get('/foods')
    return response.data
  } catch (error) {
    if (error.response) {
      throw new Error(error.response.data.error || 'Server error occurred')
    } else if (error.request) {
      throw new Error('Unable to connect to server. Please check your connection.')
    } else {
      throw new Error('Request failed. Please try again.')
    }
  }
}

export const healthCheck = async () => {
  try {
    const response = await api.get('/health')
    return response.data
  } catch (error) {
    throw new Error('Health check failed')
  }
}
