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
  const isAtEnd = useRef(false)
  const currentIndexRef = useRef(0)
  const touchStartY = useRef(0)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    let lastWheelTime = 0
    const wheelCooldown = 100
    const deltaThreshold = 50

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

    const handleTouchStart = (e: TouchEvent) => {
      touchStartY.current = e.touches[0].clientY
    }

    const handleTouchMove = (e: TouchEvent) => {
      e.preventDefault()
    }

    const handleTouchEnd = (e: TouchEvent) => {
      if (isTransitioning.current) return

      const deltaY = touchStartY.current - e.changedTouches[0].clientY
      if (Math.abs(deltaY) < 50) return

      const direction = deltaY > 0 ? 1 : -1
      transitionToIndex(direction)
    }

    const transitionToIndex = (direction: number) => {
      const fromIndex = currentIndexRef.current
      const nextIndex = fromIndex + direction

      if (nextIndex < 0) return

      if (nextIndex >= children.length) {
        if (fromIndex === children.length - 1) {
          isAtEnd.current = true
          onReachEnd?.()
        }
        return
      }

      if (isAtEnd.current) {
        isAtEnd.current = false
        onLeaveEnd?.()
      }

      isTransitioning.current = true
      currentIndexRef.current = nextIndex
      setCurrentIndex(nextIndex)
      onIndexChange?.(nextIndex)

      const elements = container.children
      const currentElement = elements[fromIndex] as HTMLElement
      const nextElement = elements[nextIndex] as HTMLElement

      const currentTexts = currentElement.querySelectorAll('h1, h2, h3, p, a, .text-content')
      const nextTexts = nextElement.querySelectorAll('h1, h2, h3, p, a, .text-content')

      gsap.set(nextElement, { opacity: 0, visibility: 'visible', zIndex: 2 })
      gsap.set(nextTexts, { scale: 0.85, opacity: 0, y: 20 })

      gsap.timeline({
        onComplete: () => {
          gsap.set(currentElement, { visibility: 'hidden', zIndex: 1 })
          isTransitioning.current = false
        }
      })
        .to(currentTexts, {
          scale: 0.85,
          opacity: 0,
          y: -20,
          duration: 1,
          ease: 'power2.inOut',
          stagger: 0.05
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
          stagger: 0.05,
          ease: 'power2.out'
        }, 0)
    }

    container.addEventListener('wheel', handleWheel, { passive: false })
    container.addEventListener('touchstart', handleTouchStart, { passive: false })
    container.addEventListener('touchmove', handleTouchMove, { passive: false })
    container.addEventListener('touchend', handleTouchEnd, { passive: false })

    return () => {
      container.removeEventListener('wheel', handleWheel)
      container.removeEventListener('touchstart', handleTouchStart)
      container.removeEventListener('touchmove', handleTouchMove)
      container.removeEventListener('touchend', handleTouchEnd)
    }
  }, [children.length, onReachEnd, onLeaveEnd, onIndexChange])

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
