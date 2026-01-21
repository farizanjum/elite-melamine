import dynamic from 'next/dynamic';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';

// Lazy load below-the-fold components for better performance
const FeaturesBar = dynamic(() => import('@/components/FeaturesBar'), {
  loading: () => <div style={{ minHeight: '200px' }} />,
});

const BentoGrid = dynamic(() => import('@/components/BentoGrid'), {
  loading: () => <div style={{ minHeight: '400px' }} />,
});

const CTASection = dynamic(() => import('@/components/CTASection'), {
  loading: () => <div style={{ minHeight: '300px' }} />,
});

const PlatesShowcase = dynamic(() => import('@/components/PlatesShowcase'), {
  loading: () => <div style={{ minHeight: '350px' }} />,
});

const Footer = dynamic(() => import('@/components/Footer'), {
  loading: () => <div style={{ minHeight: '300px' }} />,
});

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <HeroSection />
      <FeaturesBar />
      <BentoGrid />
      <CTASection />
      <PlatesShowcase />
      <Footer />
    </main>
  );
}
