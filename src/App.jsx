import Footer from "./sections/Footer";
import Contact from "./sections/Contact";
import TechStack from "./sections/TechStack";
import Experience from "./sections/Experience";
import Hero from "./sections/Hero";
import ShowcaseSection from "./sections/ShowcaseSection";
import About from "./sections/About";
import Navbar from "./components/NavBar";
import StarsBackground from "./components/StarsBackground";

const App = () => (
  <>
    <Navbar />
    <Hero />
    <ShowcaseSection />
    <About />
    <Experience />
    <TechStack />
    <div className="relative isolate flow-root">
      <StarsBackground />
      <Contact />
      <Footer />
    </div>
  </>
);

export default App;
