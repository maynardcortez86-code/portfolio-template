"use client";
import { useEffect, useRef, useState } from "react";
import { LayoutGroup, motion, useInView, useReducedMotion } from "framer-motion";

// Pick a team, then watch its work sort itself. Change teams and tasks here.
// auto = tasks automation takes. human = tasks that stay with people.
const teams = [
  {
    name: "Sales",
    auto: ["Find new leads", "Sort the list", "Log every contact"],
    human: ["Call the right people", "Build trust", "Close the deal"],
  },
  {
    name: "Marketing",
    auto: ["Schedule posts", "Resize for each platform", "Collect the numbers"],
    human: ["Find the story", "Shape the campaign", "Approve the final cut"],
  },
  {
    name: "Customer support",
    auto: ["Answer common questions", "Send updates", "Route each message"],
    human: ["Handle hard cases", "Calm an upset customer", "Improve the service"],
  },
  {
    name: "HR",
    auto: ["Organize resumes", "Schedule interviews", "Send reminders"],
    human: ["Interview people", "Choose who fits", "Look after the team"],
  },
  {
    name: "Operations",
    auto: ["Copy data between tools", "Build the weekly report", "Flag what is late"],
    human: ["Solve problems", "Plan ahead", "Make the call"],
  },
];

type Task = { label: string; auto: boolean };

export default function TeamMap() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.5 });
  const [active, setActive] = useState(0);
  const [sorted, setSorted] = useState(false);
  const team = teams[active];

  useEffect(() => {
    if (!seen) return;
    if (reduce) {
      setSorted(true);
      return;
    }
    setSorted(false);
    const t = setTimeout(() => setSorted(true), 900);
    return () => clearTimeout(t);
  }, [active, seen, reduce]);

  // Mixed order for the pile: automation and human tasks take turns.
  const pile: Task[] = team.auto.flatMap((a, i) => [
    { label: team.human[i], auto: false },
    { label: a, auto: true },
  ]);

  const chip = (t: Task) => (
    <motion.li
      key={t.label}
      layoutId={reduce ? undefined : t.label}
      transition={{ type: "spring", stiffness: 210, damping: 26 }}
      className={`px-4 py-3 transition-colors duration-500 ${
        sorted
          ? t.auto
            ? "bg-orange text-white"
            : "bg-[#FADADD] text-black"
          : "bg-[#D3E4F6] text-black"
      }`}
    >
      {t.label}
    </motion.li>
  );

  return (
    <div ref={ref} className="grid gap-6 lg:grid-cols-[260px_1fr]">
      <div className="flex flex-wrap content-start gap-2 lg:flex-col" role="group" aria-label="Choose a team">
        {teams.map((t, i) => (
          <button
            key={t.name}
            onClick={() => setActive(i)}
            aria-pressed={i === active}
            className={`border px-4 py-3 text-left font-tech text-sm transition-colors ${
              i === active
                ? "border-black bg-black text-white"
                : "border-black bg-[#FFFFFF]/60 hover:bg-[#FFFFFF]"
            }`}
          >
            {t.name}
          </button>
        ))}
      </div>

      <div className="chamfer min-h-[420px] bg-[#FFFFFF]/80 p-5 md:min-h-[330px] md:p-8" aria-live="polite">
        <LayoutGroup key={team.name}>
          {sorted ? (
            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <p className="pb-3 font-tech text-sm">Automation takes</p>
                <ul className="grid gap-2">{pile.filter((t) => t.auto).map(chip)}</ul>
              </div>
              <div>
                <p className="pb-3 font-tech text-sm text-red">Your people keep</p>
                <ul className="grid gap-2">{pile.filter((t) => !t.auto).map(chip)}</ul>
              </div>
            </div>
          ) : (
            <div>
              <p className="pb-3 font-tech text-sm">Everything on their plate</p>
              <ul className="flex flex-wrap gap-2">{pile.map(chip)}</ul>
            </div>
          )}
        </LayoutGroup>
      </div>
    </div>
  );
}
