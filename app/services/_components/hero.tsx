import Image from 'next/image'
export function Hero() {
  return (
    <section className="relative w-full h-[500px]">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/services/inspection-hero.jpg"
          alt="Inspection Services"
          fill
          className="object-cover"
          priority
        />
        {/* Dark overlay for better text readability */}
        <div className="absolute inset-0 bg-black/70"></div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4 md:px-8">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
          Professional Inspection Services
        </h1>
        <p className="text-xl md:text-2xl text-white max-w-3xl">
          Thorough, reliable inspections to ensure your property meets all standards and
          requirements
        </p>
        <button className="mt-8 px-6 py-3 bg-primary text-white font-medium rounded-md hover:bg-primary/90 transition-colors">
          Schedule an Inspection
        </button>
      </div>
    </section>
  )
}
