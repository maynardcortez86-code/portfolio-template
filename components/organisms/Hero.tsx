import Container from "../atoms/Container";
import SitDownScroll from "../atoms/SitDownScroll";

export default function Hero() {
  return (
    <Container id={"Home"}>
      {/* Desktop: the hero stays pinned while you scroll and Maynard takes a seat. */}
      <div data-sit-track className="lg:-mt-20 lg:h-[170vh]">
        <div
          data-sit-pin
          className="flex flex-col items-center text-center lg:sticky lg:top-20 lg:h-[calc(100svh-5rem)] lg:justify-center"
        >
          <h1 className="max-w-4xl text-[40px] leading-[1.02] tracking-tight md:text-[48px] lg:text-[52px]">
            I edit{" "}
            <span className="font-serif italic text-accent">videos</span>,
            build{" "}
            <span className="font-serif italic text-accent">AI automations</span>,
            and find{" "}
            <span className="font-serif italic text-accent">leads</span> for
            businesses.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-snug text-muted md:text-lg">
            I&apos;m Maynard Cortez, based in Pasig City. Five years in video
            editing and scriptwriting. I also build automated workflows and
            lead-generation systems for companies.
          </p>
          <div className="mt-2 flex justify-center">
            <SitDownScroll />
          </div>
          <div className="relative z-10 -mt-16 flex flex-wrap justify-center gap-4">
            <a
              href="/#Work"
              className="rounded-sm bg-orange px-6 py-3 text-base font-medium text-white no-underline"
            >
              See selected work
            </a>
            <a
              href="/#About"
              className="rounded-sm border border-black px-6 py-3 text-base font-medium text-black no-underline"
            >
              About me
            </a>
          </div>
        </div>
      </div>
      <div className="mt-16 grid grid-cols-1 gap-4 border-t border-gray pt-6 text-sm uppercase text-muted md:grid-cols-3">
        <p className="text-sm text-muted">01 Video editing</p>
        <p className="text-sm text-muted">02 AI automation</p>
        <p className="text-sm text-muted">03 Lead generation</p>
      </div>
    </Container>
  );
}
