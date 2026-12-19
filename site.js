const grid = document.querySelector('.projects')
const views = document.querySelectorAll('.switch button')
views.forEach((button,i)=>button.onclick=()=>{
  grid.classList.toggle('list',i===1)
  views.forEach(view=>view.setAttribute('aria-pressed',view===button))
})
const modal = document.querySelector('dialog')
const descriptions = [
  'Концепт сайту студії інтер’єрів. Головну сторінку побудовано навколо великих фотографій просторів. У картці інтер’єру можна переглянути планування, матеріали й деталі оздоблення, а потім залишити запит на консультацію.',
  'Концепт магазину навушників. На першому плані — сама модель. Поруч із вибором кольору й ціною розміщені три характеристики для швидкого порівняння — вага, час роботи та шумозаглушення.'
]
document.querySelectorAll('.project').forEach((button,i)=>button.onclick=()=>{
  modal.querySelector('h2').textContent=button.querySelector('strong').textContent
  modal.querySelector('p').textContent=descriptions[i]
  modal.querySelector('img').src=i?button.querySelector('img').src:'assets/1600210492486-724fe5c67fb0.jpg'
  modal.showModal()
})
modal.onclick=e=>{
  if(e.target.closest('a,button') || (e.target===modal && !modal.matches(':hover'))) modal.close()
}
