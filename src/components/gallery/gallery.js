import './gallery.css'
import { createBadge } from '../badge/badge.js'

export const createGallery = () => {
  const section = document.createElement('main')
  section.id = 'gallery'
  return section
}

export const printPhotos = (photos) => {
  const gallery = document.querySelector('#gallery')
  if (!gallery) return
  gallery.innerHTML = ''

  if (!photos || photos.length === 0) {
    gallery.innerHTML = '<p class="error">No se encontraron resultados</p>'
    return
  }

  for (const photo of photos) {
    const card = document.createElement('article')
    card.classList.add('photo')

    const img = document.createElement('img')
    img.src = photo.urls.regular
    img.alt = photo.alt_description || 'Foto'
    card.append(img)

    const badges = document.createElement('div')
    badges.classList.add('badges')

    const cameraBadge = createBadge(
      '/assets/camera-fill.svg',
      `+${photo.user?.total_photos ?? 0}`,
      'badge-left'
    )
    const likesBadge = createBadge(
      '/assets/suit-heart-fill.svg',
      `${photo.likes ?? 0}`,
      'badge-right'
    )

    badges.append(cameraBadge, likesBadge)
    card.append(badges)

    const visit = document.createElement('a')
    visit.classList.add('visit')
    visit.href = photo.links?.html || '#'
    visit.target = '_blank'
    visit.rel = 'noopener noreferrer'
    visit.textContent = 'Visitar'
    card.append(visit)

    const avatarWrap = document.createElement('div')
    avatarWrap.classList.add('avatar-wrap')
    const avatar = document.createElement('img')
    avatar.classList.add('avatar')
    avatar.src =
      photo.user?.profile_image?.small || '/assets/avatar-fallback.svg'
    avatar.alt = photo.user?.name ? `Avatar de ${photo.user.name}` : 'Avatar'
    avatarWrap.append(avatar)
    card.append(avatarWrap)

    const info = document.createElement('div')
    info.classList.add('meta')

    const name = document.createElement('p')
    name.textContent = photo.user?.name || 'Autor'

    const date = document.createElement('p')
    const uploadIcon = document.createElement('img')
    uploadIcon.src = '/assets/upload_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg'
    uploadIcon.alt = 'Subido'
    uploadIcon.classList.add('upload')

    date.append(uploadIcon, photo.created_at || '')
    info.append(name, date)
    card.append(info)

    gallery.append(card)
  }
}
