import { useEffect } from 'react'

function isInViewport(el: Element) {
  const rect = el.getBoundingClientRect()
  const viewHeight = window.innerHeight || document.documentElement.clientHeight
  return rect.top < viewHeight - 60 && rect.bottom > 60
}

function revealElement(el: Element) {
  el.classList.add('visible')
}

function revealInViewport() {
  document.querySelectorAll('.reveal:not(.visible)').forEach((el) => {
    if (isInViewport(el)) revealElement(el)
  })
}

export function useReveal() {
  useEffect(() => {
    const elements = document.querySelectorAll('.reveal')

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            revealElement(entry.target)
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.05, rootMargin: '0px 0px -20px 0px' },
    )

    elements.forEach((el) => {
      if (isInViewport(el)) {
        revealElement(el)
      } else {
        observer.observe(el)
      }
    })

    const onHashChange = () => {
      requestAnimationFrame(() => {
        revealInViewport()
        setTimeout(revealInViewport, 400)
        setTimeout(revealInViewport, 800)
      })
    }

    const onScroll = () => revealInViewport()

    window.addEventListener('hashchange', onHashChange)
    window.addEventListener('scroll', onScroll, { passive: true })

    if (window.location.hash) {
      onHashChange()
    }

    return () => {
      observer.disconnect()
      window.removeEventListener('hashchange', onHashChange)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])
}
