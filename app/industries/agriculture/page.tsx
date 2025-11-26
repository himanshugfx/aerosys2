import { Hero } from '../_components/hero'
import { ClientLogos } from '../_components/client-logos'
import { UseCaseCard } from '../_components/use-case-card'
import { ProductCard } from '../_components/product-card'
import { ServiceDetails } from '../_components/service-details'

export default function AgriculturePage() {
  return (
    <main>
      <Hero
        title="Agricultural Drone Solutions"
        description="Transform your farming operations with cutting-edge drone technology for improved crop management and yield optimization"
        backgroundImage="/images/industries/agriculture.png"
      />

      {/* Use Cases Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-12 text-center">
            Drone Applications in Agriculture
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <UseCaseCard
              title="Crop Health Monitoring"
              description="Regular monitoring of crop health using multispectral imaging to detect stress, diseases, and nutrient deficiencies early."
              icon="leaf" // You'll need to implement icon component
            />
            <UseCaseCard
              title="Precision Agriculture"
              description="Optimize resource usage with detailed field mapping and variable rate application of inputs."
              icon="target"
            />
            <UseCaseCard
              title="Irrigation Management"
              description="Identify irrigation issues and optimize water usage with thermal imaging technology."
              icon="droplet"
            />
            {/* Add more use cases as needed */}
          </div>
        </div>
      </section>

      {/* Client Success Stories */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 text-center">
            Trusted by Leading Agricultural Businesses
          </h2>
          <ClientLogos
            clients={
              [
                // Add client logo data
              ]
            }
          />
          {/* You might want to add case studies or testimonials here */}
        </div>
      </section>

      {/* Recommended Products */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-12 text-center">Recommended Drone Solutions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ProductCard
              name="AgriMapper Pro"
              description="Professional mapping drone with multispectral camera for comprehensive crop analysis"
              image="/images/products/agrimapper-pro.jpg"
              features={[
                'Multispectral imaging',
                'Extended flight time',
                'Weather resistant',
                'Automated flight planning',
              ]}
            />
            {/* Add more product cards */}
          </div>
        </div>
      </section>

      {/* Service Details */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <ServiceDetails
            services={[
              {
                title: 'Crop Mapping and Analysis',
                description:
                  'Comprehensive aerial mapping and analysis of crop health, growth patterns, and potential issues.',
                features: [
                  'NDVI mapping',
                  'Plant counting',
                  'Growth stage analysis',
                  'Yield prediction',
                ],
              },
              {
                title: 'Precision Agriculture Solutions',
                description:
                  'Data-driven solutions for optimizing agricultural operations and resource usage.',
                features: [
                  'Variable rate prescription maps',
                  'Irrigation optimization',
                  'Pest and disease monitoring',
                  'Soil analysis',
                ],
              },
              // Add more services
            ]}
          />
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-primary-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Transform Your Agricultural Operations?
          </h2>
          <p className="mb-8 text-lg">
            Contact us to discuss how our drone solutions can benefit your farm
          </p>
          <button className="bg-white text-primary-900 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
            Schedule a Consultation
          </button>
        </div>
      </section>
    </main>
  )
}
