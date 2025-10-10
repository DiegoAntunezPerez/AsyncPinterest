import { createHeader } from './components/header/header.js'
import { fetchPhotos } from './components/service/unsplash.js'
import { createGallery, printPhotos } from './components/gallery/gallery.js'

const app = document.querySelector('#app')
app.append(createHeader(), createGallery())

let photosInicio = []

fetchPhotos()
  .then((photos) => {
    photosInicio = photos
    printPhotos(photos)
  })
  .catch((err) => console.log('Error al cargar las fotos', err))

const form = document.querySelector('.search')
const input = form?.querySelector('input')

form?.addEventListener('submit', (e) => {
  e.preventDefault()
  const q = input.value.trim()
  if (!q) return
  fetchPhotos(q)
    .then(printPhotos)
    .catch((err) => console.log('Error al cargar resultados de búsqueda', err))
  input.value = ''
})

const logo = document.querySelector('.logo')
logo?.addEventListener('click', (e) => {
  e.preventDefault()
  printPhotos(photosInicio)
})
