import { ReactNode } from "react";

interface Props {
  index: string;
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
  inverted?: boolean;
}

export default function SectionHeader({ index, eyebrow, title, children, inverted }: Props) {
  return (
    <header
      data-reveal
      className="mb-16 flex flex-col gap-8 md:mb-24 md:flex-row md:items-end md:justify-between"
    >
      <div className="flex flex-col gap-6">
        <p className={`eyebrow ${inverted ? "text-bg/60" : ""}`}>
          {index} — {eyebrow}
        </p>
        <h2 className="text-5xl font-medium tracking-[-0.04em] md:text-[5.5rem] md:leading-none">{title}</h2>
      </div>
      {children}
    </header>
  );
}
