import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Banner from "../loyouts/Banner";
import Card from "../loyouts/Card";
import Contact from "../loyouts/Contact";
import Experience from "../loyouts/Experience";
import Testimonials from "../loyouts/Testimonials";
import About from "./About";
import Skills from "./Skills";
import Work from "./Work";

function Home() {
  const location = useLocation();

  useEffect(() => {
    const targetId = location.state?.scrollTo;
    if (!targetId) return;

    const timer = setTimeout(() => {
      if (targetId === "home") {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 60);

    return () => clearTimeout(timer);
  }, [location]);

  return (
    <main>
      <Banner />
      <Card />
      <About />
      <Skills />
      <Work />
      <Experience />
      <Testimonials />
      <Contact />
    </main>
  );
}

export default Home;
