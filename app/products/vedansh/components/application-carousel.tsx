'use client'

import React, { useState, useRef, useEffect } from 'react'
import { ChevronLeft, ChevronRight, Play } from 'lucide-react'

// Mock cn function for a single-file React environment
const cn = (...classes: (string | undefined | null | boolean)[]) => classes.filter(Boolean).join(' ')

// Define the interface structures
export interface ApplicationArea {
  id: string
  title: string
  description: string
  image: string
  video?: string
  category: string
}

interface ApplicationCarouselProps {
  applications: ApplicationArea[]
  className?: string
}

// Dummy data for demonstration
const DUMMY_APPLICATIONS: ApplicationArea[] = [
    {
        id: '1',
        title: 'Agriculture',
        description: 'Border security is a complicated problem. With many borders stretching for hundreds of miles, the task of monitoring these boundaries could require enormous human resources. Obstacles like fences or walls are only as good as the assets watching them. In short, borders are vulnerable locations.',
        image: 'https://placehold.co/800x500/003d2b/ffffff?text=Agriculture',
        video: 'https://cdn.videvo.net/videvo_files/video/free/2021-03/small_watermarked/210303_Nature_014_preview.webm',
        category: 'Monitoring',
    },
    {
        id: '2',
        title: 'Railway Security',
        description: 'Real-time monitoring of railway tracks to detect anomalies, track damage, or unauthorized intrusions. This ensures maximum operational safety and minimizes downtime across the network.',
        image: 'https://placehold.co/800x500/4c4c4c/ffffff?text=Railways',
        video: 'https://cdn.videvo.net/videvo_files/video/free/2016-01/small_watermarked/Train_Platform_HD_preview.webm',
        category: 'Surveillance',
    },
    {
        id: '3',
        title: 'Infrastructure',
        description: 'Automated inspection of oil and gas pipelines using aerial and ground sensors. Detect leaks, corrosion, and structural weaknesses before they lead to major environmental or operational hazards.',
        image: 'https://placehold.co/800x500/8b4513/ffffff?text=Pipelines',
        category: 'Inspection',
    },
]

const ApplicationCarousel: React.FC<ApplicationCarouselProps> = ({
  applications = DUMMY_APPLICATIONS, // Use dummy data if none provided
  className
}) => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState<{ [key: string]: boolean }>({})
  const videoRefs = useRef<{ [key: string]: HTMLVideoElement | null }>({})
  const containerRef = useRef<HTMLDivElement>(null)

  const applicationsToUse = applications.length > 0 ? applications : DUMMY_APPLICATIONS;
  const totalSlides = applicationsToUse.length;

  // --- Utility Functions ---
  const getIndex = (index: number) => (index + totalSlides) % totalSlides;
  const nextSlide = () => setCurrentIndex(prev => getIndex(prev + 1));
  const prevSlide = () => setCurrentIndex(prev => getIndex(prev - 1));
  const goToSlide = (index: number) => setCurrentIndex(index);

  const toggleVideo = (appId: string) => {
    const video = videoRefs.current[appId]
    if (!video) return

    // Pause all other videos
    Object.keys(videoRefs.current).forEach(id => {
        if (id !== appId && videoRefs.current[id]) {
            videoRefs.current[id]?.pause();
            setIsPlaying(prev => ({ ...prev, [id]: false }));
        }
    });

    if (isPlaying[appId]) {
      video.pause()
    } else {
      // Only play if it's the active slide
      if (applicationsToUse[currentIndex]?.id === appId) {
          video.play()
      }
    }
    setIsPlaying(prev => ({
      ...prev,
      [appId]: !prev[appId]
    }))
  }

  const handleVideoEnded = (appId: string) => {
    setIsPlaying(prev => ({
      ...prev,
      [appId]: false
    }))
  }

  // Auto-advance carousel (8 seconds)
  useEffect(() => {
    const interval = setInterval(nextSlide, 8000)
    return () => clearInterval(interval)
  }, [totalSlides])

  // Pause video if slide moves away from active index
  useEffect(() => {
    // Check if the previously active slide is no longer active
    applicationsToUse.forEach((app, index) => {
        if (index !== currentIndex && isPlaying[app.id]) {
            videoRefs.current[app.id]?.pause();
            setIsPlaying(prev => ({ ...prev, [app.id]: false }));
        }
    });
  }, [currentIndex, applicationsToUse, isPlaying]);


  // --- Helper to determine class based on position relative to center ---
  const getCardPositioning = (index: number) => {
    // This logic handles the visual positioning (left/center/right) and wrapping.
    
    // Calculate the 'logical' index for infinite loop wrapping
    let pos = index - currentIndex;

    // Adjust for wrapping (e.g., if totalSlides=3, going from 0 to 2 (prev) should be treated as -1 position)
    if (pos > totalSlides / 2) {
      pos -= totalSlides;
    } else if (pos < -totalSlides / 2) {
      pos += totalSlides;
    }
    
    const isActive = pos === 0;
    const isLeft = pos === -1;
    const isRight = pos === 1;

    let classes = "";
    let style: React.CSSProperties = {
        transform: 'translateX(-50%)', // Default center offset
    };
    
    // Widths/Heights
    const activeSize = { w: '75vw', h: '450px', scale: 1 };
    const sideSize = { w: '50vw', h: '400px', scale: 0.9 };

    if (isActive) {
      // CENTER: Full size, full opacity, z-index 10
      classes += " z-10 opacity-100 shadow-2xl shadow-black/70";
      style.width = activeSize.w;
      style.height = activeSize.h;
      style.transform = `translateX(-50%) scale(${activeSize.scale})`;
    } else if (isLeft) {
      // LEFT: Cropped, grayscale, pushed left
      classes += " z-0 grayscale opacity-60 pointer-events-auto";
      style.width = sideSize.w;
      style.height = sideSize.h;
      // Pushed far left to achieve the cropped edge look
      style.transform = `translateX(-50%) translateX(-50vw) scale(${sideSize.scale})`;
    } else if (isRight) {
      // RIGHT: Cropped, grayscale, pushed right
      classes += " z-0 grayscale opacity-60 pointer-events-auto";
      style.width = sideSize.w;
      style.height = sideSize.h;
      // Pushed far right to achieve the cropped edge look
      style.transform = `translateX(-50%) translateX(50vw) scale(${sideSize.scale})`;
    } else {
      // HIDDEN: Completely off-screen
      classes += " z-0 opacity-0 pointer-events-none";
      style.width = sideSize.w;
      style.height = sideSize.h;
      const hideOffset = pos > 0 ? 150 : -150;
      style.transform = `translateX(-50%) translateX(${hideOffset}vw) scale(0.5)`;
    }
    
    // Ensure card is always centered vertically and horizontally relative to its wrapper
    classes += " absolute top-1/2 left-1/2 -translate-y-1/2 rounded-xl overflow-hidden cursor-pointer transition-all duration-700 ease-in-out";
    
    return { classes, style, isActive };
  }


  // --- Render logic ---
  return (
    <div
      ref={containerRef}
      className={cn(
        "relative bg-black text-white w-full h-full flex flex-col items-center justify-between",
        className
      )}
    >
      {/* Slides Container - absolute positioning required for the effect */}
      {/* The height is crucial here to define the main viewable area */}
      <div className="relative w-full h-[550px] md:h-[650px] flex items-center justify-center overflow-hidden">
        {applicationsToUse.map((app, index) => {
          const { classes, style, isActive } = getCardPositioning(index);
          
          return (
            <div
              key={app.id}
              onClick={() => goToSlide(index)}
              className={classes}
              style={style}
            >
              {/* Background Image/Video Container */}
              <div className="relative w-full h-full overflow-hidden">
                {app.video ? (
                  <div className="relative w-full h-full">
                    <video
                      ref={(el) => { videoRefs.current[app.id] = el }}
                      src={app.video}
                      className="w-full h-full object-cover transition-all duration-500"
                      muted
                      loop
                      onEnded={() => handleVideoEnded(app.id)}
                      poster={app.image}
                      playsInline
                    />
                    
                    {/* Play Button Overlay (Visible only when active slide is paused/stopped) */}
                    <button
                      onClick={(e) => { 
                          e.stopPropagation(); 
                          if (isActive) toggleVideo(app.id); 
                      }}
                      className={cn(
                        "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full flex items-center justify-center transition-opacity duration-300 z-20 border-2 border-white/50",
                        isActive && !isPlaying[app.id] ? "opacity-100 bg-black/40 hover:bg-black/60" : "opacity-0 pointer-events-none"
                      )}
                      aria-label={isPlaying[app.id] ? "Pause video" : "Play video"}
                    >
                      <Play 
                        className="w-8 h-8 text-white ml-1" 
                      />
                    </button>
                  </div>
                ) : (
                  <img
                    src={app.image}
                    alt={app.title}
                    className="w-full h-full object-cover"
                  />
                )}

                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                {/* Content Overlay - Only for Active Slide */}
                {isActive && (
                    <div className="absolute bottom-0 left-0 p-8 md:p-12 space-y-4 max-w-2xl">
                        <p className="text-sm font-light text-white/70 uppercase tracking-widest">{app.category}</p>
                        <h3 className="text-4xl md:text-5xl font-extrabold mb-3 text-white leading-tight">
                            {app.title}
                        </h3>
                        <p className="text-white/90 text-sm md:text-lg font-light leading-relaxed line-clamp-4">
                            {app.description}
                        </p>
                    </div>
                )}
              </div>
            </div>
          )
        })}
      </div>
      
      {/* Footer Navigation and CTA (Fixed at the very bottom) */}
      <div className="relative flex flex-col items-center justify-center p-6 w-full z-30">
        
        {/* Know More Button (Centered and styled like the image) */}
        <button className="bg-transparent text-white border border-white px-8 py-3 rounded-full font-medium uppercase tracking-wider hover:bg-white hover:text-black transition-colors duration-300 text-sm mb-6">
          Know More
        </button>

        {/* Navigation Arrows and Dots */}
        <div className="flex items-center space-x-6">
            <button
                onClick={prevSlide}
                className="w-10 h-10 border border-white/40 rounded-full flex items-center justify-center hover:bg-white/10 transition-colors duration-300"
                aria-label="Previous application"
            >
                <ChevronLeft className="w-5 h-5 text-white" />
            </button>
            
            {/* Dots Indicator */}
            <div className="flex space-x-2">
                {applicationsToUse.map((_, index) => (
                <button
                    key={index}
                    onClick={() => goToSlide(index)}
                    className={cn(
                    "w-2 h-2 rounded-full transition-all duration-300",
                    index === currentIndex 
                        ? "bg-white w-6" 
                        : "bg-white/40 hover:bg-white/70"
                    )}
                    aria-label={`Go to slide ${index + 1}`}
                />
                ))}
            </div>

            <button
                onClick={nextSlide}
                className="w-10 h-10 border border-white/40 rounded-full flex items-center justify-center hover:bg-white/10 transition-colors duration-300"
                aria-label="Next application"
            >
                <ChevronRight className="w-5 h-5 text-white" />
            </button>
        </div>
      </div>
    </div>
  )
}

// Main App component to render the carousel (required for a runnable React file)
const App = () => {
    return (
        <div className="w-full min-h-screen bg-black flex items-center justify-center font-sans">
            <style>
                {`
                    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@100..900&display=swap');
                    .font-sans {
                        font-family: 'Inter', sans-serif;
                    }
                `}
            </style>
            <ApplicationCarousel applications={DUMMY_APPLICATIONS} className="w-full h-screen max-h-[800px]" />
        </div>
    )
}

export default ApplicationCarousel
