const API_KEY = '5UYvvLYBJjial345jGobSwv7F6QHLMYfN7rLUroyoHE'

export const fetchPhotos = async (query = '') => {
  const url = query
    ? `https://api.unsplash.com/search/photos?query=${encodeURIComponent(
        query
      )}&per_page=20&client_id=${API_KEY}`
    : `https://api.unsplash.com/photos?per_page=20&client_id=${API_KEY}`
  const res = await fetch(url)
  if (!res.ok) throw new Error('Fallo al pedir fotos')
  const data = await res.json()

  return query ? data.results : data
}
