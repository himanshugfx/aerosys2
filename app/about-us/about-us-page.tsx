'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import Image from 'next/image'
import { ArrowRight, Users, Target, Award, Globe, CheckCircle, Star } from 'lucide-react'

const AboutUsPage = () => {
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

  const slideInLeft = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8 },
    },
  }

  const slideInRight = {
    hidden: { opacity: 0, x: 50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8 },
    },
  }

  const scaleIn = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.6 },
    },
  }

  return (
    <div className="min-h-screen bg-black text-white" ref={sectionRef}>
      {/* Hero Banner Section */}
      <motion.section
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      >
        {/* Background Video */}
        <div className="absolute inset-0 z-0">
          <video
            className="w-full h-full object-cover"
            autoPlay
            muted
            loop
            playsInline
          >
            <source src="/images/about/hero.mp4" type="video/mp4" />
          </video>
        </div>

        {/* Content */}
        <motion.div
          className="relative z-10 max-w-6xl mx-auto px-6 text-center"
          variants={fadeIn}
        >
          <motion.h1
            className="text-6xl md:text-8xl font-bold mb-6 leading-tight"
            variants={fadeIn}
          >
            ABOUT <span className="shimmer-text">US</span>
          </motion.h1>
          <motion.p
            className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed"
            variants={fadeIn}
          >
            Pioneering the future of aerial intelligence through cutting-edge drone technology,
            innovative solutions, and relentless pursuit of excellence in unmanned aviation systems.
          </motion.p>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/50 rounded-full mt-2" />
          </div>
        </motion.div>
      </motion.section>

      {/* About Company & History Content */}
      <motion.section
        className="py-12 md:py-16 px-6"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <motion.div variants={slideInLeft}>
              <h2 className="text-5xl md:text-6xl font-bold mb-8 leading-tight">
                OUR <span className="text-orange-500">STORY</span>
              </h2>
              <div className="space-y-6 text-lg text-gray-300 leading-relaxed">
                <p>
                  Founded with a vision to revolutionize aerial intelligence, Aerosys Aviation India
                  emerged from the convergence of cutting-edge technology and aerospace expertise.
                  Our journey began when a team of passionate engineers and aviation specialists
                  recognized the untapped potential of unmanned aerial systems.
                </p>
                <p>
                  From our humble beginnings as a research initiative, we've evolved into a leading
                  UAV manufacturer, consistently pushing the boundaries of what's possible in drone
                  technology. Our commitment to innovation has led to breakthrough developments in
                  autonomous flight systems, precision engineering, and intelligent data processing.
                </p>
                <p>
                  Today, we stand at the forefront of the drone industry, serving diverse sectors
                  with solutions that combine advanced AI, precision hardware, and human-centered
                  design philosophy.
                </p>
              </div>
            </motion.div>

            {/* Right Image */}
            <motion.div
              className="relative h-96 lg:h-[500px] rounded-2xl overflow-hidden"
              variants={slideInRight}
            >
              <Image
                src="/images/about/company-history.png"
                alt="Company History"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Vision & Mission */}
      <motion.section
        className="py-12 md:py-16 px-6 bg-gray-900/30"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <div className="max-w-7xl mx-auto">
          <motion.div className="text-center mb-10 md:mb-12" variants={fadeIn}>
            <h2 className="text-5xl md:text-6xl font-bold mb-6">
              VISION & <span className="text-orange-500">MISSION</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Vision */}
            <motion.div variants={slideInLeft}>
              <Card className="bg-black/50 border-orange-500/20 p-8 h-full">
                <CardContent className="p-0">
                  <div className="flex items-center mb-6">
                    <Target className="w-12 h-12 text-orange-500 mr-4" />
                    <h3 className="text-3xl font-bold text-white">OUR VISION</h3>
                  </div>
                  <p className="text-lg text-white leading-relaxed">
                    To be the global leader in autonomous aerial systems, creating a world where
                    intelligent drones seamlessly integrate with human operations to solve complex
                    challenges across industries, making the impossible possible through innovation
                    and excellence.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            {/* Mission */}
            <motion.div variants={slideInRight}>
              <Card className="bg-black/50 border-orange-500/20 p-8 h-full">
                <CardContent className="p-0">
                  <div className="flex items-center mb-6">
                    <Globe className="w-12 h-12 text-orange-500 mr-4" />
                    <h3 className="text-3xl font-bold text-white">OUR MISSION</h3>
                  </div>
                  <p className="text-lg text-white leading-relaxed">
                    We engineer cutting-edge drone solutions that revolutionize how industries
                    operate, combining advanced AI, precision manufacturing, and human-centered
                    design to deliver unprecedented efficiency, safety, and insights across
                    agriculture, infrastructure, construction, and energy sectors.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Our Team */}
      <motion.section
        className="py-12 md:py-16 px-6"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <div className="max-w-7xl mx-auto">
          <motion.div className="text-center mb-10 md:mb-12" variants={fadeIn}>
            <h2 className="text-5xl md:text-6xl font-bold mb-6">
              OUR <span className="text-orange-500">TEAM</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Meet the visionaries, engineers, and innovators driving the future of aerial intelligence
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={staggerChildren}
          >
            {/* Team Member Cards */}
            {[
              {
                name: "Avinash Kumar",
                position: "Chief Executive Officer",
                image: "/images/about/ceo.png",
                description: "Aerospace engineering veteran with 20+ years of experience in UAV development"
              },
              {
                name: "Sethuraj V",
                position: "Chief Technology Officer",
                image: "/images/about/cto.png",
                description: "AI and robotics expert leading our autonomous systems development"
              },
              {
                name: "Varun Pandey",
                position: "Head of Engineering",
                image: "/images/team/engineer.jpg",
                description: "Mechanical engineering specialist focused on precision drone manufacturing"
              },
              
            ].map((member, index) => (
              <motion.div key={index} variants={scaleIn}>
                <Card className="bg-black/50 border-gray-800 overflow-hidden hover:border-orange-500/50 transition-all duration-300 group">
                  <CardContent className="p-0">
                    <div className="relative h-64 overflow-hidden">
                      <Image
                        src={member.image}
                        alt={member.name}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-bold mb-2 text-white">{member.name}</h3>
                      <p className="text-orange-500 font-semibold mb-3">{member.position}</p>
                      <p className="text-gray-400 text-sm leading-relaxed">{member.description}</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      

      {/* Trusted by Industry Leaders */}
      <motion.section
        className="py-12 md:py-16 px-6"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <div className="max-w-7xl mx-auto">
          <motion.div className="mt-6 md:mt-8" variants={fadeIn}>
            <h2 className="text-2xl font-bold tracking-tight text-white uppercase text-center mb-8">
              TRUSTED BY INDUSTRY LEADERS
            </h2>
            <motion.div
              className="bg-white py-8 px-6 rounded-lg shadow-sm overflow-hidden"
              variants={scaleIn}
            >
              <div className="relative">
                <div className="client-marquee flex items-center whitespace-nowrap">
                  <div className="flex items-center gap-8 md:gap-12">
                    {[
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
                    ].map((logo, index) => (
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
                    {[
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
                    ].map((logo, index) => (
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
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* Recognized By */}
      <motion.section
        className="py-12 md:py-16 px-6"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <div className="max-w-7xl mx-auto">
          <motion.div className="text-center mb-6 md:mb-8" variants={fadeIn}>
            <h2 className="text-2xl font-bold tracking-tight text-white uppercase mb-6">
              RECOGNIZED BY
            </h2>
          </motion.div>

          <motion.div className="bg-white py-8 px-6 rounded-lg shadow-sm" variants={scaleIn}>
            <div className="flex flex-wrap justify-center gap-10 items-center">
              {[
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
              ].map((logo, index) => (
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
          </motion.div>
        </div>
      </motion.section>

      {/* Gallery */}
      <motion.section
        className="py-12 md:py-16 px-6 bg-gray-900/30"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <div className="max-w-7xl mx-auto">
          <motion.div className="text-center mb-10 md:mb-12" variants={fadeIn}>
            <h2 className="text-5xl md:text-6xl font-bold mb-6">
              <span className="text-orange-500">GALLERY</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              A glimpse into our world of innovation, manufacturing excellence, and team culture
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            variants={staggerChildren}
          >
            {[
              { src: "/images/gallery/manufacturing.jpg", alt: "Manufacturing Facility" },
              { src: "/images/gallery/testing.jpg", alt: "Drone Testing" },
              { src: "/images/gallery/team-work.jpg", alt: "Team Collaboration" },
              { src: "/images/gallery/research.jpg", alt: "R&D Laboratory" },
              { src: "/images/gallery/assembly.jpg", alt: "Assembly Line" },
              { src: "/images/gallery/field-test.jpg", alt: "Field Testing" }
            ].map((image, index) => (
              <motion.div
                key={index}
                className="relative h-64 rounded-lg overflow-hidden group cursor-pointer"
                variants={scaleIn}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all duration-300" />
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-white font-semibold">{image.alt}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* Footer CTA */}
      <motion.section
        className="py-12 md:py-16 px-6"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <motion.div variants={fadeIn}>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to <span className="text-orange-500">Partner</span> with Us?
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Join us in shaping the future of aerial intelligence and drone technology
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-orange-500 hover:bg-orange-600 text-black font-semibold px-8 py-6 text-lg"
              >
                Get In Touch
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-black px-8 py-6 text-lg"
              >
                Learn More
              </Button>
            </div>
          </motion.div>
        </div>
      </motion.section>
    </div>
  )
}

export default AboutUsPage