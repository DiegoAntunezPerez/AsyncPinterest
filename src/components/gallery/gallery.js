export const createGallery = () => {
  const section = document.createElement('section')
  section.id = 'gallery'
  return section
}

export const printPhotos = (photos) => {
  const gallery = document.querySelector('#gallery')
  if (!gallery) return
  gallery.innerHTML = ''

  for (const photo of photos) {
    const card = document.createElement('article')
    card.classList.add('photo')

    const img = document.createElement('img')
    img.src = photo.urls.regular
    img.alt = photo.alt_description || 'Foto'
    card.append(img)

    const badges = document.createElement('div')
    badges.classList.add('badges')

    const leftBadge = document.createElement('div') // Div de contador camara
    leftBadge.classList.add('badge', 'left1')
    const camIcon = document.createElement('img')
    camIcon.src = '/src/components/assets/camera-fill.svg'
    camIcon.alt = 'Fotos'
    const totalSpan = document.createElement('span')
    totalSpan.textContent = `+${photo.user?.total_photos ?? 0}`
    leftBadge.append(camIcon, totalSpan)

    const rightBadge = document.createElement('div') // Div de contador de likes
    rightBadge.classList.add('badge', 'right1')
    const heartIcon = document.createElement('img')
    heartIcon.src = '/src/components/assets/suit-heart-fill.svg'
    heartIcon.alt = 'Likes'
    const likesSpan = document.createElement('span')
    likesSpan.textContent = `${photo.likes ?? 0}`
    rightBadge.append(heartIcon, likesSpan)

    badges.append(leftBadge, rightBadge)
    card.append(badges)

    const visitBtn = document.createElement('button') // Creo  boton de visita
    visitBtn.classList.add('visit')
    visitBtn.textContent = 'Visitar'
    card.append(visitBtn)

    const avatarWrap = document.createElement('div') // Creo perfil usuario
    avatarWrap.classList.add('avatar-wrap')
    const avatar = document.createElement('img')
    avatar.classList.add('avatar')
    avatar.src =
      photo.user?.profile_image?.small ||
      '/src/components/assets/avatar-fallback.svg'
    avatar.alt = photo.user?.name ? `Avatar de ${photo.user.name}` : 'Avatar'
    avatarWrap.append(avatar)
    card.append(avatarWrap)

    const info = document.createElement('div') // Creo la info de autor y fecha
    info.classList.add('meta')

    const name = document.createElement('p')
    name.textContent = photo.user?.name || 'Autor'

    const date = document.createElement('p')
    const uploadIcon = document.createElement('img')
    uploadIcon.src =
      '/src/components/assets/upload_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg'
    uploadIcon.alt = 'Subido'
    uploadIcon.classList.add('upload')

    date.append(uploadIcon, photo.created_at || '')

    info.append(name, date)
    card.append(info)

    gallery.append(card)
  }
}
