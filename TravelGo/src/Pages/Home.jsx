
import { MotionConfig } from "motion/react";
import Navbar from "../Components/Navbar";
import Hero from "../Components/Hero";
import TravelQuote from "../Components/TravelQuote";
import DestinationPreview from "../Components/DestinationPreview";
import PackagePreview from "../Components/PackagePreview";
import WhyChooseUs from "../Components/WhyChooseUs";
import HomeCTA from "../Components/HomeCTA";
import { destinations, packages } from "../data/travelData";
import "../Styles/Home.css";

function Home() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="home">
        <Navbar overHero />

        <main>
          <Hero />
          <TravelQuote />
          <DestinationPreview destinations={destinations} />
          <PackagePreview packages={packages} />
          <WhyChooseUs />
          <HomeCTA />
        </main>
      </div>
    </MotionConfig>
  );
}

export default Home;
