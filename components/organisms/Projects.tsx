"use client";
import { Fragment, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import CardMotif from "../atoms/CardMotif";
import Container from "../atoms/Container";
import { cards } from "@/utils/ProjectInfo";

const filters = ["All", "Video", "Story", "Automation"] as const;

// Intro line, word by word. true = blue accent.
const intro: [string, boolean?][] = [
  ["I"],
  ["edit"],
  ["videos,", true],
  ["build"],
  ["AI", true],
  ["automations,", true],
  ["and"],
  ["find"],
  ["leads", true],
  ["for"],
  ["businesses."],
];

export default function Projects() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState<(typeof filters)[number]>("All");
  const shown = cards.filter((c) => active === "All" || c.category === active);

  return (
    <Container id="Work">
      {/* Small intro: left edge lines up with the cards below. */}
      <div className="mb-10 md:-mt-16">
        <h1 className="max-w-3xl text-[28px] leading-[1.15] tracking-tight md:text-4xl">
          {intro.map(([word, accent], i) => (
            <Fragment key={i}>
              <motion.span
                className={`inline-block ${
                  accent ? "font-serif italic text-accent" : ""
                }`}
                initial={reduce ? false : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.06, ease: "easeOut" }}
              >
                {word}
              </motion.span>{" "}
            </Fragment>
          ))}
        </h1>
        <p className="pt-3 text-muted">Maynard Cortez, Pasig City.</p>
      </div>
      <h2 className="sr-only">Selected work</h2>
      <div className="mb-6 flex flex-wrap gap-3">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setActive(f)}
            aria-pressed={active === f}
            className={`rounded-sm border border-black px-4 py-2 text-sm uppercase ${
              active === f ? "bg-black text-white" : "bg-transparent text-black"
            }`}
          >
            {f}
          </button>
        ))}
      </div>
      {/* To change the work details, please go to: utils/ProjectInfo.ts */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
        {shown.map((card, index) => {
          const body = (
            <div className="flex h-full min-h-[240px] flex-col justify-between gap-6 rounded-sm border border-gray bg-[#FFFFFF] p-6 transition-[border-color,box-shadow] duration-300 hover:border-orange hover:shadow-[0_16px_36px_-16px_rgba(31,95,191,0.35)]">
              <div className="flex items-start justify-between gap-4">
                <p className="text-sm uppercase text-accent">{card.category}</p>
                <CardMotif category={card.category} />
              </div>
              <div>
                <p className="pb-2 text-2xl font-medium leading-tight">
                  {card.title}
                </p>
                <p className="text-base text-muted">{card.desc}</p>
                <p className="pt-4 text-sm uppercase text-muted">
                  {card.tools}
                </p>
              </div>
            </div>
          );
          return (
            <motion.div
              key={card.title}
              layout={!reduce}
              initial={reduce ? false : { opacity: 0, y: 40 }}
              animate={{
                opacity: 1,
                y: 0,
                transition: { duration: 0.5, delay: 0.15 + index * 0.08, ease: "easeOut" },
              }}
              exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.2 } }}
              whileHover={
                reduce ? undefined : { y: -6, transition: { duration: 0.2 } }
              }
            >
              {card.href ? (
                <a href={card.href} className="block h-full no-underline">
                  {body}
                </a>
              ) : (
                body
              )}
            </motion.div>
          );
        })}
        </AnimatePresence>
      </div>
    </Container>
  );
}
