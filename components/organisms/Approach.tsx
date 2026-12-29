import TeamMap from "./TeamMap";

const steps = [
  {
    n: "01",
    title: "Brief",
    text: "You tell me about your company or small business: who does what, and where the time goes.",
  },
  {
    n: "02",
    title: "Map",
    text: "I map everything inside the business: each team, the tools they use, and how work passes between them.",
  },
  {
    n: "03",
    title: "Automate",
    text: "Where the same task keeps repeating, automation takes it over. I check every output by hand first.",
  },
  {
    n: "04",
    title: "Focus",
    text: "Your people get their time back for the work that needs a human.",
  },
];

export default function Approach() {
  return (
    <div id="Approach" className="border-y border-gray px-4 py-14 md:py-32">
      <h2>How we work together</h2>
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
        {steps.map((s) => (
          <div key={s.n} className="border-t border-black pt-4">
            <p className={`text-sm ${s.n === "04" ? "text-white" : "text-accent"}`}>{s.n}</p>
            <p className="pb-2 pt-3 font-tech text-xl">{s.title}</p>
            <p className="text-base text-muted">{s.text}</p>
          </div>
        ))}
      </div>

      <h3 className="max-w-3xl pb-8 pt-16 font-tech text-lg leading-snug md:pt-24 md:text-2xl">
        Automation takes the repetitive work. Your team keeps the work that matters.
      </h3>
      <p className="-mt-5 pb-8 text-muted">Pick a team and watch its work get sorted.</p>
      <TeamMap />
      <p className="pt-5 text-sm text-muted">
        Examples only. Your map is built around your own teams.
      </p>
    </div>
  );
}
