import TopBar from "@/components/TopBar";
import Navbar from "@/components/Navbar";
import HeroBanner from "@/components/HeroBanner";
import AuctionBanner from "@/components/AuctionBanner";
import Features from "@/components/Features";
import CategoryGrid from "@/components/CategoryGrid";
import FeaturedProducts from "@/components/FeaturedProducts";
import PromoBanner from "@/components/PromoBanner";
import Brands from "@/components/Brands";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <TopBar />
      <Navbar />
      <main>
        <HeroBanner />
        <AuctionBanner />
        <Features />
        <CategoryGrid />
        <FeaturedProducts />
        <PromoBanner />
        <Brands />
        <Newsletter />
      </main>
      <Footer />
    </>
  );
}
