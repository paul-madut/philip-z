import React from 'react'
import Link from 'next/link'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  Building2 as Buildings,
  Armchair as OfficeChair,
  TrendingUp as TrendUp,
  Settings as Gear,
  Scale as Scales,
  ArrowRight
} from 'lucide-react'

const services = [
  {
    id: 'tenant-representation',
    title: 'Tenant Representation',
    description: 'Strategic leasing solutions that optimize your real estate portfolio and reduce costs.',
    icon: OfficeChair,
    href: '/services/tenant-representation',
    features: ['Market Analysis', 'Lease Negotiation', 'Space Planning', 'Portfolio Management']
  },
  {
    id: 'landlord-representation',
    title: 'Landlord Representation',
    description: 'Maximize your property value with expert leasing and marketing strategies.',
    icon: Buildings,
    href: '/services/landlord-representation',
    features: ['Property Marketing', 'Tenant Screening', 'Lease Structuring', 'Asset Optimization']
  },
  {
    id: 'investment-sales',
    title: 'Investment Sales & Capital Markets',
    description: 'Navigate complex transactions with confidence through our capital markets expertise.',
    icon: TrendUp,
    href: '/services/investment-sales',
    features: ['Investment Sales', 'Market Valuation', 'Capital Sourcing', 'Portfolio Strategy']
  },
  {
    id: 'facilities-management',
    title: 'Facilities & Project Management',
    description: 'Comprehensive facility solutions to optimize operations and reduce overhead costs.',
    icon: Gear,
    href: '/services/facilities-management',
    features: ['Operations Management', 'Project Execution', 'Vendor Management', 'Space Optimization']
  },
  {
    id: 'legal-consulting',
    title: 'Legal & Consulting Services',
    description: 'Expert guidance on complex real estate legal matters and strategic consulting.',
    icon: Scales,
    href: '/services/legal-consulting',
    features: ['Legal Advisory', 'Due Diligence', 'Contract Review', 'Strategic Consulting']
  }
]

export default function ServicesGrid() {
  return (
    <section id="services" className="py-16 lg:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-light text-neutral-900 mb-6">
            Our <span className="font-semibold text-primary-600">Services</span>
          </h2>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto leading-relaxed">
            Comprehensive commercial real estate solutions tailored to your unique
            business objectives and market requirements.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card
              key={service.id}
              className={`group hover:shadow-large transition-all duration-300 border-0 shadow-soft ${
                index === 4 ? 'xl:col-span-1 xl:col-start-2' : ''
              }`}
            >
              <CardContent className="p-8">
                <div className="flex items-center mb-6">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-primary-100 rounded-lg mr-4 group-hover:bg-primary-200 transition-colors">
                    <service.icon
                      size={24}
                      className="text-primary-600"
                      weight="light"
                    />
                  </div>
                  <h3 className="text-xl font-semibold text-neutral-900">
                    {service.title}
                  </h3>
                </div>

                <p className="text-neutral-600 mb-6 leading-relaxed">
                  {service.description}
                </p>

                <ul className="space-y-2 mb-8">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center text-sm text-neutral-600">
                      <div className="w-1.5 h-1.5 bg-primary-500 rounded-full mr-3 flex-shrink-0"></div>
                      {feature}
                    </li>
                  ))}
                </ul>

                <Button variant="ghost" asChild className="group/button w-full justify-between">
                  <Link href={service.href}>
                    Learn More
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

        {/* CTA Section */}
        <div className="text-center mt-16">
          <div className="bg-primary-50 rounded-2xl p-8 lg:p-12">
            <h3 className="text-2xl lg:text-3xl font-semibold text-neutral-900 mb-4">
              Ready to optimize your commercial real estate strategy?
            </h3>
            <p className="text-neutral-600 mb-8 max-w-2xl mx-auto">
              Connect with our experts to discuss your specific requirements and
              discover how we can help achieve your business objectives.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" asChild>
                <Link href="/contact">
                  Schedule Consultation
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/services">
                  View All Services
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}