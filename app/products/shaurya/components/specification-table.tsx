'use client';
import React from 'react';
import { motion } from 'framer-motion';

const specifications = [
  {
    section: "Performance",
    items: [
      {
        title: "Range",
        details: [
          "75 km with 5 kg",
          "85 km with 3 kg",
          "95 km with 1 kg",
          "110 km without payload"
        ]
      },
      {
        title: "Speed",
        details: [
          "144 km/h in maximum cruise speed",
          "100 km/h in default cruise speed"
        ]
      },
      { title: "Wind Resistance", details: ["15 m/s average", "20 m/s gusts"] },
      { title: "Altitude", details: ["5000m ceiling"] },
    ]
  },
  {
    section: "Core Systems",
    items: [
      { title: "Payload", details: ["Up to 5Kg"] },
      { title: "Redundant Systems", details: ["Propulsion", "Avionics", "Flight Control"] },
      { title: "Telemetry", details: ["Cellular 3G/4G/5G", "Satellite IRIDIUM"] },
      { title: "Awareness", details: ["ADS-B In, FLARM, Remote ID", "Optical Awareness System", "Ground Awareness System"] },
    ]
  }
];

const SpecItem = ({ title, details }: { title: string; details: string[] }) => (
  <motion.div
    whileHover={{ scale: 1.05, y: -3 }}
    initial={{ opacity: 0, y: 15 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, ease: 'easeOut' }}
    viewport={{ once: true }}
    className="group relative rounded-2xl bg-gray-50 backdrop-blur-lg border border-gray-300
               hover:border-orange-500 hover:shadow-[0_0_20px_rgba(249,115,22,0.2)]
               p-4 sm:p-5 transition-all duration-300 text-gray-900"
  >
    <h3 className="text-lg font-semibold uppercase tracking-wider mb-2 group-hover:text-orange-600">
      {title}
    </h3>
    <div className="text-sm space-y-1 text-gray-700 group-hover:text-gray-900">
      {details.map((detail, index) => (
        <p key={index} className="leading-relaxed">{detail}</p>
      ))}
    </div>

    {/* Subtle orange glow overlay */}
    <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-10
                    bg-gradient-to-tr from-orange-500 to-amber-400 blur-2xl transition-opacity duration-500" />
  </motion.div>
);

const SpecificationsTable = () => {
  return (
    <section className="relative py-16 md:py-24 lg:py-32 px-4 overflow-hidden bg-white">
      <div className="max-w-7xl mx-auto relative z-10">
        {specifications.map((sectionData, sectionIndex) => (
          <div key={sectionIndex} className="mb-24">
            {sectionIndex > 0 && <div className="border-t border-gray-300 my-16 opacity-50" />}

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-bold uppercase tracking-wider mb-12 md:mb-16 text-gray-900 text-center md:text-left"
            >
              {sectionData.section}
            </motion.h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
              {sectionData.items.map((item, itemIndex) => (
                <SpecItem key={itemIndex} title={item.title} details={item.details} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SpecificationsTable;
