import { useEffect, useState } from 'react';
import {
  buildPhoneUrl,
  buildWhatsappUrl,
} from './config/clinic';
import { AboutSection } from './components/AboutSection';
import { ContactNoticeModal, ContactNoticeMode } from './components/ContactNoticeModal';
import { DifferentialsSection } from './components/DifferentialsSection';
import { FaqSection } from './components/FaqSection';
import { FloatingWhatsappButton } from './components/FloatingWhatsappButton';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { LocationContactSection } from './components/LocationContactSection';
import { PrivacyPolicyView } from './components/PrivacyPolicyView';
import { ReviewsSection } from './components/ReviewsSection';
import { ServicesSection } from './components/ServicesSection';
import { WhatsappCtaSection } from './components/WhatsappCtaSection';

export default function App() {
  const [isPrivacyPage, setIsPrivacyPage] = useState(
    () => window.location.hash === '#privacidade',
  );
  const [noticeModal, setNoticeModal] = useState<{
    isOpen: boolean;
    mode: ContactNoticeMode;
    context?: string;
  }>({
    isOpen: false,
    mode: 'whatsapp',
  });

  useEffect(() => {
    const syncHash = () => {
      const privacy = window.location.hash === '#privacidade';
      setIsPrivacyPage(privacy);
      if (privacy) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  }, []);

  const handleScheduleClick = (context?: string) => {
    const whatsappUrl = buildWhatsappUrl(context);
    if (whatsappUrl) {
      const link = document.createElement('a');
      link.href = whatsappUrl;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.click();
      return;
    }
    setNoticeModal({ isOpen: true, mode: 'whatsapp', context });
  };

  const handlePhoneClick = () => {
    const phoneUrl = buildPhoneUrl();
    if (phoneUrl) {
      window.location.href = phoneUrl;
      return;
    }
    setNoticeModal({ isOpen: true, mode: 'phone' });
  };

  const handleOpenPrivacy = () => {
    window.location.hash = 'privacidade';
    setIsPrivacyPage(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateHome = () => {
    if (window.location.hash === '#privacidade') {
      window.history.pushState(null, '', window.location.pathname);
    }
    setIsPrivacyPage(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#102A43] overflow-x-clip">
      <Header
        onScheduleClick={handleScheduleClick}
        onNavigateHome={handleNavigateHome}
        isPrivacyPage={isPrivacyPage}
      />

      {isPrivacyPage ? (
        <PrivacyPolicyView onBack={handleNavigateHome} />
      ) : (
        <main className="flex-1">
          <HeroSection onScheduleClick={handleScheduleClick} />
          <AboutSection />
          <ServicesSection onConsultService={handleScheduleClick} />
          <DifferentialsSection />
          <HowItWorksSection />
          <GallerySection />
          <ReviewsSection />
          <FaqSection />
          <WhatsappCtaSection onScheduleClick={handleScheduleClick} />
          <LocationContactSection
            onScheduleClick={handleScheduleClick}
            onPhoneClick={handlePhoneClick}
          />
        </main>
      )}

      <Footer
        onScheduleClick={handleScheduleClick}
        onPhoneClick={handlePhoneClick}
        onOpenPrivacy={handleOpenPrivacy}
        onNavigateHome={handleNavigateHome}
        isPrivacyPage={isPrivacyPage}
      />

      <FloatingWhatsappButton onClick={() => handleScheduleClick()} />

      <ContactNoticeModal
        isOpen={noticeModal.isOpen}
        mode={noticeModal.mode}
        context={noticeModal.context}
        onClose={() => setNoticeModal((prev) => ({ ...prev, isOpen: false }))}
      />
    </div>
  );
}
