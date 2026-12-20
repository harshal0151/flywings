"use client";
import { useRef } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useMotionValue,
  useMotionTemplate,
  useInView,
  MotionConfig,
} from "framer-motion";

// Shared architectural easing curves (precision-machined feel, zero bounce)
export const EASE_OUT = [0.22, 1, 0.36, 1];
export const EASE_IN_OUT = [0.65, 0, 0.35, 1];
export const VIEWPORT = { once: true, amount: "some" };

/**
 * Wraps the entire app in MotionConfig honoring prefers-reduced-motion.
 */
export function MotionRoot({ children }) {
  return (
    <MotionConfig reducedMotion="user" transition={{ duration: 0.7, ease: EASE_OUT }}>
      {children}
    </MotionConfig>
  );
}

/**
 * Thin glowing amber/emerald scroll progress rail at the very top of the viewport.
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="scroll-progress"
      style={{ scaleX }}
      aria-hidden="true"
    />
  );
}

/**
 * Precision scroll-reveal wrapper for headings, paragraphs, cards, and blocks.
 */
export function Reveal({
  children,
  className = "",
  delay = 0,
  y = 26,
  x = 0,
  scale = 1,
  duration = 0.72,
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, x, scale }}
      whileInView={{ opacity: 1, y: 0, x: 0, scale: 1 }}
      viewport={VIEWPORT}
      transition={{ duration, delay, ease: EASE_OUT }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Staggered container for grids/lists — children use <StaggerItem>.
 */
export function Stagger({
  children,
  className = "",
  as = "div",
  delay = 0.05,
  stagger = 0.075,
}) {
  const Tag = motion[as] || motion.div;
  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
      variants={{
        hidden: {},
        show: {
          transition: {
            delayChildren: delay,
            staggerChildren: stagger,
          },
        },
      }}
    >
      {children}
    </Tag>
  );
}

export function StaggerItem({
  children,
  className = "",
  as = "div",
  y = 22,
  x = 0,
  scale = 1,
}) {
  const Tag = motion[as] || motion.div;
  return (
    <Tag
      className={className}
      variants={{
        hidden: { opacity: 0, y, x, scale },
        show: {
          opacity: 1,
          y: 0,
          x: 0,
          scale: 1,
          transition: { duration: 0.62, ease: EASE_OUT },
        },
      }}
    >
      {children}
    </Tag>
  );
}

/**
 * Masked architectural headline reveal — observes the OUTER unclipped element
 * so IntersectionObserver always fires across every browser, then glides the
 * inner span smoothly out of the clip plane.
 */
export function TextReveal({ children, className = "", delay = 0, as = "h2" }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: "some" });
  const Tag = as;
  return (
    <Tag ref={ref} className={`text-reveal-mask ${className}`}>
      <motion.span
        className="text-reveal-inner"
        initial={{ y: "100%", opacity: 0 }}
        animate={isInView ? { y: "0%", opacity: 1 } : { y: "100%", opacity: 0 }}
        transition={{ duration: 0.78, delay, ease: EASE_OUT }}
      >
        {children}
      </motion.span>
    </Tag>
  );
}

/**
 * Subtle scroll-linked parallax frame for high-resolution generated images.
 */
export function ParallaxImage({
  src,
  alt,
  className = "",
  imgClassName = "",
  speed = 36,
  priority = false,
}) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-speed, speed]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.1, 1.04, 1.1]);

  return (
    <div ref={ref} className={`parallax-frame ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        className={`parallax-img ${imgClassName}`}
        style={{ y, scale }}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
      />
    </div>
  );
}

/**
 * Interactive cursor-tracked spotlight card for futuristic bento/grid surfaces.
 */
export function SpotlightCard({
  children,
  className = "",
  spotlightColor = "rgba(67, 91, 255, 0.14)",
}) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  }

  const background = useMotionTemplate`radial-gradient(380px circle at ${mouseX}px ${mouseY}px, ${spotlightColor}, transparent 70%)`;

  return (
    <motion.div
      className={`spotlight-card ${className}`}
      onMouseMove={handleMouseMove}
    >
      <motion.div
        className="spotlight-glow"
        style={{ background }}
        aria-hidden="true"
      />
      <div className="spotlight-content">{children}</div>
    </motion.div>
  );
}

/**
 * Animated horizontal architectural rule that draws itself left-to-right on scroll.
 * Observes the unclipped outer container so scaleX: 0 never blocks IntersectionObserver.
 */
export function DrawRule({ className = "", delay = 0 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: "some" });
  return (
    <div ref={ref} className={className} aria-hidden="true">
      <motion.div
        className="draw-rule"
        initial={{ scaleX: 0 }}
        animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
        transition={{ duration: 0.9, delay, ease: EASE_OUT }}
      />
    </div>
  );
}

/**
 * Ambient subtle drifting coordinate grid overlay for futuristic dark bands.
 */
export function AmbientMesh({ variant = "hero" }) {
  return (
    <div className={`ambient-mesh ambient-mesh-${variant}`} aria-hidden="true">
      <div className="ambient-grid" />
      <motion.div
        className="ambient-orb ambient-orb-1"
        animate={{
          x: [0, 32, -14, 0],
          y: [0, -24, 18, 0],
          scale: [1, 1.08, 0.96, 1],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="ambient-orb ambient-orb-2"
        animate={{
          x: [0, -28, 22, 0],
          y: [0, 20, -18, 0],
          scale: [1, 0.94, 1.06, 1],
        }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}

/**
 * Standard non-moving action wrapper (kept for API compatibility).
 */
export function MagneticAction({ children, className = "" }) {
  return <div className={`action-wrap ${className}`}>{children}</div>;
}
