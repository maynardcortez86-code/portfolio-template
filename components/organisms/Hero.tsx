import Container from "../atoms/Container";

export default function Hero() {
  return (
    <Container id={"Home"}>
      <div aria-hidden className="ruler mb-12" />
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div>
          <h1 className="text-[44px] leading-[1.02] tracking-tight md:text-[64px] lg:text-[80px]">
            I tell{" "}
            <span className="font-serif italic text-accent">stories</span> on
            video, and I automate the work behind them.
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-snug text-muted">
            I&apos;m Maynard Cortez. Five years of video and scriptwriting, now
            building AI workflows that take over the repetitive parts of
            content work.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="/#Work"
              className="rounded-sm bg-orange px-6 py-3 text-base font-medium text-black no-underline"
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
        <div className="flex justify-center lg:justify-end">
          <img
            src="/brand/lockup-light.svg"
            alt="Maynard Cortez. Video editing and AI automation."
            className="w-full max-w-[520px]"
          />
        </div>
      </div>
      <div className="mt-16 grid grid-cols-1 gap-4 border-t border-gray pt-6 text-sm uppercase text-muted md:grid-cols-3">
        <p className="text-sm text-muted">01 Video editing</p>
        <p className="text-sm text-muted">02 Storytelling</p>
        <p className="text-sm text-muted">03 AI automation</p>
      </div>
    </Container>
  );
}
