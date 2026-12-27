import MetalBackground from "@/components/atoms/MetalBackground";
import About from "@/components/organisms/About";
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
      <Services />
      <Clients />
      <About />
      <Approach />
      {/* 60-30-10: pale chrome 60, deep navy 30 (here and in Clients), Aqua Splash 10. */}
      <div className="bg-black">
        <Contact />
        <Footer />
      </div>
    </>
  );
}
