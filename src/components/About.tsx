import { profile } from "@/data/profile";
import { philosophy } from "@/data/experience";
import { projects } from "@/data/projects";
import Reveal from "./Reveal";

const facts = [
  { label: "Based in", value: profile.location },
  { label: "Role", value: profile.title },
  { label: "Projects", value: `${projects.length} shipped` },
  { label: "Email", value: profile.email, href: `mailto:${profile.email}` },
];

export default function About() {
  return (
    <section id="about" className="frame section-gap">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <h2 className="t-small font-mono uppercase tracking-[0.14em] text-soft">I own things end to end</h2>
        </Reveal>
        <Reveal delay={80}>
          <p className="iris mt-8 text-[clamp(1.75rem,1rem+2.8vw,3.5rem)] font-light leading-[1.18] tracking-[-0.025em]">
            {profile.bio}
          </p>
        </Reveal>
        <Reveal delay={140}>
          <dl className="mt-14 grid border-y border-foreground/15 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_0.8fr_1.6fr]">
            {facts.map((f) => (
              <div key={f.label} className="border-foreground/15 py-5 lg:border-l lg:px-5 lg:first:border-l-0 lg:first:pl-0">
                <dt className="t-small font-mono uppercase text-soft">{f.label}</dt>
                <dd className="mt-2">
                  {f.href ? (
                    <a href={f.href} className="link-ink break-all">
                      {f.value}
                    </a>
                  ) : (
                    f.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>

      <div className="split mt-[clamp(80px,10vw,140px)]">
        <Reveal>
          <h3 className="t-small text-soft">How I work</h3>
        </Reveal>
        <div className="grid gap-x-16 gap-y-12 xl:grid-cols-2">
          <Reveal delay={60}>
            <ul className="space-y-8">
              {philosophy.map((p) => (
                <li key={p.title}>
                  <p className="font-bold">{p.title}</p>
                  <p className="mt-1 max-w-[46ch]">{p.text}</p>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={120}>
            <ul className="space-y-4">
              {profile.strengths.map((s) => (
                <li key={s} className="max-w-[46ch]">
                  {s}
                </li>
              ))}
              <li className="max-w-[46ch] pt-4">
                <span className="font-bold">Building now. </span>
                {profile.currentFocus}
              </li>
              <li className="max-w-[46ch]">
                <span className="font-bold">Exploring. </span>
                {profile.currentlyExploring}
              </li>
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
