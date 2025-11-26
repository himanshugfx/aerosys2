"use client";

export default function DroneInfoSection() {
  return (
    <section className="bg-white text-black relative overflow-hidden flex flex-col py-16 md:py-24 lg:py-32">
      <div className="max-w-7xl mx-auto w-full px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start">
          {/* Left side - Image/Video */}
          <div
            className="relative w-full overflow-hidden"
            style={{ aspectRatio: "1 / 1" }}
          >
            <video
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover"
            >
              <source src="/images/vedansh/vedansh-hero.mp4" type="video/mp4" />
            </video>
          </div>

          {/* Right side - Content */}
          <div className="space-y-10">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] mb-6 text-gray-600">
                THE BLACK BEETLE
              </p>
              <h2 className="text-5xl sm:text-6xl md:text-7xl font-bold mb-10 text-gray-900">
                Vedansh
              </h2>
            </div>

            <div className="space-y-6">
              <p className="text-base sm:text-lg text-gray-900 leading-relaxed">
              The Vedansh UAV is an indigenous, DGCA Type Certified, multi-rotor drone manufactured by 
              Aerosys Aviation India Private Limited. It is primarily designed as a 
              high-precision tool for Surveying and Mapping applications.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
