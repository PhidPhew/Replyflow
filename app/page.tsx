import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Stores from "./components/Stores";
import Questions from "./components/Questions";
import HowItWorks from "./components/HowItWorks";
import Calculator from "./components/Calculator";
import Handoff from "./components/Handoff";
import Pricing from "./components/Pricing";
import Faq from "./components/Faq";
import FinalCta from "./components/FinalCta";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Stores />
        <Questions />
        <HowItWorks />
        <Calculator />
        <Handoff />
        <Pricing />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
