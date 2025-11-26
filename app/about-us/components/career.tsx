"use client";
import { Button } from "@/components/ui/button";

const Hero = () => {
  return (
    <>
      <div
        style={{
          backgroundImage: "url(/images/about/career.jpg)",
          backgroundPosition: "center",
          height: "500px",
          width: "auto",
        }}
        >
        <div className="absolute inset-0 z-0 bg-black opacity-30 h-screen max-h-[1000px]" />

        <div className="relative z-10 flex flex-col items-center justify-center px-8 xl:px-0 max-w-7xl mx-auto h-screen max-h-[1000px]">
          <div className="max-w-3xl text-center">
            <h4 className="text-xl sm:text-xl md:text-xl lg:text-4xl font-bold mb-4 sm:mb-6 text-white shimmer-text">
              "Dream Big, Fly High: Aerosys Welcomes Ambitious Indivduals to join the soaring team!"
            </h4>
            <Button className="text-white px-6 py-6 text-sm sm:text-base">
              Join Our Team
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z"
                  clipRule="evenodd"
                />
              </svg>
            </Button>

            <div className="mt-12">
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Hero;

