import About from "@/components/organisms/About";
import Contact from "@/components/organisms/Contact";
import Approach from "@/components/organisms/Approach";
import Footer from "@/components/organisms/Footer";
import Header from "@/components/organisms/Header";
import Services from "@/components/organisms/Services";

export default function Home() {
  return (
    <>
      <Header />
      <Services />
      <About />
      <Approach />
      <Contact />
      <Footer />
    </>
  );
}
