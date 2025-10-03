export const getPhotos = async () => {
  const res = await fetch(
    'https://api.unsplash.com/photos/?client_id=5UYvvLYBJjial345jGobSwv7F6QHLMYfN7rLUroyoHE'
  )
  const photos = await res.json()
  return photos
}

export const searchPhotos = async (query) => {
  const res = await fetch(
    `https://api.unsplash.com/search/photos?query=${query}&per_page=20&client_id=5UYvvLYBJjial345jGobSwv7F6QHLMYfN7rLUroyoHE`
  )
  const data = await res.json()
  return data.results
}
