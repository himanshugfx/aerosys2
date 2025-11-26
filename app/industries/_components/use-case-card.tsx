interface UseCaseCardProps {
  title: string
  description: string
  icon: string
}

export function UseCaseCard({ title, description, icon }: UseCaseCardProps) {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <div className="w-12 h-12 mb-4 text-primary-600">
        {/* Implement your icon component here */}
      </div>
      <h3 className="text-xl font-semibold mb-3">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  )
}
