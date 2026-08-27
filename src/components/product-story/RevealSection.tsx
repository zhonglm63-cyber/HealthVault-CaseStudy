import { useEffect, useRef, useState, type ReactNode } from 'react'

interface RevealSectionProps {
  children: ReactNode
  className: string
  labelledBy: string
}

export function RevealSection({
  children,
  className,
  labelledBy,
}: RevealSectionProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const section = sectionRef.current

    if (!section || !('IntersectionObserver' in window)) {
      setIsVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.12 },
    )

    observer.observe(section)

    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      className={`reveal-section${isVisible ? ' reveal-section--visible' : ''} ${className}`}
      aria-labelledby={labelledBy}
    >
      {children}
    </section>
  )
}

