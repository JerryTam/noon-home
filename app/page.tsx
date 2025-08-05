import HeroSection from '@/components/HeroSection'
import FeaturesSection from '@/components/FeaturesSection'
import ProductSection from '@/components/ProductSection'
import PricingSection from '@/components/PricingSection'
import CTASection from '@/components/CTASection'
import ScrollAnchor from '@/components/ScrollAnchor'
import CustomerService from '@/components/CustomerService'

export default function Home() {
  return (
    <>
      <div id="hero">
        <HeroSection />
      </div>
      <div id="product">
        <ProductSection />
      </div>

      <div id="features">
        <FeaturesSection />
      </div>
      <div id="pricing">
        <PricingSection />
      </div>
      {/* <div id="cta">
        <CTASection />
      </div> */}
      <ScrollAnchor />
      <CustomerService />
    </>
  )
} 