"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ArrowDown, ShieldCheck, Cpu, Layers } from "lucide-react";
import { EASE_OUT, AmbientMesh, MagneticAction } from "./MotionPrimitives";

export default function HeroSection() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.12]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.2]);

  return (
    <section id="top" ref={heroRef} className="hero">
      {/* Full-bleed architectural backdrop with scroll parallax */}
      <div className="hero-bg-wrap" aria-hidden="true">
        <motion.img
          src="/images/hero-infrastructure.jpg"
          alt=""
          className="hero-bg-img"
          style={{ y: bgY, scale: bgScale }}
          loading="eager"
        />
        <div className="hero-scrim" />
      </div>

      <AmbientMesh variant="hero" />

      <div className="container hero-single">
        <motion.div
          className="hero-copy"
          style={{ y: copyY, opacity: copyOpacity }}
        >
          <h1>
            <span className="text-reveal-mask">
              <motion.span
                className="text-reveal-inner"
                initial={{ y: "106%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{ duration: 0.82, delay: 0.08, ease: EASE_OUT }}
              >
                Technology consulting
              </motion.span>
            </span>
            <span className="text-reveal-mask">
              <motion.span
                className="text-reveal-inner"
                initial={{ y: "106%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{ duration: 0.82, delay: 0.16, ease: EASE_OUT }}
              >
                and IT delivery for
              </motion.span>
            </span>
            <span className="text-reveal-mask">
              <motion.span
                className="text-reveal-inner hero-accent-line"
                initial={{ y: "106%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{ duration: 0.82, delay: 0.24, ease: EASE_OUT }}
              >
                government and enterprise
              </motion.span>
            </span>
          </h1>

          <motion.p
            className="lead"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.36, ease: EASE_OUT }}
          >
            From IT strategy and infrastructure to cloud, software and tender execution,
            Flywings Consultants LLP is one partner for the whole job: advise, supply,
            install and support.
          </motion.p>

          <motion.div
            className="cta-row"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.46, ease: EASE_OUT }}
          >
            <MagneticAction>
              <a className="btn btn-primary btn-with-icon" href="#contact">
                Get a free consultation
                <ArrowRight size={17} />
              </a>
            </MagneticAction>
            <MagneticAction>
              <a className="btn btn-ghost" href="#services">
                Explore services
              </a>
            </MagneticAction>
          </motion.div>

          <motion.div
            className="hero-pillars"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.56, ease: EASE_OUT }}
          >
            <span><ShieldCheck size={15} /> GeM &amp; tender ready</span>
            <span><Layers size={15} /> End-to-end delivery</span>
            <span><Cpu size={15} /> Dedicated support</span>
          </motion.div>
        </motion.div>
      </div>

      {/* Subtle animated scroll cue */}
      <motion.a
        href="#about"
        className="hero-scroll-cue"
        aria-label="Scroll to About section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.0, duration: 0.6 }}
      >
        <span>Scroll</span>
        <motion.span
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown size={15} />
        </motion.span>
      </motion.a>
    </section>
  );
}
