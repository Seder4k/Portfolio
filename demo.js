const form = document.querySelector('form')
if (form) {
  const english = document.documentElement.lang === 'en'
  const statusBox = form.querySelector('[role=status]')
  const time = form.querySelector('select')
  function calculate() {
    let total = 0
    const selection = []
    for (const input of form.querySelectorAll('input')) {
      const count = input.type === 'number' ? Number(input.value) : Number(input.checked)
      if (count > 0 && input.validity.valid) {
        total += count * Number(input.dataset.price)
        selection.push(input.parentElement.firstChild.textContent + (count > 1 ? ' × ' + count : ''))
      }
    }
    form.querySelector('output').value = total + ' ₴'
    statusBox.textContent = ''
    if (time) selection.push(time.value)
    return selection
  }
  form.oninput = calculate
  form.onsubmit = event => {
    event.preventDefault()
    const selected = calculate()
    const notice = english ? 'Demo only. Nothing was submitted.' : 'Демо. Дані залишаються на цій сторінці.'
    statusBox.textContent = selected.length ? selected.join(', ') + '. ' + notice :
      (english ? 'Select at least one item.' : 'Виберіть хоча б одну позицію.')
  }
  calculate()
}

const gallery = document.querySelector('.atria .intro')
if (gallery) {
  const pictures = [...document.querySelectorAll('figure img')]
  const hero = gallery.querySelector('img')
  const controls = document.createElement('div')
  controls.className = 'slides'
  let current = 0
  const english = document.documentElement.lang === 'en'
  for (const direction of [-1, 1]) {
    const button = document.createElement('button')
    const previous = direction < 0
    button.textContent = previous ? '←' : '→'
    button.setAttribute('aria-label', previous
      ? (english ? 'Previous interior' : 'Попередній інтер’єр')
      : (english ? 'Next interior' : 'Наступний інтер’єр'))
    button.onclick = () => {
      current = (current + direction + pictures.length) % pictures.length
      hero.src = pictures[current].src
      hero.alt = pictures[current].nextElementSibling.textContent
    }
    controls.append(button)
  }
  gallery.append(controls)
}

const sonicTitle = document.querySelector('.sonic h1')
if (sonicTitle) {
  const wave = document.createElement('div')
  wave.className = 'wave'
  wave.setAttribute('aria-hidden', 'true')
  for (let i = 0; i < 32; i++) {
    const bar = document.createElement('i')
    bar.style.height = (12 + 86 * Math.abs(Math.sin(i * .32) * Math.cos(i * .73))) + '%'
    wave.append(bar)
  }
  sonicTitle.before(wave)
}
