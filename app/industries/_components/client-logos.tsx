interface ClientLogosProps {
  clients: {
    name: string
    logo: string
  }[]
}

export function ClientLogos({ clients }: ClientLogosProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center">
      {clients.map((client, index) => (
        <div key={index} className="flex items-center justify-center">
          <img
            src={client.logo}
            alt={client.name}
            className="max-h-12 grayscale hover:grayscale-0 transition-all"
          />
        </div>
      ))}
    </div>
  )
}
