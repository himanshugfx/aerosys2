interface BenefitProps {
  icon: string
  title: string
  description: string
}

const benefits: BenefitProps[] = [
  {
    icon: '⏱️',
    title: 'Time Efficient',
    description:
      'Drone inspections are significantly faster than traditional methods, reducing downtime and operational disruptions.',
  },
  {
    icon: '💰',
    title: 'Cost Effective',
    description:
      'Eliminate the need for scaffolding, lifts, or other expensive equipment typically required for manual inspections.',
  },
  {
    icon: '🛡️',
    title: 'Enhanced Safety',
    description:
      'Reduce risk by eliminating the need for personnel to access dangerous or hard-to-reach areas.',
  },
  {
    icon: '📊',
    title: 'Comprehensive Data',
    description:
      'Collect detailed visual, thermal, and multispectral data for more thorough analysis and decision-making.',
  },
  {
    icon: '🔍',
    title: 'Detailed Insights',
    description:
      'High-resolution imagery allows for detection of issues that might be missed during traditional inspections.',
  },
  {
    icon: '📱',
    title: 'Digital Documentation',
    description:
      'All inspection data is digitally stored and easily accessible for future reference and compliance purposes.',
  },
]

export function BenefitIcons() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {benefits.map((benefit, index) => (
        <div
          key={index}
          className="bg-white p-6 rounded-lg shadow-md flex flex-col items-center text-center"
        >
          <div className="text-4xl mb-4">{benefit.icon}</div>
          <h3 className="text-xl font-bold mb-2">{benefit.title}</h3>
          <p className="text-gray-600">{benefit.description}</p>
        </div>
      ))}
    </div>
  )
}
