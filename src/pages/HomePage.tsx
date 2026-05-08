import Navbar from '@/components/Navbar/Navbar';
import Hero from '@/components/Hero/Hero';
import Stats from '@/components/Stats/Stats';
import Features from '@/components/Features/Features';
import Testimonials from '@/components/Testimonials/Testimonials';
import Pricing from '@/components/Pricing/Pricing';
import SocialConnect from '@/components/SocialConnect/SocialConnect';
import Footer from '@/components/Footer/Footer';

export default function HomePage() {
  return (
    <div>
      <Navbar />
      <Hero />
      <Stats />
      <Features />
      <Testimonials />
      <Pricing />
      <SocialConnect />
      <Footer />
    </div>
  );
}
