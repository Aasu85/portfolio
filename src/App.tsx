import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactModal } from './components/ContactModal';
import { HeroSection } from './components/HeroSection';
import { MarqueeSection } from './components/MarqueeSection';
import { ProjectModal } from './components/ProjectModal';
import { type ProjectItem, ProjectsSection } from './components/ProjectsSection';
import { ServicesSection } from './components/ServicesSection';

export default function App() {
  const [contactOpen, setContactOpen] = useState(false);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  return (
    <main className="bg-[#0C0C0C] min-h-screen" style={{ overflowX: 'clip' }}>
      <HeroSection onContactClick={() => setContactOpen(true)} />
      <MarqueeSection />
      <AboutSection onContactClick={() => setContactOpen(true)} />
      <ServicesSection />
      <ProjectsSection onSelectProject={(project) => setActiveProject(project)} />

      <ContactModal isOpen={contactOpen} onClose={() => setContactOpen(false)} />
      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onContactClick={() => setContactOpen(true)}
      />
    </main>
  );
}
