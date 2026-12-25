import { Navbar } from '../components/Navbar';
import { Hero } from '../components/Hero';
import { MarqueeStrip } from '../components/MarqueeStrip';
import { About } from '../components/About';
import { Skills } from '../components/Skills';
import { Projects } from '../components/Projects';
import { Experience } from '../components/Experience';
import { Education } from '../components/Education';
import { Certifications } from '../components/Certifications';
import { Achievements } from '../components/Achievements';
import { CodingProfiles } from '../components/CodingProfiles';
import { Contact } from '../components/Contact';
import { Footer } from '../components/Footer';

export function IndexPage() {
  return (
    <div className="min-h-screen bg-[#F8F5E9] text-[#14213D] overflow-x-clip">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-[#14213D] focus:px-4 focus:py-2 focus:text-sm focus:text-[#F8F5E9]"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        <Hero />
        <MarqueeStrip />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Certifications />
        <Achievements />
        <CodingProfiles />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
