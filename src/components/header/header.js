export const createHeader = () => {
  const header = document.createElement('header')
  header.classList.add('topbar')

  const logoBtn = document.createElement('img')
  logoBtn.src = '/src/components/assets/Pinterest-logo.png'
  logoBtn.alt = 'Logo Pinterest'
  logoBtn.classList.add('logo')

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
  icon.src = '/src/components/assets/search.svg'
  icon.alt = 'Buscar'

  const input = document.createElement('input')
  input.type = 'text'
  input.placeholder = 'Buscar'

  form.append(icon, input)
  center.append(form)

  const right = document.createElement('div')
  right.classList.add('right')

  const bell = document.createElement('img')
  bell.src = '/src/components/assets/bell-fill.svg'
  bell.alt = 'Notificaciones'
  bell.classList.add('icon')

  const chat = document.createElement('img')
  chat.src = '/src/components/assets/chat-dots-fill.svg'
  chat.alt = 'Mensajes'
  chat.classList.add('icon')

  const profile = document.createElement('img')
  profile.src = '/src/components/assets/person-fill.svg'
  profile.alt = 'Perfil'
  profile.classList.add('icon', 'user')

  right.append(bell, chat, profile)
  header.append(left, center, right)

  return header
}
