import React from 'react'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'

const faqs = [
  {
    question: 'What markets does CDNGLOBAL serve?',
    answer: 'We provide comprehensive commercial real estate services across all major Canadian markets, with particular expertise in Toronto, Vancouver, Calgary, and Montreal. Our network extends internationally through strategic partnerships.',
  },
  {
    question: 'How do you structure your fees?',
    answer: 'Our fee structure varies by service type and transaction size. For tenant representation, we typically work on a success fee basis. For investment sales, we charge a competitive commission. We&apos;re happy to discuss a customized fee structure that aligns with your specific needs.',
  },
  {
    question: 'What types of properties do you handle?',
    answer: 'We work with all commercial property types including office, industrial, retail, multi-family, and specialty properties. Our team has experience across all sectors and property sizes, from single-tenant buildings to large portfolio transactions.',
  },
  {
    question: 'How long does a typical transaction take?',
    answer: 'Transaction timelines vary significantly based on complexity, property type, and market conditions. Tenant representation can range from 3-12 months, while investment sales typically take 4-8 months. We work efficiently to meet your timeline requirements.',
  },
  {
    question: 'Do you provide market research and analytics?',
    answer: 'Yes, our research team provides comprehensive market analysis, including vacancy rates, rental trends, comparable sales data, and market forecasts. This research forms the foundation of our strategic recommendations for clients.',
  },
  {
    question: 'What is your approach to ESG and sustainability?',
    answer: 'We actively help clients incorporate ESG principles into their real estate strategies. This includes identifying sustainable building options, LEED certification guidance, and analyzing the ROI of green building features and energy-efficient improvements.',
  },
]

export default function FAQSection() {
  return (
    <section id="faq" className="py-16 lg:py-24 bg-white">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-light text-neutral-900 mb-6">
            Frequently Asked <span className="font-semibold text-primary-600">Questions</span>
          </h2>
          <p className="text-xl text-neutral-600 leading-relaxed">
            Get answers to common questions about our services and approach
            to commercial real estate.
          </p>
        </div>

        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className="text-left text-lg">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-neutral-600 leading-relaxed">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <div className="text-center mt-12">
          <p className="text-neutral-600 mb-4">
            Still have questions? We&apos;d love to hear from you.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center text-primary-600 hover:text-primary-700 font-medium"
          >
            Contact our team
            <svg
              className="ml-2 w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}