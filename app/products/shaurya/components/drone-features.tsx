// app/components/DroneFeatures.tsx
"use client";

import { motion } from "framer-motion";

const features = [
  {
    title: "Dual GPS",
    description:
      "Delivers enhanced navigational reliability, superior positional accuracy, and robust anti-jamming capabilities through the use of two independent global positioning modules.",
    video: "/images/shaurya/gps.mp4",
  },
  {
    title: "Dual Battery System",
    description:
      "Provides redundant power security and extended operational endurance by seamlessly switching or load-sharing between two independent power sources.",
    video: "/images/shaurya/battery.mp4",
  },
  {
    title: "Obstacle Avoidance System",
    description:
      "Utilizes onboard sensors and advanced algorithms to autonomously detect and navigate around hazards, ensuring mission safety and success in complex airspace.",
    video: "/images/shaurya/obstacle.mp4",
  },
  {
    title: "Ruggedised Frame",
    description:
      "Features a high-strength, lightweight exoskeleton designed to withstand harsh environments and absorb impact forces, ensuring maximum survivability and component protection.",
    video: "/images/shaurya/shaurya3.mp4",
  },
];

export default function DroneFeatures() {
  return (
    <section className="w-full bg-black overflow-hidden py-16 md:py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl md:text-5xl font-bold text-center mb-16 md:mb-20 text-white">
          Key Features
        </h2>
        <div className="flex flex-col gap-6">
          {/* Row 1 - features 1 & 2 side by side */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {features.slice(0, 2).map((item, index) => (
              <FeatureBlock key={index} feature={item} featureIndex={index} />
            ))}
          </div>

          {/* Row 2 - features 3 & 4 side by side */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {features.slice(2, 4).map((item, index) => (
              <FeatureBlock key={index} feature={item} featureIndex={index + 2} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function FeatureBlock({
  feature,
  featureIndex,
}: {
  feature: { title: string; description: string; video: string };
  featureIndex: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="relative w-full h-[400px] md:h-[500px] overflow-hidden rounded-lg border-2 border-gray-700"
    >
      {/* Background video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src={feature.video} type="video/mp4" />
      </video>

      {/* Gradient Overlay - darker at bottom */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent z-10"></div>

      {/* Text content - Bottom Left */}
      <div className="absolute bottom-0 left-0 z-20 p-6 md:p-8 max-w-xl">
        <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-3 leading-tight">
          {feature.title}
        </h3>
        {/* Separator Line */}
        <div className="w-20 h-0.5 bg-white mb-4"></div>
        <p className="text-sm md:text-base text-white leading-relaxed">
          {feature.description}
        </p>
      </div>
    </motion.div>
  );
}
