import React, { useState } from 'react';
import CyberBackground from './components/CyberBackground';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import IntroVideo from './components/IntroVideo';
import PolymathAnswer from './components/PolymathAnswer';
import ResumeSection from './components/ResumeSection';
import ProjectsSection from './components/ProjectsSection';
import Footer, { ContactModal } from './components/Footer';

export default function App() {
  const [contactOpen, setContactOpen] = useState(false);

  const scrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen bg-[#08090d] text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-300">
      {/* Background Motion & Grid */}
      <CyberBackground />

      {/* Header Navigation */}
      <Navbar onOpenContact={() => setContactOpen(true)} />

      {/* Main Content Sections */}
      <main className="relative z-10">
        <HeroSection onScrollTo={scrollTo} />
        <IntroVideo />
        <PolymathAnswer />
        <ResumeSection />
        <ProjectsSection />
      </main>

      {/* Footer */}
      <Footer onOpenContact={() => setContactOpen(true)} />

      {/* Contact Modal */}
      <ContactModal isOpen={contactOpen} onClose={() => setContactOpen(false)} />
    </div>
  );
}
