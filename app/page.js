import Header from "@/components/Header";
import SplashScreen from "@/components/SplashScreen";
import HeroSection from "@/components/HeroSection";
import CapabilityTicker from "@/components/CapabilityTicker";
import ImpactStrip from "@/components/ImpactStrip";
import Services from "@/components/Services";
import ProcessSection from "@/components/ProcessSection";
import FaqAccordion from "@/components/FaqAccordion";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import {
  AboutSection,
  GovBandSection,
  WhySection,
  IndustriesSection,
  ContactInfo,
} from "@/components/HomeSections";
import {
  MotionRoot,
  ScrollProgress,
  Reveal,
  TextReveal,
  AmbientMesh,
} from "@/components/MotionPrimitives";

export default function Home() {
  return (
    <MotionRoot>
      <SplashScreen />
      <ScrollProgress />
      <a className="skip" href="#main">Skip to content</a>
      <Header />

      <main id="main">
        {/* HERO */}
        <HeroSection />

        {/* CAPABILITY MARQUEE TICKER */}
        <CapabilityTicker />

        {/* ABOUT */}
        <AboutSection />

        {/* VERIFIED AT-A-GLANCE STRIP */}
        <ImpactStrip />

        {/* SERVICES */}
        <section id="services" className="section section-paper services-section">
          <div className="container">
            <div className="section-head-split">
              <div>
                <Reveal y={14}>
                  <p className="eyebrow">Capabilities</p>
                </Reveal>
                <TextReveal className="narrow">
                  Nine business verticals, one technology lifecycle
                </TextReveal>
              </div>
              <Reveal delay={0.12}>
                <p className="section-intro">
                  Select any vertical below to explore scope, deliverables, and how our team
                  executes end-to-end.
                </p>
              </Reveal>
            </div>
            <Reveal delay={0.14} y={24}>
              <Services />
            </Reveal>
          </div>
        </section>

        {/* GOVERNMENT BAND */}
        <GovBandSection />

        {/* WHY */}
        <WhySection />

        {/* PROCESS */}
        <ProcessSection />

        {/* INDUSTRIES */}
        <IndustriesSection />

        {/* FAQ */}
        <section id="faq" className="section section-paper faq-section">
          <div className="container faq-wrap">
            <div>
              <Reveal y={14}>
                <p className="eyebrow">FAQ</p>
              </Reveal>
              <TextReveal>Common questions</TextReveal>
              <Reveal delay={0.1}>
                <p className="section-intro">
                  Quick answers on tender execution, hardware supply, cloud architecture, and
                  long-term AMC support.
                </p>
              </Reveal>
            </div>
            <FaqAccordion />
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="section contact">
          <AmbientMesh variant="hero" />
          <div className="container contact-grid">
            <ContactInfo />
            <Reveal delay={0.12} y={26}>
              <ContactForm />
            </Reveal>
          </div>
        </section>
      </main>

      <Footer />
      <BackToTop />
    </MotionRoot>
  );
}
