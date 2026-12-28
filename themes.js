// The theme of both pages. A click on the title fades to the next one.
const themes = ['', 'one-piece', 'cyberpunk', 'candy-light', 'hexa-light', 'high-contrast']
const currentTheme = () => (themes.includes(localStorage.theme) ? localStorage.theme : '')
const nextTheme = () => themes[(themes.indexOf(currentTheme()) + 1) % themes.length]
const applyTheme = () => {
  const page = document.documentElement
  if (currentTheme()) page.dataset.theme = currentTheme()
  else delete page.dataset.theme
}
applyTheme()

// load gets something of a theme ready, show puts it on the page
function switchThemes(load = async () => {}, show = () => {}) {
  const change = async (canFade) => {
    const name = currentTheme()
    const loaded = await load(name)
    if (name !== currentTheme()) return
    const update = () => {
      applyTheme()
      return show(loaded)
    }
    if (canFade && document.startViewTransition) document.startViewTransition(update)
    else update()
  }
  const title = document.querySelector('.switch')
  title.addEventListener('pointerenter', () => load(nextTheme()))
  title.addEventListener('click', ({ target }) => {
    if (target.closest('a')) return
    localStorage.theme = nextTheme()
    change(!matchMedia('(prefers-reduced-motion: reduce)').matches)
  })
  // Going back to a page, after the theme was changed on the other one
  addEventListener('pageshow', ({ persisted }) => persisted && change(false))
}
