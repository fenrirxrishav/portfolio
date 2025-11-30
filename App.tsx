import React from 'react';
import siteData from './content/data';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import ProjectsGrid from './components/ProjectsGrid';
import Journey from './components/Journey';
import SkillsList from './components/SkillsList';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Background3D from './components/Background3D';

// The data is already typed from the TS file
const data = siteData;

function App() {
  return (
    <div className="min-h-screen text-gray-900 dark:text-gray-100 font-sans relative">
      <Background3D />
      
      <div className="relative z-10">
        <Header site={data.site} />
        
        <main className="flex flex-col">
          <Hero data={data.hero} />
          <About data={data.about} />
          <ProjectsGrid projects={data.projects} />
          <Journey items={data.journey} />
          <SkillsList data={data.skills} />
          <Contact email={data.contact.email} github={data.contact.github} />
        </main>

        <Footer />
      </div>
    </div>
  );
}

export default App;