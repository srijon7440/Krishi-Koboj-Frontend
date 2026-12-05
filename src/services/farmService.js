import apiRequest from './apiClient.js'

// Local mock farm operations. No HTTP requests are made.
export function createFarm(farmData) {
  return apiRequest('/farms', {
    method: 'POST',
    body: JSON.stringify(farmData),
  })
}

export function getFarm(farmId) {
  return apiRequest(`/farms/${farmId}`)
}
