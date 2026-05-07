import api from './index'

export function getFavorites() {
  return api.get('/favorites')
}

export function addFavorite(toolName) {
  return api.post('/favorites', { toolName })
}

export function removeFavorite(toolName) {
  return api.delete(`/favorites/${toolName}`)
}
