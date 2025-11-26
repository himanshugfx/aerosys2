'use client'
import React from 'react';

// --------------------------------------------------------------------------------
// 1. Feature Data (using placeholder images instead of inline SVGs)
// --------------------------------------------------------------------------------

const features = [
  { name: "Dual Battery", icon: "/images/vedansh/dual.png" },
  { name: "Composite Manufacturer", icon: "/images/vedansh/composite.png" },
  { name: "Tracking Management", icon: "/images/vedansh/track.png" },
  { name: "DGCA Approved", icon: "/images/vedansh/approval.png" },
  { name: "AI Based", icon: "/images/vedansh/ai.png" },
  { name: "Rapid Prototype Technique", icon: "/images/vedansh/prototype.png" },
  { name: "In-House Manufacture", icon: "/images/vedansh/manufacturing.png" },
  { name: "Go-Pro Camera", icon: "/images/vedansh/go-pro.png" },
];

// --------------------------------------------------------------------------------
// 2. React Component Logic
// --------------------------------------------------------------------------------

const KeyFeaturesGrid = () => {
  return (
    <div className="bg-black py-16 md:py-24 lg:py-32 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <h2
          className="text-center text-3xl md:text-5xl font-bold tracking-wider uppercase mb-16 md:mb-20 text-white"
        >
          TECHNICAL SPECIFICATIONS
        </h2>

        {/* Features Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-gray-900 text-white border-2 border-gray-700 rounded-lg shadow-sm p-8 sm:p-10 flex flex-col items-center justify-center text-center transition duration-300 hover:shadow-lg hover:scale-[1.01] hover:border-primary"
            >
              <img
                src={feature.icon}
                alt={feature.name}
                className="w-20 h-20 mb-6 object-contain"
              />
              <p className="text-base font-semibold">{feature.name}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default KeyFeaturesGrid;
