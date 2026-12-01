import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { BestAmenitiesSection } from './components/BestAmenitiesSection';
import { RoomsSection } from './components/RoomsSection';
import { FacilitiesSection } from './components/FacilitiesSection';
import { ReviewsSection } from './components/ReviewsSection';
import { LocationSection } from './components/LocationSection';
import { GallerySection } from './components/GallerySection';
import { ContactBookingSection } from './components/ContactBookingSection';
import { Footer } from './components/Footer';
import { FloatingActions } from './components/FloatingActions';

export function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FDFBF7] text-[#162133]">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <AboutSection />
        <BestAmenitiesSection />
        <RoomsSection />
        <FacilitiesSection />
        <ReviewsSection />
        <LocationSection />
        <GallerySection />
        <ContactBookingSection />
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}

export default App;
