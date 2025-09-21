"use client"
import React from 'react'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'

export default function VideoSection() {
  const titleRef = useScrollAnimation({ direction: 'up', duration: 1 })
  const videoRef = useScrollAnimation({ direction: 'up', duration: 1.2, delay: 0.2 })

  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div ref={titleRef} className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-light text-neutral-900 mb-6">
            Our <span className="font-semibold text-primary-600">Expertise</span> in Action
          </h2>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto leading-relaxed">
            Watch how our team delivers exceptional results in commercial real estate.
          </p>
        </div>

        <div ref={videoRef} className="max-w-4xl mx-auto">
          <div className="relative aspect-video rounded-xl overflow-hidden shadow-2xl">
            <iframe
              src="https://www.youtube.com/embed/GxKAmy1NBLk"
              title="CDN Global Commercial Real Estate Expertise"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="absolute inset-0 w-full h-full"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  )
}