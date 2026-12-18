import { useRef, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { LanguageProvider } from './context/LanguageContext';
import { ScrollContainerProvider } from './context/ScrollContainerContext';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { AboutSection } from './components/AboutSection';
import { GallerySection } from './components/GallerySection';
import { MedicalAidSection } from './components/MedicalAidSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { BookingSection } from './components/BookingSection';
import { LocationSection } from './components/LocationSection';
import { Footer } from './components/Footer';
import { MobileBottomNav } from './components/MobileBottomNav';
import { CLINIC_SERVICES, MEDICAL_AID_OPTIONS } from './data/clinicData';

export default function App() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [selectedServiceId, setSelectedServiceId] = useState<string>(CLINIC_SERVICES[0].id);
  const [selectedPaymentMethodId, setSelectedPaymentMethodId] = useState<string>(
    MEDICAL_AID_OPTIONS[0].id
  );

  const scrollToBooking = () => {
    const bookingEl = document.getElementById('book');
    const container = scrollContainerRef.current;
    if (bookingEl && container) {
      const containerRect = container.getBoundingClientRect();
      const targetRect = bookingEl.getBoundingClientRect();
      const nextTop = Math.max(0, container.scrollTop + (targetRect.top - containerRect.top));
      container.scrollTo({ top: nextTop, behavior: 'smooth' });
      return;
    }
    if (bookingEl) {
      bookingEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectServiceForBooking = (serviceId: string) => {
    setSelectedServiceId(serviceId);
    scrollToBooking();
  };

  const handleSelectPaymentForBooking = (paymentMethodId: string) => {
    setSelectedPaymentMethodId(paymentMethodId);
    scrollToBooking();
  };

  return (
    <LanguageProvider>
      <MotionConfig reducedMotion="user">
        <ScrollContainerProvider scrollContainerRef={scrollContainerRef}>
          <div className="h-dvh w-full flex flex-col overflow-hidden bg-[#F8FAFB] text-[#18223A]">
            <Navbar onBookClick={scrollToBooking} />
            <div
              ref={scrollContainerRef}
              className="app-scroll-pane relative flex-1 min-h-0 overflow-y-auto overflow-x-hidden overscroll-y-contain scroll-smooth"
            >
              <main>
                <HeroSection onBookClick={scrollToBooking} />
                <ServicesSection onSelectServiceForBooking={handleSelectServiceForBooking} />
                <AboutSection />
                <GallerySection />
                <MedicalAidSection onSelectPaymentForBooking={handleSelectPaymentForBooking} />
                <TestimonialsSection />
                <BookingSection
                  selectedServiceId={selectedServiceId}
                  onServiceChange={setSelectedServiceId}
                  selectedPaymentMethodId={selectedPaymentMethodId}
                  onPaymentMethodChange={setSelectedPaymentMethodId}
                />
                <LocationSection />
              </main>
              <Footer />
            </div>
            <MobileBottomNav />
          </div>
        </ScrollContainerProvider>
      </MotionConfig>
    </LanguageProvider>
  );
}
