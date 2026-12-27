import { useSmoothScroll } from '../hooks/useSmoothScroll';
import Navbar from '../components/Navbar';
import HeroSection from '../components/home/HeroSection';
import BrandStatement from '../components/home/BrandStatement';
import ExploreCollections from '../components/home/ExploreCollections';
import EditorialMoodboard from '../components/home/EditorialMoodboard';
import SignatureProducts from '../components/home/SignatureProducts';
import CampaignFilm from '../components/home/CampaignFilm';
import NewArrivals from '../components/home/NewArrivals';
import Footer from '../components/Footer';

export default function HomePage() {
  useSmoothScroll();

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#f5f1eb] text-[#0b0a09]">
      <Navbar />
      <main>
        <HeroSection />
        <BrandStatement />
        <ExploreCollections />
        <EditorialMoodboard />
        <SignatureProducts />
        <CampaignFilm />
        <NewArrivals />
      </main>
      <Footer />
    </div>
  );
}
