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

// Example map. Change the teams and tasks here.
const map = [
  { team: "Sales", auto: "Finding and sorting leads", human: "Talking to customers" },
  { team: "Marketing", auto: "Scheduling and reposting", human: "Ideas and stories" },
  { team: "Operations", auto: "Copying data between tools", human: "Solving problems" },
  { team: "Admin", auto: "Reminders and reports", human: "Making decisions" },
];

export default function Approach() {
  return (
    <div id="Approach" className="border-y border-gray px-4 py-14 md:py-32">
      <h2>How we work together</h2>
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
        {steps.map((s) => (
          <div key={s.n} className="border-t border-black pt-4">
            <p className="text-sm text-accent">{s.n}</p>
            <p className="pb-2 pt-3 font-tech text-xl">{s.title}</p>
            <p className="text-base text-muted">{s.text}</p>
          </div>
        ))}
      </div>

      <h3 className="max-w-3xl pb-8 pt-16 font-tech text-lg leading-snug md:pt-24 md:text-2xl">
        Automation takes the repetitive work. Your team keeps the work that matters.
      </h3>
      <div className="grid gap-6 md:gap-2">
        <div className="hidden grid-cols-[1fr_2fr_2fr] gap-2 text-sm text-muted md:grid">
          <span>Team</span>
          <span className="px-5">Automation does</span>
          <span className="px-5">People focus on</span>
        </div>
        {map.map((m) => (
          <div key={m.team} className="grid gap-2 md:grid-cols-[1fr_2fr_2fr]">
            <p className="self-center font-tech text-base">{m.team}</p>
            <p className="bg-orange px-5 py-4 text-white">
              <span className="block text-sm opacity-80 md:hidden">Automation does</span>
              {m.auto}
            </p>
            <p className="bg-[#FFFFFF] px-5 py-4">
              <span className="block text-sm text-muted md:hidden">People focus on</span>
              {m.human}
            </p>
          </div>
        ))}
      </div>
      <p className="pt-5 text-sm text-muted">
        An example map. Yours is built around your own teams.
      </p>
    </div>
  );
}
