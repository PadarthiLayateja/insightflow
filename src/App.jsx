import { useDarkMode } from "./hooks/useDarkMode";
import { useKonamiCode } from "./hooks/useKonamiCode";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProductShowcase from "./components/ProductShowcase";
import Features from "./components/Features";
import HowItWorks from "./components/HowItWorks";
import AIInsights from "./components/AIInsights";
import Pricing from "./components/Pricing";
import CTASection from "./components/CTASection";
import Footer from "./components/Footer";
import EasterEgg from "./components/EasterEgg";

export default function App() {
  const [isDark, setIsDark] = useDarkMode();
  const [eggActive, dismissEgg] = useKonamiCode();

  return (
    <div className="min-h-screen overflow-x-hidden">
      <Navbar isDark={isDark} setIsDark={setIsDark} />
      <main>
        <Hero />
        <ProductShowcase />
        <Features />
        <HowItWorks />
        <AIInsights />
        <Pricing />
        <CTASection />
      </main>
      <Footer />
      <EasterEgg show={eggActive} onDismiss={dismissEgg} />
    </div>
  );
}
