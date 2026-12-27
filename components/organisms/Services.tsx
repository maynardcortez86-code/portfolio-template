import ChromeStage from "../atoms/ChromeStage";

// In order of priority: the first card is the largest.
const services = [
  {
    title: "Lead generation",
    text: "I find the companies that fit your business and hand you one clean, checked list.",
    kind: 2 as const,
  },
  {
    title: "Video editing",
    text: "Scripted, cut and captioned.",
    kind: 0 as const,
  },
  {
    title: "n8n automation",
    text: "The next step: put the repetitive work on autopilot.",
    kind: 1 as const,
  },
];

export default function Services() {
  return (
    // Plain CSS entrance here, so the top of the page never waits for scripts.
    <div id="Services" className="px-4 py-14 md:py-32">
      {/* Small intro: left edge lines up with the cards below. */}
      <h1 className="rise mb-10 max-w-5xl font-tech text-[25px] leading-[1.3] md:-mt-14 md:mb-14 md:text-[40px]">
        I find leads for businesses, edit videos, and automate the work in between.
      </h1>
      <h2 className="sr-only">Services</h2>
      <div className="grid gap-5 md:grid-cols-[1.7fr_1.15fr_1fr]">
        {services.map(({ title, text, kind }, i) => (
          <div key={title} className="rise" style={{ animationDelay: `${0.15 + i * 0.12}s` }}>
            <div className="chamfer h-[300px] bg-[#CFE5FB] md:h-[400px] lg:h-[460px]">
              <ChromeStage kind={kind} />
            </div>
            <h3 className="pb-2 pt-5 font-tech text-lg leading-tight">{title}</h3>
            <p className="max-w-md text-muted">{text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
