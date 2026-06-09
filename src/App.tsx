import Navbar from './components/Navbar';
import ToonHubHero from './ToonHubHero';
import About from './components/About';
import Skills from './components/Skills';
import PortfolioGrid from './components/PortfolioGrid';
import Timeline from './components/Timeline';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';




function App() {
  return (
    <div className="min-h-screen bg-neutral-950 font-sans selection:bg-orange-500 selection:text-white scroll-smooth">
      <Navbar />
      <main>
        <ToonHubHero />
        <About />
        <Skills />
        <PortfolioGrid />
        <Timeline />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}

export default App;
