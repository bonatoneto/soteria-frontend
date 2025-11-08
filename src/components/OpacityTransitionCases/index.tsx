'use client'

import gsap from 'gsap'
import { ReactNode, useEffect, useRef, useState } from 'react'

interface OpacityTransitionCasesProps {
  children: ReactNode[]
}

export default function OpacityTransitionCases({ children }: OpacityTransitionCasesProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const containerRef = useRef<HTMLDivElement>(null)
  const isTransitioning = useRef(false)

  useEffect(() => {
    if (!containerRef.current) return

    const handleWheel = async (e: WheelEvent) => {
      e.preventDefault()

      if (isTransitioning.current) return

      const direction = e.deltaY > 0 ? 1 : -1
      const nextIndex = currentIndex + direction

      if (nextIndex >= 0 && nextIndex < children.length) {
        isTransitioning.current = true

        // Pega os elementos atual e próximo
        const elements = containerRef.current?.children
        const currentElement = elements[currentIndex]
        const nextElement = elements[nextIndex]

        // Seleciona os textos dos elementos
        const nextTexts = nextElement.querySelectorAll('h1, h2, h3, p, .text-content')
        const currentTexts = currentElement.querySelectorAll('h1, h2, h3, p, .text-content')

        // Configura o próximo elemento e seus textos
        gsap.set(nextElement, {
          opacity: 0,
          display: 'block',
          zIndex: 2
        })

        gsap.set(nextTexts, {
          scale: 0.85,
          opacity: 0,
          y: 20
        })

        // Anima a saída e entrada simultaneamente
        await Promise.all([
          // Saída do elemento atual
          gsap.to(currentTexts, {
            scale: 0.85,
            opacity: 0,
            y: -20,
            duration: 0.8,
            ease: 'power2.inOut',
            stagger: 0.05
          }),
          gsap.to(currentElement, {
            opacity: 0,
            duration: 0.8,
            ease: 'power2.inOut'
          }),
          // Entrada do próximo elemento
          gsap.to(nextElement, {
            opacity: 1,
            duration: 0.8,
            ease: 'power2.inOut'
          }),
          gsap.to(nextTexts, {
            scale: 1,
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.05,
            ease: 'power2.out'
          })
        ])

        // Limpa o elemento anterior
        gsap.set(currentElement, {
          display: 'none',
          zIndex: 1
        })

        setCurrentIndex(nextIndex)
        isTransitioning.current = false
      }
    }

    const container = containerRef.current
    container.addEventListener('wheel', handleWheel, { passive: false })

    return () => {
      container.removeEventListener('wheel', handleWheel)
    }
  }, [children.length, currentIndex])

  return (
    <div
      ref={containerRef}
      className="opacity-cases-container"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100vh',
        overflow: 'hidden'
      }}
    >
      {children.map((child, index) => (
        <div
          key={index}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            opacity: index === 0 ? 1 : 0,
            display: index === 0 ? 'block' : 'none'
          }}
        >
          {child}
        </div>
      ))}
    </div>
  )
}
