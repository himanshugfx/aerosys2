import Hero from "./components/hero";
import Highlight from "./components/highlight";
import KeyFeaturesGrid from "./components/key-features";
import SpecificationsTable from "./components/specification-table";
import DroneFeatures from "./components/drone-features";
import PayloadCarousel from "./components/payload-carousel";

export default function Page() {
  return (
    <main>
      <Hero />
      <Highlight />
      <DroneFeatures />
      <PayloadCarousel />
      <KeyFeaturesGrid />
      <SpecificationsTable />
    </main>
  );
}
