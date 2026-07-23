import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';

import { useVisitorCount } from './hooks/useVisitorCount';

export default function App() {
  const visitorCount = useVisitorCount();

  return (
    <>
      <Navbar visitorCount={visitorCount} />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
