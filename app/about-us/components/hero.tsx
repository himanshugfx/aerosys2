"use client";

const Hero = () => {
  return (
    <>
      <div className="relative h-screen max-h-[1000px] overflow-hidden">
        <video
          className="absolute inset-0 h-full w-full object-cover"
          src="/images/about/hero.mp4"
          autoPlay
          loop
          muted
          playsInline
        />
        <div className="absolute inset-0 z-0 bg-white opacity-0 h-full" />
      </div>
    </>
  );
};

export default Hero;

