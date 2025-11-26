'use client'
import DroneCard from './drone-card'
import { Clock } from 'lucide-react'

const FixedWingVtol = () => {
  const reflectionEffect = (
    <div className="absolute bottom-0 left-0 right-0 h-1/4 bg-white/5 blur-sm" />
  )

  return (
    <DroneCard
      title="FIXED WING VTOL"
      subtitle="NEXT GENERATION TECHNOLOGY"
      description="Hybrid drone combining vertical takeoff with fixed-wing efficiency for extended range missions."
      buttonText="COMING SOON"
      buttonIcon={
        <Clock className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
      }
      backgroundImage="/images/home/fixed-wing.png"
      backgroundVideo="/images/home/fixed wing.mp4"
      subtitleColor="text-gray-400"
      glowEffects={reflectionEffect}
    />
  )
}

export default FixedWingVtol
