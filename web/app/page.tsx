import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { TrustBar } from "./components/TrustBar";
import { Problem } from "./components/Problem";
import { HowItWorks } from "./components/HowItWorks";
import { Features } from "./components/Features";
import { Languages } from "./components/Languages";
import { UseCases } from "./components/UseCases";
import { Pricing } from "./components/Pricing";
import { Testimonials } from "./components/Testimonials";
import { Security } from "./components/Security";
import { FAQ } from "./components/FAQ";
import { CTA } from "./components/CTA";
import { Footer } from "./components/Footer";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <TrustBar />
        <Problem />
        <HowItWorks />
        <Features />
        <Languages />
        <UseCases />
        <Pricing />
        <Testimonials />
        <Security />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
