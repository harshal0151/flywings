"use client";
import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Layers,
  Landmark,
  Compass,
  FileCheck2,
  Headphones,
  Shield,
  Building2,
  GraduationCap,
  HeartPulse,
  Banknote,
  Factory,
  Briefcase,
  Rocket,
  ArrowRight,
} from "lucide-react";
import { company, why, industries } from "@/lib/content";
import {
  Reveal,
  TextReveal,
  Stagger,
  StaggerItem,
  ParallaxImage,
  SpotlightCard,
  MagneticAction,
  DrawRule,
  AmbientMesh,
  EASE_OUT,
} from "./MotionPrimitives";

const WHY_ICONS = [Layers, Landmark, Compass, FileCheck2, Headphones, Shield];
const INDUSTRY_ICONS = [
  Landmark,
  Building2,
  GraduationCap,
  HeartPulse,
  Banknote,
  Factory,
  Briefcase,
  Rocket,
];

export function AboutSection() {
  return (
    <section id="about" className="section about-section">
      <div className="container about-grid">
        <div className="about-visual-col">
          <Reveal scale={0.97} y={24}>
            <div className="media-frame">
              <ParallaxImage
                src="/images/about-advisory.jpg"
                alt="Modern technology advisory office and executive command room at twilight"
                className="about-parallax"
                speed={28}
              />
              <span className="frame-corner frame-tl" aria-hidden="true" />
              <span className="frame-corner frame-br" aria-hidden="true" />
              <motion.div
                className="media-float-badge"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ delay: 0.25, duration: 0.6, ease: EASE_OUT }}
              >
                <span className="status-dot" aria-hidden="true" />
                <div>
                  <strong>Single-Partner Model</strong>
                  <span>Advise · Deliver · Support</span>
                </div>
              </motion.div>
            </div>
          </Reveal>
        </div>

        <div className="prose">
          <Reveal y={14}>
            <p className="eyebrow">Who we are</p>
          </Reveal>
          <TextReveal className="about-heading">
            The same team plans your technology and keeps it running
          </TextReveal>
          <Reveal delay={0.12}>
            <p>
              Flywings Consultants LLP is an information technology and management consultancy
              serving government departments, public sector undertakings, private organisations
              and institutions. We combine advisory expertise with hands-on delivery.
            </p>
          </Reveal>
          <Reveal delay={0.18}>
            <p>
              Whether you need a network for a new office, a cloud migration, a custom
              application, or a partner to execute a government tender, we handle it under one
              roof.
            </p>
          </Reveal>
          <Stagger as="ul" className="trio" delay={0.22} stagger={0.09}>
            <StaggerItem as="li" x={-12} y={0}>
              <strong>Advise</strong>
              <span>IT strategy, management and technical consultancy</span>
            </StaggerItem>
            <StaggerItem as="li" x={-12} y={0}>
              <strong>Deliver</strong>
              <span>Hardware, software, cloud and infrastructure projects</span>
            </StaggerItem>
            <StaggerItem as="li" x={-12} y={0}>
              <strong>Support</strong>
              <span>Maintenance, AMC and long-term technical assistance</span>
            </StaggerItem>
          </Stagger>
        </div>
      </div>
    </section>
  );
}

export function GovBandSection() {
  return (
    <section className="band">
      <div className="band-bg-wrap" aria-hidden="true">
        <ParallaxImage
          src="/images/gov-digital-band.jpg"
          alt=""
          className="band-parallax"
          speed={42}
        />
        <div className="band-scrim" />
      </div>
      <AmbientMesh variant="band" />
      <div className="container band-in">
        <Reveal y={14}>
          <p className="eyebrow eyebrow-light">
            <span className="status-dot" aria-hidden="true" />
            Public procurement &amp; GeM
          </p>
        </Reveal>
        <TextReveal>Tender-ready, compliance-minded, delivery-focused</TextReveal>
        <Reveal delay={0.12}>
          <p>
            Public procurement takes experience. We help with GeM listings, tender documentation,
            technical specifications, supply, installation and after-sales support, so projects are
            delivered to specification and on schedule.
          </p>
        </Reveal>
        <Stagger className="band-pills" delay={0.18} stagger={0.06}>
          {["GeM Listings", "Tender Documentation", "Technical Specs", "After-Sales SLA"].map(
            (item) => (
              <StaggerItem key={item} className="band-pill" y={10}>
                {item}
              </StaggerItem>
            )
          )}
        </Stagger>
        <Reveal delay={0.28}>
          <MagneticAction>
            <a className="btn btn-primary btn-with-icon" href="#contact">
              Discuss a tender
              <ArrowRight size={17} />
            </a>
          </MagneticAction>
        </Reveal>
      </div>
    </section>
  );
}

export function WhySection() {
  return (
    <section id="why" className="section why-section">
      <div className="container">
        <div className="section-head-split">
          <div>
            <Reveal y={14}>
              <p className="eyebrow">The Flywings advantage</p>
            </Reveal>
            <TextReveal className="narrow">Why organisations work with Flywings</TextReveal>
          </div>
          <Reveal delay={0.12}>
            <p className="section-intro">
              Built for long-term accountability — from technical advisory through multi-year
              operational support.
            </p>
          </Reveal>
        </div>
        <DrawRule className="why-rule" />
        <Stagger className="why" stagger={0.07}>
          {why.map(([t, d], idx) => {
            const Icon = WHY_ICONS[idx] || Shield;
            return (
              <StaggerItem key={t} y={24}>
                <SpotlightCard className="why-card">
                  <div className="why-card-top">
                    <span className="why-icon">
                      <Icon size={20} strokeWidth={1.9} />
                    </span>
                    <span className="why-num">{String(idx + 1).padStart(2, "0")}</span>
                  </div>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </SpotlightCard>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}

export function IndustriesSection() {
  return (
    <section className="section industries-section">
      <div className="container split">
        <div>
          <Reveal y={14}>
            <p className="eyebrow">Sectors</p>
          </Reveal>
          <TextReveal>Who we serve</TextReveal>
          <Reveal delay={0.1}>
            <p className="section-intro">
              Delivering dependable IT systems across public institutions and fast-growing
              private enterprises.
            </p>
          </Reveal>
        </div>
        <Stagger as="ul" className="chips" stagger={0.055}>
          {industries.map((item, idx) => {
            const Icon = INDUSTRY_ICONS[idx] || Building2;
            return (
              <StaggerItem as="li" key={item} y={14} scale={0.96}>
                <span className="chip">
                  <Icon size={16} strokeWidth={1.9} className="chip-icon" />
                  {item}
                </span>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}

export function ContactInfo() {
  const rows = [
    { icon: MapPin, label: "Address", value: company.address },
    { icon: Phone, label: "Phone", value: company.phone },
    { icon: Mail, label: "Email", value: company.email },
    { icon: Clock, label: "Hours", value: company.hours },
  ];

  return (
    <div className="contact-info">
      <Reveal y={14}>
        <p className="eyebrow eyebrow-light">
          <span className="status-dot" aria-hidden="true" />
          Start a conversation
        </p>
      </Reveal>
      <TextReveal>Let’s plan your technology roadmap</TextReveal>
      <Reveal delay={0.12}>
        <p className="lead-dark">
          Tell us what you need and we will reply with a clear plan.
        </p>
      </Reveal>
      <Stagger as="dl" className="details" delay={0.18} stagger={0.07}>
        {rows.map(({ icon: Icon, label, value }) => (
          <StaggerItem as="div" key={label} className="detail-row" x={-10} y={0}>
            <span className="detail-icon" aria-hidden="true">
              <Icon size={18} strokeWidth={1.9} />
            </span>
            <div>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </div>
  );
}
