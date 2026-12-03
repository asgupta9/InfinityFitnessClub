import Preloader from "@/components/Preloader";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import About from "@/components/About";
import Pillars from "@/components/Pillars";
import Facilities from "@/components/Facilities";
import Equipment from "@/components/Equipment";
import Gallery from "@/components/Gallery";
import Reels from "@/components/Reels";
import Reviews from "@/components/Reviews";
import Pricing from "@/components/Pricing";
import Faq from "@/components/Faq";
import Visit from "@/components/Visit";
import Footer from "@/components/Footer";
import WhatsAppFab from "@/components/WhatsAppFab";

export default function Home() {
  return (
    <>
      <Preloader />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Pillars />
        <Facilities />
        <Equipment />
        <Gallery />
        <Reels />
        <Reviews />
        <Pricing />
        <Faq />
        <Visit />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
