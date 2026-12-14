import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { AboutSection } from './components/AboutSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { BookingSection } from './components/BookingSection';
import { LocationSection } from './components/LocationSection';
import { Footer } from './components/Footer';
import { CLINIC_SERVICES } from './data/clinicData';

export default function App() {
  const [selectedServiceId, setSelectedServiceId] = useState<string>(CLINIC_SERVICES[0].id);

  const scrollToBooking = () => {
    const bookingEl = document.getElementById('book');
    if (bookingEl) {
      bookingEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectServiceForBooking = (serviceId: string) => {
    setSelectedServiceId(serviceId);
    scrollToBooking();
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F8FAFB] text-[#18223A]">
        <Navbar onBookClick={scrollToBooking} />
        <main className="flex-1">
          <HeroSection onBookClick={scrollToBooking} />
          <ServicesSection onSelectServiceForBooking={handleSelectServiceForBooking} />
          <AboutSection />
          <TestimonialsSection />
          <BookingSection
            selectedServiceId={selectedServiceId}
            onServiceChange={setSelectedServiceId}
          />
          <LocationSection />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
