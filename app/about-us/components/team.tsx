"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";

// Animation variants
const fadeIn = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const scaleIn = {
  hidden: { scale: 0.9, opacity: 0 },
  visible: { scale: 1, opacity: 1, transition: { duration: 0.5 } },
};

const staggerChildren = {
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

export default function OurStory() {
  return (
    // Our Team
    <motion.section
      className="py-12 md:py-16 px-6"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div className="text-center mb-10 md:mb-12" variants={fadeIn}>
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            OUR <span className="text-orange-500">TEAM</span>
          </h2>
          <p className="text-xl text-gray-800 max-w-3xl mx-auto">
            Meet the visionaries, engineers, and innovators driving the future of aerial intelligence
          </p>
        </motion.div>

        {/* Team Member Cards */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={staggerChildren}
        >
          {[
            {
              name: "Avinash Kumar",
              position: "Chief Executive Officer",
              image: "/images/about/avinash kumar.png",
              description:
                "Aerospace engineering veteran with 20+ years of experience in UAV development",
            },
            {
              name: "Sethuraj V",
              position: "Chief Technology Officer",
              image: "/images/about/seturaj.png",
              description:
                "AI and robotics expert leading our autonomous systems development",
            },
            {
              name: "Sudarshan Yadav",
              position: "Aerospace Engineer",
              image: "/images/about/sudarshan-yadav.png",
              description:
                "Mechanical engineering specialist focused on precision drone manufacturing",
            },
          ].map((member, index) => (
            <motion.div key={index} variants={scaleIn}>
              <Card className="bg-black/50 border-gray-800 overflow-hidden hover:border-orange-500/50 transition-all duration-300 group">
                <CardContent className="p-0">
                  <div className="relative h-64 overflow-hidden">
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-2 text-white">
                      {member.name}
                    </h3>
                    <p className="text-white font-semibold mb-3">
                      {member.position}
                    </p>
                    <p className="text-white text-sm leading-relaxed">
                      {member.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
}
