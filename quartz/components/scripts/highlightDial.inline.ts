document.addEventListener('nav', () => {
  const dots = document.querySelectorAll('.dial-dot')
  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      const color = dot.getAttribute('data-color')
      if (color) {
        document.documentElement.style.setProperty('--highlight', color + '33')
        document.documentElement.style.setProperty('--textHighlight', color + '66')
        localStorage.setItem('highlight-color', color)
      }
    })
  })

  const savedColor = localStorage.getItem('highlight-color')
  if (savedColor) {
    document.documentElement.style.setProperty('--highlight', savedColor + '33')
    document.documentElement.style.setProperty('--textHighlight', savedColor + '66')
  }
})
