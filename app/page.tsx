import About from "@/components/organisms/About";
import Contact from "@/components/organisms/Contact";
import Approach from "@/components/organisms/Approach";
import Footer from "@/components/organisms/Footer";
import Header from "@/components/organisms/Header";
import Hero from "@/components/organisms/Hero";
import InMotion from "@/components/organisms/InMotion";
import Projects from "@/components/organisms/Projects";

export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <InMotion />
      <Projects />
      <About />
      <Approach />
      <Contact />
      <Footer />
    </>
  );
}
