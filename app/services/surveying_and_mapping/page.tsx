import { SideBar } from '@/components/ui/sidebar_mapping'
import { BenefitIcons } from '../_components/benefit-icons'
import { Hero } from '../_components/hero_mapping'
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
            {/* Aerial Surveying Section */}
            <section id="Aerial Surveying" className="py-16 section-wrapper">
              <ServiceSection
                title="Aerial Surveying"
                description="Aerosys Aviation India is a UAV manufacturing as well as Drone solution company, developing drones for various Applications. Drones manufactured at Aerosys Aviation are constantly setting world-class technology benchmarks because of the continuous efforts on Drone Intelligence, Hardware optimization & Design innovation."
                imageSrc="/images/services/aerial-surveying.png"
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

            {/* TopoGraphical Mapping Section */}
            <section id="Topographical Mapping" className="py-16 section-wrapper">
              <ServiceSection
                title="Topographical Mapping"
                description="Monitor crop health and manage agricultural resources effectively. Drones manufactured at Aerosys Aviation are constantly setting world-class technology benchmarks because of the continuous efforts on Drone Intelligence, Hardware optimization & Design innovation"
                imageSrc="/images/services/topographic-mapping.png"
                imageAlt="Structural Inspection"
                benefits={[
                  {
                    icon: '/icons/issue.svg',
                    title: 'Early detection of issues',
                  },
                  {
                    icon: '/icons/report.svg',
                    title: 'Detailed and comprehensive reports',
                  },
                  {
                    icon: '/icons/maintainance.svg',
                    title: 'Improved safety and maintenance planning',
                  },
                ]}
                imageRight={true}
              />
            </section>

            {/* Geospatial Data Analysis Section */}
            <section id="Geospatial Data Analysis" className="py-16 section-wrapper">
              <ServiceSection
                title="Geospatial Data Analysis"
                description="Drone-based agricultural monitoring and analysis to optimize crop health, irrigation, and resource management."
                imageSrc="/images/services/geospatial-data.png"
                imageAlt="Geospatial Data Analysis"
                benefits={[
                  {
                    icon: '/icons/crop.svg',
                    title: 'Improved crop monitoring',
                  },
                  {
                    icon: '/icons/resource.svg',
                    title: 'Resource optimization',
                  },
                  {
                    icon: '/icons/crop analysis.svg',
                    title: 'Advanced crop analysis',
                  },
                ]}
              />
            </section>

            {/* Land Survey Section */}
            <section id="Land Survey" className="py-16 section-wrapper">
              <ServiceSection
                title="Land Survey"
                description="Comprehensive asset tracking and management solutions using drone technology to monitor and maintain critical infrastructure."
                imageSrc="/images/services/land-survey.png"
                imageAlt="Land Survey"
                benefits={[
                  {
                    icon: '/icons/asset tracking.svg',
                    title: 'Efficient asset tracking',
                  },
                  {
                    icon: '/icons/maintainance.svg',
                    title: 'Scheduled maintenance alerts',
                  },
                  {
                    icon: '/icons/remote inspection.svg',
                    title: 'Remote inspection capabilities',
                  },
                ]}
                imageRight={true}
              />
            </section>

            {/* Environmental Inspection Section */}
            <section id="Environmental Monitoring" className="py-16 section-wrapper">
              <ServiceSection
                title="Environmental Monitoring"
                description="Environmental monitoring and assessment services using drone technology to track changes, assess impacts, and support conservation efforts."
                imageSrc="/images/services/environmental-monitoring.png"
                imageAlt="Environmental Inspection"
                benefits={[
                  {
                    icon: '/icons/environment monitoring.svg',
                    title: 'Real time environmental monitoring',
                  },
                  {
                    icon: '/icons/environment assesment.svg',
                    title: 'Conservation support',
                  },
                  {
                    icon: '/icons/environment assesment.svg',
                    title: 'Detailed Impact assessment',
                  },
                ]}
              />
            </section>

            {/* Benefits Section */}
            <section id="Benefits" className="py-16 section-wrapper">
              <h2 className="text-3xl font-bold mb-8 text-center">
                Benefits of Our Mapping Services
              </h2>
              <BenefitIcons />
              
            </section>
            <ContactForm />
          </div>
        </div>
      </div>
    </main>
  )
}
