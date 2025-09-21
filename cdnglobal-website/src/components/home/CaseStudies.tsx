import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { formatCurrency, formatNumber } from '@/lib/utils'
import { ArrowRight, MapPin, Clock } from 'lucide-react'
import { useScrollAnimation, useStaggerAnimation } from '@/hooks/useScrollAnimation'

const caseStudies = [
  {
    id: 'downtown-office-complex',
    title: 'Downtown Toronto Office Complex',
    description: 'Successfully negotiated a 150,000 sq ft lease for a Fortune 500 company, achieving 15% below market rates.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80',
    metrics: {
      sqft: 150000,
      savings: 2500000,
      timeline: '6 months'
    },
    category: 'Tenant Representation',
    location: 'Toronto, ON'
  },
  {
    id: 'industrial-portfolio',
    title: 'Industrial Portfolio Sale',
    description: 'Facilitated the $85M sale of a 12-property industrial portfolio across the GTA.',
    image: 'https://images.unsplash.com/photo-1587293852726-70cdb56c2866?w=800&q=80',
    metrics: {
      value: 85000000,
      properties: 12,
      timeline: '4 months'
    },
    category: 'Investment Sales',
    location: 'Greater Toronto Area'
  },
  {
    id: 'retail-redevelopment',
    title: 'Retail Center Redevelopment',
    description: 'Managed the complete redevelopment of a 200,000 sq ft retail center, increasing NOI by 35%.',
    image: 'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=800&q=80',
    metrics: {
      sqft: 200000,
      noiIncrease: 35,
      timeline: '18 months'
    },
    category: 'Project Management',
    location: 'Vancouver, BC'
  }
]

export default function CaseStudies() {
  return (
    <section id="case-studies" className="py-16 lg:py-24 bg-neutral-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-light text-neutral-900 mb-6">
            Recent <span className="font-semibold text-primary-600">Success Stories</span>
          </h2>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto leading-relaxed">
            Explore how we&apos;ve helped clients achieve exceptional results through
            strategic commercial real estate solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {caseStudies.map((study) => (
            <Card
              key={study.id}
              className="group overflow-hidden border-0 shadow-soft hover:shadow-large transition-all duration-300"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={study.image}
                  alt={study.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"

                  blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkrHB0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q=="
                />
                <div className="absolute top-4 left-4">
                  <span className="inline-block px-3 py-1 bg-white/90 backdrop-blur-sm text-xs font-medium text-neutral-700 rounded-full">
                    {study.category}
                  </span>
                </div>
              </div>

              <CardContent className="p-6">
                <div className="flex items-center text-sm text-neutral-500 mb-3">
                  <MapPin size={14} className="mr-1" />
                  <span className="mr-4">{study.location}</span>
                  <Clock size={14} className="mr-1" />
                  <span>{study.metrics.timeline}</span>
                </div>

                <h3 className="text-xl font-semibold text-neutral-900 mb-3">
                  {study.title}
                </h3>

                <p className="text-neutral-600 mb-6 leading-relaxed">
                  {study.description}
                </p>

                {/* Metrics */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  {study.metrics.sqft && (
                    <div>
                      <div className="text-2xl font-semibold text-primary-600">
                        {formatNumber(study.metrics.sqft)}
                      </div>
                      <div className="text-xs text-neutral-500 uppercase tracking-wider">
                        Square Feet
                      </div>
                    </div>
                  )}
                  {study.metrics.value && (
                    <div>
                      <div className="text-2xl font-semibold text-primary-600">
                        {formatCurrency(study.metrics.value)}
                      </div>
                      <div className="text-xs text-neutral-500 uppercase tracking-wider">
                        Transaction Value
                      </div>
                    </div>
                  )}
                  {study.metrics.savings && (
                    <div>
                      <div className="text-2xl font-semibold text-primary-600">
                        {formatCurrency(study.metrics.savings)}
                      </div>
                      <div className="text-xs text-neutral-500 uppercase tracking-wider">
                        Client Savings
                      </div>
                    </div>
                  )}
                  {study.metrics.properties && (
                    <div>
                      <div className="text-2xl font-semibold text-primary-600">
                        {study.metrics.properties}
                      </div>
                      <div className="text-xs text-neutral-500 uppercase tracking-wider">
                        Properties
                      </div>
                    </div>
                  )}
                  {study.metrics.noiIncrease && (
                    <div>
                      <div className="text-2xl font-semibold text-primary-600">
                        {study.metrics.noiIncrease}%
                      </div>
                      <div className="text-xs text-neutral-500 uppercase tracking-wider">
                        NOI Increase
                      </div>
                    </div>
                  )}
                </div>

                <Button variant="ghost" asChild className="group/button w-full justify-between">
                  <Link className='flex items-center space-x-8' href={`/case-studies/${study.id}`}>
                    Read Full Case Study
                    <ArrowRight
                      size={16}
                      className="group-hover/button:translate-x-1 transition-transform"
                    />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* View All CTA */}
        <div className="text-center mt-12">
          <Button variant="outline" size="lg" asChild>
            <Link href="/case-studies" className="flex items-center">
              View All Case Studies
              <ArrowRight size={18} className="ml-2" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}