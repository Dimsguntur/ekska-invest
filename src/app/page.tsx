import Header from '@/components/landing/header';
import HeroSection from '@/components/landing/hero-section';
import AboutSection from '@/components/landing/about-section';
import StockUpdatesSection from '@/components/landing/stock-updates-section';
import OutlookSection from '@/components/landing/outlook-section';
import ToolsSection from '@/components/landing/tools-section';
import ContactSection from '@/components/landing/contact-section';
import Footer from '@/components/landing/footer';

export default function Home() {
  return (
    <div className="flex min-h-screen w-full flex-col overflow-x-hidden">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <StockUpdatesSection />
        <OutlookSection />
        <ToolsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
