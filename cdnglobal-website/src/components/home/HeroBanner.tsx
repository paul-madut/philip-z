'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'
import { useScrollAnimation, useStaggerAnimation } from '@/hooks/useScrollAnimation'

export default function HeroBanner() {
  const [scrollY, setScrollY] = useState(0)
  const titleRef = useScrollAnimation({ direction: 'up', duration: 1.2, delay: 0.2 })
  const subtitleRef = useScrollAnimation({ direction: 'up', duration: 1, delay: 0.4 })
  const buttonsRef = useStaggerAnimation({ direction: 'up', duration: 0.8, delay: 0.6, stagger: 0.2 })
  const statsRef = useStaggerAnimation({ direction: 'up', duration: 0.8, delay: 0.8, stagger: 0.1 })

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 z-0"
        style={{
          transform: `translateY(${scrollY * 0.5}px)`,
          willChange: 'transform'
        }}
      >
        <Image
          src="/images/hero/image.png"
          alt="Toronto skyline with modern commercial buildings"
          fill
          className="object-cover scale-110"
          priority
          placeholder="blur"
          blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkrHB0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q=="
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 ref={titleRef} className="text-4xl sm:text-5xl lg:text-6xl font-light text-white mb-6 leading-tight">
            Strategic Commercial Real Estate
            <span className="block font-semibold text-primary-400">
              Advisors at Your Side
            </span>
          </h1>

          <p ref={subtitleRef} className="text-xl sm:text-2xl text-neutral-200 mb-8 max-w-3xl mx-auto leading-relaxed">
            Trusted expertise, global reach, and client-first approach.
            We deliver comprehensive commercial real estate solutions across Canada.
          </p>

          <div ref={buttonsRef} className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Button size="lg" asChild className="min-w-[240px] px-8 py-4 text-lg">
              <Link href="/services" className="flex items-center">
                Explore Services
                <ArrowRight size={20} className="ml-2" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="min-w-[240px] px-8 py-4 text-lg bg-black/70 border-white/20 text-white hover:bg-white/20">
              <Link href="/contact">
                Contact Us
              </Link>
            </Button>
          </div>

          {/* Stats */}
          <div ref={statsRef} className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-16">
            <div className="text-center">
              <div className="text-3xl lg:text-4xl font-semibold text-white mb-2">
                $2B+
              </div>
              <div className="text-neutral-300 text-sm uppercase tracking-wider">
                Transactions Closed
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl lg:text-4xl font-semibold text-white mb-2">
                500+
              </div>
              <div className="text-neutral-300 text-sm uppercase tracking-wider">
                Properties Managed
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl lg:text-4xl font-semibold text-white mb-2">
                25+
              </div>
              <div className="text-neutral-300 text-sm uppercase tracking-wider">
                Years Experience
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}