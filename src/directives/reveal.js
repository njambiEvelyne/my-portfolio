
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        // Show the element when it enters the screen.
        entry.target.classList.add('is-visible')
      } else {
        // Hide it when it leaves the screen.
        // This allows the animation to play again when revisited.
        entry.target.classList.remove('is-visible')
      }
    })
  },
  {
    threshold: 0.15,
    rootMargin: '0px 0px -40px 0px',
  },
)

export const vReveal = {
  mounted(el, { value = 0 }) {
    el.classList.add('reveal')
    el.style.setProperty('--delay', `${value}ms`)

    requestAnimationFrame(() => {
      if (el.isConnected) {
        observer.observe(el)
      }
    })
  },

  unmounted(el) {
    observer.unobserve(el)
  },
}
