import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import Gallery from './components/Gallery';
import Clothesline from './components/Clothesline';
import Collections from './components/Collections';
import DarkroomScroll from './components/DarkroomScroll';
import About from './components/About';
import Testimonials from './components/Testimonials';
import Journal from './components/Journal';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="grain scratches vignette">
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Gallery />
        <Clothesline />
        <Collections />
        <DarkroomScroll />
        <About />
        <Testimonials />
        <Journal />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
