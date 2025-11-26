import Hero from './components/hero'
import Highlight from './components/highlight'
import KeyFeaturesGrid from './components/key-features'
import SpecificationsTable from './components/specification-table'
import ApplicationCarousel from './components/application-carousel'
import { applicationAreas } from '@/lib/application-areas'
import DroneFeatures from './components/drone-features'

// FIX: Consolidate the two definitions of Page() into one.
export default function Page() {
  // Define image paths inside the component function
  const HERO_BACKGROUND = '/images/vednash/sea.jpg'; // Path to your background image
  const DRONE_IMAGE = './images/vedansh/vedansh.png';       // Your specified drone image path

  return (
    <main>
      <Hero />
      <Highlight />
      <DroneFeatures />
      <ApplicationCarousel applications={applicationAreas} />
      <KeyFeaturesGrid />
      <SpecificationsTable />
    </main>
  )
}