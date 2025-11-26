"use client";

import { useState, useEffect } from "react";

const payloads = [
  {
    name: "Granade Launcher",
    description:
      "The Shaurya drone's grenade launcher payload offers an immediate, precise, and remotely deployable anti-personnel or anti-light-armour solution for dynamic battlefield engagements.",
    video: "/images/shaurya/granade launcher.mp4",
  },
  {
    name: "LiDAR",
    description:
      "The Shaurya drone's LiDAR payload delivers high-resolution 3D point cloud data for precise terrain mapping, obstacle avoidance, and target acquisition in complex environments.",
    video: "/images/shaurya/LiDAR.mp4",
  },
  {
    name: "RGB Sensor",
    description:
      "The Shaurya drone's RGB sensor captures high-definition, full-color video and still imagery for real-time visual intelligence, reconnaissance, and post-mission analysis.",
    video: "/images/shaurya/rgb sensor.mp4",
  },
];

export default function PayloadCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [pausedProgress, setPausedProgress] = useState(0);
  const AUTO_SCROLL_DURATION = 8000; // 8 seconds per slide

  // Auto-scroll functionality
  useEffect(() => {
    let startTime = Date.now();
    let remainingTime = AUTO_SCROLL_DURATION;

    // If resuming from pause, adjust start time
    if (isPaused) {
      return;
    }

    // If we have paused progress, calculate remaining time
    if (pausedProgress > 0) {
      remainingTime = AUTO_SCROLL_DURATION * (1 - pausedProgress / 100);
      startTime = Date.now();
    } else {
      // Reset progress when starting fresh
      setProgress(0);
    }

    const progressInterval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const newProgress = Math.min(
        pausedProgress + (elapsed / remainingTime) * (100 - pausedProgress),
        100
      );
      setProgress(newProgress);

      if (newProgress >= 100) {
        clearInterval(progressInterval);
      }
    }, 50);

    const scrollTimeout = setTimeout(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === payloads.length - 1 ? 0 : prevIndex + 1
      );
      setPausedProgress(0);
    }, remainingTime);

    return () => {
      clearInterval(progressInterval);
      clearTimeout(scrollTimeout);
    };
  }, [currentIndex, isPaused, pausedProgress]);

  const handlePause = () => {
    setPausedProgress(progress);
    setIsPaused(true);
  };

  const handleResume = () => {
    setIsPaused(false);
  };

  const handleTabClick = (index: number) => {
    if (index !== currentIndex) {
      setCurrentIndex(index);
      setProgress(0);
      setPausedProgress(0);
    }
    setIsPaused(false);
  };

  return (
    <section className="w-full bg-white text-black py-16 md:py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 flex flex-col">
        {/* Title */}
        <h2 className="text-3xl md:text-5xl font-bold text-center mb-12 md:mb-16">
          Capabilities
        </h2>

        {/* Video Display */}
        <div
          className="relative w-full aspect-video max-h-[600px] bg-gray-900 rounded-lg overflow-hidden mb-8"
          onMouseEnter={handlePause}
          onMouseLeave={handleResume}
        >
          <video
            key={currentIndex}
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          >
            <source src={payloads[currentIndex].video} type="video/mp4" />
          </video>

          {/* Video Content Placeholder - Hidden for Granade Launcher, LiDAR, and RGB Sensor */}
          {payloads[currentIndex].name !== "Granade Launcher" && payloads[currentIndex].name !== "LiDAR" && payloads[currentIndex].name !== "RGB Sensor" && (
            <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200">
              <div className="text-center p-6 max-w-2xl">
                <div className="mb-4">
                  <svg
                    className="w-20 h-20 mx-auto text-gray-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-700 mb-3">
                  Video Placeholder: {payloads[currentIndex].name}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed mb-3">
                  {payloads[currentIndex].description}
                </p>
                <div className="bg-orange-500/10 border border-orange-500/30 rounded px-3 py-2 mb-2">
                  <p className="text-xs font-semibold text-orange-700">
                    Recommended: 16:9 (Landscape)
                  </p>
                </div>
                <p className="text-xs text-gray-500 font-mono">
                  Path: /public/videos/payload-{currentIndex + 1}.mp4
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Payload Names - Tab Style */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {payloads.map((payload, index) => (
            <button
              key={index}
              onClick={() => handleTabClick(index)}
              className={`relative p-5 text-left transition-all border-b-4 overflow-hidden ${
                index === currentIndex
                  ? "border-black bg-gray-100"
                  : "border-transparent bg-gray-50 hover:bg-gray-100"
              }`}
            >
              {/* Progress Bar */}
              {index === currentIndex && (
                <div className="absolute bottom-0 left-0 h-1 bg-black/20 w-full">
                  <div
                    className="h-full bg-black transition-all duration-100 ease-linear"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              )}

              <h3 className="text-base md:text-lg font-semibold text-gray-900">
                {payload.name}
              </h3>
              {index === currentIndex && (
                <p className="text-xs text-gray-600 mt-1 line-clamp-2">
                  {payload.description}
                </p>
              )}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
