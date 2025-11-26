'use client'
import DroneCard from './drone-card'
import { ArrowRight } from 'lucide-react'

const ShauryaDrone = () => {
  const glowEffects = (
    <>
      <div className="absolute bottom-0 left-0 w-1/2 h-1/3 bg-green-500/30 blur-3xl rounded-full" />
      <div className="absolute bottom-0 right-0 w-1/2 h-1/3 bg-red-500/30 blur-3xl rounded-full" />
    </>
  )

  return (
    <DroneCard
      title="SHAURYA"
      subtitle="MILITARY-GRADE TECHNOLOGY"
      description="Professional-grade drone with military precision and reliability."
      buttonText="EXPLORE NOW"
      buttonIcon={
        <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
      }
      backgroundImage="/images/home/shaurya.png"
      backgroundVideo="/images/shaurya/shaurya3.mp4"
      subtitleColor="text-green-400"
      glowEffects={glowEffects}
      href="/products/shaurya"
    />
  )
}

export default ShauryaDrone
