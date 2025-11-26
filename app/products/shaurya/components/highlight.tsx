"use client";

export default function DroneInfoSection() {
  return (
    <section className="bg-white text-black relative overflow-hidden flex flex-col py-16 md:py-24 lg:py-32">
      <div className="max-w-7xl mx-auto w-full px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start">
          {/* Left side - Image/Video */}
          <div className="relative w-full h-[400px] md:h-[500px] lg:h-[600px]">
            <video
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-contain"
            >
              <source src="/images/shaurya/shaurya2.mp4" type="video/mp4" />
            </video>
          </div>

          {/* Right side - Content */}
          <div className="space-y-10">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] mb-6 text-gray-600">
                VTOL FIXED WING UAV
              </p>
              <h2 className="text-5xl sm:text-6xl md:text-7xl font-bold mb-10 text-gray-900">
                Shaurya
              </h2>
            </div>

            <div className="space-y-6">
              <p className="text-base sm:text-lg text-gray-900 leading-relaxed">
                With high-subsonic speeds, extreme maneuverability, modular payloads,
                and continuous software upgrades, <strong>Shaurya</strong> can accomplish a wide variety
                of missions today while enabling flexibility for mission sets of tomorrow.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
