import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import BigImage from "../components/BigImage";
import WhyStruggle from "../components/WhyStruggle";
import Results from "../components/Results";
import CoachSection from "../components/CoachSection";
import FAQs from "../components/FAQs";
import FinalCTA from "../components/FinalCTA";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div className="bg-black min-h-screen">
      <Navbar />
      <HeroSection/>
      <BigImage />
      <WhyStruggle />
      <Results />
      <CoachSection />
      <FAQs />
      <FinalCTA/>
      <Footer />
    </div>
  );
};

