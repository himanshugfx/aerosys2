import Hero from './components/hero'
import OurValues from './components/our-values';
import Clients from './components/clients';
import Intro from './components/intro'
import Team from './components/team'
import Career from './components/career'

export default function Page() {
  return (
    <>
    <Hero />
    <Intro />
      <OurValues />
      <Team />
      <Clients />
      <Career />
      
    </>
  );
}
