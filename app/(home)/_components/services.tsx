'use client'

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Dispatch, SetStateAction, useState } from 'react'

// Service card component
const ServiceCard = ({
  title,
  description,
  imageSrc,
}: {
  title: string
  description: string
  imageSrc: string
}) => {
  return (
    <div className="relative overflow-hidden rounded-lg">
      <div className="relative h-[400px] w-full">
        <video
          src={imageSrc}
          autoPlay
          loop
          muted
          playsInline
          className="object-cover w-full h-full"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
        <div className="absolute bottom-0 left-0 p-6 text-white">
          <h3 className="text-2xl font-bold mb-2">{title}</h3>
          <p className="text-sm text-gray-200">{description}</p>
        </div>
      </div>
    </div>
  )
}

// Tab component
const Tab = ({
  text,
  selected,
  setSelected,
}: {
  text: string
  selected: boolean
  setSelected: Dispatch<SetStateAction<string>>
}) => {
  return (
    <button
      onClick={() => setSelected(text)}
      className={`${
        selected ? 'text-white' : 'text-gray-600 hover:text-gray-800 hover:bg-gray-100'
      } text-sm md:text-base font-medium transition-colors px-4 py-2 rounded-md relative flex-1 text-center`}
    >
      <span className="relative z-10">{text}</span>
      {selected && (
        <motion.span
          layoutId="tab-highlight"
          transition={{ type: 'spring', duration: 0.5 }}
          className="absolute inset-0 z-0 bg-gradient-to-r from-orange-500 to-orange-400 rounded-md"
        ></motion.span>
      )}
    </button>
  )
}

// Mock data for services
const surveyingServices = [
  {
    title: 'Aerial Surveying',
    description:
      'Aerial surveying with drones has revolutionized the way we capture and analyze geographic data.',
    imageSrc: '/images/services/aerial-surveying.mp4',
  },
  {
    title: 'Topographic Mapping',
    description:
      'Aerial surveying with drones has revolutionized the way we capture and analyze geographic data.',
    imageSrc: '/images/services/topographical mapping.mp4',
  },
  {
    title: 'Geospatial Data Analysis',
    description:
      'Aerial surveying with drones has revolutionized the way we capture and analyze geographic data.',
    imageSrc: '/images/services/geospacial.mp4',
  },
]

const safetyServices = [
  {
    title: 'Perimeter Security',
    description:
      'Drone-based security solutions for monitoring perimeters and detecting intrusions.',
    imageSrc: '/images/services/aerial-surveying.mp4',
  },
  {
    title: 'Emergency Response',
    description: 'Rapid deployment drones for emergency situations and disaster management.',
    imageSrc: '/images/services/emergency.mp4',
  },
  {
    title: 'Surveillance Systems',
    description: 'Advanced surveillance capabilities with real-time monitoring and analytics.',
    imageSrc: '/images/services/surveillance.mp4',
  },
]

const inspectionServices = [
  {
    title: 'Infrastructure Inspection',
    description:
      'Detailed inspection of bridges, towers, and critical infrastructure using high-resolution imaging.',
    imageSrc: '/images/services/infrastructure inspection.mp4',
  },
  {
    title: 'Industrial Site Monitoring',
    description: 'Regular monitoring of industrial sites for maintenance and safety compliance.',
    imageSrc: '/images/services/site monitoring.mp4',
  },
  {
    title: 'Thermal Inspection',
    description: 'Thermal imaging for detecting heat anomalies in buildings and equipment.',
    imageSrc: '/images/services/thermal inspection.mp4',
  },
]

// Define tab options
const tabs = ['SURVEYING & MAPPING', 'SAFETY & SECURITY', 'INSPECTION']

export default function ServicesSection() {
  const [selected, setSelected] = useState<string>(tabs[0] || '')

  // Map tab names to their respective content
  const getTabContent = () => {
    switch (selected) {
      case 'SURVEYING & MAPPING':
        return (
          <>
            <Carousel className="w-full">
              <CarouselContent>
                {surveyingServices.map((service, index) => (
                  <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3 pl-4">
                    <ServiceCard
                      title={service.title}
                      description={service.description}
                      imageSrc={service.imageSrc}
                    />
                  </CarouselItem>
                ))}
              </CarouselContent>
              <div className="flex justify-center mt-8">
                <CarouselPrevious className="relative mr-2" />
                <CarouselNext className="relative ml-2" />
              </div>
            </Carousel>
            <div className="flex justify-center mt-8">
              <Link
                href="/services/surveying"
                className="px-6 py-3 bg-orange-500 text-white rounded-full font-medium hover:bg-orange-600 transition-colors"
              >
                EXPLORE SURVEYING & MAPPING
              </Link>
            </div>
          </>
        )
      case 'SAFETY & SECURITY':
        return (
          <>
            <Carousel className="w-full">
              <CarouselContent>
                {safetyServices.map((service, index) => (
                  <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3 pl-4">
                    <ServiceCard
                      title={service.title}
                      description={service.description}
                      imageSrc={service.imageSrc}
                    />
                  </CarouselItem>
                ))}
              </CarouselContent>
              <div className="flex justify-center mt-8">
                <CarouselPrevious className="relative mr-2" />
                <CarouselNext className="relative ml-2" />
              </div>
            </Carousel>
            <div className="flex justify-center mt-8">
              <Link
                href="/services/safety"
                className="px-6 py-3 bg-orange-500 text-white rounded-full font-medium hover:bg-orange-600 transition-colors"
              >
                EXPLORE SAFETY & SECURITY
              </Link>
            </div>
          </>
        )
      case 'INSPECTION':
        return (
          <>
            <Carousel className="w-full">
              <CarouselContent>
                {inspectionServices.map((service, index) => (
                  <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3 pl-4">
                    <ServiceCard
                      title={service.title}
                      description={service.description}
                      imageSrc={service.imageSrc}
                    />
                  </CarouselItem>
                ))}
              </CarouselContent>
              <div className="flex justify-center mt-8">
                <CarouselPrevious className="relative mr-2" />
                <CarouselNext className="relative ml-2" />
              </div>
            </Carousel>
            <div className="flex justify-center mt-8">
              <Link
                href="/services/inspection"
                className="px-6 py-3 bg-orange-500 text-white rounded-full font-medium hover:bg-orange-600 transition-colors"
              >
                EXPLORE INSPECTION
              </Link>
            </div>
          </>
        )
      default:
        return null
    }
  }

  return (
    <section className="py-16 bg-gray-50 px-6 sm:px-0">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12">OUR SERVICES</h2>

        <div className="w-full">
          {/* Tabs */}
          <div className="flex items-center justify-center gap-2 mb-8 bg-gray-100 p-2 rounded-lg">
            {tabs.map((tab) => (
              <Tab key={tab} text={tab} selected={selected === tab} setSelected={setSelected} />
            ))}
          </div>

          {/* Tab Content */}
          <div className="mt-8">{getTabContent()}</div>
        </div>
      </div>
    </section>
  )
}
