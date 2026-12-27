"use client";
import { motion, useReducedMotion } from "framer-motion";

const steps = [
  {
    n: "01",
    title: "Brief",
    text: "I find out what you need: a video, a workflow, or a list of leads.",
  },
  {
    n: "02",
    title: "Plan",
    text: "I map the script, the workflow steps, or the target customer before building anything.",
  },
  {
    n: "03",
    title: "Build",
    text: "Edit in Premiere Pro, DaVinci Resolve or CapCut, always captioned. Automate in n8n, Zapier or Make. Source leads with Apollo and Google Maps.",
  },
  {
    n: "04",
    title: "Review",
    text: "I check every output by hand before it goes to you.",
  },
];

export default function Approach() {
  const reduce = useReducedMotion();
  return (
    <div id="Approach" className="border-y border-gray bg-[#E8EFF9] px-4 py-14 md:py-32">
      <h2>How I work</h2>
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
        {steps.map((s, i) => (
          <motion.div
            key={s.n}
            className="relative border-t border-gray pt-4"
            initial={reduce ? false : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: i * 0.2, ease: "easeOut" }}
          >
            {/* Blue line that draws across, step by step. */}
            <motion.span
              className="absolute -top-px left-0 h-0.5 w-full origin-left bg-orange"
              initial={reduce ? false : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 + i * 0.2, ease: "easeOut" }}
            />
            <p className="text-sm uppercase text-accent">{s.n}</p>
            <p className="pb-2 pt-3 text-3xl font-medium">
              {s.title}
            </p>
            <p className="text-base text-muted">{s.text}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
