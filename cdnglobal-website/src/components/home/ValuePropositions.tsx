"use client"
import React from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { MapPin, Users, Handshake, Globe } from 'lucide-react'
import { useScrollAnimation, useStaggerAnimation } from '@/hooks/useScrollAnimation'

const valueProps = [
  {
    icon: MapPin,
    title: 'Local Expertise',
    description: 'Deep market knowledge across all major Canadian commercial real estate markets with boots-on-the-ground intelligence.',
  },
  {
    icon: Users,
    title: 'Full-Service Offering',
    description: 'Comprehensive solutions from tenant representation to investment sales, facilities management, and strategic consulting.',
  },
  {
    icon: Handshake,
    title: 'Client-First Approach',
    description: 'Aligned interests and transparent processes ensure your success is our priority in every transaction and relationship.',
  },
  {
    icon: Globe,
    title: 'Global Reach',
    description: 'International network and resources combined with local market expertise to serve clients across North America and beyond.',
  },
]

export default function ValuePropositions() {
  const titleRef = useScrollAnimation({ direction: 'up', duration: 1 })
  const cardsRef = useStaggerAnimation({ direction: 'up', duration: 0.8, stagger: 0.1 })

  return (
    <section id="value-propositions" className="py-16 lg:py-24 bg-neutral-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div ref={titleRef} className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-light text-neutral-900 mb-6">
            Why Choose <span className="font-semibold text-primary-600">CDNGLOBAL</span>
          </h2>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto leading-relaxed">
            We combine deep market expertise with a client-first approach to deliver
            exceptional results in every commercial real estate transaction.
          </p>
        </div>

        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {valueProps.map((prop) => (
            <Card
              key={prop.title}
              className="text-center border-0 shadow-soft hover:shadow-medium transition-all duration-300 group"
            >
              <CardContent className="pt-8 pb-6">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-6 group-hover:bg-primary-200 transition-colors">
                  <prop.icon
                    size={32}
                    className="text-primary-600"
                    weight="light"
                  />
                </div>
                <h3 className="text-xl font-semibold text-neutral-900 mb-4">
                  {prop.title}
                </h3>
                <p className="text-neutral-600 leading-relaxed">
                  {prop.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center justify-center px-4 py-2 bg-primary-50 text-primary-700 rounded-full text-sm font-medium">
            <span className="w-2 h-2 bg-primary-500 rounded-full mr-2"></span>
            Trusted by 500+ companies across Canada
          </div>
        </div>
      </div>
    </section>
  )
}