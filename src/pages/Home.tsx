import { useEffect } from 'react';
import LayeredHero from '../components/LayeredHero';
import KineticMarquee from '../components/KineticMarquee';
import About from '../components/About';
import ProjectShowcase from '../components/ProjectShowcase';
import CapabilityTabs from '../components/CapabilityTabs';
import ToolMarquee from '../components/ToolMarquee';
import Journey from '../components/Journey';
import Contact from '../components/Contact';

export default function Home() {
  useEffect(() => {
    document.title = 'Dhivyadharan M V — AI & Data Science Portfolio';
  }, []);

  return (
    <main id="main-content">
      <LayeredHero />
      <KineticMarquee />
      <About />
      <ProjectShowcase />
      <CapabilityTabs />
      <ToolMarquee />
      <Journey />
      <Contact />
    </main>
  );
}
