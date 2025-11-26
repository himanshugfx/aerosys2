'use client'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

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
      transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] },
    },
  }

  const titleAnimation = {
    hidden: { opacity: 0.1 },
    visible: {
      opacity: 0.3,
      transition: {
        duration: 1.2,
        ease: [0.42, 0, 0.58, 1],
      },
    },
  }

  return (
    <div
      ref={sectionRef}
      className="bg-white text-black relative overflow-hidden flex flex-col py-12"
    >
      {/* DGCA certification badge */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
        transition={{ duration: 0.5, delay: 0.8 }}
        className="absolute top-2 right-2 sm:top-4 sm:right-4 md:top-8 md:right-8 z-20 w-12 sm:w-16 md:w-20 lg:w-28"
      >
        
      </motion.div>

      <motion.div
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        variants={imageAnimation}
        className="absolute inset-0 top-8 z-0 w-full max-h-[20rem] sm:max-h-[30rem] md:max-h-[40rem] max-w-7xl mx-auto"
        style={{
          backgroundImage: 'url(/images/home/vedansh.png)',
          backgroundSize: 'contain',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      ></motion.div>

      {/* Inner container */}
      <div className="flex-1 flex flex-col max-w-7xl mx-auto w-full relative">
        {/* Top section with background text */}
        <motion.div
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={titleAnimation}
          className="flex justify-center items-start z-10 overflow-hidden"
        >
          <h1 className="text-7xl pb-24 md:pt-0 sm:text-[10rem] md:text-[12rem] lg:text-[14rem] font-bold hover:text-primary hover:opacity-100 transition-colors tracking-tighter opacity-30 leading-none bg-gradient-to-r from-gray-200 via-gray-400 to-gray-200 bg-clip-text text-transparent">
            VEDANSH
          </h1>
        </motion.div>

        {/* Bottom section with content */}
        <div className="w-full px-8 xl:px-0 py-8 sm:py-0 md:pt-8 z-10 mt-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 lg:gap-16">
            {/* Left side - Main content */}
            <div className="flex flex-col justify-end">
              <motion.div
                initial="hidden"
                animate={isInView ? 'visible' : 'hidden'}
                variants={staggerChildren}
                className="space-y-4 md:space-y-6 rounded-lg"
              >
                <motion.div variants={fadeIn}>
                  <p className="text-xs sm:text-sm uppercase tracking-wider mb-2 text-primary">
                    Introducing
                  </p>
                  <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-2 hover:text-primary transition-colors bg-gradient-to-r from-gray-800 via-gray-700 to-gray-900 bg-clip-text text-transparent">
                    VEDANSH
                  </h2>
                  <p className="text-lg sm:text-xl md:text-2xl font-light text-gray-700">
                    Our Advanced Mapping Drone
                  </p>
                </motion.div>

                <motion.p
                  variants={fadeIn}
                  className="text-sm sm:text-base md:text-lg text-gray-600 max-w-lg"
                >
                  Designed for precision surveying and mapping, Vedansh delivers high-accuracy data
                  for infrastructure planning, construction monitoring, and land management.
                </motion.p>

                <motion.button
                  variants={fadeIn}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center border-2 border-primary bg-primary/10 px-4 sm:px-6 py-2 sm:py-3 text-xs sm:text-sm md:text-base font-medium uppercase tracking-wider hover:bg-primary hover:text-white transition-all group w-fit rounded-md"
                >
                  View Specifications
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
              </motion.div>
            </div>

            {/* Right side - Specifications */}
            <div className="self-end">
              <motion.div
                initial="hidden"
                animate={isInView ? 'visible' : 'hidden'}
                variants={staggerChildren}
                className="grid grid-cols-3 gap-2 sm:gap-4 md:gap-6 lg:gap-8"
              >
                <motion.div
                  variants={fadeIn}
                  whileHover={{ y: -5 }}
                  className="text-center group bg-gray-50 p-3 md:p-4 lg:p-6 rounded-lg hover:bg-gray-100 transition-all border border-gray-200 shadow-md"
                >
                  <p className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold group-hover:text-primary transition-colors">
                    2.15kg
                  </p>
                  <p className="text-[10px] sm:text-xs md:text-sm mt-1 sm:mt-2 text-gray-600 group-hover:text-primary/90 group-hover:opacity-100 transition-colors">
                    Lightweight Design
                  </p>
                </motion.div>
                <motion.div
                  variants={fadeIn}
                  whileHover={{ y: -5 }}
                  className="text-center group bg-gray-50 p-3 md:p-4 lg:p-6 rounded-lg hover:bg-gray-100 transition-all border border-gray-200 shadow-md"
                >
                  <p className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold group-hover:text-primary transition-colors">
                    1000m
                  </p>
                  <p className="text-[10px] sm:text-xs md:text-sm mt-1 sm:mt-2 text-gray-600 group-hover:text-primary/90 group-hover:opacity-100 transition-colors">
                    Operating Range
                  </p>
                </motion.div>
                <motion.div
                  variants={fadeIn}
                  whileHover={{ y: -5 }}
                  className="text-center group bg-gray-50 p-3 md:p-4 lg:p-6 rounded-lg hover:bg-gray-100 transition-all border border-gray-200 shadow-md"
                >
                  <p className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold group-hover:text-primary transition-colors">
                    8m/s
                  </p>
                  <p className="text-[10px] sm:text-xs md:text-sm mt-1 sm:mt-2 text-gray-600 group-hover:text-primary/90 group-hover:opacity-100 transition-colors">
                    Maximum Speed
                  </p>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Vedansh
