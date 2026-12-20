"use client";
import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { services, ledger, steps, industries } from "@/lib/content";
import { Reveal } from "./MotionPrimitives";

function Counter({ value, pad = 2 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: "some" });
  const reduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduceMotion) {
      setDisplay(value);
      return;
    }

    const duration = 900;
    const start = performance.now();
    let rafId;

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, value, reduceMotion]);

  return <span ref={ref}>{String(display).padStart(pad, "0")}</span>;
}

const stats = [
  {
    value: services.length,
    label: "Business Verticals",
    detail: "Strategy to e-governance",
  },
  {
    value: ledger.length,
    label: "Execution Phases",
    detail: "Requirement to AMC support",
  },
  {
    value: steps.length,
    label: "Delivery Stages",
    detail: "Auditable project lifecycle",
  },
  {
    value: industries.length,
    label: "Sectors Served",
    detail: "Public, PSU & enterprise",
  },
];

export default function ImpactStrip() {
  return (
    <div className="container impact-wrap">
      <Reveal y={20}>
        <div className="impact-strip" role="list" aria-label="At a glance">
          {stats.map((s, idx) => (
            <div className="impact-item" role="listitem" key={s.label}>
              <p className="impact-num">
                <Counter value={s.value} pad={2} />
              </p>
              <p className="impact-label">{s.label}</p>
              <p className="impact-detail">{s.detail}</p>
              {idx < stats.length - 1 && (
                <span className="impact-sep" aria-hidden="true" />
              )}
            </div>
          ))}
        </div>
      </Reveal>
    </div>
  );
}

