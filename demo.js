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
