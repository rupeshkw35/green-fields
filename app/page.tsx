import About from "@/components/About";
import Contact from "@/components/Contact";
import Faq from "@/components/Faq";
import Gallery from "@/components/Gallery";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Testimonials from "@/components/Testimonials";

export default function Home() {
  return (
    <div className="bg-white">
      <Hero />
      <About />
      <Services />
      <Gallery />
      <Testimonials />
      <Faq />
      <Contact />
    </div>
  );
}
