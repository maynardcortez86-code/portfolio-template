// One simple graphic per card. It rests until the card is hovered (see globals.css).
function VideoArt() {
  return (
    <svg viewBox="0 0 320 200" className="h-full w-full" aria-hidden="true">
      <rect x="40" y="86" width="150" height="28" rx="4" fill="#4C8AE0" />
      <rect x="198" y="86" width="82" height="28" rx="4" fill="#F6F8FB" opacity="0.28" />
      <g className="art-playhead">
        <rect x="139" y="60" width="2" height="80" fill="#F6F8FB" />
        <circle cx="140" cy="60" r="6" fill="#F6F8FB" />
      </g>
    </svg>
  );
}

function AutomationArt() {
  return (
    <svg viewBox="0 0 320 200" className="h-full w-full" aria-hidden="true">
      <path d="M70 100 H250" stroke="#F6F8FB" strokeOpacity="0.45" strokeWidth="2" />
      <circle cx="70" cy="100" r="16" fill="#F6F8FB" />
      <circle cx="160" cy="100" r="26" fill="#14233B" />
      <circle cx="250" cy="100" r="16" fill="#F6F8FB" />
      <circle cx="70" cy="100" r="6" fill="#1F5FBF" className="art-signal" />
    </svg>
  );
}

function LeadsArt() {
  return (
    <svg viewBox="0 0 320 200" className="h-full w-full" aria-hidden="true">
      {[52, 88, 124].map((y, i) => (
        <g key={y} className={i === 1 ? "art-lead" : ""}>
          <rect x="70" y={y} width="180" height="26" rx="4" fill={i === 1 ? "#1F5FBF" : "#FFFFFF"} />
          <circle cx="86" cy={y + 13} r="5" fill={i === 1 ? "#F6F8FB" : "#B9C8DE"} />
          <rect x="100" y={y + 10} width={i === 1 ? 110 : 80} height="6" rx="3" fill={i === 1 ? "#F6F8FB" : "#B9C8DE"} />
        </g>
      ))}
    </svg>
  );
}

const services = [
  {
    title: "Video editing",
    text: "Scripted, cut and captioned.",
    panel: "bg-[#14233B]",
    Art: VideoArt,
  },
  {
    title: "AI automation",
    text: "Repetitive work, handled for you.",
    panel: "bg-[#1F5FBF]",
    Art: AutomationArt,
  },
  {
    title: "Lead generation",
    text: "The right companies, in one clean list.",
    panel: "bg-[#D9E5F6]",
    Art: LeadsArt,
  },
];

export default function Services() {
  return (
    // Plain CSS movement here, so the top of the page never waits for scripts.
    <div id="Services" className="border-b border-gray px-4 py-14 md:py-32">
      {/* Small intro: left edge lines up with the cards below. */}
      <h1 className="rise mb-10 max-w-4xl text-[32px] leading-[1.1] tracking-tight md:-mt-14 md:mb-14 md:text-5xl">
        I edit videos, build AI automations, and find leads for{" "}
        <span className="font-serif italic text-accent">businesses.</span>
      </h1>
      <h2 className="sr-only">Services</h2>
      <div className="grid gap-6 md:grid-cols-3">
        {services.map(({ title, text, panel, Art }, i) => (
          <div
            key={title}
            className="art-card rise"
            style={{ animationDelay: `${0.15 + i * 0.12}s` }}
          >
            <div className={`aspect-[4/3] overflow-hidden rounded-lg ${panel}`}>
              <Art />
            </div>
            <h3 className="pb-1 pt-5 text-2xl leading-tight">{title}</h3>
            <p className="text-muted">{text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
