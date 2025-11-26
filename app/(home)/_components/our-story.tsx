import Image from 'next/image'
import Link from 'next/link'

export default function OurStory() {
  const recognitionLogos = [
    {
      src: '/images/recognition/startup-india.png',
      alt: 'Startup India',
      width: 300,
      height: 100,
    },
    {
      src: '/images/recognition/startup-up.png',
      alt: 'Startup UP Initiative',
      width: 300,
      height: 100,
    },
    {
      src: '/images/recognition/msme.png',
      alt: 'MSME',
      width: 300,
      height: 100,
    },
  ]

  const clientLogos = [
    {
      src: '/images/clients/ministry-of-road-transport.png',
      alt: 'Ministry of Road Transport and Highways',
      width: 150,
      height: 80,
    },
    {
      src: '/images/clients/nabard.png',
      alt: 'NABARD',
      width: 150,
      height: 80,
    },
    {
      src: '/images/clients/iit-kanpur.png',
      alt: 'IIT Kanpur',
      width: 150,
      height: 80,
    },
    {
      src: '/images/clients/iit-delhi.png',
      alt: 'IIT Delhi',
      width: 150,
      height: 80,
    },
    {
      src: '/images/clients/delhi-police.png',
      alt: 'Delhi Police',
      width: 150,
      height: 80,
    },
    {
      src: '/images/clients/adani.png',
      alt: 'Adani',
      width: 150,
      height: 80,
    },
    {
      src: '/images/clients/bihar-government.png',
      alt: 'Bihar Government',
      width: 150,
      height: 80,
    },
    {
      src: '/images/clients/cnh.png',
      alt: 'CNH Industrial',
      width: 150,
      height: 80,
    },
    {
      src: '/images/clients/iffco.png',
      alt: 'IFFCO',
      width: 150,
      height: 80,
    },
    {
      src: '/images/clients/triveni.png',
      alt: 'Triveni',
      width: 150,
      height: 80,
    },
  ]

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl uppercase">
            OUR STORY & RECOGNITION
          </h2>
          <div className="mt-8 max-w-3xl mx-auto">
            <p className="text-lg text-gray-700">
              Aerosys Aviation India is a leading UAV manufacturer and drone solutions provider,
              creating cutting-edge drones for diverse applications. Our success stems from our
              relentless focus on three core pillars:
            </p>
            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
              <div className="bg-white p-5 rounded-lg shadow-sm">
                <h3 className="font-semibold text-lg mb-2 text-blue-800">Drone Intelligence</h3>
                <p className="text-gray-600">
                  Advanced AI systems that enable autonomous flight, obstacle avoidance, and
                  intelligent data processing.
                </p>
              </div>
              <div className="bg-white p-5 rounded-lg shadow-sm">
                <h3 className="font-semibold text-lg mb-2 text-blue-800">Hardware Optimization</h3>
                <p className="text-gray-600">
                  Precision-engineered components that maximize flight time, payload capacity, and
                  operational reliability.
                </p>
              </div>
              <div className="bg-white p-5 rounded-lg shadow-sm">
                <h3 className="font-semibold text-lg mb-2 text-blue-800">Design Innovation</h3>
                <p className="text-gray-600">
                  Human-centered design approach that creates intuitive, efficient, and
                  purpose-built drone solutions.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8">
            <Link
              href="/about-us"
              className="inline-block rounded-md border border-gray-800 px-8 py-3 text-base font-medium text-gray-800 hover:bg-gray-800 hover:text-white transition-colors"
            >
              KNOW MORE ABOUT US
            </Link>
          </div>
        </div>

        {/* Recognition Logos */}
        <div className="mt-16 bg-white py-8 px-6 rounded-lg shadow-sm">
          <h3 className="text-xl font-semibold text-gray-800 mb-6 text-center">Recognized By</h3>
          <div className="flex flex-wrap justify-center gap-12 items-center">
            {recognitionLogos.map((logo, index) => (
              <div key={index} className="relative h-20 w-auto">
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  width={logo.width}
                  height={logo.height}
                  className="object-contain h-full"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Our Clients */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold tracking-tight text-gray-900 uppercase text-center mb-8">
            TRUSTED BY INDUSTRY LEADERS
          </h2>
          <div className="bg-white py-8 px-6 rounded-lg shadow-sm overflow-hidden">
            <div className="relative">
              <div className="client-marquee flex items-center whitespace-nowrap">
                <div className="flex items-center gap-8 md:gap-12">
                  {clientLogos.map((logo, index) => (
                    <div key={`track1-${index}`} className="relative h-20 w-50">
                      <Image
                        src={logo.src}
                        alt={logo.alt}
                        width={logo.width}
                        height={logo.height}
                        className="object-contain h-full"
                      />
                    </div>
                  ))}
                </div>
                <div className="flex items-center gap-8 md:gap-12" aria-hidden="true">
                  {clientLogos.map((logo, index) => (
                    <div key={`track2-${index}`} className="relative h-20 w-50">
                      <Image
                        src={logo.src}
                        alt={logo.alt}
                        width={logo.width}
                        height={logo.height}
                        className="object-contain h-full"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
