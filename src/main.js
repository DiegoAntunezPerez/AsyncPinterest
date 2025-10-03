import { createHeader } from './components/header/header.js'
import { getPhotos, searchPhotos } from './components/service/unsplash.js'
import { createGallery, printPhotos } from './components/gallery/gallery.js'

const app = document.querySelector('#app')
app.append(createHeader(), createGallery())

let photosInicio = []
const form = document.querySelector('.search')
const input = form?.querySelector('input')

getPhotos()
  .then((photos) => {
    photosInicio = photos
    printPhotos(photos)
  })
  .catch((err) => console.log('Error al pedir fotos:', err))

form?.addEventListener('submit', (event) => {
  event.preventDefault()
  const q = input.value.trim()
  if (!q) return
  searchPhotos(q).then(printPhotos)
  input.value = ''
})
const logoBtn = document.querySelector('.logo')
logoBtn?.addEventListener('click', () => {
  printPhotos(photosInicio)
})
