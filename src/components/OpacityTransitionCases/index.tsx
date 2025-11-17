'use client'

import gsap from 'gsap'
import { ReactNode, useEffect, useRef, useState } from 'react'

interface OpacityTransitionCasesProps {
  children: ReactNode[]
  onReachEnd?: () => void
  onLeaveEnd?: () => void
  onIndexChange?: (index: number) => void
}

export default function OpacityTransitionCases({ children, onReachEnd, onLeaveEnd, onIndexChange }: OpacityTransitionCasesProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const containerRef = useRef<HTMLDivElement>(null)
  const isTransitioning = useRef(false)
  const scrollTimeout = useRef<NodeJS.Timeout | null>(null)
  const touchStartY = useRef(0)
  const touchEndY = useRef(0)
  const isAtEnd = useRef(false)

  useEffect(() => {
    if (!containerRef.current) return

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault()

      // Limpa timeout anterior
      if (scrollTimeout.current) {
        clearTimeout(scrollTimeout.current)
      }

      // Debounce reduzido para resposta mais rápida
      scrollTimeout.current = setTimeout(() => {
        if (isTransitioning.current) return

        const direction = e.deltaY > 0 ? 1 : -1
        transitionToIndex(direction)
      }, 30) // Debounce reduzido de 50ms para 30ms
    }

    const handleTouchStart = (e: TouchEvent) => {
      touchStartY.current = e.touches[0].clientY
    }

    const handleTouchMove = (e: TouchEvent) => {
      e.preventDefault()
    }

    const handleTouchEnd = (e: TouchEvent) => {
      touchEndY.current = e.changedTouches[0].clientY

      const deltaY = touchStartY.current - touchEndY.current
      const minSwipeDistance = 50 // Distância mínima para considerar um swipe

      if (Math.abs(deltaY) > minSwipeDistance) {
        if (isTransitioning.current) return

        // Swipe para cima = próximo case, swipe para baixo = case anterior
        const direction = deltaY > 0 ? 1 : -1
        transitionToIndex(direction)
      }
    }

    const transitionToIndex = (direction: number) => {
      let nextIndex = currentIndex + direction

      // Para no primeiro case
      if (nextIndex < 0) {
        nextIndex = 0
        isTransitioning.current = false
        return
      }

      // Tentando avançar do último case para o footer
      if (nextIndex >= children.length) {
        if (currentIndex === children.length - 1) {
          // Sempre que tenta avançar do último case, vai para o footer
          isAtEnd.current = true
          onReachEnd?.()
        }
        isTransitioning.current = false
        return
      }

      // Se estava no footer e voltou para os cases
      if (isAtEnd.current) {
        isAtEnd.current = false
        onLeaveEnd?.()
      }

      isTransitioning.current = true

      // Atualiza o índice imediatamente
      setCurrentIndex(nextIndex)
      onIndexChange?.(nextIndex)

      // Pega os elementos atual e próximo
      const elements = containerRef.current?.children
      if (!elements) return

      const currentElement = elements[currentIndex] as HTMLElement
      const nextElement = elements[nextIndex] as HTMLElement

      // Seleciona os textos dos elementos
      const nextTexts = nextElement.querySelectorAll('h1, h2, h3, p, a, .text-content')
      const currentTexts = currentElement.querySelectorAll('h1, h2, h3, p, a, .text-content')

      gsap.set(nextElement, {
        opacity: 0,
        visibility: 'visible',
        zIndex: 2
      })

      gsap.set(nextTexts, {
        scale: 0.85,
        opacity: 0,
        y: 20
      })

      // Anima a saída e entrada simultaneamente com duração reduzida
      const timeline = gsap.timeline({
        onComplete: () => {
          // Limpa o elemento anterior
          gsap.set(currentElement, {
            visibility: 'hidden',
            zIndex: 1
          })

          // Delay reduzido para permitir nova transição mais rápido
          setTimeout(() => {
            isTransitioning.current = false
          }, 0)
        }
      })

      timeline
        .to(currentTexts, {
          scale: 0.85,
          opacity: 0,
          y: -20,
          duration: 1,
          ease: 'power2.inOut',
          stagger: 0.5
        }, 0)
        .to(currentElement, {
          opacity: 0,
          duration: 1,
          ease: 'power2.inOut'
        }, 0)
        .to(nextElement, {
          opacity: 1,
          duration: 1,
          ease: 'power2.inOut'
        }, 0)
        .to(nextTexts, {
          scale: 1,
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.5,
          ease: 'power2.out'
        }, 0)
    }

    const container = containerRef.current
    container.addEventListener('wheel', handleWheel, { passive: false })
    container.addEventListener('touchstart', handleTouchStart, { passive: false })
    container.addEventListener('touchmove', handleTouchMove, { passive: false })
    container.addEventListener('touchend', handleTouchEnd, { passive: false })

    return () => {
      container.removeEventListener('wheel', handleWheel)
      container.removeEventListener('touchstart', handleTouchStart)
      container.removeEventListener('touchmove', handleTouchMove)
      container.removeEventListener('touchend', handleTouchEnd)
      if (scrollTimeout.current) {
        clearTimeout(scrollTimeout.current)
      }
    }
  }, [children.length, currentIndex, onReachEnd, onLeaveEnd, onIndexChange])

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
            visibility: index === 0 ? 'visible' : 'hidden',
            pointerEvents: index === currentIndex ? 'auto' : 'none'
          }}
        >
          {child}
        </div>
      ))}
    </div>
  )
}
