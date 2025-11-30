/**
 * OpacityTransition Component
 *
 * Componente genérico para criar transições de opacidade entre elementos filhos.
 * Suporta navegação via scroll do mouse e gestos touch (swipe).
 *
 * @example
 * ```tsx
 * <OpacityTransition
 *   onReachEnd={() => console.log('Chegou ao final')}
 *   onLeaveEnd={() => console.log('Saiu do final')}
 *   onIndexChange={(index) => console.log('Índice atual:', index)}
 * >
 *   <div>Slide 1</div>
 *   <div>Slide 2</div>
 *   <div>Slide 3</div>
 * </OpacityTransition>
 * ```
 *
 * Features:
 * - Transições suaves de opacidade com GSAP
 * - Animação de texto (escala + fade)
 * - Suporte a wheel (mouse)
 * - Suporte a touch (mobile)
 * - Callbacks para eventos de navegação
 * - Controle de cooldown para evitar múltiplas transições
 * - Detecção de fim da lista
 */

'use client'

import gsap from 'gsap'
import { ReactNode, useEffect, useRef, useState } from 'react'

interface OpacityTransitionProps {
  /** Elementos filhos que serão exibidos com transição */
  children: ReactNode[]

  /** Callback chamado quando o usuário tenta avançar além do último elemento */
  onReachEnd?: () => void

  /** Callback chamado quando o usuário volta do último elemento */
  onLeaveEnd?: () => void

  /** Callback chamado sempre que o índice atual muda */
  onIndexChange?: (index: number) => void

  /** Duração da transição em segundos (padrão: 1) */
  transitionDuration?: number

  /** Cooldown entre transições em ms (padrão: 100) */
  wheelCooldown?: number

  /** Threshold mínimo de deltaY para detectar scroll (padrão: 50) */
  deltaThreshold?: number

  /** Threshold mínimo de swipe em pixels (padrão: 50) */
  swipeThreshold?: number

  /** Seletores CSS para elementos que terão animação de texto (padrão: 'h1, h2, h3, p, a, .text-content') */
  textSelectors?: string
}

export default function OpacityTransition({
  children,
  onReachEnd,
  onLeaveEnd,
  onIndexChange,
  transitionDuration = 1,
  wheelCooldown = 100,
  deltaThreshold = 50,
  swipeThreshold = 50,
  textSelectors = 'h1, h2, h3, p, a, .text-content'
}: OpacityTransitionProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const containerRef = useRef<HTMLDivElement>(null)
  const isTransitioning = useRef(false)
  const isAtEnd = useRef(false)
  const currentIndexRef = useRef(0)
  const touchStartY = useRef(0)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    let lastWheelTime = 0

    /**
     * Handler para eventos de scroll do mouse
     */
    const handleWheel = (e: WheelEvent) => {
      if (isTransitioning.current) {
        e.preventDefault()
        e.stopPropagation()
        return
      }

      e.preventDefault()
      e.stopPropagation()

      if (Math.abs(e.deltaY) < deltaThreshold) return

      const now = Date.now()
      if (now - lastWheelTime < wheelCooldown) return
      lastWheelTime = now

      const direction = e.deltaY > 0 ? 1 : -1
      transitionToIndex(direction)
    }

    /**
     * Handler para início do toque
     */
    const handleTouchStart = (e: TouchEvent) => {
      touchStartY.current = e.touches[0].clientY
    }

    /**
     * Handler para movimento do toque (previne scroll nativo)
     */
    const handleTouchMove = (e: TouchEvent) => {
      e.preventDefault()
    }

    /**
     * Handler para fim do toque (detecta swipe)
     */
    const handleTouchEnd = (e: TouchEvent) => {
      if (isTransitioning.current) return

      const deltaY = touchStartY.current - e.changedTouches[0].clientY
      if (Math.abs(deltaY) < swipeThreshold) return

      const direction = deltaY > 0 ? 1 : -1
      transitionToIndex(direction)
    }

    /**
     * Realiza a transição para o próximo/anterior elemento
     * @param direction 1 para avançar, -1 para voltar
     */
    const transitionToIndex = (direction: number) => {
      const fromIndex = currentIndexRef.current
      const nextIndex = fromIndex + direction

      // Não permite voltar antes do primeiro
      if (nextIndex < 0) return

      // Detecta tentativa de avançar além do último
      if (nextIndex >= children.length) {
        if (fromIndex === children.length - 1) {
          isAtEnd.current = true
          onReachEnd?.()
        }
        return
      }

      // Detecta saída do último elemento
      if (isAtEnd.current) {
        isAtEnd.current = false
        onLeaveEnd?.()
      }

      // Marca como transitando e atualiza índices
      isTransitioning.current = true
      currentIndexRef.current = nextIndex
      setCurrentIndex(nextIndex)
      onIndexChange?.(nextIndex)

      const elements = container.children
      const currentElement = elements[fromIndex] as HTMLElement
      const nextElement = elements[nextIndex] as HTMLElement

      // Seleciona elementos de texto para animação
      const currentTexts = currentElement.querySelectorAll(textSelectors)
      const nextTexts = nextElement.querySelectorAll(textSelectors)

      // Setup inicial do próximo elemento
      gsap.set(nextElement, { opacity: 0, visibility: 'visible', zIndex: 2 })
      gsap.set(nextTexts, { scale: 1, opacity: 0, y: 20 })

      // Timeline de animação
      gsap.timeline({
        onComplete: () => {
          gsap.set(currentElement, { visibility: 'hidden', zIndex: 1 })
          isTransitioning.current = false
        }
      })
        // Fade out do elemento atual
        .to(currentTexts, {
          scale: 1,
          opacity: 0,
          y: -20,
          duration: transitionDuration,
          ease: 'power2.inOut',
          stagger: 0.05
        }, 0)
        .to(currentElement, {
          opacity: 0,
          duration: transitionDuration,
          ease: 'power2.inOut'
        }, 0)
        // Fade in do próximo elemento
        .to(nextElement, {
          opacity: 1,
          duration: transitionDuration,
          ease: 'power2.inOut'
        }, 0)
        .to(nextTexts, {
          scale: 1,
          opacity: 1,
          y: 0,
          duration: transitionDuration,
          stagger: 0.05,
          ease: 'power2.out'
        }, 0)
    }

    // Registra event listeners
    container.addEventListener('wheel', handleWheel, { passive: false })
    container.addEventListener('touchstart', handleTouchStart, { passive: false })
    container.addEventListener('touchmove', handleTouchMove, { passive: false })
    container.addEventListener('touchend', handleTouchEnd, { passive: false })

    // Cleanup
    return () => {
      container.removeEventListener('wheel', handleWheel)
      container.removeEventListener('touchstart', handleTouchStart)
      container.removeEventListener('touchmove', handleTouchMove)
      container.removeEventListener('touchend', handleTouchEnd)
    }
  }, [
    children.length,
    onReachEnd,
    onLeaveEnd,
    onIndexChange,
    transitionDuration,
    wheelCooldown,
    deltaThreshold,
    swipeThreshold,
    textSelectors
  ])

  return (
    <div
      ref={containerRef}
      className="opacity-transition-container"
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
