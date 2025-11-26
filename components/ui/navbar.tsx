'use client'

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import React, { Dispatch, SetStateAction, useState } from 'react'
import { FiArrowRight, FiChevronDown, FiMenu, FiX } from 'react-icons/fi'
import useMeasure from 'react-use-measure'
import { Button } from './button'
import Link from 'next/link'

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const previous = scrollY.getPrevious() ?? 0

    // Set scrolled state
    setScrolled(latest > 0 ? true : false)

    // Hide/show navbar based on scroll direction
    if (latest > previous && latest > 150) {
      // Scrolling down and past threshold
      setHidden(true)
    } else {
      // Scrolling up or at top
      setHidden(false)
    }
  })

  return (
    <nav
      className={`fixed z-50 w-full px-6
      transition-all duration-300 ease-out lg:px-12
      ${scrolled ? 'bg-white py-3 shadow-xl text-neutral-950' : 'bg-white/0 py-6 shadow-none text-white'}
      ${hidden ? '-top-24' : 'top-0'}`}
    >
      <div className="mx-auto flex w-full items-center">
        <div className="flex-shrink-0">
          <Logo color={scrolled ? 'default' : 'white'} />
        </div>
        <div className="hidden flex-1 justify-center lg:flex">
          <Links />
        </div>
        <div className="hidden flex-shrink-0 lg:block">
          <CTAs />
        </div>
        <div className="ml-auto lg:hidden">
          <MobileMenu />
        </div>
      </div>
    </nav>
  )
}

const Logo = ({ color = 'default' }: { color?: string }) => {
  const [scrolled, setScrolled] = useState(false)
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setScrolled(latest > 0 ? true : false)
  })

  return (
    <Link href="/">
      <div
        className={`flex items-center gap-2 ${color === 'default' ? 'text-neutral-950' : 'text-white'}`}
      >
        <img
          src={color === 'default' ? '/images/logo.png' : '/images/logo-white.png'}
          alt="Aerosys Logo"
          className={`transition-all duration-300 ${scrolled ? 'h-16' : 'h-20'}`}
        />
      </div>
    </Link>
  )
}

const Links = () => {
  return (
    <div className="flex items-center gap-6">
      {LINKS.map((l) => (
        <NavLink key={l.text} href={l.href} FlyoutContent={l.component}>
          <span className="uppercase tracking-wider text-base font-medium">{l.text}</span>
        </NavLink>
      ))}
    </div>
  )
}

const NavLink = ({
  children,
  href,
  FlyoutContent,
}: {
  children: React.ReactNode
  href: string
  FlyoutContent?: React.ElementType
}) => {
  const [open, setOpen] = useState(false)

  const showFlyout = FlyoutContent && open

  return (
    <div
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      className="relative h-fit w-fit"
    >
      <a href={href} className="relative">
        {children}
        <span
          style={{
            transform: showFlyout ? 'scaleX(1)' : 'scaleX(0)',
          }}
          className="absolute -bottom-2 -left-2 -right-2 h-1 origin-left scale-x-0 rounded-full bg-primary transition-transform duration-300 ease-out"
        />
      </a>
      <AnimatePresence>
        {showFlyout && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 15 }}
            style={{ translateX: '-50%' }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="absolute left-1/2 top-12 bg-neutral-50 text-black"
          >
            <div className="absolute -top-6 left-0 right-0 h-6 bg-transparent" />
            <div className="absolute left-1/2 top-0 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-neutral-50" />
            <FlyoutContent />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

const CTAs = () => {
  const [scrolled, setScrolled] = useState(false)
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setScrolled(latest > 250 ? true : false)
  })

  return (
    <div className="flex items-center gap-3">
      <Button variant="slide" size={'lg'}>
        <Link href="/contact-us">Schedule a Demo</Link>
      </Button>
    </div>
  )
}

const AboutUsContent = () => {
  return (
    <div className="grid h-fit w-full grid-cols-12 shadow-xl lg:h-72 lg:w-[600px] lg:shadow-none xl:w-[750px]">
      <div className="col-span-12 flex flex-col justify-between bg-neutral-950 p-6 lg:col-span-4">
        <div>
          <h2 className="mb-2 text-xl font-semibold text-white">About us</h2>
          <p className="mb-6 max-w-xs text-sm text-neutral-400">
            UAV manufacturing and providing drone solutions for various applications like surveying, security, and agriculture..
          </p>
        </div>
        <a href="/about-us" className="flex items-center gap-1 text-xs text-indigo-300 hover:underline">
          Learn more <FiArrowRight />
        </a>
      </div>
      <div className="col-span-12 grid grid-cols-2 grid-rows-2 gap-3 bg-neutral-50 p-6 lg:col-span-8">
        <a
          href="#"
          className="rounded border-2 border-neutral-200 bg-white p-3 transition-colors hover:bg-neutral-100"
        >
          <h3 className="mb-1 font-semibold">Features</h3>
          <p className="text-xs">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Sed, quam?
          </p>
        </a>
        <a
          href="#"
          className="rounded border-2 border-neutral-200 bg-white p-3 transition-colors hover:bg-neutral-100"
        >
          <h3 className="mb-1 font-semibold">Testimonials</h3>
          <p className="text-xs">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Sed, quam?
          </p>
        </a>
        <a
          href="#"
          className="rounded border-2 border-neutral-200 bg-white p-3 transition-colors hover:bg-neutral-100"
        >
          <h3 className="mb-1 font-semibold">Press</h3>
          <p className="text-xs">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Sed, quam?
          </p>
        </a>
        <a
          href="/blog"
          className="rounded border-2 border-neutral-200 bg-white p-3 transition-colors hover:bg-neutral-100"
        >
          <h3 className="mb-1 font-semibold">Blog</h3>
          <p className="text-xs">
            Insights and innovations in UAV technology and drone solutions
          </p>
        </a>
      </div>
    </div>
  )
}

const PricingContent = () => {
  return (
    <div className="w-full bg-neutral-50 p-6 shadow-none lg:w-[250px] lg:shadow-xl">
      <div className="grid grid-cols-2 lg:grid-cols-1">
        <div className="mb-3 space-y-3">
          <h3 className="font-semibold">For Individuals</h3>
          <a href="#" className="block text-sm hover:underline">
            Introduction
          </a>
          <a href="#" className="block text-sm hover:underline">
            Pay as you go
          </a>
        </div>
        <div className="mb-6 space-y-3">
          <h3 className="font-semibold">For Companies</h3>
          <a href="#" className="block text-sm hover:underline">
            Startups
          </a>
          <a href="#" className="block text-sm hover:underline">
            SMBs
          </a>
          <a href="#" className="block text-sm hover:underline">
            Enterprise
          </a>
        </div>
      </div>
      <button className="w-full rounded-lg border-2 border-neutral-950 px-4 py-2 font-semibold transition-colors hover:bg-neutral-950 hover:text-white">
        Contact sales
      </button>
    </div>
  )
}

const CareersContent = () => {
  return (
    <div className="grid w-full grid-cols-12 shadow-xl lg:w-[750px]">
      <div className="col-span-12 flex flex-col justify-between bg-indigo-600 p-6 lg:col-span-4">
        <div className="mb-6">
          <h2 className="mb-2 text-xl font-semibold text-white">Careers</h2>
          <p className="text-sm text-indigo-100">
            Placeholder was rated a top place to work by Placeholder.
          </p>
        </div>
        <a href="#" className="flex items-center gap-1 text-xs text-indigo-200 hover:underline">
          Careers site <FiArrowRight />
        </a>
      </div>
      <div className="col-span-12 grid grid-cols-2 gap-3 bg-neutral-50 p-6 lg:col-span-8 lg:grid-cols-3">
        <div className="space-y-3">
          <h3 className="font-semibold">Business</h3>
          <a href="#" className="block text-sm hover:underline">
            Marketing
          </a>
          <a href="#" className="block text-sm hover:underline">
            Finance
          </a>
          <a href="#" className="block text-sm hover:underline">
            Legal
          </a>
          <a href="#" className="block text-sm hover:underline">
            Sales
          </a>
        </div>
        <div className="space-y-3">
          <h3 className="font-semibold">Engineering</h3>
          <a href="#" className="block text-sm hover:underline">
            Full stack
          </a>
          <a href="#" className="block text-sm hover:underline">
            Dev ops
          </a>
          <a href="#" className="block text-sm hover:underline">
            QA
          </a>
          <a href="#" className="block text-sm hover:underline">
            Data
          </a>
          <a href="#" className="block text-sm hover:underline">
            Machine learning
          </a>
          <a href="#" className="block text-sm hover:underline">
            Management
          </a>
        </div>
        <div className="space-y-3">
          <h3 className="font-semibold">More</h3>
          <a href="#" className="block text-sm hover:underline">
            Support
          </a>
          <a href="#" className="block text-sm hover:underline">
            Office
          </a>
          <a href="#" className="block text-sm hover:underline">
            Other
          </a>
        </div>
      </div>
    </div>
  )
}

const ProductsContent = () => {
  return (
    <div className="grid w-full grid-cols-12 shadow-xl lg:w-[750px]">
      <div className="col-span-12 flex flex-col justify-between bg-neutral-950 p-6 lg:col-span-4">
        <div>
          <h2 className="mb-2 text-xl font-semibold text-white">Our Products</h2>
          <p className="mb-6 max-w-xs text-sm text-neutral-400">
            Advanced drone systems and software solutions for professional applications
          </p>
        </div>
        <a
          href="/products"
          className="flex items-center gap-1 text-xs text-indigo-300 hover:underline"
        >
          View all products <FiArrowRight />
        </a>
      </div>
      <div className="col-span-12 bg-neutral-50 p-6 lg:col-span-8">
        {/* Featured Drones with Images */}
        <div className="mb-6">
          <a href="/products/drones" className="font-semibold hover:underline block mb-3">
            UAV Systems
          </a>
          <div className="grid grid-cols-2 gap-4">
            <a
              href="/products/vedansh"
              className="group block overflow-hidden rounded-lg border-2 border-neutral-200 bg-white transition-colors hover:bg-neutral-100"
            >
              <div className="h-24 overflow-hidden flex items-center justify-center">
                <img
                  src="/images/home/vedansh.png"
                  alt="Vedansh Drone"
                  className="h-20 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-2">
                <h4 className="font-medium text-sm">Vedansh</h4>
                <p className="text-xs text-neutral-600">Advanced Mapping Drone</p>
              </div>
            </a>
            <a
              href="/products/shaurya"
              className="group block overflow-hidden rounded-lg border-2 border-neutral-200 bg-white transition-colors hover:bg-neutral-100"
            >
              <div className="h-24 overflow-hidden flex items-center justify-center">
                <img
                  src="/images/home/shaurya2.png"
                  alt="Shaurya Drone"
                  className="h-20 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-2">
                <h4 className="font-medium text-sm">Shaurya</h4>
                <p className="text-xs text-neutral-600">Military-Grade Drone</p>
              </div>
            </a>
          </div>
        </div>

        {/* Additional Products and Software */}
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-3">
            <a href="/products/accessories" className="font-semibold hover:underline">
              Accessories & Parts
            </a>
            <a href="/products/accessories#batteries" className="block text-sm hover:underline">
              Batteries & Power
            </a>
            <a href="/products/accessories#cameras" className="block text-sm hover:underline">
              Camera Systems
            </a>
            <a href="/products/accessories#spare" className="block text-sm hover:underline">
              Spare Components
            </a>
          </div>
          <div className="space-y-3">
            <a href="/products/software" className="font-semibold hover:underline">
              Software Solutions
            </a>
            <a href="/products/software#flight" className="block text-sm hover:underline">
              Flight Planning & Control
            </a>
            <a href="/products/software#data" className="block text-sm hover:underline">
              Data Processing
            </a>
            <a href="/products/analytics" className="block text-sm hover:underline">
              Analytics Platform
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

const ServicesContent = () => {
  return (
    <div className="grid w-full grid-cols-12 shadow-xl lg:w-[750px]">
      <div className="col-span-12 flex flex-col justify-between bg-neutral-950 p-6 lg:col-span-4">
        <div>
          <h2 className="mb-2 text-xl font-semibold text-white">Our Services</h2>
          <p className="mb-6 max-w-xs text-sm text-neutral-400">
            Professional drone inspection and surveying solutions
          </p>
        </div>
      </div>
      <div className="col-span-12 grid grid-cols-2 gap-3 bg-neutral-50 p-6 lg:col-span-8">
        <div className="space-y-3">
          <a href="/services/inspection" className="font-semibold hover:underline">
            Inspection Services
          </a>
          <a href="/services#infrastructure" className="block text-sm hover:underline">
            Infrastructure Inspection
          </a>
          <a href="/services#industrial" className="block text-sm hover:underline">
            Industrial Asset Monitoring
          </a>
          <a href="/services#thermal" className="block text-sm hover:underline">
            Thermal Inspection
          </a>
          <a href="/services#maintenance" className="block text-sm hover:underline">
            Preventive Maintenance
          </a>
        </div>
        <div className="space-y-3">
          <a href="/services/surveying_and_mapping" className="font-semibold hover:underline">
            Surveying & Mapping
          </a>
          <a href="/services#aerial-mapping" className="block text-sm hover:underline">
            Aerial Mapping
          </a>
          <a href="/services#3d-modeling" className="block text-sm hover:underline">
            3D Modeling
          </a>
          <a href="/services#topographic" className="block text-sm hover:underline">
            Topographic Surveys
          </a>
          <a href="/services#volumetric" className="block text-sm hover:underline">
            Volumetric Analysis
          </a>
        </div>
      </div>
    </div>
  )
}

const IndustriesContent = () => {
  return (
    <div className="grid w-full grid-cols-12 shadow-xl lg:w-[750px]">
      <div className="col-span-12 flex flex-col justify-between bg-black p-6 lg:col-span-4">
        <div>
          <h2 className="mb-2 text-xl font-semibold text-white">Industries</h2>
          <p className="mb-6 text-sm text-indigo-100">
            Industry-specific drone solutions tailored to your sector
          </p>
        </div>
        <a
          href="/industries"
          className="flex items-center gap-1 text-xs text-indigo-200 hover:underline"
        >
          View all industries <FiArrowRight />
        </a>
      </div>
      <div className="col-span-12 grid grid-cols-3 gap-3 bg-neutral-50 p-6 lg:col-span-8">
        <div className="space-y-3">
          <a href="/industries/construction" className="font-semibold hover:underline">
            Construction
          </a>
          <a href="/industries/construction#monitoring" className="block text-sm hover:underline">
            Project Monitoring
          </a>
          <a href="/industries/construction#planning" className="block text-sm hover:underline">
            Site Planning
          </a>
          <a href="/industries/construction#progress" className="block text-sm hover:underline">
            Progress Tracking
          </a>
        </div>

        <div className="space-y-3">
          <a href="/industries/agriculture" className="font-semibold hover:underline">
            Agriculture
          </a>
          <a href="/industries/agriculture#crop" className="block text-sm hover:underline">
            Crop Monitoring
          </a>
          <a href="/industries/agriculture#precision" className="block text-sm hover:underline">
            Precision Farming
          </a>
          <a href="/industries/agriculture#irrigation" className="block text-sm hover:underline">
            Irrigation Management
          </a>
        </div>

        <div className="space-y-3">
          <a href="/industries/energy" className="font-semibold hover:underline">
            Energy
          </a>
          <a href="/industries/energy#solar" className="block text-sm hover:underline">
            Solar Panel Inspection
          </a>
          <a href="/industries/energy#wind" className="block text-sm hover:underline">
            Wind Turbine Analysis
          </a>
          <a href="/industries/energy#powerline" className="block text-sm hover:underline">
            Powerline Monitoring
          </a>
        </div>

        <div className="space-y-3">
          <a href="/industries/mining" className="font-semibold hover:underline">
            Mining
          </a>
          <a href="/industries/mining#volume" className="block text-sm hover:underline">
            Volume Calculations
          </a>
          <a href="/industries/mining#safety" className="block text-sm hover:underline">
            Site Safety Monitoring
          </a>
          <a href="/industries/mining#exploration" className="block text-sm hover:underline">
            Exploration Mapping
          </a>
        </div>

        <div className="space-y-3">
          <a href="/industries/infrastructure" className="font-semibold hover:underline">
            Infrastructure
          </a>
          <a href="/industries/infrastructure#bridges" className="block text-sm hover:underline">
            Bridge Inspection
          </a>
          <a href="/industries/infrastructure#roads" className="block text-sm hover:underline">
            Road Assessment
          </a>
          <a href="/industries/infrastructure#railways" className="block text-sm hover:underline">
            Railway Monitoring
          </a>
        </div>

        <div className="space-y-3">
          <a href="/industries/real-estate" className="font-semibold hover:underline">
            Real Estate
          </a>
          <a href="/industries/real-estate#aerial" className="block text-sm hover:underline">
            Aerial Photography
          </a>
          <a href="/industries/real-estate#virtual" className="block text-sm hover:underline">
            Virtual Tours
          </a>
          <a href="/industries/real-estate#property" className="block text-sm hover:underline">
            Property Surveys
          </a>
        </div>

        <div className="space-y-3">
          <a href="/industries/environmental" className="font-semibold hover:underline">
            Environmental
          </a>
          <a
            href="/industries/environmental#conservation"
            className="block text-sm hover:underline"
          >
            Conservation Monitoring
          </a>
          <a href="/industries/environmental#forestry" className="block text-sm hover:underline">
            Forestry Management
          </a>
          <a href="/industries/environmental#wildlife" className="block text-sm hover:underline">
            Wildlife Tracking
          </a>
        </div>

        <div className="space-y-3">
          <a href="/industries/insurance" className="font-semibold hover:underline">
            Insurance
          </a>
          <a href="/industries/insurance#claims" className="block text-sm hover:underline">
            Claims Assessment
          </a>
          <a href="/industries/insurance#risk" className="block text-sm hover:underline">
            Risk Evaluation
          </a>
          <a href="/industries/insurance#disaster" className="block text-sm hover:underline">
            Disaster Response
          </a>
        </div>

        <div className="space-y-3">
          <a href="/industries/public-safety" className="font-semibold hover:underline">
            Public Safety
          </a>
          <a href="/industries/public-safety#emergency" className="block text-sm hover:underline">
            Emergency Response
          </a>
          <a href="/industries/public-safety#search" className="block text-sm hover:underline">
            Search & Rescue
          </a>
          <a href="/industries/public-safety#fire" className="block text-sm hover:underline">
            Fire Management
          </a>
        </div>
      </div>
    </div>
  )
}

const MobileMenuLink = ({
  children,
  href,
  FoldContent,
  setMenuOpen,
}: {
  children: React.ReactNode
  href: string
  FoldContent?: React.ElementType
  setMenuOpen: Dispatch<SetStateAction<boolean>>
}) => {
  const [ref, { height }] = useMeasure()
  const [open, setOpen] = useState(false)

  return (
    <div className="relative text-neutral-950">
      {FoldContent ? (
        <div
          className="flex w-full cursor-pointer items-center justify-between border-b border-neutral-300 py-6 text-start text-2xl font-semibold"
          onClick={() => setOpen((pv) => !pv)}
        >
          <a
            onClick={(e) => {
              e.stopPropagation()
              setMenuOpen(false)
            }}
            href={href}
          >
            {children}
          </a>
          <motion.div
            animate={{ rotate: open ? '180deg' : '0deg' }}
            transition={{
              duration: 0.3,
              ease: 'easeOut',
            }}
          >
            <FiChevronDown />
          </motion.div>
        </div>
      ) : (
        <a
          onClick={(e) => {
            e.stopPropagation()
            setMenuOpen(false)
          }}
          href="#"
          className="flex w-full cursor-pointer items-center justify-between border-b border-neutral-300 py-6 text-start text-2xl font-semibold"
        >
          <span>{children}</span>
          <FiArrowRight />
        </a>
      )}
      {FoldContent && (
        <motion.div
          initial={false}
          animate={{
            height: open ? height : '0px',
            marginBottom: open ? '24px' : '0px',
            marginTop: open ? '12px' : '0px',
          }}
          className="overflow-hidden"
        >
          <div ref={ref}>
            <FoldContent />
          </div>
        </motion.div>
      )}
    </div>
  )
}

const MobileMenu = () => {
  const [open, setOpen] = useState(false)
  return (
    <div className="block lg:hidden">
      <button onClick={() => setOpen(true)} className="block text-3xl">
        <FiMenu />
      </button>
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ x: '100vw' }}
            animate={{ x: 0 }}
            exit={{ x: '100vw' }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
            className="fixed left-0 top-0 flex h-screen w-full flex-col bg-white"
          >
            <div className="flex items-center justify-between p-6">
              <Logo />
              <button onClick={() => setOpen(false)}>
                <FiX className="text-3xl text-neutral-950" />
              </button>
            </div>
            <div className="h-screen overflow-y-scroll bg-neutral-100 p-6">
              {LINKS.map((l) => (
                <MobileMenuLink
                  key={l.text}
                  href={l.href}
                  FoldContent={l.component}
                  setMenuOpen={setOpen}
                >
                  {l.text}
                </MobileMenuLink>
              ))}
            </div>
            <div className="flex justify-end bg-neutral-950 p-6">
              <CTAs />
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </div>
  )
}

export default Navbar

const LINKS = [
  {
    text: 'Products',
    href: '#',
    component: ProductsContent,
  },
  {
    text: 'Services',
    href: '#',
    component: ServicesContent,
  },
  {
    text: 'Industries',
    href: '#',
    component: IndustriesContent,
  },
  {
    text: 'About',
    href: '/about-us',
    component: AboutUsContent,
  },
]
