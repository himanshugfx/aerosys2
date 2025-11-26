'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import Link from 'next/link'

const Vedansh = () => {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, amount: 0.3 })

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  const staggerChildren = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const imageAnimation = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  }

  const titleAnimation = {
    hidden: { opacity: 0.1 },
    visible: {
      opacity: 0.3,
      transition: {
        duration: 1.2,
        ease: 'easeInOut',
      },
    },
  }

  return (
    <div
      ref={sectionRef}
      className="bg-white text-black relative overflow-hidden flex flex-col py-12 md:py-20"
    >
      {/* Inner container - Side by side layout */}
      <div className="max-w-7xl mx-auto w-full px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Left side - Video/Image */}
          <motion.div
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            variants={imageAnimation}
            className="relative w-full h-[400px] md:h-[500px] lg:h-[600px] order-2 lg:order-1"
          >
            {/* DGCA certification badge - positioned on video */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
              transition={{ duration: 0.5, delay: 0.8 }}
              className="absolute bottom-4 right-4 z-20 w-16 sm:w-20 md:w-24 lg:w-28"
            >
              <img
                src="/images/home/dgca-badge.png"
                alt="DGCA Type Certified"
                className="w-full h-auto"
              />
            </motion.div>
            {/* Video element */}
            <video
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-contain"
            >
              <source src="/images/vedansh/dgca.mp4" type="video/mp4" />
              {/* Fallback to image if video not available */}
              <img
                src="/images/home/vedansh.png"
                alt="Vedansh Drone"
                className="w-full h-full object-contain"
              />
            </video>
          </motion.div>

          {/* Right side - Content */}
          <motion.div
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            variants={staggerChildren}
            className="space-y-6 order-1 lg:order-2"
          >
            <motion.div variants={fadeIn}>
              <p className="text-xs sm:text-sm uppercase tracking-wider mb-2 text-primary">
                Introducing
              </p>
              <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 hover:text-primary transition-colors bg-gradient-to-r from-gray-800 via-gray-700 to-gray-900 bg-clip-text text-transparent">
                VEDANSH
              </h2>
              <p className="text-xl sm:text-2xl md:text-3xl font-light text-gray-700">
                Advanced Mapping Drone
              </p>
            </motion.div>

            <motion.p
              variants={fadeIn}
              className="text-base sm:text-lg text-gray-600 max-w-xl leading-relaxed"
            >
              DGCA Type Certified drone designed for precision surveying and mapping. Delivers high-accuracy data for infrastructure planning and construction monitoring.
            </motion.p>

            <Link href="/products/vedansh" passHref>
              <motion.button
                variants={fadeIn}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center border-2 border-primary bg-primary/10 px-6 py-3 text-sm md:text-base font-medium uppercase tracking-wider hover:bg-primary hover:text-white transition-all group w-fit rounded-md"
              >
                Learn More
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default Vedansh