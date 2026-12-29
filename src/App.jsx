import React from 'react';
import { Helmet } from 'react-helmet';
import Assistant from './components/Assistant';
import { MotionConfig } from 'framer-motion';
import Header from '@/components/Header';
import Hero, { Aurora } from '@/components/Hero';
import About from '@/components/About';
import Education from '@/components/Education';
import Skills from '@/components/Skills';
import Experience from '@/components/Experience';
import Projects from '@/components/Projects';
import Contact from '@/components/Contact';
import { Toaster } from '@/components/ui/toaster';

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Helmet>
        <title>Rishi Desai - Software Engineer</title>
        <meta name="description" content="Rishi Desai's portfolio - Software Engineer building AI tools, web applications and data pipelines. Explore my projects and experience." />
      </Helmet>
      <div className="min-h-screen bg-black text-white">
        <Header />
        <main>
          <Hero />
          <div className="portfolio-sections">
            <div className="section-aurora" aria-hidden="true">
              <Aurora ambient />
            </div>
            <About />
            <Education />
            <Skills />
            <Experience />
            <Projects />
            <Contact />
          </div>
        </main>
        <Assistant />
        <Toaster />
      </div>
    </MotionConfig>
  );
}

export default App;