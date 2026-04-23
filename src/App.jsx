import Header from './components/Header';
import HeroCarousel from './components/HeroCarousel';
import Marquee from './components/Marquee';
import ProductsSection from './components/ProductsSection';
import AboutSection from './components/AboutSection';
import USPSection from './components/USPSection';
import InstagramFeed from './components/InstagramFeed';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen">
      <Header />

      <HeroCarousel />

      <Marquee text="INNOVATION • EXCELLENCE • RELIABILITY" direction="left" />

      <ProductsSection />

      <Marquee text="TRUSTED BY THOUSANDS • GLOBAL REACH • 24/7 SUPPORT" direction="right" />

      <AboutSection />

      <USPSection />

      <InstagramFeed />

      <ContactSection />

      <Footer />
    </div>
  );
}
