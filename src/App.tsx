import { useEffect, useState } from 'react';
import { type VehicleSize } from './data/content';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MobileProcessSection } from './components/MobileProcessSection';
import { ServicesSpecSection } from './components/ServicesSpecSection';
import { MaintenancePlansSection } from './components/MaintenancePlansSection';
import { WorkGallerySection } from './components/WorkGallerySection';
import { ReviewsSection } from './components/ReviewsSection';
import { BookingSection } from './components/BookingSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';

const TRACKED_SECTIONS = ['mobile', 'services', 'plans', 'work', 'reviews', 'book', 'faq'];

export default function App() {
  const [vehicleSize, setVehicleSize] = useState<VehicleSize>('hatch_sedan');
  const [selectedPackageId, setSelectedPackageId] = useState<string>('full-mini-valet');
  const [selectedAddOnIds, setSelectedAddOnIds] = useState<string[]>([]);
  const [distanceKm, setDistanceKm] = useState<number>(8);
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] },
    );

    TRACKED_SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToBooking = () => {
    const el = document.getElementById('book');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSelectPackageForBooking = (packageId: string) => {
    setSelectedPackageId(packageId);
    scrollToBooking();
  };

  const handleToggleAddOn = (addOnId: string) => {
    setSelectedAddOnIds((prev) =>
      prev.includes(addOnId)
        ? prev.filter((id) => id !== addOnId)
        : [...prev, addOnId],
    );
  };

  return (
    <div className="min-h-screen bg-[#050607] text-white">
      <Navbar activeSection={activeSection} onBookClick={scrollToBooking} />

      <main>
        <HeroSection onBookClick={scrollToBooking} />

        <MobileProcessSection
          distanceKm={distanceKm}
          onDistanceChange={setDistanceKm}
        />

        <ServicesSpecSection
          vehicleSize={vehicleSize}
          onVehicleSizeChange={setVehicleSize}
          selectedPackageId={selectedPackageId}
          selectedAddOnIds={selectedAddOnIds}
          onSelectPackageForBooking={handleSelectPackageForBooking}
          onToggleAddOn={handleToggleAddOn}
        />

        <MaintenancePlansSection
          vehicleSize={vehicleSize}
          selectedPackageId={selectedPackageId}
          onSelectPlan={handleSelectPackageForBooking}
        />

        <WorkGallerySection />

        <ReviewsSection />

        <BookingSection
          vehicleSize={vehicleSize}
          onVehicleSizeChange={setVehicleSize}
          selectedPackageId={selectedPackageId}
          onPackageChange={setSelectedPackageId}
          selectedAddOnIds={selectedAddOnIds}
          onToggleAddOn={handleToggleAddOn}
          distanceKm={distanceKm}
          onDistanceChange={setDistanceKm}
        />

        <FaqSection />
      </main>

      <Footer />
    </div>
  );
}
