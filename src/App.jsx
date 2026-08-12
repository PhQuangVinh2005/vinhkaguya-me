import React, { useEffect } from 'react';
import { useLanguage } from './context/LanguageContext';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Journey } from './components/Journey';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { SpaceBackground } from './components/SpaceBackground';
import { MissionSidebar } from './components/MissionSidebar';

export function App() {
  const { language, seo } = useLanguage();

  useEffect(() => {
    document.title = seo.title;
  }, [language, seo]);

  return (
    <>
      <a className="skip-link" href="#main-content">
        {seo.skipLinkLabel}
      </a>
      <SpaceBackground />

      <div className="app-shell">
        <MissionSidebar />
        <div className="content-shell">
          <Header />
          <main id="main-content">
            <Hero />
            <About />
            <Journey />
            <Projects />
            <Skills />
            <Certifications />
            <Contact />
          </main>
          <Footer />
        </div>
      </div>
    </>
  );
}

export default App;
