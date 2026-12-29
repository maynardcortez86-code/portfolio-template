import MetalBackground from "@/components/atoms/MetalBackground";
import About from "@/components/organisms/About";
import ChromeStory from "@/components/organisms/ChromeStory";
import Clients from "@/components/organisms/Clients";
import Contact from "@/components/organisms/Contact";
import Approach from "@/components/organisms/Approach";
import Footer from "@/components/organisms/Footer";
import Header from "@/components/organisms/Header";
import Services from "@/components/organisms/Services";

export default function Home() {
  return (
    <>
      <MetalBackground />
      <Header />
      <ChromeStory />
      {/* Visitors who turn motion off get the still version instead. */}
      <div className="hidden motion-reduce:block">
        <Services />
      </div>
      <Clients />
      <About />
      <Approach />
      {/* 60-30-10: forest green 60, deep forest 30 (here and in Clients), bright blue 10. */}
      <div className="bg-night">
        <Contact />
        <Footer />
      </div>
    </>
  );
}
