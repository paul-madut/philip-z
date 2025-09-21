import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ArrowRight, Mail as Envelope, Phone } from 'lucide-react'

const teamMembers = [
  {
    id: 'john-smith',
    name: 'John Smith',
    title: 'Managing Director',
    bio: 'Over 20 years of experience in commercial real estate with a focus on strategic advisory services.',
    image: '/images/team/john-smith.jpg',
    email: 'john.smith@cdnglobal.com',
    phone: '+1 (416) 555-0101'
  },
  {
    id: 'sarah-johnson',
    name: 'Sarah Johnson',
    title: 'Senior Vice President, Investment Sales',
    bio: 'Specialized in investment transactions with over $2B in completed sales across Canada.',
    image: '/images/team/sarah-johnson.jpg',
    email: 'sarah.johnson@cdnglobal.com',
    phone: '+1 (416) 555-0102'
  },
  {
    id: 'michael-chen',
    name: 'Michael Chen',
    title: 'Director, Tenant Services',
    bio: 'Expert in tenant representation with extensive experience in corporate real estate strategy.',
    image: '/images/team/michael-chen.jpg',
    email: 'michael.chen@cdnglobal.com',
    phone: '+1 (416) 555-0103'
  },
  {
    id: 'lisa-martinez',
    name: 'Lisa Martinez',
    title: 'Vice President, Research & Analytics',
    bio: 'Leading market research initiatives with deep expertise in Canadian commercial real estate trends.',
    image: '/images/team/lisa-martinez.jpg',
    email: 'lisa.martinez@cdnglobal.com',
    phone: '+1 (416) 555-0104'
  }
]

export default function TeamSection() {
  return (
    <section id="team" className="py-16 lg:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-light text-neutral-900 mb-6">
            Meet Our <span className="font-semibold text-primary-600">Leadership Team</span>
          </h2>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto leading-relaxed">
            Experienced professionals committed to delivering exceptional results
            and building lasting client relationships.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member) => (
            <Card
              key={member.id}
              className="group text-center border-0 shadow-soft hover:shadow-medium transition-all duration-300"
            >
              <CardContent className="p-6">
                <div className="relative w-32 h-32 mx-auto mb-6 overflow-hidden rounded-full">
                  <Image
                    src={member.image}
                    alt={`${member.name} - ${member.title}`}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                    placeholder="blur"
                    blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkrHB0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q=="
                  />
                </div>

                <h3 className="text-xl font-semibold text-neutral-900 mb-2">
                  {member.name}
                </h3>

                <p className="text-primary-600 font-medium mb-4">
                  {member.title}
                </p>

                <p className="text-neutral-600 text-sm leading-relaxed mb-6">
                  {member.bio}
                </p>

                <div className="flex items-center justify-center space-x-4">
                  <a
                    href={`mailto:${member.email}`}
                    className="text-neutral-400 hover:text-primary-500 transition-colors"
                    aria-label={`Email ${member.name}`}
                  >
                    <Envelope size={18} />
                  </a>
                  <a
                    href={`tel:${member.phone}`}
                    className="text-neutral-400 hover:text-primary-500 transition-colors"
                    aria-label={`Call ${member.name}`}
                  >
                    <Phone size={18} />
                  </a>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* View Full Team CTA */}
        <div className="text-center mt-12">
          <Button variant="outline" size="lg" asChild>
            <Link href="/about#team" className="flex items-center">
              Meet Our Full Team
              <ArrowRight size={18} className="ml-2" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}