import { useState, lazy, Suspense } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import TrustBar from './components/TrustBar';
import TourSearch from './components/TourSearch';
import HotTours from './components/HotTours';
import Services from './components/Services';
import HowWeWork from './components/HowWeWork';
import Reviews from './components/Reviews';
import FaqSection from './components/FaqSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import MobileQuickBar from './components/MobileQuickBar';

const PopularDestinations = lazy(() => import('./components/PopularDestinations'));
const BookingModal = lazy(() => import('./components/BookingModal'));
const LegalModal = lazy(() => import('./components/LegalModal'));

function App() {
  const [selectedTour, setSelectedTour] = useState(null);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isLegalOpen, setIsLegalOpen] = useState(false);
  const [legalType, setLegalType] = useState('privacy');

  const handleSelectTour = (tour) => {
    setSelectedTour(tour);
    setIsBookingOpen(true);
  };

  const handleOpenLegal = (type) => {
    setLegalType(type);
    setIsLegalOpen(true);
  };

  return (
    <div className="min-h-screen pb-14 md:pb-0 bg-white text-slate-900 selection:bg-gold-500 selection:text-navy-950">
      <Header />
      <Hero />
      <TrustBar />
      <TourSearch onSelectTour={handleSelectTour} />
      <Suspense fallback={<div className="py-20 bg-slate-50 min-h-[420px]" />}>
        <PopularDestinations onSelectTour={handleSelectTour} />
      </Suspense>
      <HotTours onSelectTour={handleSelectTour} />
      <Services onSelectTour={handleSelectTour} />
      <HowWeWork />
      <Reviews />
      <FaqSection />
      <ContactSection />
      <Footer onOpenLegal={handleOpenLegal} />
      <MobileQuickBar />

      {/* Global Modals (loaded on demand) */}
      {isBookingOpen && (
        <Suspense fallback={null}>
          <BookingModal
            isOpen={isBookingOpen}
            onClose={() => setIsBookingOpen(false)}
            tour={selectedTour}
          />
        </Suspense>
      )}

      {isLegalOpen && (
        <Suspense fallback={null}>
          <LegalModal
            isOpen={isLegalOpen}
            onClose={() => setIsLegalOpen(false)}
            type={legalType}
          />
        </Suspense>
      )}
    </div>
  );
}

export default App;
