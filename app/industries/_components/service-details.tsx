interface Service {
  title: string
  description: string
  features: string[]
}

interface ServiceDetailsProps {
  services: Service[]
}

export function ServiceDetails({ services }: ServiceDetailsProps) {
  return (
    <div className="space-y-12">
      {services.map((service, index) => (
        <div key={index} className="bg-white p-8 rounded-lg shadow-md">
          <h3 className="text-2xl font-semibold mb-4">{service.title}</h3>
          <p className="text-gray-600 mb-6">{service.description}</p>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {service.features.map((feature, featureIndex) => (
              <li key={featureIndex} className="flex items-center">
                <span className="mr-2">✓</span>
                {feature}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}
