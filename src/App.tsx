import { MotionConfig } from 'framer-motion';
import { AboutSection } from './components/AboutSection';
import { CertificationsSection } from './components/CertificationsSection';
import { ContactSection } from './components/ContactSection';
import { EducationSection } from './components/EducationSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumeSection } from './components/ResumeSection';
import { ScrollToTop } from './components/ScrollToTop';
import { SkillsSection } from './components/SkillsSection';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#170F0B] text-[#F1E6D8]">
        <Navbar />
        <main>
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
          <EducationSection />
          <CertificationsSection />
          <ResumeSection />
          <ContactSection />
        </main>
        <Footer />
        <ScrollToTop />
      </div>
    </MotionConfig>
  );
}

export default App;
