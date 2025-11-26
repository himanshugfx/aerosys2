"use client";

import Image from "next/image";

export default function OurStory() {
  return (
    <section className="w-full bg-background text-foreground py-20 px-6 md:px-20 flex flex-col md:flex-row items-start justify-between gap-12">
      {/* --- Left side: Heading --- */}
      <div className="md:w-1/2">
        <h2 className="text-2xl md:text-3xl font-bold leading-relaxed">
          Aerosys Aviation exists to serve an urgent need:{" "}
          <span className="text-primary">
            We design cutting-edge solutions
          </span>{" "}
          for the future of drone technology.
        </h2>
      </div>

      {/* --- Right side: Content --- */}
      <div className="md:w-1/2 space-y-6 text-sm leading-relaxed text-muted-foreground">
        <p>
          At Aerosys Aviation, we are redefining industries through the
          power of cutting-edge drone technology. Established with a mission to
          innovate, our drones provide precise, efficient, and safe solutions
          across a range of sectors. From agriculture and infrastructure to
          security and energy, our advanced drones are designed to meet the
          evolving needs of industries worldwide. With years of experience and a
          passion for excellence, we continue to push the boundaries of what’s
          possible in aerial solutions, delivering the highest standards of
          performance and reliability to our clients.
        </p>

        <p>
          Aerosys Aviation began with a vision to revolutionize how
          industries approach surveying, mapping, and inspections. Starting with
          a small team of passionate engineers, we have grown into a trusted
          name in drone technology, offering comprehensive solutions tailored to
          meet the unique challenges of modern industries. From our flagship
          VEDANSH™ drone to our agriculture-specific drones, every product we
          create is a reflection of our commitment to innovation and customer
          success.
        </p>

        {/* --- Funded & Supported section --- */}
        <div className="pt-6">
          <p className="font-semibold text-foreground mb-4">
            Funded & Supported by
          </p>
          <div className="flex items-center gap-8">
            <Image
              src="/images/about/siic-logo-black.png"
              alt="IIT Kanpur Logo"
              width={500}
              height={80}
              className="object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
