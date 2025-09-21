'use client'

import React, { useState, useEffect } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'

const testimonials = [
  {
    id: 'global-tech-corp',
    quote: 'CDNGLOBAL\'s expertise saved us millions on our headquarters lease. Their market knowledge and negotiation skills are unparalleled.',
    author: 'David Thompson',
    title: 'Chief Financial Officer',
    company: 'Global Tech Corp',
    rating: 5
  },
  {
    id: 'premier-investments',
    quote: 'The team\'s deep understanding of the Canadian market helped us identify and acquire prime investment properties that exceeded our ROI targets.',
    author: 'Amanda Rodriguez',
    title: 'Portfolio Manager',
    company: 'Premier Investments',
    rating: 5
  },
  {
    id: 'maple-retail',
    quote: 'From site selection to lease negotiation, CDNGLOBAL provided exceptional service that accelerated our expansion across Ontario.',
    author: 'Robert Kim',
    title: 'VP Real Estate',
    company: 'Maple Retail Group',
    rating: 5
  }
]

export default function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  useEffect(() => {
    if (!isAutoPlaying) return

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
      )
    }, 5000)

    return () => clearInterval(interval)
  }, [isAutoPlaying])

  const goToPrevious = () => {
    setIsAutoPlaying(false)
    setCurrentIndex(currentIndex === 0 ? testimonials.length - 1 : currentIndex - 1)
  }

  const goToNext = () => {
    setIsAutoPlaying(false)
    setCurrentIndex(currentIndex === testimonials.length - 1 ? 0 : currentIndex + 1)
  }

  const goToSlide = (index: number) => {
    setIsAutoPlaying(false)
    setCurrentIndex(index)
  }

  return (
    <section id="testimonials" className="py-16 lg:py-24 bg-primary-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-light text-neutral-900 mb-6">
            What Our <span className="font-semibold text-primary-600">Clients Say</span>
          </h2>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto leading-relaxed">
            Trusted by leading companies across Canada for their most important
            commercial real estate decisions.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Testimonial Cards */}
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {testimonials.map((testimonial) => (
                <div key={testimonial.id} className="w-full flex-shrink-0">
                  <Card className="mx-4 border-0 shadow-medium">
                    <CardContent className="p-8 lg:p-12 text-center">
                      {/* Stars */}
                      <div className="flex justify-center mb-6">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star
                            key={i}
                            size={20}
                            className="text-primary-500 fill-current"
                          />
                        ))}
                      </div>

                      {/* Quote */}
                      <blockquote className="text-xl lg:text-2xl text-neutral-700 leading-relaxed mb-8 italic">
                        &ldquo;{testimonial.quote}&rdquo;
                      </blockquote>

                      {/* Author */}
                      <div>
                        <div className="font-semibold text-neutral-900 text-lg">
                          {testimonial.author}
                        </div>
                        <div className="text-neutral-600">
                          {testimonial.title}
                        </div>
                        <div className="text-primary-600 font-medium">
                          {testimonial.company}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={goToPrevious}
            className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-4 bg-white shadow-medium rounded-full p-3 text-neutral-600 hover:text-primary-600 transition-colors"
            aria-label="Previous testimonial"
          >
            <ChevronLeft size={24} />
          </button>

          <button
            onClick={goToNext}
            className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-4 bg-white shadow-medium rounded-full p-3 text-neutral-600 hover:text-primary-600 transition-colors"
            aria-label="Next testimonial"
          >
            <ChevronRight size={24} />
          </button>

          {/* Dots Indicator */}
          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-colors ${
                  index === currentIndex ? 'bg-primary-500' : 'bg-neutral-300'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Client Logos Section */}
        <div className="mt-16 pt-16 border-t border-neutral-200">
          <p className="text-center text-neutral-500 mb-8">
            Trusted by leading companies across Canada
          </p>
          <div className="flex items-center justify-center space-x-8 lg:space-x-12 opacity-60">
            {/* Placeholder for client logos */}
            <div className="text-2xl font-bold text-neutral-400">LOGO</div>
            <div className="text-2xl font-bold text-neutral-400">LOGO</div>
            <div className="text-2xl font-bold text-neutral-400">LOGO</div>
            <div className="text-2xl font-bold text-neutral-400">LOGO</div>
            <div className="text-2xl font-bold text-neutral-400">LOGO</div>
          </div>
        </div>
      </div>
    </section>
  )
}