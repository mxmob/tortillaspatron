import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ValueStrip from "@/components/ValueStrip";
import Products from "@/components/Products";
import Tradition from "@/components/Tradition";
import Stats from "@/components/Stats";
import Gallery from "@/components/Gallery";
import Restaurants from "@/components/Restaurants";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <ValueStrip />
      <Products />
      <Tradition />
      <Stats />
      <Gallery />
      <Restaurants />
      <Contact />
      <Footer />
    </main>
  );
}
