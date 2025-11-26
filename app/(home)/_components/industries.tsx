'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Carousel, CarouselContent, CarouselItem } from '@/components/ui/carousel'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import Image from 'next/image'
import { useState } from 'react'

// Industry data with improved content
const industries = [
  {
    id: 'agriculture',
    title: 'Agriculture',
    description:
      'Transform farming with aerial insights. Our drones provide crop health monitoring, precision spraying, and yield estimation to optimize resource usage and increase productivity. Reduce water and pesticide use while maximizing harvest potential through data-driven decision making.',
    imageSrc: '/images/industries/agriculture.png',
    videoSrc: '/videos/agriculture.mp4',
  },
  {
    id: 'infrastructure',
    title: 'Infrastructure',
    description:
      'Revolutionize infrastructure inspection with our drone solutions. Safely examine bridges, towers, and pipelines without scaffolding or putting workers at risk. Detect structural issues early with high-resolution imaging and thermal analysis, reducing maintenance costs and preventing failures.',
    imageSrc: '/images/industries/railways.png',
    videoSrc: '/videos/railways.mp4',
  },
  {
    id: 'construction',
    title: 'Construction',
    description:
      'Accelerate project delivery and enhance site safety with comprehensive aerial monitoring. Our drones provide accurate progress tracking, volumetric measurements, and 3D mapping to keep stakeholders informed and projects on schedule. Identify potential hazards before they become problems.',
    imageSrc: '/images/industries/construction.png',
    videoSrc: '/videos/construction.mp4',
  },
  {
    id: 'energy',
    title: 'Energy',
    description:
      'Optimize energy infrastructure maintenance with advanced drone technology. Inspect solar farms, wind turbines, and power lines with unprecedented efficiency and detail. Identify hotspots, damaged components, and potential failures before they impact operations, minimizing downtime and repair costs.',
    imageSrc: '/images/industries/energy.png',
    videoSrc: '/videos/energy.mp4',
  },
]

export default function IndustriesSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isVideoPlaying, setIsVideoPlaying] = useState(false)
  const [api, setApi] = useState<any>(null)

  const handlePlayVideo = () => {
    setIsVideoPlaying(true)
  }

  const handleSlideChange = (index: number) => {
    setActiveIndex(index)
    setIsVideoPlaying(false)
  }

  const handlePrevious = () => {
    if (api) {
      api.scrollPrev()
    }
  }

  const handleNext = () => {
    if (api) {
      api.scrollNext()
    }
  }

  return (
    <section className="relative bg-black text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-3">TRANSFORMING INDUSTRIES</h2>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Our drone solutions are revolutionizing operations across multiple sectors, delivering
            actionable insights and unprecedented efficiency.
          </p>
        </div>

        <Carousel
          opts={{
            align: 'center',
            loop: true,
          }}
          className="w-full"
          setApi={setApi}
        >
          <CarouselContent className="-ml-2 md:-ml-4">
            {industries.map((industry, index) => (
              <CarouselItem key={industry.id} className="pl-2 md:pl-4 md:basis-4/5 lg:basis-3/4">
                <Card className="border-0 bg-transparent">
                  <CardContent className="p-0">
                    <div className="relative h-[500px] w-full rounded-lg overflow-hidden">
                      {isVideoPlaying && activeIndex === index ? (
                        <video
                          src={industry.videoSrc}
                          className="w-full h-full object-cover"
                          autoPlay
                          controls
                        />
                      ) : (
                        <>
                          <Image
                            src={industry.imageSrc}
                            alt={industry.title}
                            fill
                            className="object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                          {/* Content overlay */}
                          <div className="absolute bottom-0 left-0 p-8 w-full">
                            <h3 className="text-4xl font-bold mb-4 text-white">{industry.title}</h3>
                            <p className="text-sm md:text-base text-gray-200 max-w-2xl leading-relaxed">
                              {industry.description}
                            </p>
                          </div>
                        </>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>

        {/* Mobile navigation buttons */}
        <div className="flex justify-center mt-8 md:hidden gap-4">
          <button
            onClick={handlePrevious}
            className="p-3 bg-gray-800 rounded-full hover:bg-gray-700 transition-colors"
            aria-label="Previous slide"
          >
            <ChevronLeft className="h-6 w-6 text-white" />
          </button>
          <button
            onClick={handleNext}
            className="p-3 bg-gray-800 rounded-full hover:bg-gray-700 transition-colors"
            aria-label="Next slide"
          >
            <ChevronRight className="h-6 w-6 text-white" />
          </button>
        </div>
      </div>
    </section>
  )
}
