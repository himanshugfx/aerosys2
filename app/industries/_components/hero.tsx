interface HeroProps {
  title: string
  description: string
  backgroundImage: string
}

export function Hero({ title, description, backgroundImage }: HeroProps) {
  return (
    <div className="relative h-[500px] flex items-center justify-center">
      <div className="absolute inset-0">
        <img src={backgroundImage} alt="Hero Background" className="w-full h-full object-cover" />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/70" />
      </div>

      <div className="relative z-10 text-center max-w-4xl px-4">
        <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">{title}</h1>
        <p className="text-xl md:text-2xl text-white/90">{description}</p>
      </div>
    </div>
  )
}
