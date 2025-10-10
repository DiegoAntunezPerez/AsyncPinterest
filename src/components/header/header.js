import './header.css'
export const createHeader = () => {
  const header = document.createElement('header')
  header.classList.add('topbar')

  const logoBtn = document.createElement('a')
  logoBtn.href = './index.html'
  logoBtn.classList.add('logo')

  const logoImg = document.createElement('img')
  logoImg.src =
    'https://images.seeklogo.com/logo-png/27/1/pinterest-logo-png_seeklogo-273800.png'
  logoImg.alt = 'Logo Pinterest'
  logoBtn.appendChild(logoImg)
  header.appendChild(logoBtn)

  const left = document.createElement('div')
  left.classList.add('left')
  const nav = document.createElement('nav')
  const ul = document.createElement('ul')
  ul.classList.add('opciones')

  const opciones = ['Inicio', 'Explorar', 'Crear']
  for (const opcion of opciones) {
    const li = document.createElement('li')
    const btn = document.createElement('button')
    btn.textContent = opcion
    if (opcion === 'Inicio') btn.classList.add('init')
    li.append(btn)
    ul.append(li)
  }
  nav.append(ul)
  left.append(logoBtn, nav)

  const center = document.createElement('div')
  center.classList.add('center')
  const form = document.createElement('form')
  form.classList.add('search')
  const icon = document.createElement('img')
  icon.src = '/assets/search.svg'
  icon.alt = 'Buscar'
  const input = document.createElement('input')
  input.type = 'text'
  input.placeholder = 'Buscar'
  form.append(icon, input)
  center.append(form)

  const right = document.createElement('nav')
  right.classList.add('right')
  const ulRight = document.createElement('ul')
  ulRight.classList.add('icons')

  const icons = [
    { src: '/assets/bell-fill.svg', alt: 'Notificaciones' },
    { src: '/assets/chat-dots-fill.svg', alt: 'Mensajes' },
    { src: '/assets/person-fill.svg', alt: 'Perfil' }
  ]

  for (const icon of icons) {
    const li = document.createElement('li')
    const btn = document.createElement('button')
    btn.classList.add('icon')

    if (icon.alt === 'Perfil') {
      btn.classList.add('user')
    }

    const img = document.createElement('img')
    img.src = icon.src
    img.alt = icon.alt

    btn.append(img)
    li.append(btn)
    ulRight.append(li)
  }

  right.append(ulRight)
  header.append(left, center, right)

  return header
}
