'use client'
import { Button } from '@/components/ui/button'
import { LucideIcon } from 'lucide-react'
import { ReactNode } from 'react'
import Link from 'next/link'

interface DroneCardProps {
  title: string
  subtitle: string
  description: string
  buttonText: string
  buttonIcon: ReactNode
  backgroundImage: string
  backgroundVideo?: string
  subtitleColor: string
  glowEffects?: ReactNode
  href?: string
}

const DroneCard = ({
  title,
  subtitle,
  description,
  buttonText,
  buttonIcon,
  backgroundImage,
  backgroundVideo,
  subtitleColor,
  glowEffects,
  href,
}: DroneCardProps) => {
  return (
    <div className="relative overflow-hidden p-8 w-full h-[500px] md:h-[600px] flex flex-col justify-end group transition-all duration-300">
      {/* Video or Image Background */}
      {backgroundVideo ? (
        <>
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
          >
            <source src={backgroundVideo} type="video/mp4" />
            {/* Fallback to image if video fails to load */}
            <img
              src={backgroundImage}
              alt={title}
              className="absolute inset-0 w-full h-full object-cover"
            />
          </video>

          {/* Video Content Placeholder - Remove when video is added */}
          <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-sm text-white px-4 py-2 rounded-lg border border-white/20 text-xs max-w-xs pointer-events-none z-30">
            <div className="flex items-start gap-2">
              <svg className="w-4 h-4 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
              <div>
                <p className="font-semibold mb-1">Video: {title}</p>
                <p className="text-[10px] leading-tight opacity-90 mb-2">
                  {title === 'SHAURYA' && 'Content: Action shots in tactical scenarios, hovering stability demos, night vision footage, payload deployment, rugged terrain navigation'}
                  {title === 'FIXED WING VTOL' && 'Content: Vertical takeoff sequence, transition to fixed-wing flight, long-range flight footage, landing sequence, wing deployment mechanism'}
                </p>
                <div className="bg-orange-500/20 border border-orange-400/40 rounded px-2 py-1">
                  <p className="text-[10px] font-semibold text-orange-200">
                    Aspect Ratio: 16:9 (Landscape)
                  </p>
                </div>
              </div>
            </div>
          </div>
        </>
      ) : (
        <div
          className="absolute inset-0 w-full h-full"
          style={{
            backgroundImage: `url(${backgroundImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
      )}

      {/* Gray filter overlay that disappears on hover */}
      <div className="absolute inset-0 bg-transparent backdrop-grayscale group-hover:backdrop-grayscale-0 transition-all duration-300" />

      {/* Gradient overlay that stays */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />

      {/* Custom glow effects if provided */}
      {glowEffects}

      {/* Content */}
      <div className="relative z-10 max-w-lg">
        <p
          className={`${subtitleColor} text-sm uppercase tracking-wider mb-2 group-hover:text-primary transition-colors duration-300`}
        >
          {subtitle}
        </p>
        <h2 className="text-white text-4xl font-bold mb-3 group-hover:text-primary transition-colors duration-300">
          {title}
        </h2>
        <p className="text-gray-300 mb-8 transition-colors duration-300 text-base md:text-lg">
          {description}
        </p>
        {href ? (
          <Link href={href}>
            <Button
              variant="outline"
              className="rounded-full border-white text-black bg-white hover:bg-primary hover:text-white hover:border-primary transition-all duration-300 px-6 py-6 text-base font-medium group"
            >
              {buttonText}
              {buttonIcon}
            </Button>
          </Link>
        ) : (
          <Button
            variant="outline"
            className="rounded-full border-white text-black bg-white hover:bg-primary hover:text-white hover:border-primary transition-all duration-300 px-6 py-6 text-base font-medium group"
          >
            {buttonText}
            {buttonIcon}
          </Button>
        )}
      </div>
    </div>
  )
}

export default DroneCard
