"use client";
import { useState } from "react";
import Container from "../atoms/Container";
import { cards } from "@/utils/ProjectInfo";

const filters = ["All", "Video", "Story", "Automation"] as const;

export default function Projects() {
  const [active, setActive] = useState<(typeof filters)[number]>("All");
  const shown = cards.filter((c) => active === "All" || c.category === active);

  return (
    <Container id="Work">
      {/* Small intro: left edge lines up with the cards below. */}
      <div className="mb-10 md:-mt-16">
        <h1 className="max-w-3xl text-[28px] leading-[1.15] tracking-tight md:text-4xl">
          I edit{" "}
          <span className="font-serif italic text-accent">videos</span>, build{" "}
          <span className="font-serif italic text-accent">AI automations</span>,
          and find <span className="font-serif italic text-accent">leads</span>{" "}
          for businesses.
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
        {shown.map((card, index) => {
          const body = (
            <div className="flex h-full min-h-[220px] flex-col justify-between rounded-sm border border-gray bg-[#FFFFFF] p-6">
              <p className="text-sm uppercase text-accent">{card.category}</p>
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
          return card.href ? (
            <a key={index} href={card.href} className="no-underline">
              {body}
            </a>
          ) : (
            <div key={index}>{body}</div>
          );
        })}
      </div>
    </Container>
  );
}
