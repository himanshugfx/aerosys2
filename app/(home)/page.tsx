import FixedWingVtol from "./_components/fixed-wing-vtol";
import Hero from "./_components/hero";
import Shaurya from "./_components/shaurya";
import Vedansh from "./_components/vedansh";
import Services from "./_components/services";
import Industries from "./_components/industries";
import OurStory from "./_components/our-story";

export default function Home() {
  return (
    <main>
      <Hero />
      <Vedansh />

      {/* Drone Showcase Section */}
      <section className="sm:py-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="h-full w-full">
              <Shaurya />
            </div>
            <div className="h-full w-full">
              <FixedWingVtol />
            </div>
          </div>
        </div>
      </section>

      <Services />
      <Industries />
      <OurStory />
    </main>
  );
}
