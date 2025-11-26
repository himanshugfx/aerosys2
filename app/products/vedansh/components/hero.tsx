"use client";

const Hero = () => {
  return (
    <div className="relative w-full h-screen max-h-[1000px] overflow-hidden bg-black">
      {/* Video Background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="/images/vedansh/vedansh_hero.mp4" type="video/mp4" />
      </video>
    </div>
  );
};

export default Hero;
