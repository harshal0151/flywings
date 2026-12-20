"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Logo from "./Logo";
import { EASE_OUT } from "./MotionPrimitives";

const links = [
  ["About", "#about"],
  ["Services", "#services"],
  ["Why us", "#why"],
  ["Process", "#process"],
  ["FAQ", "#faq"],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [hovered, setHovered] = useState(null);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 28);

      if (y < 240) {
        setActive("");
        return;
      }

      const probe = y + window.innerHeight * 0.3;
      let current = "";
      for (const [, href] of links) {
        const el = document.querySelector(href);
        if (el && el.offsetTop <= probe) {
          current = href;
        }
      }
      setActive(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const currentIndicator = hovered || active;

  return (
    <motion.header
      className={`header-wrap ${scrolled ? "is-scrolled" : ""}`}
      initial={{ y: -28, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: EASE_OUT }}
    >
      <div className="header-pill">
        <span className="pill-rim" aria-hidden="true" />

        <a
          href="#top"
          aria-label="Flywings Consultants LLP home"
          onClick={() => {
            setOpen(false);
            setActive("");
          }}
          className="logo-link"
        >
          <Logo light />
        </a>

        <nav
          id="site-nav"
          className="nav-desktop"
          aria-label="Main"
          onMouseLeave={() => setHovered(null)}
        >
          {links.map(([label, href]) => {
            const isHighlighted = currentIndicator === href;
            const isActive = active === href;
            return (
              <a
                key={href}
                href={href}
                className={`nav-link ${isActive ? "is-active" : ""}`}
                onMouseEnter={() => setHovered(href)}
                aria-current={isActive ? "true" : undefined}
              >
                {isHighlighted && (
                  <motion.span
                    layoutId="nav-active-pill"
                    className={`nav-hover-pill ${isActive && !hovered ? "is-scroll-active" : ""}`}
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    aria-hidden="true"
                  />
                )}
                <span className="nav-link-text">{label}</span>
              </a>
            );
          })}
        </nav>

        <div className="header-actions">
          <a
            className="nav-pill-cta"
            href="#contact"
          >
            <span>Get in touch</span>
            <ArrowUpRight size={15} strokeWidth={2.2} className="nav-cta-arrow" />
            <span className="nav-cta-glow" aria-hidden="true" />
          </a>

          <button
            className={`menu-btn ${open ? "is-open" : ""}`}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-nav"
            className="nav-mobile"
            aria-label="Mobile"
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.28, ease: EASE_OUT }}
          >
            <div className="nav-mobile-inner">
              {links.map(([label, href], i) => (
                <motion.a
                  key={href}
                  href={href}
                  className={active === href ? "is-active" : ""}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04, duration: 0.26, ease: EASE_OUT }}
                >
                  {label}
                </motion.a>
              ))}
              <a
                className="nav-pill-cta nav-mobile-cta"
                href="#contact"
                onClick={() => setOpen(false)}
              >
                <span>Get in touch</span>
                <ArrowUpRight size={15} strokeWidth={2.2} />
                <span className="nav-cta-glow" aria-hidden="true" />
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
