"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { faqs } from "@/lib/content";
import { EASE_OUT, Stagger, StaggerItem } from "./MotionPrimitives";

export default function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <Stagger className="faq" stagger={0.06}>
      {faqs.map(([q, a], i) => {
        const isOpen = openIndex === i;
        return (
          <StaggerItem key={q} className={`faq-item ${isOpen ? "is-open" : ""}`} y={18}>
            <button
              type="button"
              className="faq-trigger"
              aria-expanded={isOpen}
              aria-controls={`faq-panel-${i}`}
              onClick={() => setOpenIndex(isOpen ? -1 : i)}
            >
              <span>{q}</span>
              <motion.span
                className="faq-icon"
                animate={{ rotate: isOpen ? 45 : 0 }}
                transition={{ duration: 0.25, ease: EASE_OUT }}
                aria-hidden="true"
              >
                <Plus size={20} strokeWidth={2} />
              </motion.span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`faq-panel-${i}`}
                  className="faq-content"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.34, ease: EASE_OUT }}
                >
                  <p>{a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </StaggerItem>
        );
      })}
    </Stagger>
  );
}
