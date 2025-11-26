'use client'
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { SideBarLink } from './sidebar-link'

interface SideBarProps {
  sections?: Array<{ id: string; label: string }>
  variant?: 'vertical' | 'horizontal'
}

export const SideBar = ({ sections, variant = 'vertical' }: SideBarProps) => {
  const [selected, setSelected] = useState('')

  const defaultSections = [
    { id: 'Aerial Surveying', label: 'Aerial Surveying' },
    { id: 'Topographical Mapping', label: 'Topographical Mapping' },
    { id: 'Geospatial Data Analysis', label: 'Geospatial Data Analysis' },
    { id: 'Land Survey', label: 'Land Survey' },
    { id: 'Environmental Monitoring', label: 'Environmental Monitoring' },
    { id: 'Benefits', label: 'Benefits' },
  ]

  const displaySections = sections || defaultSections

  useEffect(() => {
    const sections = document.querySelectorAll('.section-wrapper')

    const options = {
      threshold: 0.3,
      rootMargin: variant === 'horizontal' ? '-100px 0px -50% 0px' : '0px 0px -50% 0px',
    }

    const callback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setSelected(entry.target.id)
        }
      })
    }

    const observer = new IntersectionObserver(callback, options)
    sections.forEach((section) => observer.observe(section))

    // Cleanup function
    return () => {
      if (observer) {
        observer.disconnect()
      }
    }
  }, [variant])

  const navClasses =
    variant === 'vertical'
      ? 'bg-background h-screen sticky top-[88px] left-0 z-20 flex flex-col items-center overflow-y-auto scrollbar-hide border-r border-border'
      : 'bg-background sticky top-[88px] z-20 w-full justify-center gap-8 border-b border-border flex'

  const initialAnimation = variant === 'vertical' ? { x: -70 } : { y: -20, opacity: 0 }

  const animateTo = variant === 'vertical' ? { x: 0 } : { y: 0, opacity: 1 }

  return (
    <motion.nav
      initial={initialAnimation}
      animate={animateTo}
      transition={{ duration: 0.5 }}
      className={navClasses}
    >
      {displaySections.map((section) => (
        <SideBarLink
          key={section.id}
          selected={selected}
          setSelected={setSelected}
          value={section.id}
          href={`#${section.id}`}
          variant={variant}
        >
          {section.label}
        </SideBarLink>
      ))}
    </motion.nav>
  )
}
