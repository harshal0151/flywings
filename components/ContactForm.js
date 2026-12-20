"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Send, Loader2 } from "lucide-react";
import { services } from "@/lib/content";
import { EASE_OUT } from "./MotionPrimitives";

export default function ContactForm() {
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [error, setError] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    setStatus("sending");
    setError("");
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) throw new Error(json.error || "Something went wrong.");
      form.reset();
      setStatus("success");
    } catch (err) {
      setError(err.message || "Could not send your enquiry. Please try again or email us.");
      setStatus("error");
    }
  }

  return (
    <AnimatePresence mode="wait">
      {status === "success" ? (
        <motion.div
          key="done"
          className="form-done"
          role="status"
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96 }}
          transition={{ duration: 0.42, ease: EASE_OUT }}
        >
          <motion.span
            className="form-done-icon"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.12, type: "spring", stiffness: 280, damping: 18 }}
          >
            <CheckCircle2 size={34} strokeWidth={1.9} />
          </motion.span>
          <h3>Enquiry sent</h3>
          <p>Thank you. We will review your requirement and reply shortly.</p>
          <button className="btn btn-ink" onClick={() => setStatus("idle")}>
            Send another enquiry
          </button>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          className="form"
          onSubmit={onSubmit}
          noValidate={false}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.36, ease: EASE_OUT }}
        >
          <div className="form-header">
            <span className="status-dot" aria-hidden="true" />
            <span>Direct enquiry desk</span>
          </div>
          <div className="row2">
            <label>Name
              <input name="name" type="text" autoComplete="name" required placeholder="Full name" />
            </label>
            <label>Email
              <input name="email" type="email" autoComplete="email" required placeholder="you@organisation.in" />
            </label>
          </div>
          <div className="row2">
            <label>Phone
              <input name="phone" type="tel" autoComplete="tel" placeholder="+91" />
            </label>
            <label>Organisation
              <input name="organisation" type="text" autoComplete="organization" placeholder="Department or company" />
            </label>
          </div>
          <label>Service you need
            <select name="service" defaultValue="">
              <option value="" disabled>Select a service</option>
              {services.map((s) => <option key={s.id} value={s.name}>{s.name}</option>)}
              <option value="Other">Other</option>
            </select>
          </label>
          <label>Message
            <textarea name="message" rows={4} required placeholder="Tell us what you need, your timeline and any tender or GeM reference." />
          </label>
          {/* Honeypot: hidden from people, bots fill it */}
          <input className="hp" name="company_website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          <button
            className="btn btn-primary btn-with-icon"
            type="submit"
            disabled={status === "sending"}
          >
            {status === "sending" ? (
              <>
                <Loader2 size={17} className="spin" />
                Sending…
              </>
            ) : (
              <>
                Send enquiry
                <Send size={16} />
              </>
            )}
          </button>
          {status === "error" && (
            <motion.p
              className="form-err"
              role="alert"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
            >
              {error}
            </motion.p>
          )}
        </motion.form>
      )}
    </AnimatePresence>
  );
}
