import { useEffect, useRef } from "react";
import { Content, Project } from "@/content/types";
import ProjectVisual, { ProjectSlide } from "./ProjectVisual";
import SectionHeader from "./SectionHeader";

interface Props {
  work: Content["work"];
}

const pad = (i: number) => String(i + 1).padStart(2, "0");
const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));
const easeInOut = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

/** Share of each project's scroll segment where the square rests before travelling. */
const HOLD = 0.2;
/** Scroll distance (in vh) per project transition. */
const STEP_VH = 50;

function ProjectText({ p, n, work }: { p: Project; n: string; work: Content["work"] }) {
  return (
    <div className="flex flex-col gap-5">
      <p className="flex gap-4 eyebrow">
        <span className="text-accent">{n}</span>
        {p.kind}
      </p>
      <h3 className="text-4xl font-medium tracking-[-0.03em] md:text-[3.5rem] md:leading-[1.05]">{p.name}</h3>
      <p className="font-serif text-2xl italic leading-tight text-muted md:text-[1.75rem]">{p.tagline}</p>
      <p className="text-pretty leading-relaxed text-muted md:text-[17px]">{p.description}</p>
      <ul className="space-y-2.5">
        {p.highlights.map((h) => (
          <li key={h} className="flex gap-3 text-[15px] leading-normal">
            <span className="text-accent" aria-hidden>—</span>
            <span>{h}</span>
          </li>
        ))}
      </ul>
      <ul className="flex flex-wrap gap-2">
        {p.stack.map((s) => (
          <li key={s} className="rounded-full border hairline px-3 py-1.5 font-mono text-xs text-muted">
            {s}
          </li>
        ))}
      </ul>
      {p.repo ? (
        <a href={p.repo} target="_blank" rel="noreferrer" className="link-underline self-start">
          {work.code} ↗
        </a>
      ) : (
        <span className="text-muted">{work.private}</span>
      )}
    </div>
  );
}

/**
 * Desktop: one square pinned to the viewport. While scrolling, it rests on one
 * side, then travels to the other side carrying the next project inside it;
 * the current project's text sits on the opposite side.
 *
 * Performance: no React state per frame. A rAF loop eases a displayed
 * progress toward the scroll progress (inertia, so wheel steps glide) and
 * writes only transform/opacity straight to the DOM.
 */
function PinnedProjects({ work }: Props) {
  const projects = work.projects;
  const last = projects.length - 1;
  const track = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const square = useRef<HTMLDivElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const counter = useRef<HTMLSpanElement>(null);
  const texts = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let target = 0;
    let shown = -1;
    let frame = 0;
    let travelPx = 0;
    let lastActive = -1;

    const measure = () => {
      const el = stage.current;
      // stage is the padded container; the square spans 54% of its content box
      if (el) travelPx = (el.clientWidth - 96) * 0.46;
    };

    const readScroll = () => {
      const el = track.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      target = total > 0 ? clamp(-rect.top / total) * last : 0;
    };

    const render = (p: number) => {
      const i = Math.min(last, Math.floor(p));
      const travel = i >= last ? 0 : easeInOut(clamp((p - i - HOLD) / (1 - HOLD)));
      const pos = i + travel;
      const x = i % 2 === 0 ? travel : 1 - travel;
      const active = Math.round(pos);

      if (square.current) square.current.style.transform = `translate3d(${(x * travelPx).toFixed(2)}px,0,0)`;
      if (strip.current) strip.current.style.transform = `translate3d(0,${(-pos * 100).toFixed(3)}%,0)`;
      if (bar.current) bar.current.style.transform = `scaleX(${(pos / last).toFixed(4)})`;

      texts.current.forEach((t, k) => {
        if (!t) return;
        const d = pos - k;
        const o = clamp(1 - Math.abs(d) * 2.4);
        t.style.opacity = o.toFixed(3);
        t.style.transform = `translate3d(0,calc(-50% + ${(-d * 48).toFixed(1)}px),0)`;
        t.style.visibility = o < 0.01 ? "hidden" : "visible";
      });

      if (active !== lastActive) {
        lastActive = active;
        texts.current.forEach((t, k) => {
          if (!t) return;
          t.style.pointerEvents = k === active ? "auto" : "none";
          t.setAttribute("aria-hidden", String(k !== active));
        });
        if (counter.current) counter.current.textContent = pad(active);
      }
    };

    const tick = () => {
      frame = 0;
      const diff = target - shown;
      shown = reduce || shown < 0 || Math.abs(diff) < 0.0005 ? target : shown + diff * 0.14;
      render(shown);
      if (shown !== target) frame = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      readScroll();
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const onResize = () => {
      measure();
      onScroll();
    };

    measure();
    readScroll();
    tick();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [last]);

  return (
    <div ref={track} className="relative hidden lg:block" style={{ height: `calc(100vh + ${last * STEP_VH}vh)` }}>
      <div className="sticky top-0 flex h-screen items-center">
        <div ref={stage} className="container-x relative h-[min(72vh,620px)]">
          {/* Texts: each one lives on the side opposite to where its project rests */}
          {projects.map((p, k) => (
            <div
              key={p.id}
              ref={(el) => {
                texts.current[k] = el;
              }}
              aria-hidden={k !== 0}
              className={`absolute top-1/2 w-[38%] will-change-transform ${k % 2 === 0 ? "right-12" : "left-12"}`}
              style={{ opacity: k === 0 ? 1 : 0, transform: "translateY(-50%)", pointerEvents: k === 0 ? "auto" : "none" }}
            >
              <ProjectText p={p} n={pad(k)} work={work} />
            </div>
          ))}

          {/* The travelling square */}
          <div
            ref={square}
            className="absolute inset-y-0 left-12 w-[calc((100%-6rem)*0.54)] overflow-hidden rounded-3xl shadow-[0_40px_80px_-30px_rgba(0,0,0,0.35)] will-change-transform"
          >
            <div ref={strip} className="flex h-full flex-col will-change-transform">
              {projects.map((p, k) => (
                <div key={p.id} className="h-full w-full shrink-0">
                  <ProjectSlide kind={p.visual} index={pad(k)} />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Progress */}
        <div className="container-x pointer-events-none absolute inset-x-0 bottom-8 flex items-center gap-4">
          <span ref={counter} className="eyebrow text-ink">{pad(0)}</span>
          <span className="relative h-px flex-1 overflow-hidden bg-line/15">
            <span ref={bar} className="absolute inset-0 origin-left bg-ink" style={{ transform: "scaleX(0)" }} />
          </span>
          <span className="eyebrow">{pad(last)}</span>
        </div>
      </div>
    </div>
  );
}

/** Mobile / tablet: simple stacked list. */
function StackedProjects({ work }: Props) {
  return (
    <div className="lg:hidden">
      {work.projects.map((p, i) => (
        <article key={p.id} className="grid gap-8 border-t hairline pb-24 pt-8">
          <div data-reveal className="min-w-0">
            <ProjectVisual kind={p.visual} index={pad(i)} />
          </div>
          <div data-reveal className="min-w-0">
            <ProjectText p={p} n={pad(i)} work={work} />
          </div>
        </article>
      ))}
    </div>
  );
}

export default function Work({ work }: Props) {
  return (
    <section id="work" className="pt-28 md:pt-40">
      <div className="container-x">
        <SectionHeader index="01" eyebrow={work.eyebrow} title={work.title}>
          <p className="max-w-sm text-pretty text-lg leading-relaxed text-muted">{work.intro}</p>
        </SectionHeader>
      </div>
      <PinnedProjects work={work} />
      <div className="container-x">
        <StackedProjects work={work} />
      </div>
    </section>
  );
}
