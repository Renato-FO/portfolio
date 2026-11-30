import { Content } from "@/content/types";
import SectionHeader from "./SectionHeader";

interface Props {
  experience: Content["experience"];
}

export default function Experience({ experience }: Props) {
  return (
    <section id="experience" className="bg-ink text-bg">
      <div className="container-x py-28 md:py-40">
        <SectionHeader index="02" eyebrow={experience.eyebrow} title={experience.title} inverted />

        <dl className="mb-20 grid grid-cols-2 gap-x-6 gap-y-10 md:mb-24 lg:grid-cols-4">
          {experience.stats.map((s, i) => (
            <div key={s.label} data-reveal style={{ ["--delay" as string]: `${i * 90}ms` }}>
              <dt className="sr-only">{s.label}</dt>
              <dd className="font-serif text-6xl leading-none md:text-8xl">{s.value}</dd>
              <dd className="mt-2 text-sm text-bg/60 md:text-[15px]">{s.label}</dd>
            </div>
          ))}
        </dl>

        <ol>
          {experience.jobs.map((job) => (
            <li
              key={job.company}
              data-reveal
              className="grid gap-4 border-t border-bg/15 py-8 md:py-10 lg:grid-cols-12 lg:gap-12"
            >
              <p className="eyebrow text-bg/60 lg:col-span-2 lg:pt-3">{job.period}</p>
              <div className="lg:col-span-4">
                <h3 className="text-3xl font-medium tracking-[-0.03em] md:text-[2.5rem] md:leading-tight">
                  {job.company}
                </h3>
                <p className="mt-1 text-[15px] text-bg/60">{job.role}</p>
              </div>
              <ul className="space-y-2.5 lg:col-span-4">
                {job.points.map((p) => (
                  <li key={p} className="leading-relaxed text-bg/85">
                    {p}
                  </li>
                ))}
              </ul>
              <ul className="flex flex-wrap content-start gap-1.5 lg:col-span-2">
                {job.stack.map((s) => (
                  <li key={s} className="rounded-full border border-bg/25 px-3 py-1 font-mono text-xs text-bg/70">
                    {s}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
