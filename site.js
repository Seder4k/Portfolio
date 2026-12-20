const grid = document.querySelector('.projects')
const views = document.querySelectorAll('.switch button')
views.forEach((button,i)=>button.onclick=()=>{
  grid.classList.toggle('list',i===1)
  views.forEach(view=>view.setAttribute('aria-pressed',view===button))
})
