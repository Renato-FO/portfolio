import { Content } from "@/content/types";

interface Props {
  about: Content["about"];
}

function List({ title, rows }: { title: string; rows: { title: string; detail: string }[] }) {
  return (
    <div>
      <p className="eyebrow">{title}</p>
      <ul className="mt-2">
        {rows.map((r) => (
          <li key={r.title} className="border-b hairline py-3.5">
            <p className="text-[15px] font-medium">{r.title}</p>
            <p className="text-[15px] text-muted">{r.detail}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function About({ about }: Props) {
  // Last word of the title is set in italic serif, e.g. "Da física ao *frontend.*"
  const words = about.title.split(" ");
  const last = words.pop();

  return (
    <section id="about" className="container-x grid gap-14 py-28 md:py-40 lg:grid-cols-12 lg:gap-24">
      <div data-reveal className="lg:col-span-5">
        <p className="eyebrow">03 — {about.eyebrow}</p>
        <h2 className="mt-6 text-5xl font-medium tracking-[-0.04em] md:text-[5.5rem] md:leading-none">
          {words.join(" ")}{" "}
          <span className="font-serif font-normal italic tracking-normal text-accent">{last}</span>
        </h2>
      </div>

      <div className="flex flex-col gap-14 lg:col-span-7">
        <div data-reveal className="space-y-5">
          {about.paragraphs.map((p, i) => (
            <p
              key={i}
              className={i === 0 ? "text-pretty text-xl leading-snug md:text-2xl" : "text-pretty leading-relaxed text-muted md:text-lg"}
            >
              {p}
            </p>
          ))}
        </div>
        <div data-reveal className="grid gap-12 sm:grid-cols-2 sm:gap-16">
          <List title={about.stackTitle} rows={about.stack.map((s) => ({ title: s.label, detail: s.items }))} />
          <List title={about.educationTitle} rows={about.education} />
        </div>
      </div>
    </section>
  );
}
