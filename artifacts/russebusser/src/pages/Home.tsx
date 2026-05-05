import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Intro from "@/components/Intro";
import Services from "@/components/Services";
import Features from "@/components/Features";
import Gallery from "@/components/Gallery";
import Pricing from "@/components/Pricing";
import References from "@/components/References";
import RequestForm from "@/components/RequestForm";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <Intro />
        <Services />
        <Features />
        <Gallery />
        <Pricing />
        <References />
        <RequestForm />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
