"use client";
import { MapPin, Phone, Mail, Clock, ShieldCheck, Landmark, Wrench } from "lucide-react";
import Logo from "./Logo";
import { Reveal } from "./MotionPrimitives";
import { company, services } from "@/lib/content";

const companyLinks = [
  ["About", "#about"],
  ["Why us", "#why"],
  ["Process", "#process"],
  ["FAQ", "#faq"],
  ["Contact", "#contact"],
];

const badges = [
  { icon: Landmark, label: "GeM Ready" },
  { icon: ShieldCheck, label: "Tender Support" },
  { icon: Wrench, label: "AMC & CMC" },
];

const contactRows = [
  { icon: MapPin, label: "Address", value: company.address },
  { icon: Phone, label: "Phone", value: company.phone },
  { icon: Mail, label: "Email", value: company.email },
  { icon: Clock, label: "Hours", value: company.hours },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="fw-footer">
      <div className="fw-foot-top-line" aria-hidden="true" />
      <div className="fw-foot-glow" aria-hidden="true" />
      <div className="fw-foot-grid-bg" aria-hidden="true" />

      <div className="container fw-foot-inner">
        {/* Balanced 4-Column Main Footer */}
        <div className="fw-foot-main">
          {/* Brand Column */}
          <Reveal y={16} className="fw-foot-brand">
            <a href="#top" className="fw-foot-logo-link" aria-label="Flywings Consultants LLP home">
              <Logo light />
            </a>
            <p className="fw-foot-desc">
              {company.tagline}. Partnering with government departments, PSUs, institutions and enterprises across India.
            </p>
            <div className="fw-foot-badges">
              {badges.map(({ icon: Icon, label }) => (
                <span className="fw-foot-badge" key={label}>
                  <Icon size={13} strokeWidth={2} />
                  {label}
                </span>
              ))}
            </div>
          </Reveal>

          {/* Services in compact 2-column grid for balanced height */}
          <Reveal delay={0.06} y={16} className="fw-foot-col">
            <p className="fw-foot-head">Services</p>
            <ul className="fw-foot-services">
              {services.map((s) => (
                <li key={s.id}>
                  <a href="#services">{s.name}</a>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Company Navigation */}
          <Reveal delay={0.12} y={16} className="fw-foot-col">
            <p className="fw-foot-head">Company</p>
            <ul className="fw-foot-links">
              {companyLinks.map(([label, href]) => (
                <li key={href}>
                  <a href={href}>{label}</a>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Contact Summary */}
          <Reveal delay={0.18} y={16} className="fw-foot-col">
            <p className="fw-foot-head">Reach us</p>
            <ul className="fw-foot-contact">
              {contactRows.map(({ icon: Icon, label, value }) => (
                <li key={label}>
                  <span className="fw-foot-contact-icon" aria-hidden="true">
                    <Icon size={14} strokeWidth={2} />
                  </span>
                  <span>{value}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* Bottom Legal Bar */}
        <div className="fw-foot-legal">
          <p>© {year} {company.name}. All rights reserved.</p>
          <p className="fw-foot-ids">
            <span>LLPIN: {company.llpin}</span>
            <span className="fw-foot-dot" aria-hidden="true" />
            <span>GSTIN: {company.gstin}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
