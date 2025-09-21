import React from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowRight, Phone, Mail as Envelope, MapPin } from 'lucide-react'

export default function ContactCTA() {
  return (
    <section id="contact-cta" className="py-16 lg:py-24 bg-neutral-900 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-light mb-6">
            Ready to <span className="font-semibold text-primary-400">Get Started?</span>
          </h2>
          <p className="text-xl text-neutral-300 max-w-3xl mx-auto leading-relaxed">
            Connect with our commercial real estate experts to discuss your objectives
            and discover how we can help achieve your business goals.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {/* Quick Contact Cards */}
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-500 rounded-full mb-6">
              <Phone size={28} className="text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Call Us</h3>
            <p className="text-neutral-400 mb-4">
              Speak directly with our experts
            </p>
            <a
              href="tel:+14165550100"
              className="text-primary-400 hover:text-primary-300 font-medium"
            >
              +1 (416) 555-0100
            </a>
          </div>

          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-500 rounded-full mb-6">
              <Envelope size={28} className="text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Email Us</h3>
            <p className="text-neutral-400 mb-4">
              Get detailed information and proposals
            </p>
            <a
              href="mailto:info@cdnglobal.com"
              className="text-primary-400 hover:text-primary-300 font-medium"
            >
              info@cdnglobal.com
            </a>
          </div>

          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-500 rounded-full mb-6">
              <MapPin size={28} className="text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Visit Us</h3>
            <p className="text-neutral-400 mb-4">
              Meet us at one of our office locations
            </p>
            <span className="text-primary-400">
              Toronto • Vancouver • Calgary
            </span>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <Button size="lg" asChild className="min-w-[220px]">
            <Link href="/contact" className="flex items-center">
              Schedule Consultation
              <ArrowRight size={18} className="ml-2" />
            </Link>
          </Button>

          <Button
            size="lg"
            variant="outline"
            asChild
            className="min-w-[220px] bg-neutral-800 border-neutral-600 text-neutral-300 hover:bg-neutral-800 hover:text-white"
          >
            <Link href="/insights">
              View Market Insights
            </Link>
          </Button>
        </div>

        {/* Office Hours */}
        <div className="text-center mt-12 pt-8 border-t border-neutral-700">
          <p className="text-neutral-400 text-sm">
            Office Hours: Monday - Friday, 8:00 AM - 6:00 PM EST
          </p>
        </div>
      </div>
    </section>
  )
}