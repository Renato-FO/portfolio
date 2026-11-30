import { useEffect, useState } from "react";
import { Content, PROFILE } from "@/content/types";

interface Props {
  nav: Content["nav"];
  onSwitchLocale: () => void;
}

export default function Nav({ nav, onSwitchLocale }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "#work", label: nav.work },
    { href: "#experience", label: nav.experience },
    { href: "#about", label: nav.about },
    { href: "#contact", label: nav.contact },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        scrolled || open ? "bg-bg/85 backdrop-blur-md border-b hairline" : "border-b border-transparent"
      }`}
    >
      <nav className="container-x flex h-16 items-center justify-between">
        <a href="#top" className="font-serif text-2xl leading-none" aria-label={PROFILE.name}>
          Renato<span className="text-accent">.</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="link-underline text-sm text-muted hover:text-ink transition-colors">
              {l.label}
            </a>
          ))}
          <span className="h-4 w-px bg-line/20" aria-hidden />
          <button
            type="button"
            onClick={onSwitchLocale}
            className="font-mono text-xs tracking-widest text-muted hover:text-ink transition-colors"
          >
            {nav.switchLocale}
          </button>
          <a
            href={PROFILE.resume}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-ink/80 px-4 py-1.5 text-sm hover:bg-ink hover:text-bg transition-colors"
          >
            {nav.resume}
          </a>
        </div>

        <button
          type="button"
          className="md:hidden -mr-2 p-2"
          aria-label="Menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span className={`block h-px w-6 bg-ink transition-transform ${open ? "translate-y-[3px] rotate-45" : ""}`} />
          <span className={`mt-1.5 block h-px w-6 bg-ink transition-transform ${open ? "-translate-y-[4px] -rotate-45" : ""}`} />
        </button>
      </nav>

      {open && (
        <div className="container-x pb-6 md:hidden">
          <ul className="flex flex-col gap-1 border-t hairline pt-4">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)} className="block py-2 font-serif text-3xl">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex items-center gap-4">
            <a href={PROFILE.resume} target="_blank" rel="noreferrer" className="rounded-full border border-ink px-4 py-1.5 text-sm">
              {nav.resume}
            </a>
            <button type="button" onClick={onSwitchLocale} className="font-mono text-xs tracking-widest text-muted">
              {nav.switchLocale}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
