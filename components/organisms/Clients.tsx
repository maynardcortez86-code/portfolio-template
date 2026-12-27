"use client";
import { useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

// One entry per type of client. Change the text here.
// photo: a file in public/looks. focus: which part of the photo stays in view when it is cropped.
const clients = [
  {
    name: "Business",
    who: "Corporate teams, coaching firms, real estate, HR and recruitment.",
    photo: "business",
    focus: "60% 6%",
    offers: ["A checked list of companies that fit", "Company stories and explainers", "Follow-ups and reports on autopilot"],
  },
  {
    name: "Beauty and wellness",
    who: "Salons, clinics, spas and online beauty shops.",
    photo: "wellness",
    focus: "50% 20%",
    offers: ["Shops and clinics that fit your offer", "Before and after videos, captioned", "Bookings, reminders and follow-ups sent"],
  },
  {
    name: "Beauty and wellness",
    who: "Salons, spas, clinics, skincare brands and online shops.",
    photo: "beauty",
    focus: "50% 40%",
    offers: ["Partners and group bookings near you", "Treatment and product videos, captioned", "Bookings, reminders and follow-ups"],
  },
  {
    name: "Industry",
    who: "Manufacturers, suppliers, maintenance teams and auto shops.",
    photo: "industry",
    focus: "50% 6%",
    offers: ["Companies that need your service", "Product and service explainers", "Inquiries sorted, reminders sent"],
  },
  {
    name: "Blogs and creators",
    who: "Bloggers, vloggers and small brands.",
    photo: "creator",
    focus: "48% 6%",
    offers: ["Brands and sponsors to pitch", "Long videos cut into captioned shorts", "Posts scheduled to every channel"],
  },
  {
    name: "Gaming",
    who: "Streamers, esports teams and gaming communities.",
    photo: "gaming",
    focus: "66% 10%",
    offers: ["Sponsors that back gaming", "Stream highlights and montages", "New clips shared with your community"],
  },
  {
    name: "Sports",
    who: "Clubs, leagues, gyms and teams.",
    photo: "sports",
    focus: "40% 4%",
    offers: ["Appointments with sponsors and new members", "Game highlights and player features", "Bookings, schedules and reminders"],
  },
];
const labels = ["Leads", "Video", "Automation"];
const photos = clients.map((x) => x.photo);

export default function Clients() {
  const [active, setActive] = useState(0);
  const c = clients[active];
  // The navy panel slides in on a slant and straightens as you scroll to it.
  const box = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: box, offset: ["start end", "start 0.25"] });
  const slant = useTransform(scrollYProgress, [0, 1], [220, 0]);
  const clipPath = useTransform(slant, (v) => `polygon(0 ${v}px, 100% 0, 100% 100%, 0 100%)`);
  return (
    <motion.div
      ref={box}
      id="Clients"
      style={still ? undefined : { clipPath }}
      className="relative bg-black px-4 pb-14 pt-24 md:pb-32 md:pt-40"
    >
      <h2 className="text-white">Who I work with</h2>
      <div className="-mt-2 mb-6 flex flex-wrap gap-2" role="group" aria-label="Choose a type of client">
        {clients.map((x, i) => (
          <button
            key={x.name}
            onClick={() => setActive(i)}
            aria-pressed={i === active}
            className={`border px-4 py-3 font-tech text-sm transition-colors ${
              i === active ? "border-orange bg-orange text-white" : "border-[#5F7FAE] text-white hover:border-white"
            }`}
          >
            {x.name}
          </button>
        ))}
      </div>
      <div className="chamfer grid bg-[#123463] lg:grid-cols-[1.5fr_1fr]">
        {/* All photos stay loaded, so switching is a clean fade. */}
        <div className="relative aspect-[4/3] overflow-hidden bg-[#1B2430] md:aspect-[16/9] lg:aspect-auto lg:min-h-[520px]">
          {photos.map((p) => (
            <img
              key={p}
              src={`/looks/${p}.jpg`}
              alt={p === c.photo ? "Maynard Cortez" : ""}
              style={{ objectPosition: clients.find((x) => x.photo === p)?.focus }}
              className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-700 ease-out motion-reduce:transition-none ${
                p === c.photo ? "scale-100 opacity-100" : "scale-105 opacity-0"
              }`}
            />
          ))}
        </div>
        <div className="flex flex-col justify-center p-6 md:p-10" aria-live="polite">
          <h3 className="pb-3 text-white font-tech text-xl md:text-2xl">{c.name}</h3>
          <p className="pb-8 text-[#C3D6EE]">{c.who}</p>
          <dl className="grid gap-5">
            {c.offers.map((o, i) => (
              <div key={labels[i]} className="border-t border-[#3B5C8C] pt-4">
                <dt className="pb-1 text-sm text-[#8CC4FF]">{labels[i]}</dt>
                <dd className="text-lg leading-snug text-white">{o}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </motion.div>
  );
}
