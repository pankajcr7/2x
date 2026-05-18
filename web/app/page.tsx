import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Flow } from "./components/Flow";
import { SameSentence } from "./components/SameSentence";
import { Stories } from "./components/Stories";
import { Coverage } from "./components/Coverage";
import { Pricing } from "./components/Pricing";
import { FAQ } from "./components/FAQ";
import { CTA } from "./components/CTA";
import { Footer } from "./components/Footer";

export default function HomePage() {
  return (
    <>
      <Header />
      <main className="relative z-10">
        <Hero />
        <Flow />
        <SameSentence />
        <Stories />
        <Coverage />
        <Pricing />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
