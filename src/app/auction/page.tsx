import type { Metadata } from "next";
import TopBar from "@/components/TopBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AuctionPage from "@/components/AuctionPage";

export const metadata: Metadata = {
  title: "2019 BMW 3 Series 320d M Sport — Auction | Catchola",
  description: "Bid on this 2019 BMW 3 Series 320d M Sport with low mileage. Current bid from £12,750. Ends soon.",
};

export default function AuctionRoute() {
  return (
    <>
      <TopBar />
      <Navbar />
      <main style={{ background: "#f9fafb", minHeight: "calc(100vh - 200px)" }}>
        <AuctionPage />
      </main>
      <Footer />
    </>
  );
}
