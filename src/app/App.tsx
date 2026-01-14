import { HeroSection } from '@/app/components/HeroSection';
import { AboutSection } from '@/app/components/AboutSection';
import { ProjectIntro } from '@/app/components/ProjectIntro';
import { ProjectsSection } from '@/app/components/ProjectsSection';
import { PhilosophySection } from '@/app/components/PhilosophySection';
import { ContactSection } from '@/app/components/ContactSection';
import { FooterSection } from '@/app/components/FooterSection';

export default function App() {
  return (
    <div className="relative bg-black text-white overflow-x-hidden">
      {/* Main content */}
      <HeroSection />
      <AboutSection />
      <ProjectIntro />
      <ProjectsSection />
      <PhilosophySection />
      <ContactSection />
      <FooterSection />
    </div>
  );
}
