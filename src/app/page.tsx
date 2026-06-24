import Header from '@/components/Header'
import Hero from '@/components/Hero'
import TrustHighlights from '@/components/TrustHighlights'
import About from '@/components/About'
import Products from '@/components/Products'
import ProcessSection from '@/components/ProcessSection'
import WhyChooseUs from '@/components/WhyChooseUs'
import Credibility from '@/components/Credibility'
import ContactSection from '@/components/ContactSection'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <TrustHighlights />
      <About />
      <Products />
      <ProcessSection />
      <WhyChooseUs />
      <Credibility />
      <ContactSection />
      <Footer />
    </main>
  )
}
