"use client"

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Register ScrollTrigger plugin
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

interface ScrollAnimationOptions {
  direction?: 'up' | 'down' | 'left' | 'right' | 'fade'
  duration?: number
  delay?: number
  distance?: number
  stagger?: number
}

export const useScrollAnimation = (options: ScrollAnimationOptions = {}) => {
  const elementRef = useRef<any>(null)

  const {
    direction = 'up',
    duration = 1,
    delay = 0,
    distance = 50,
    stagger = 0
  } = options

  useEffect(() => {
    const element = elementRef.current
    if (!element) return

    // Set initial state based on direction
    const initialState: any = { opacity: 0 }
    const finalState: any = { opacity: 1, duration, delay }

    switch (direction) {
      case 'up':
        initialState.y = distance
        finalState.y = 0
        break
      case 'down':
        initialState.y = -distance
        finalState.y = 0
        break
      case 'left':
        initialState.x = distance
        finalState.x = 0
        break
      case 'right':
        initialState.x = -distance
        finalState.x = 0
        break
      case 'fade':
        // Only opacity animation
        break
    }

    // Set initial state
    gsap.set(element, initialState)

    // Create animation with ScrollTrigger
    const animation = gsap.to(element, {
      ...finalState,
      ease: "power2.out",
      scrollTrigger: {
        trigger: element,
        start: "top 85%",
        end: "bottom 15%",
        toggleActions: "play none none reverse"
      }
    })

    // If stagger is specified, animate children with stagger
    if (stagger > 0) {
      const children = element.children
      if (children.length > 0) {
        gsap.set(children, initialState)
        gsap.to(children, {
          ...finalState,
          stagger,
          ease: "power2.out",
          scrollTrigger: {
            trigger: element,
            start: "top 85%",
            end: "bottom 15%",
            toggleActions: "play none none reverse"
          }
        })
      }
    }

    return () => {
      animation.kill()
      ScrollTrigger.getAll().forEach(trigger => trigger.kill())
    }
  }, [direction, duration, delay, distance, stagger])

  return elementRef
}

// Utility hook for animating multiple elements with stagger
export const useStaggerAnimation = (options: ScrollAnimationOptions = {}) => {
  const containerRef = useRef<any>(null)

  const {
    direction = 'up',
    duration = 0.8,
    delay = 0,
    distance = 30,
    stagger = 0.1
  } = options

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const children = Array.from(container.children)
    if (children.length === 0) return

    // Set initial state
    const initialState: any = { opacity: 0 }
    const finalState: any = { opacity: 1, duration, ease: "power2.out" }

    switch (direction) {
      case 'up':
        initialState.y = distance
        finalState.y = 0
        break
      case 'down':
        initialState.y = -distance
        finalState.y = 0
        break
      case 'left':
        initialState.x = distance
        finalState.x = 0
        break
      case 'right':
        initialState.x = -distance
        finalState.x = 0
        break
    }

    gsap.set(children, initialState)

    const animation = gsap.to(children, {
      ...finalState,
      stagger,
      delay,
      scrollTrigger: {
        trigger: container,
        start: "top 85%",
        end: "bottom 15%",
        toggleActions: "play none none reverse"
      }
    })

    return () => {
      animation.kill()
      ScrollTrigger.getAll().forEach(trigger => trigger.kill())
    }
  }, [direction, duration, delay, distance, stagger])

  return containerRef
}