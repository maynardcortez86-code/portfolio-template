import Container from "../atoms/Container";

const toolGroups = [
  { label: "Lead generation", items: ["Apollo", "Google Maps"] },
  { label: "Video", items: ["Premiere Pro", "DaVinci Resolve", "CapCut", "Canva"] },
  { label: "Automation", items: ["n8n", "Zapier", "Make"] },
];

const featured = ["Apollo", "Premiere Pro", "n8n"];

export default function About() {
  return (
    <Container id={"About"}>
      <h2>About me</h2>
      <div className="grid items-start gap-10 md:grid-cols-2">
        {/* Raised photo: deep shadow, light blue chrome rim, and a soft gloss on top. */}
        <div className="photo-pop w-full max-w-md">
          <div className="photo-rim chamfer">
            <div className="relative aspect-[3/4] w-full overflow-hidden chamfer">
              <img
                src="/brand/image.jpg"
                alt="Portrait of Maynard Cortez"
                className="absolute inset-0 h-full w-full object-cover object-top"
              />
              <div aria-hidden="true" className="photo-gloss absolute inset-0" />
            </div>
          </div>
        </div>
        <div>
          <p className="font-tech text-xl leading-snug lg:text-2xl">
            Your next customers are already out there. I help you find them,
            win their attention, and keep them coming back.
          </p>
          <p className="pt-5 text-lg leading-snug text-muted lg:text-xl">
            I&apos;m Maynard, a digital marketer from Pasig City, Philippines. I
            build lead lists of the companies that fit your business, so your
            team knows exactly who to talk to. With five years of video editing
            and scriptwriting behind me, I turn your story into videos built
            to hold attention. Then I put the repetitive work on autopilot with
            n8n, so you can spend your time on the people who matter.
          </p>
          <p className="pb-3 pt-10 text-sm uppercase text-muted">
            Tools I use
          </p>
          <p className="pb-4 text-sm text-muted">
            <span className="btn3d btn3d-blue mr-2 inline-block h-3.5 w-3.5 align-middle [--up:2px]" style={{ borderRadius: 3 }} />
            Highly recommended
          </p>
          <div className="flex flex-col gap-4">
            {toolGroups.map((g) => (
              <div key={g.label}>
                <p className="pb-2 text-sm text-muted">{g.label}</p>
                <ul className="flex flex-wrap gap-x-3 gap-y-1 [perspective:600px]">
                  {g.items.map((t) => (
                    <li
                      key={t}
                      className={`btn3d px-4 py-1.5 text-sm [--up:4px] ${
                        featured.includes(t) ? "btn3d-blue font-medium" : ""
                      }`}
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Container>
  );
}
