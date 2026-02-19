import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import SavingsCalculator from "@/components/SavingsCalculator";
import HowItWorks from "@/components/HowItWorks";
import PanelOptions from "@/components/PanelOptions";
import Financing from "@/components/Financing";
import Incentives from "@/components/Incentives";
import Portfolio from "@/components/Portfolio";
import Reviews from "@/components/Reviews";
import QuoteForm from "@/components/QuoteForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <SavingsCalculator />
      <HowItWorks />
      <PanelOptions />
      <Financing />
      <Incentives />
      <Portfolio />
      <Reviews />
      <QuoteForm />
      <Footer />
    </main>
  );
}
