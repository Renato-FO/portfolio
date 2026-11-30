import { Content, PROFILE } from "@/content/types";

export default function Footer({ footer }: { footer: Content["footer"] }) {
  return (
    <footer className="border-t hairline">
      <div className="container-x flex flex-col gap-3 py-7 sm:flex-row sm:items-center sm:justify-between">
        <p className="eyebrow">© {new Date().getFullYear()} {PROFILE.name}</p>
        <p className="eyebrow">{footer.built}</p>
        <a href="#top" className="eyebrow text-ink hover:text-accent transition-colors">
          {footer.top} ↑
        </a>
      </div>
    </footer>
  );
}
