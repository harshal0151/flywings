"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

const CURTAIN_EASE = [0.76, 0, 0.24, 1];
const TEXT_EASE = [0.22, 1, 0.36, 1];

export default function SplashScreen() {
  const [visible, setVisible] = useState(true);
  const [exiting, setExiting] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const holdMs = reduceMotion ? 450 : 1650;
    const hideMs = reduceMotion ? 750 : 2450;

    const exitTimer = setTimeout(() => {
      setExiting(true);
      document.body.style.overflow = prevOverflow;
    }, holdMs);

    const hideTimer = setTimeout(() => {
      setVisible(false);
    }, hideMs);

    return () => {
      clearTimeout(exitTimer);
      clearTimeout(hideTimer);
      document.body.style.overflow = prevOverflow;
    };
  }, [reduceMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className={`splash ${exiting ? "is-exiting" : ""}`}
          role="presentation"
          aria-hidden={exiting}
          initial={{ y: "0%" }}
          animate={exiting ? { y: "-100%" } : { y: "0%" }}
          exit={{ opacity: 0 }}
          transition={
            reduceMotion
              ? { duration: 0.3, ease: "easeOut" }
              : { duration: 0.8, ease: CURTAIN_EASE }
          }
        >
          {/* Subtle futuristic grid and atmospheric glow */}
          <div className="splash-bg" aria-hidden="true">
            <div className="splash-grid" />
            <motion.div
              className="splash-orb splash-orb-1"
              animate={
                reduceMotion
                  ? {}
                  : { scale: [0.92, 1.08, 1], opacity: [0.35, 0.65, 0.55] }
              }
              transition={{ duration: 1.8, ease: TEXT_EASE }}
            />
            <motion.div
              className="splash-orb splash-orb-2"
              animate={
                reduceMotion
                  ? {}
                  : { scale: [1.05, 0.94, 1], opacity: [0.28, 0.55, 0.45] }
              }
              transition={{ duration: 1.8, ease: TEXT_EASE }}
            />
          </div>

          {/* Center brand lockup */}
          <motion.div
            className="splash-core"
            animate={
              exiting
                ? { opacity: 0, y: -28, scale: 0.96 }
                : { opacity: 1, y: 0, scale: 1 }
            }
            transition={{ duration: 0.45, ease: TEXT_EASE }}
          >
            {/* Geometric Flywings emblem */}
            <motion.div
              className="splash-mark"
              initial={{ opacity: 0, scale: 0.82 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: TEXT_EASE }}
            >
              <svg
                width="74"
                height="56"
                viewBox="0 0 34 26"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient
                    id="splash-wing-grad"
                    x1="0%"
                    y1="100%"
                    x2="100%"
                    y2="0%"
                  >
                    <stop offset="0%" stopColor="#3F5BFF" />
                    <stop offset="100%" stopColor="#14C8E0" />
                  </linearGradient>
                </defs>
                <motion.path
                  d="M0 22 L16 2 L20 2 L8 22 Z"
                  fill="url(#splash-wing-grad)"
                  initial={{ opacity: 0, x: -8, y: 6 }}
                  animate={{ opacity: 1, x: 0, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.08, ease: TEXT_EASE }}
                />
                <motion.path
                  d="M12 22 L28 2 L32 2 L20 22 Z"
                  fill="#FFFFFF"
                  initial={{ opacity: 0, x: 8, y: 6 }}
                  animate={{ opacity: 1, x: 0, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.16, ease: TEXT_EASE }}
                />
              </svg>
            </motion.div>

            {/* Wordmark mask reveal */}
            <div className="splash-wordmark-mask">
              <motion.span
                className="splash-wordmark"
                initial={{ y: "105%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{ duration: 0.72, delay: 0.22, ease: TEXT_EASE }}
              >
                Flywings
              </motion.span>
            </div>

            <motion.p
              className="splash-sub"
              initial={{ opacity: 0, letterSpacing: "0.46em" }}
              animate={{ opacity: 1, letterSpacing: "0.32em" }}
              transition={{ duration: 0.85, delay: 0.36, ease: TEXT_EASE }}
            >
              Consultants LLP
            </motion.p>

            {/* Sleek sweeping hairline progress rail */}
            <div className="splash-rail" aria-hidden="true">
              <motion.div
                className="splash-rail-fill"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  duration: reduceMotion ? 0.3 : 1.15,
                  delay: 0.28,
                  ease: [0.65, 0, 0.35, 1],
                }}
              />
            </div>

            <motion.p
              className="splash-tagline"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.52, ease: TEXT_EASE }}
            >
              IT Consultancy · Delivery · Support
            </motion.p>
          </motion.div>

          {/* Luminous bottom edge as curtain lifts away */}
          <div className="splash-edge" aria-hidden="true" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
