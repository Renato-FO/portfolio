import Image from "next/image";
import { ProjectVisual as Kind } from "@/content/types";

const PANEL_BG: Record<Kind, string> = {
  xbridge: "bg-[#E7E4DA] dark:bg-[#22221E]",
  devtools: "bg-[#DCDDD6] dark:bg-[#20211E]",
  codeassist: "bg-[#E9DDD3] dark:bg-[#26201C]",
  thot: "bg-[#E4E2DB] dark:bg-[#21211E]",
  bibliotheke: "bg-[#DFE2DA] dark:bg-[#1F221E]",
};

const shadow = "shadow-[0_24px_60px_-12px_rgba(0,0,0,0.25)]";

function WindowDots() {
  return (
    <div className="flex gap-1.5">
      {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => (
        <span key={c} className="h-2.5 w-2.5 rounded-full" style={{ background: c }} />
      ))}
    </div>
  );
}

function XBridge() {
  return (
    <div className={`relative aspect-[1585/669] w-[84%] overflow-hidden rounded-xl ${shadow}`}>
      <Image
        src="/projects/xbridge.png"
        alt="XBridge: interface do app com o controle virtual"
        fill
        sizes="(min-width: 1024px) 640px, 90vw"
        className="object-cover"
      />
    </div>
  );
}

function DevTools() {
  const rows: [string, string, string, string][] = [
    ["GET", "/Products?$top=20&$expand=Category", "200", "#7BD88F"],
    ["POST", "$batch · 3 sub-requests", "202", "#7BD88F"],
    ["GET", "/Orders(10248)", "404", "#FF6B6B"],
    ["GET", "/Customers?$filter=Country eq 'BR'", "200 · mock", "#FFB86B"],
    ["MERGE", "/Products(42)", "204", "#7BD88F"],
    ["GET", "/$metadata", "200", "#7BD88F"],
  ];
  return (
    <div className={`w-[82%] overflow-hidden rounded-xl bg-[#18181A] font-mono text-[11px] sm:text-xs ${shadow}`}>
      <div className="flex items-center gap-6 border-b border-white/10 px-4 py-3">
        <WindowDots />
        <span className="text-[#F2F1EC]">Network</span>
        <span className="text-[#77776F]">Components</span>
      </div>
      <div className="flex flex-wrap gap-2 px-4 pb-2 pt-3">
        {["Todas", "Batch", "GET", "Erro", "Mocked"].map((f, i) => (
          <span
            key={f}
            className={`rounded-md px-2.5 py-1 ${i === 0 ? "bg-[#FF7040] text-[#18181A]" : "bg-white/5 text-[#B5B4AD]"}`}
          >
            {f}
          </span>
        ))}
      </div>
      <ul className="pb-3">
        {rows.map(([m, url, status, color], i) => (
          <li key={url} className={`flex items-center gap-3 px-4 py-2.5 ${i === 1 ? "bg-white/5" : ""}`}>
            <span className="w-12 shrink-0 text-[#FF7040]">{m}</span>
            <span className="min-w-0 flex-1 truncate text-[#E6E5DF]">{url}</span>
            <span className="shrink-0" style={{ color }}>{status}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function CodeAssist() {
  const lines: [string, string][][] = [
    [["<mvc:View", "#FF7040"], [' xmlns:m="sap.m"', "#9CDCFE"]],
    [["  <m:Page", "#FF7040"], [' title="{i18n>title}"', "#CE9178"], [">", "#FF7040"]],
    [["    <m:Bu", "#FF7040"], ["|", "#F2F1EC"]],
    [],
    [],
    [],
    [["  </m:Page>", "#FF7040"]],
    [["</mvc:View>", "#FF7040"]],
  ];
  const items = [
    ["Button", "sap.m.Button"],
    ["BusyIndicator", "sap.m.BusyIndicator"],
    ["Bar", "sap.m.Bar"],
    ["Breadcrumbs", "sap.m.Breadcrumbs"],
  ];
  return (
    <div className={`relative w-[82%] overflow-hidden rounded-xl bg-[#1E1E1C] pb-6 font-mono text-[11px] sm:text-[13px] ${shadow}`}>
      <div className="flex items-center gap-6 px-4 py-3">
        <WindowDots />
        <span className="text-[#9A998F]">View1.view.xml</span>
      </div>
      <div className="space-y-1.5 px-4 pt-2">
        {lines.map((ln, i) => (
          <div key={i} className="flex h-5 whitespace-pre">
            <span className="w-7 shrink-0 text-[#55554F]">{i + 1}</span>
            {ln.map(([t, c]) => (
              <span key={t} style={{ color: c }}>{t}</span>
            ))}
          </div>
        ))}
      </div>
      <div className="absolute left-[22%] top-[38%] flex gap-2">
        <ul className="w-56 rounded-lg border border-white/10 bg-[#2A2A27] py-1.5 sm:w-64">
          {items.map(([a, b], i) => (
            <li key={a} className={`flex justify-between gap-3 px-3 py-1.5 ${i === 0 ? "bg-[#FF7040]/20" : ""}`}>
              <span className="text-[#F2F1EC]">{a}</span>
              <span className="truncate text-[10px] text-[#8C8B83] sm:text-[11px]">{b}</span>
            </li>
          ))}
        </ul>
        <div className="hidden w-48 rounded-lg border border-white/10 bg-[#2A2A27] p-3 lg:block">
          <p className="text-[#F2F1EC]">sap.m.Button</p>
          <p className="mt-1.5 font-sans text-[11px] leading-snug text-[#9A998F]">
            A control that enables the user to trigger an action.
          </p>
        </div>
      </div>
    </div>
  );
}

function Thot() {
  const bars = [10, 22, 38, 18, 46, 30, 12, 26, 52, 34, 16, 40, 24, 48, 20, 36, 14, 30, 44, 22, 12, 28, 40, 18, 34, 50, 26, 14, 38, 22, 30, 16, 44, 24, 12, 36];
  const lines: [string, string, string, boolean][] = [
    ["00:14:02", "Você", "Vamos começar pela pauta de hoje.", true],
    ["00:14:09", "Convidado", "Perfeito. O primeiro item é o cronograma.", false],
    ["00:14:21", "Convidado", "Podemos revisar as datas na semana que vem?", false],
    ["00:14:30", "Você", "Sim, envio um resumo depois da reunião.", true],
  ];
  return (
    <div className={`w-[80%] rounded-2xl bg-[#FBFAF7] p-5 text-[#141412] sm:p-7 ${shadow}`}>
      <p className="flex items-center gap-2 font-mono text-[11px] text-[#6C6A63]">
        <span className="h-2 w-2 animate-pulse rounded-full bg-[#E84A1C]" /> AO VIVO · 00:14:32
      </p>
      <div className="mt-4 flex h-14 items-center gap-[3px]" aria-hidden>
        {bars.map((h, i) => (
          <span
            key={i}
            className={`wave-bar w-1 rounded-full ${i > 24 ? "bg-[#C9C6BD]" : "bg-[#141412]"}`}
            style={{ height: h, animationDelay: `${(i % 9) * 120}ms` }}
          />
        ))}
      </div>
      <ul className="mt-4 space-y-3 text-xs sm:text-sm">
        {lines.map(([t, who, msg, me], i) => (
          <li key={i} className="flex gap-3">
            <span className="hidden shrink-0 font-mono text-[11px] leading-5 text-[#9A978E] sm:inline">{t}</span>
            <span className={`w-20 shrink-0 font-medium ${me ? "text-[#E84A1C]" : ""}`}>{who}</span>
            <span className="text-[#3A3935]">{msg}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Bibliotheke() {
  const books: [string, string, string, string, number][] = [
    ["Cálculo, Vol. 1", "James Stewart", "Ementa", "#2F4B3A", 100],
    ["Um Curso de Cálculo", "H. L. Guidorizzi", "92%", "#7A3B2E", 92],
    ["Cálculo A", "Flemming & Gonçalves", "81%", "#C99A3B", 81],
    ["Cálculo com Geometria Analítica", "L. Leithold", "74%", "#2E3F66", 74],
  ];
  return (
    <div className={`w-[76%] rounded-2xl bg-[#FBFAF7] p-5 text-[#141412] sm:p-7 ${shadow}`}>
      <p className="font-mono text-[11px] text-[#9A978E]">LIVROS RECOMENDADOS</p>
      <p className="mt-1 text-lg font-medium sm:text-xl">Cálculo I · 2026.1</p>
      <ul className="mt-5 space-y-4">
        {books.map(([title, author, label, color, pct], i) => (
          <li key={title} className="flex items-center gap-4">
            <span className="h-11 w-8 shrink-0 rounded-sm" style={{ background: color }} />
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-medium">{title}</span>
              <span className="block text-xs text-[#8A877E]">{author}</span>
            </span>
            <span className="hidden h-1 w-24 overflow-hidden rounded bg-[#141412]/10 sm:block">
              <span className={`block h-full ${i === 0 ? "bg-[#141412]" : "bg-[#E84A1C]"}`} style={{ width: `${pct}%` }} />
            </span>
            <span className="w-12 text-right font-mono text-[11px] text-[#6C6A63]">{label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

const VISUALS: Record<Kind, () => JSX.Element> = {
  xbridge: XBridge,
  devtools: DevTools,
  codeassist: CodeAssist,
  thot: Thot,
  bibliotheke: Bibliotheke,
};

/**
 * One project "slide": tinted background, a large outlined index number and
 * the mockup centered. Fills its parent, so it can sit inside the travelling
 * square (desktop) or a standalone framed panel (mobile).
 */
export function ProjectSlide({ kind, index }: { kind: Kind; index: string }) {
  const Visual = VISUALS[kind];
  return (
    <div className={`relative flex h-full w-full items-center justify-center overflow-hidden ${PANEL_BG[kind]}`}>
      <span
        aria-hidden
        className="pointer-events-none absolute -bottom-[0.12em] right-[4%] block font-serif text-[12rem] italic leading-none text-transparent sm:text-[18rem] [-webkit-text-stroke:1.5px_rgb(var(--ink)/0.22)]"
      >
        {index}
      </span>
      <span
        aria-hidden
        className="pointer-events-none absolute left-[8%] top-[10%] block h-2/3 w-2/3 rounded-full bg-accent/10 blur-3xl"
      />
      <div className="relative flex w-full justify-center">
        <Visual />
      </div>
    </div>
  );
}

/** Standalone framed panel, used by the stacked (mobile) project list. */
export default function ProjectVisual({ kind, index }: { kind: Kind; index: string }) {
  return (
    <div className="aspect-[760/520] w-full overflow-hidden rounded-3xl">
      <ProjectSlide kind={kind} index={index} />
    </div>
  );
}
