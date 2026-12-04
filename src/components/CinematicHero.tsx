import { useEffect, useRef, useState } from "react";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { services } from "@/data/services";
import { philosophy } from "@/data/experience";
import { CHAPTERS, storyPosition } from "@/lib/story";
import LinkButton from "./LinkButton";

const chapters = [
  {
    label: "Noise",
    title: ["Abhinav", "Elaveni"],
    lead: `${profile.title}. Most work starts as a vague requirement; I turn it into software people use.`,
    lines: [],
    tags: projects.map((p) => p.title),
  },
  {
    label: "Core",
    title: ["Finding", "the core"],
    lead: profile.strengths[0] + ".",
    lines: philosophy.map((p) => p.title),
    tags: ["React", "Node.js", "PHP", "CodeIgniter", "MySQL", "MongoDB"],
  },
  {
    label: "Whole",
    title: ["Making it", "whole"],
    lead: "A working whole first, then the polish.",
    lines: services.map((s) => s.title),
    tags: ["Web apps", "Business tools", "Automation"],
  },
  {
    label: "Live",
    title: ["Letting it", "live"],
    lead: "Work that went out into the world.",
    lines: projects.map((p) => `${p.title}: ${p.category}`),
    tags: projects.map((p) => p.year + " " + p.status),
  },
];

/** The pinned story: one screen whose chapters cross-fade while the 3D scene changes shape. */
export default function CinematicHero() {
  const refs = useRef<(HTMLDivElement | null)[]>([]);
  const railRef = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const update = () => {
      const { position, past } = storyPosition();
      refs.current.forEach((el, i) => {
        if (!el) return;
        const shown = Math.min(1, Math.max(0, 1.45 - Math.abs(position - i) * 3));
        el.style.opacity = String(shown);
        el.style.transform = `translateY(${(i - position) * 40}px)`;
        el.style.pointerEvents = shown > 0.5 ? "auto" : "none";
      });
      if (railRef.current) railRef.current.style.opacity = String(1 - past);
      setActive(Math.round(position));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <section id="home" aria-label="Introduction" style={{ height: `${CHAPTERS * 120}svh` }}>
      <div className="sticky top-0 h-svh overflow-hidden">
        {/* Shade behind the copy so bright beads never wash out the text. */}
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-linear-to-r from-background/85 via-background/40 via-35% to-transparent to-60%" />
        {chapters.map((c, i) => {
          const Title = i === 0 ? "h1" : "h2";
          return (
            <div
              key={c.label}
              ref={(el) => {
                refs.current[i] = el;
              }}
              className="frame absolute inset-0 flex flex-col justify-between pb-8 pt-24"
              style={{ opacity: i === 0 ? 1 : 0 }}
            >
              <Title className="[transform:perspective(900px)_rotateY(calc(var(--px,0)*9deg))_rotateX(calc(var(--py,0)*-7deg))] origin-left text-[clamp(3.25rem,10vw,9rem)] font-medium leading-[0.9] tracking-[-0.035em]">
                {c.title.map((line) => (
                  <span key={line} className="iris block w-fit pb-[0.06em] pr-[0.04em]">
                    {line}
                  </span>
                ))}
              </Title>

              <div className="max-w-md [text-shadow:0_1px_12px_var(--background)]">
                <p className="t-small font-mono text-soft">
                  0{i + 1} {c.label}
                </p>
                <p className="t-body mt-3">{c.lead}</p>
                {c.lines.length > 0 && (
                  <ul className="t-small mt-3 space-y-1">
                    {c.lines.map((l) => (
                      <li key={l}>{l}</li>
                    ))}
                  </ul>
                )}
                <p className="t-small mt-4 font-mono uppercase text-soft">{c.tags.join(" · ")}</p>
                {i === 0 && (
                  <p aria-hidden className="t-small absolute bottom-3 left-1/2 hidden -translate-x-1/2 animate-pulse font-mono uppercase text-soft md:block">
                    Scroll ↓ · click to pulse
                  </p>
                )}
                {i === 0 && (
                  <LinkButton href="#projects" variant="primary" size="md" className="mt-6">
                    Explore my work
                  </LinkButton>
                )}
              </div>
            </div>
          );
        })}

        <ol ref={railRef} aria-hidden className="absolute right-5 top-1/2 flex -translate-y-1/2 flex-col items-end gap-4 font-mono">
          {chapters.map((c, i) => (
            <li key={c.label} className="flex items-center gap-3">
              {i === active && (
                <span className="t-small">
                  0{i + 1}
                  <span className="hidden sm:inline"> {c.label}</span>
                </span>
              )}
              <span className={`block h-px ${i === active ? "w-6 bg-foreground" : "w-4 bg-foreground/40"}`} />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
