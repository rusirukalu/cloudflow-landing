import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Features from "../components/Features";
import SocialProof from "../components/SocialProof";
import Pricing from "../components/Pricing";
import Footer from "../components/Footer";
import Stats from "../components/Stats";
import CTA from "../components/CTA";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Stats />
      <Features />
      <SocialProof />
      <Pricing />
      <CTA />
      <Footer />
    </div>
  );
}
