export function createBadge(iconSrc, text, side) {
  const wrap = document.createElement('div')
  wrap.classList.add('badge')
  if (side) wrap.classList.add(side)

  const img = document.createElement('img')
  img.src = iconSrc
  img.alt = ''

  const span = document.createElement('span')
  span.textContent = text
  wrap.append(img, span)
  return wrap
}
