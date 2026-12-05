import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Hero from "@/components/hero";
import Services from "@/components/services";
import Projects from "@/components/projects";
import Consulting from "@/components/consulting";
import Process from "@/components/process";
import AboutUs from "@/components/about-us";
import Contact from "@/components/contact";

export default function HomePage() {
  return (
    <div className="studio min-h-screen bg-paper font-studio text-ink">
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <Services />
        <Consulting />
        <Process />
        <AboutUs />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
