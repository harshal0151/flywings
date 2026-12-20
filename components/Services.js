"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Compass,
  Landmark,
  Server,
  Cloud,
  Code2,
  ShieldCheck,
  Users,
  FileSearch,
  Globe,
  ArrowUpRight,
  Check,
} from "lucide-react";
import { services } from "@/lib/content";
import { EASE_OUT } from "./MotionPrimitives";

const ICONS = {
  Compass,
  Landmark,
  Server,
  Cloud,
  Code2,
  ShieldCheck,
  Users,
  FileSearch,
  Globe,
};

export default function Services() {
  const [active, setActive] = useState(0);
  const current = services[active];
  const ActiveIcon = ICONS[current.icon] || Compass;

  function onKey(e) {
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      const n = (active + 1) % services.length;
      setActive(n);
      document.getElementById(`tab-${services[n].id}`)?.focus();
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      const n = (active - 1 + services.length) % services.length;
      setActive(n);
      document.getElementById(`tab-${services[n].id}`)?.focus();
    }
  }

  return (
    <div className="svc">
      <div
        className="svc-tabs"
        role="tablist"
        aria-label="Business verticals"
        aria-orientation="vertical"
        onKeyDown={onKey}
      >
        {services.map((s, i) => {
          const Icon = ICONS[s.icon] || Compass;
          const isActive = i === active;
          return (
            <button
              key={s.id}
              id={`tab-${s.id}`}
              role="tab"
              aria-selected={isActive}
              aria-controls="svc-panel"
              tabIndex={isActive ? 0 : -1}
              className={`svc-tab ${isActive ? "is-active" : ""}`}
              onClick={() => setActive(i)}
            >
              {isActive && (
                <motion.span
                  layoutId="svc-active-pill"
                  className="svc-active-pill"
                  transition={{ type: "spring", stiffness: 360, damping: 32 }}
                  aria-hidden="true"
                />
              )}
              <span className="svc-tab-inner">
                <span className="svc-tab-num">{String(i + 1).padStart(2, "0")}</span>
                <Icon className="svc-tab-icon" size={17} strokeWidth={1.9} />
                <span className="svc-tab-label">{s.name}</span>
              </span>
            </button>
          );
        })}
      </div>

      <div id="svc-panel" role="tabpanel" aria-labelledby={`tab-${current.id}`} className="svc-panel">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            className="svc-panel-grid"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.36, ease: EASE_OUT }}
          >
            <div className="svc-body">
              <div className="svc-eyebrow">
                <span className="svc-icon-badge">
                  <ActiveIcon size={18} strokeWidth={2} />
                </span>
                <span>{current.tag}</span>
              </div>
              <h3>{current.name}</h3>
              <p className="svc-sum">{current.summary}</p>
              <ul className="ticks">
                {current.points.map((p, idx) => (
                  <motion.li
                    key={p}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 + idx * 0.06, duration: 0.35, ease: EASE_OUT }}
                  >
                    <span className="tick-check" aria-hidden="true">
                      <Check size={14} strokeWidth={2.6} />
                    </span>
                    <span>{p}</span>
                  </motion.li>
                ))}
              </ul>
              <a
                className="btn btn-ink btn-with-icon"
                href="#contact"
              >
                Ask about {current.name.toLowerCase()}
                <ArrowUpRight size={17} />
              </a>
            </div>

            <div className="svc-visual">
              <motion.img
                key={current.image + current.id}
                src={current.image}
                alt={current.imageAlt}
                className="svc-img"
                initial={{ scale: 1.09, opacity: 0.3 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.55, ease: EASE_OUT }}
              />
              <div className="svc-visual-overlay" aria-hidden="true" />
              <div className="svc-visual-caption" aria-hidden="true">
                <span className="svc-pulse-dot" />
                <span>Vertical {String(active + 1).padStart(2, "0")} / 09</span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
