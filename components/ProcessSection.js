"use client";
import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { steps, ledger } from "@/lib/content";
import {
  EASE_OUT,
  TextReveal,
  Reveal,
  Stagger,
  StaggerItem,
  VIEWPORT,
} from "./MotionPrimitives";

export default function ProcessSection() {
  const trackRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start 80%", "end 55%"],
  });
  const lineScale = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <section id="process" className="section section-paper process-section">
      <div className="container">
        <div className="section-head-split">
          <div>
            <Reveal y={14}>
              <p className="eyebrow">Delivery methodology</p>
            </Reveal>
            <TextReveal className="narrow">How we work</TextReveal>
          </div>
          <Reveal delay={0.12}>
            <p className="section-intro">
              A clear, auditable five-stage lifecycle designed for institutional compliance,
              predictable timelines, and smooth handover.
            </p>
          </Reveal>
        </div>

        <div className="steps-wrap" ref={trackRef}>
          <div className="steps-rail-bg" aria-hidden="true" />
          <motion.div
            className="steps-rail-fill"
            style={{ scaleX: lineScale }}
            aria-hidden="true"
          />

          <ol className="steps">
            {steps.map(([t, d], idx) => (
              <motion.li
                key={t}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT}
                transition={{ delay: idx * 0.09, duration: 0.65, ease: EASE_OUT }}
              >
                <motion.span
                  className="step-node"
                  initial={{ scale: 0.6, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={VIEWPORT}
                  transition={{ delay: 0.1 + idx * 0.09, duration: 0.45, ease: EASE_OUT }}
                  aria-hidden="true"
                >
                  {String(idx + 1).padStart(2, "0")}
                </motion.span>
                <div className="step-card">
                  <h3>{t}</h3>
                  <p>{d}</p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>

        {/* Relocated Execution Blueprint / Schedule of work */}
        <Reveal delay={0.14} y={28}>
          <div
            className="blueprint-panel"
            role="group"
            aria-label="How a typical project runs with Flywings"
          >
            <div className="blueprint-glow" aria-hidden="true" />
            <div className="blueprint-head">
              <div>
                <p className="ledger-kicker">Execution Blueprint</p>
                <h3 className="ledger-title">Schedule of work</h3>
              </div>
              <span className="ledger-pill">06 Phases</span>
            </div>

            <Stagger as="dl" delay={0.12} stagger={0.06} className="blueprint-grid">
              {ledger.map(([stage, detail], i) => (
                <StaggerItem as="div" className="blueprint-card" key={stage} y={16}>
                  <dt>
                    <span className="ledger-num">{String(i + 1).padStart(2, "0")}</span>
                    <span>{stage}</span>
                  </dt>
                  <dd>{detail}</dd>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
