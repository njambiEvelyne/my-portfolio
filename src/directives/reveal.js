
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return

      entry.target.classList.add('is-visible')
      observer.unobserve(entry.target)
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

    // Give the browser time to render the hidden state
    // before starting the intersection observer.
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
