import Navbar from '@/components/Navbar/Navbar';
import Footer from '@/components/Footer/Footer';
import LeadershipHero from '@/components/Leadership/LeadershipHero';
import LeadershipGrid from '@/components/Leadership/LeadershipGrid';
import LeadershipValues from '@/components/Leadership/LeadershipValues';

export default function LeadershipPage() {
  return (
    <div>
      <Navbar />
      <LeadershipHero />
      <LeadershipGrid />
      <LeadershipValues />
      <Footer />
    </div>
  );
}
