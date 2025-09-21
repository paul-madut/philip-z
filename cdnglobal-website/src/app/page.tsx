import HeroBanner from '@/components/home/HeroBanner'
import ValuePropositions from '@/components/home/ValuePropositions'
import ServicesGrid from '@/components/home/ServicesGrid'
import CaseStudies from '@/components/home/CaseStudies'
import VideoSection from '@/components/home/VideoSection'
import TeamSection from '@/components/home/TeamSection'
import TestimonialsSection from '@/components/home/TestimonialsSection'
import FAQSection from '@/components/home/FAQSection'
import ContactCTA from '@/components/home/ContactCTA'

export default function Home() {
  return (
    <main>
      <HeroBanner />
      <VideoSection />
      <ValuePropositions />
      <ServicesGrid />
      <CaseStudies />
      <TeamSection />
      <TestimonialsSection />
      <FAQSection />
      <ContactCTA />
    </main>
  )
}
