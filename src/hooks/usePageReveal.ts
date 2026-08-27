import { useLayoutEffect, useRef } from 'react'

export function usePageReveal() {
  const pageRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const page = pageRef.current

    if (!page) {
      return
    }

    const sections = Array.from(
      page.querySelectorAll<HTMLElement>('.case-hero, .case-section'),
    )
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    page.classList.add('motion-enabled')
    sections.forEach((section, index) => {
      section.classList.add('motion-reveal')
      section.style.setProperty(
        '--motion-section-delay',
        `${Math.min(index * 35, 140)}ms`,
      )
    })

    if (reduceMotion || !('IntersectionObserver' in window)) {
      sections.forEach((section) => section.classList.add('is-motion-visible'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return
          }

          entry.target.classList.add('is-motion-visible')
          observer.unobserve(entry.target)
        })
      },
      { rootMargin: '0px 0px -8%', threshold: 0.08 },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return pageRef
}
