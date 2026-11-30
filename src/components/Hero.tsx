import { Content } from "@/content/types";

interface Props {
  hero: Content["hero"];
}

function Rise({ text, delay = 0 }: { text: string; delay?: number }) {
  return (
    <span className="rise block overflow-hidden pb-[0.08em]">
      <span style={{ ["--delay" as string]: `${delay}ms` }}>{text}</span>
    </span>
  );
}

export default function Hero({ hero }: Props) {
  return (
    <section id="top" className="relative flex min-h-[100svh] flex-col overflow-hidden pt-16">
      {/* Background parallax layers */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div
          data-speed="0.35"
          className="absolute -right-[18vw] top-[8vh] h-[70vw] w-[70vw] max-h-[900px] max-w-[900px] rounded-full bg-accent/[0.09] blur-3xl"
        />
        <div
          data-speed="-0.2"
          className="absolute -left-[10vw] bottom-[-20vh] h-[45vw] w-[45vw] rounded-full border hairline"
        />
        <div
          data-speed="-0.35"
          className="absolute right-[12vw] top-[22vh] hidden font-serif text-[22vw] italic leading-none text-ink/[0.035] md:block"
        >
          &lt;/&gt;
        </div>
      </div>

      <div className="container-x relative flex flex-1 flex-col justify-center py-16">
        <div data-speed="-0.12">
          <p className="fade-in mb-10 inline-flex items-center gap-3 eyebrow" style={{ ["--delay" as string]: "100ms" }}>
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            {hero.status}
          </p>

          <h1 className="text-[17vw] font-medium leading-[0.86] tracking-[-0.05em] sm:text-[14vw] lg:text-[10.5vw] 2xl:text-[11.5rem]">
            <Rise text="Renato" delay={150} />
            <span className="flex flex-col lg:flex-row lg:items-baseline lg:gap-[0.22em]">
              <Rise text="Ordonho" delay={280} />
              <span className="rise block overflow-hidden pt-[0.1em] font-serif text-[0.5em] font-normal italic leading-none tracking-normal text-accent lg:pt-0 lg:text-[0.43em]">
                <span style={{ ["--delay" as string]: "520ms" }}>fullstack</span>
              </span>
            </span>
          </h1>
        </div>

        <div
          data-speed="0.08"
          className="mt-12 grid gap-10 md:mt-16 md:grid-cols-12 md:items-end"
        >
          <p
            className="fade-in text-pretty text-lg leading-relaxed text-muted md:col-span-6 md:text-xl"
            style={{ ["--delay" as string]: "700ms" }}
          >
            <span className="text-ink">{hero.role}.</span> {hero.lead}
          </p>
          <div
            className="fade-in flex flex-wrap items-center gap-4 md:col-span-6 md:justify-end"
            style={{ ["--delay" as string]: "850ms" }}
          >
            <a
              href="#work"
              className="group inline-flex items-center gap-3 rounded-full bg-ink px-6 py-3 text-bg transition-colors hover:bg-accent"
            >
              {hero.ctaWork}
              <span className="transition-transform group-hover:translate-y-0.5">↓</span>
            </a>
            <a href="#contact" className="link-underline py-3 text-ink">
              {hero.ctaContact} →
            </a>
          </div>
        </div>
      </div>

      <div className="container-x relative flex items-end justify-between pb-8">
        <span className="eyebrow">{hero.location}</span>
        <span className="flex items-center gap-3 eyebrow">
          {hero.scroll}
          <span className="relative block h-10 w-px overflow-hidden bg-line/15">
            <span className="scroll-cue absolute inset-0 bg-ink" />
          </span>
        </span>
      </div>
    </section>
  );
}
