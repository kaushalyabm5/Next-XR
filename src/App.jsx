import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import "./App.css";
import HeroSection from "./components/HeroSection";
import FeatureSection from "./components/FeatureSection";
import WorkFlows from "./components/WorkFlows";
import Pricing from "./components/Pricing";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import Reveal from "./components/Reveal";
import Loader from "./components/Loader";



const App = () => {
  const [showPanel, setShowPanel] = useState(false);
  const [loading, setLoading] = useState(true);

  // ✅ LOADING EFFECT
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  // ✅ SCROLL EFFECT
  useEffect(() => {
    const handleScroll = () => {
      setShowPanel(window.scrollY > 50);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // ✅ RETURN AFTER ALL HOOKS
  if (loading) {
    return <Loader />;
  }

  return (
    <>
      <Navbar />

      <div className="max-w-7xl mx-auto pt-20 px-6 relative">
        <section id="hero">
          <Reveal>
            <HeroSection />
          </Reveal>
        </section>

        <section id="features">
          <Reveal delay={0.1}>
            <FeatureSection />
          </Reveal>
        </section>

        <section id="workflows">
          <Reveal delay={0.2}>
            <WorkFlows />
          </Reveal>
        </section>

        <section id="pricing">
          <Reveal delay={0.3}>
            <Pricing />
          </Reveal>
        </section>

        <section id="testimonials">
          <Reveal delay={0.4}>
            <Testimonials />
          </Reveal>
        </section>

        <Reveal delay={0.5}>
          <Footer />
        </Reveal>
      </div>

      <ScrollToTop visible={showPanel} />
    </>
  );
};

export default App;
