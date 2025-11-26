import { SideBar } from '@/components/ui/sidebar'
import { BenefitIcons } from '../_components/benefit-icons'
import { Hero } from '../_components/hero'
import { ServiceSection } from '../_components/service-section'
import ContactForm from '../_components/contact-form'

export default function Page() {
  return (
    <main>
      <Hero />

      {/* Desktop Horizontal Sidebar */}
      <div className="hidden lg:block sticky top-[88px]">
        <SideBar variant="horizontal" />
      </div>

      <div className="flex">
        {/* Mobile Sidebar (hidden on desktop) */}
        <div className="lg:hidden">
          <SideBar variant="vertical" />
        </div>

        <div className="flex-1">
          <div className="container mx-auto px-4 py-8">
            {/* Industrial Inspection Section */}
            <section id="industrial" className="py-16 section-wrapper">
              <ServiceSection
                title="Industrial Inspection"
                description="Comprehensive drone-based inspections for industrial facilities, providing detailed insights into infrastructure condition and maintenance needs."
                imageSrc="/images/services/industrial-inspection.png"
                imageAlt="Industrial Inspection"
                benefits={[
                  {
                    icon: '/icons/precision.svg',
                    title: 'High precision and detailed reports',
                  },
                  {
                    icon: '/icons/time.svg',
                    title: 'Non-intrusive inspections',
                  },
                  {
                    icon: '/icons/cost.svg',
                    title: 'Reduced downtime and maintenance costs',
                  },
                ]}
              />
            </section>

            {/* Structural Inspection Section */}
            <section id="structural" className="py-16 section-wrapper">
              <ServiceSection
                title="Structural Inspection"
                description="Detailed assessment of buildings, bridges, towers, and other structures using advanced drone technology for comprehensive analysis."
                imageSrc="/images/structural-inspection.jpg"
                imageAlt="Structural Inspection"
                benefits={[
                  {
                    icon: '/icons/building.svg',
                    title: 'Complete structural analysis',
                  },
                  {
                    icon: '/icons/safety.svg',
                    title: 'Enhanced safety measures',
                  },
                  {
                    icon: '/icons/data.svg',
                    title: 'Detailed data collection',
                  },
                ]}
                imageRight={true}
              />
            </section>

            {/* Agricultural Inspection Section */}
            <section id="agricultural" className="py-16 section-wrapper">
              <ServiceSection
                title="Agricultural Inspection"
                description="Drone-based agricultural monitoring and analysis to optimize crop health, irrigation, and resource management."
                imageSrc="/images/agricultural-inspection.jpg"
                imageAlt="Agricultural Inspection"
                benefits={[
                  {
                    icon: '/icons/crop.svg',
                    title: 'Improved crop monitoring',
                  },
                  {
                    icon: '/icons/efficiency.svg',
                    title: 'Resource optimization',
                  },
                  {
                    icon: '/icons/analysis.svg',
                    title: 'Advanced crop analysis',
                  },
                ]}
              />
            </section>

            {/* Asset Management Section */}
            <section id="asset" className="py-16 section-wrapper">
              <ServiceSection
                title="Asset Management"
                description="Comprehensive asset tracking and management solutions using drone technology to monitor and maintain critical infrastructure."
                imageSrc="/images/asset-management.jpg"
                imageAlt="Asset Management"
                benefits={[
                  {
                    icon: '/icons/tracking.svg',
                    title: 'Real-time monitoring',
                  },
                  {
                    icon: '/icons/maintenance.svg',
                    title: 'Predictive maintenance',
                  },
                  {
                    icon: '/icons/lifecycle.svg',
                    title: 'Asset lifecycle tracking',
                  },
                ]}
                imageRight={true}
              />
            </section>

            {/* Environmental Inspection Section */}
            <section id="environmental" className="py-16 section-wrapper">
              <ServiceSection
                title="Environmental Inspection"
                description="Environmental monitoring and assessment services using drone technology to track changes, assess impacts, and support conservation efforts."
                imageSrc="/images/environmental-inspection.jpg"
                imageAlt="Environmental Inspection"
                benefits={[
                  {
                    icon: '/icons/environment.svg',
                    title: 'Environmental monitoring',
                  },
                  {
                    icon: '/icons/conservation.svg',
                    title: 'Conservation support',
                  },
                  {
                    icon: '/icons/impact.svg',
                    title: 'Impact assessment',
                  },
                ]}
              />
            </section>

            {/* Benefits Section */}
            <section id="benefits" className="py-16 section-wrapper">
              <h2 className="text-3xl font-bold mb-8 text-center">
                Benefits of Our Inspection Services
              </h2>
              <BenefitIcons />
            </section>
            <section>
            <ContactForm />
          </section>
          </div>
        </div>
      </div>
    </main>
  )
}
